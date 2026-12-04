"""Constrained local PHP CLI runner for Academic Hub's Java Web Lab.

This is an educational, loopback-only runner. It applies PHP-level restrictions,
uses a per-run temporary directory, and enforces process time/output limits. It is
not a substitute for an OS/container security boundary against hostile code.
"""
from __future__ import annotations

import json
import os
import re
import shutil
import subprocess
import tempfile
import threading
import time
from pathlib import Path
from typing import Any

MAX_CODE_BYTES = 20 * 1024
MAX_OUTPUT_BYTES = 64 * 1024
MAX_REQUEST_FIELDS = 16
MAX_REQUEST_VALUE = 500
MAX_REQUEST_TOTAL = 4 * 1024
RUN_TIMEOUT_SECONDS = 3.0
RATE_WINDOW_SECONDS = 10.0
RATE_MAX_RUNS = 6

_RATE_LOCK = threading.Lock()
_RATE_EVENTS: dict[str, list[float]] = {}
_RUN_SLOTS = threading.BoundedSemaphore(2)


class PhpRuntimeUnavailable(RuntimeError):
    pass


class PhpRateLimitError(RuntimeError):
    pass


class PhpRunnerBusyError(RuntimeError):
    pass


def resolve_php_executable() -> Path | None:
    configured = os.environ.get("ACADEMIC_HUB_PHP_EXECUTABLE", "").strip().strip('"')
    candidates: list[str] = []
    if configured:
        candidates.append(configured)
    if os.name == "nt":
        candidates.append(r"C:\xampp\php\php.exe")
    located = shutil.which("php")
    if located:
        candidates.append(located)

    for candidate in candidates:
        expanded = os.path.expandvars(os.path.expanduser(candidate))
        if os.path.isabs(expanded):
            path = Path(expanded)
            if path.is_file():
                return path.resolve()
        else:
            located_candidate = shutil.which(expanded)
            if located_candidate and Path(located_candidate).is_file():
                return Path(located_candidate).resolve()
    return None


def php_status() -> dict[str, Any]:
    executable = resolve_php_executable()
    if not executable:
        return {
            "available": False,
            "version": None,
            "mode": "CLI",
            "message": "PHP CLI tidak ditemukan. Periksa lokasi php.exe atau ACADEMIC_HUB_PHP_EXECUTABLE.",
        }
    try:
        completed = subprocess.run(
            [str(executable), "-n", "-v"],
            stdin=subprocess.DEVNULL,
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            timeout=3,
            check=False,
            cwd=str(executable.parent),
            env=_minimal_environment(executable.parent, executable.parent),
            creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
        )
        text = completed.stdout.decode("utf-8", errors="replace")
        match = re.search(r"\bPHP\s+(\d+\.\d+(?:\.\d+)?)", text)
        if completed.returncode != 0 or not match:
            return {"available": False, "version": None, "mode": "CLI", "message": "PHP ditemukan, tetapi pemeriksaan versi gagal."}
        return {
            "available": True,
            "version": match.group(1),
            "mode": "CLI",
            "message": "PHP CLI siap digunakan.",
            "executable": str(executable),
            "isolatedConfig": True,
        }
    except (OSError, subprocess.TimeoutExpired):
        return {"available": False, "version": None, "mode": "CLI", "message": "PHP CLI tidak dapat dijalankan."}


def _minimal_environment(temp_dir: Path, php_dir: Path | None = None) -> dict[str, str]:
    """Avoid passing unrelated user/application secrets to the PHP process."""
    env = {
        "PATH": os.pathsep.join([str(temp_dir), str(php_dir)]) if php_dir else str(temp_dir),
        "HOME": str(temp_dir),
        "TMPDIR": str(temp_dir),
        "TEMP": str(temp_dir),
        "TMP": str(temp_dir),
        "LANG": "C.UTF-8",
    }
    if os.name == "nt":
        system_root = os.environ.get("SystemRoot", r"C:\Windows")
        env["SystemRoot"] = system_root
        env["WINDIR"] = os.environ.get("WINDIR", system_root)
        path_parts = [str(temp_dir)]
        if php_dir:
            path_parts.append(str(php_dir))
        path_parts.append(str(Path(system_root) / "System32"))
        env["PATH"] = os.pathsep.join(path_parts)
    return env


def _validate_request_data(value: Any) -> dict[str, str]:
    if value is None:
        return {}
    if not isinstance(value, dict):
        raise ValueError("Data request harus berupa object berisi pasangan nama dan nilai.")
    if len(value) > MAX_REQUEST_FIELDS:
        raise ValueError(f"Maksimal {MAX_REQUEST_FIELDS} field request.")
    result: dict[str, str] = {}
    total = 0
    for raw_key, raw_value in value.items():
        key = str(raw_key)
        if not re.fullmatch(r"[A-Za-z_][A-Za-z0-9_.-]{0,39}", key):
            raise ValueError(f"Nama field tidak valid: {key[:40]}")
        if isinstance(raw_value, (dict, list)):
            raise ValueError("Nilai field harus berupa teks atau angka sederhana.")
        text = str(raw_value if raw_value is not None else "")
        if len(text) > MAX_REQUEST_VALUE:
            raise ValueError(f"Nilai field '{key}' terlalu panjang.")
        total += len(key.encode("utf-8")) + len(text.encode("utf-8"))
        result[key] = text
    if total > MAX_REQUEST_TOTAL:
        raise ValueError("Total data request terlalu besar.")
    return result


def _check_rate_limit(user_id: str) -> None:
    now = time.monotonic()
    key = str(user_id or "local-user")[:120]
    with _RATE_LOCK:
        recent = [stamp for stamp in _RATE_EVENTS.get(key, []) if now - stamp < RATE_WINDOW_SECONDS]
        if len(recent) >= RATE_MAX_RUNS:
            _RATE_EVENTS[key] = recent
            raise PhpRateLimitError("Terlalu banyak eksekusi. Tunggu beberapa detik sebelum mencoba lagi.")
        recent.append(now)
        _RATE_EVENTS[key] = recent


def _runner_source() -> str:
    return r'''<?php
$payloadPath = __DIR__ . DIRECTORY_SEPARATOR . 'request.json';
$payloadRaw = file_get_contents($payloadPath);
$payload = json_decode((string)$payloadRaw, true);
if (!is_array($payload)) {
    fwrite(STDERR, "Runner error: request payload tidak valid.\n");
    exit(2);
}
$method = strtoupper((string)($payload['method'] ?? 'CLI'));
$request = is_array($payload['requestData'] ?? null) ? $payload['requestData'] : [];
$_GET = ($method === 'GET') ? $request : [];
$_POST = ($method === 'POST') ? $request : [];
$_REQUEST = array_merge($_GET, $_POST);
$_COOKIE = [];
$_FILES = [];
$_ENV = [];
$query = http_build_query($_GET);
$body = http_build_query($_POST);
$_SERVER = [
    'REQUEST_METHOD' => in_array($method, ['GET', 'POST'], true) ? $method : 'CLI',
    'REQUEST_URI' => '/playground.php' . ($query !== '' ? '?' . $query : ''),
    'QUERY_STRING' => $query,
    'SCRIPT_NAME' => '/playground.php',
    'PHP_SELF' => '/playground.php',
    'SCRIPT_FILENAME' => __DIR__ . DIRECTORY_SEPARATOR . 'user_code.php',
    'DOCUMENT_ROOT' => __DIR__,
    'SERVER_NAME' => 'localhost',
    'SERVER_PORT' => '8903',
    'HTTP_HOST' => 'localhost:8903',
    'SERVER_PROTOCOL' => 'HTTP/1.1',
    'CONTENT_TYPE' => $method === 'POST' ? 'application/x-www-form-urlencoded' : '',
    'CONTENT_LENGTH' => $method === 'POST' ? (string)strlen($body) : '0',
];
chdir(__DIR__);
require __DIR__ . DIRECTORY_SEPARATOR . 'user_code.php';
'''


def _disable_functions() -> str:
    # Keep the PHP language and normal local file operations inside open_basedir,
    # while disabling process creation, networking, environment inspection and
    # runtime-setting changes that would weaken the runner's limits.
    return ",".join([
        "exec", "shell_exec", "system", "passthru", "proc_open", "popen", "pcntl_exec",
        "putenv", "getenv", "dl", "mail", "fsockopen", "pfsockopen", "stream_socket_client",
        "stream_socket_server", "socket_create", "socket_connect", "socket_bind", "socket_listen",
        "socket_accept", "curl_init", "ftp_connect", "ftp_ssl_connect", "ini_set", "ini_alter",
        "ini_restore", "set_time_limit", "ignore_user_abort", "phpinfo", "show_source",
        "highlight_file", "apache_child_terminate", "session_start", "session_save_path",
        "session_set_save_handler", "symlink", "link", "readlink", "pcntl_fork",
        "pcntl_wait", "pcntl_waitpid", "pcntl_signal", "pcntl_alarm", "pcntl_exec",
        "pcntl_async_signals", "pcntl_signal_dispatch", "pcntl_sigprocmask",
        "pcntl_sigtimedwait", "pcntl_sigwaitinfo", "pcntl_wifexited", "pcntl_wifstopped",
        "pcntl_wifsignaled", "pcntl_wifcontinued", "pcntl_wexitstatus", "pcntl_wtermsig",
        "pcntl_wstopsig", "pcntl_getpriority", "pcntl_setpriority", "pcntl_get_last_error",
        "pcntl_strerror", "pcntl_getcpuclockid", "pcntl_getcpuaffinity", "pcntl_setcpuaffinity",
        "pcntl_unshare", "pcntl_getrlimit", "pcntl_setrlimit", "pcntl_getsid",
        "pcntl_getpgid", "pcntl_getpgrp", "pcntl_getuid", "pcntl_getgid", "pcntl_geteuid",
        "pcntl_getegid", "pcntl_getgroups", "pcntl_getlastchildsignal", "posix_kill",
        "posix_mkfifo", "posix_setuid", "posix_setgid", "posix_seteuid", "posix_setegid",
        "posix_setsid", "posix_setpgid",
    ])


def run_php(
    code: Any,
    *,
    mode: str = "console",
    method: str = "GET",
    request_data: Any = None,
    user_id: str = "local-user",
) -> dict[str, Any]:
    if not isinstance(code, str) or not code.strip():
        raise ValueError("Kode PHP tidak boleh kosong.")
    if len(code.encode("utf-8")) > MAX_CODE_BYTES:
        raise ValueError(f"Kode terlalu panjang. Maksimal {MAX_CODE_BYTES // 1024} KB.")
    mode = str(mode or "console").lower()
    if mode not in {"console", "web"}:
        raise ValueError("Mode PHP tidak dikenal.")
    method = str(method or "GET").upper()
    if method not in {"GET", "POST"}:
        raise ValueError("Metode request harus GET atau POST.")
    request_values = _validate_request_data(request_data) if mode == "web" else {}

    _check_rate_limit(user_id)
    if not _RUN_SLOTS.acquire(blocking=False):
        raise PhpRunnerBusyError("PHP Playground sedang menjalankan kode lain. Coba lagi sebentar.")

    started = time.perf_counter()
    try:
        executable = resolve_php_executable()
        if not executable:
            raise PhpRuntimeUnavailable("PHP CLI tidak ditemukan. Pastikan XAMPP terpasang di C:\\xampp atau atur ACADEMIC_HUB_PHP_EXECUTABLE.")

        with tempfile.TemporaryDirectory(prefix="academic_hub_php_") as temp_name:
            temp_dir = Path(temp_name).resolve()
            request_payload = {
                "method": method if mode == "web" else "CLI",
                "requestData": request_values,
            }
            (temp_dir / "request.json").write_text(json.dumps(request_payload, ensure_ascii=False), encoding="utf-8")
            normalized_code = code if "<?" in code else "<?php\n" + code + "\n"
            (temp_dir / "user_code.php").write_text(normalized_code, encoding="utf-8")
            (temp_dir / "runner.php").write_text(_runner_source(), encoding="utf-8")

            settings = [
                ("open_basedir", str(temp_dir)),
                ("disable_functions", _disable_functions()),
                ("memory_limit", "32M"),
                ("max_execution_time", "2"),
                ("max_input_time", "2"),
                ("max_input_vars", "50"),
                ("max_input_nesting_level", "8"),
                ("display_errors", "1"),
                ("display_startup_errors", "0"),
                ("log_errors", "0"),
                ("html_errors", "0"),
                ("error_reporting", "-1"),
                ("allow_url_fopen", "0"),
                ("allow_url_include", "0"),
                ("enable_dl", "0"),
                ("file_uploads", "0"),
                ("variables_order", "GPCS"),
                ("request_order", "GP"),
                ("sys_temp_dir", str(temp_dir)),
                ("upload_tmp_dir", str(temp_dir)),
                ("session.save_path", str(temp_dir)),
                ("auto_prepend_file", ""),
                ("auto_append_file", ""),
                ("output_buffering", "0"),
                ("expose_php", "0"),
            ]
            command = [str(executable), "-n"]
            for key, value in settings:
                command.extend(["-d", f"{key}={value}"])
            command.append(str(temp_dir / "runner.php"))

            creationflags = getattr(subprocess, "CREATE_NO_WINDOW", 0)
            process = subprocess.Popen(
                command,
                cwd=str(temp_dir),
                env=_minimal_environment(temp_dir, executable.parent),
                stdin=subprocess.DEVNULL,
                stdout=subprocess.PIPE,
                stderr=subprocess.STDOUT,
                creationflags=creationflags,
            )
            captured: list[bytes] = []
            captured_size = [0]
            output_limit_hit = threading.Event()

            def drain_output() -> None:
                assert process.stdout is not None
                while True:
                    chunk = process.stdout.read(4096)
                    if not chunk:
                        break
                    remaining = MAX_OUTPUT_BYTES - captured_size[0]
                    if remaining > 0:
                        keep = chunk[:remaining]
                        captured.append(keep)
                        captured_size[0] += len(keep)
                    if len(chunk) > max(remaining, 0):
                        output_limit_hit.set()
                        try:
                            process.kill()
                        except OSError:
                            pass
                        break

            reader = threading.Thread(target=drain_output, name="php-playground-output", daemon=True)
            reader.start()
            timed_out = False
            try:
                exit_code = process.wait(timeout=RUN_TIMEOUT_SECONDS)
            except subprocess.TimeoutExpired:
                timed_out = True
                process.kill()
                exit_code = process.wait(timeout=1.5)
            reader.join(timeout=1.5)
            if reader.is_alive():
                try:
                    process.kill()
                except OSError:
                    pass
                reader.join(timeout=0.5)

            output = b"".join(captured).decode("utf-8", errors="replace")
            if output_limit_hit.is_set():
                output += "\n\n[Output dihentikan karena melewati batas 64 KB.]"
            if timed_out:
                output += "\n\n[Eksekusi dihentikan karena melewati batas waktu 3 detik.]"
            if not output.strip() and not timed_out and not output_limit_hit.is_set() and exit_code == 0:
                output = "(Kode berhasil dijalankan, tetapi tidak menghasilkan output.)"

            version = _version_from_path(executable)
            duration_ms = round((time.perf_counter() - started) * 1000)
            success = exit_code == 0 and not timed_out and not output_limit_hit.is_set()
            return {
                "ok": True,
                "executed": True,
                "success": success,
                "mode": mode,
                "method": method if mode == "web" else "CLI",
                "output": output,
                "exitCode": exit_code,
                "timedOut": timed_out,
                "outputLimited": output_limit_hit.is_set(),
                "durationMs": duration_ms,
                "phpVersion": version,
            }
    finally:
        _RUN_SLOTS.release()


def _version_from_path(executable: Path) -> str | None:
    try:
        result = subprocess.run(
            [str(executable), "-n", "-v"],
            stdin=subprocess.DEVNULL,
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            timeout=2,
            check=False,
            cwd=str(executable.parent),
            env=_minimal_environment(executable.parent, executable.parent),
            creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
        )
        match = re.search(rb"\bPHP\s+(\d+\.\d+(?:\.\d+)?)", result.stdout)
        return match.group(1).decode("ascii") if match else None
    except (OSError, subprocess.TimeoutExpired):
        return None
