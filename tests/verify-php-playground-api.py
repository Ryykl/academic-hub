from __future__ import annotations

import json
import os
import socket
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def check(condition: bool, message: str) -> None:
    if not condition:
        raise AssertionError(message)
    print(f"PASS: {message}")


def request(base: str, path: str, *, method: str = "GET", body=None, headers=None):
    payload = None if body is None else json.dumps(body).encode("utf-8")
    request_headers = dict(headers or {})
    if payload is not None:
        request_headers["Content-Type"] = "application/json"
    req = urllib.request.Request(base + path, data=payload, headers=request_headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=5) as response:
            return response.status, response.headers, response.read().decode("utf-8")
    except urllib.error.HTTPError as exc:
        return exc.code, exc.headers, exc.read().decode("utf-8")


def main() -> None:
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        port = sock.getsockname()[1]
    with tempfile.TemporaryDirectory(prefix="ah_php_api_test_") as temp:
        temp_dir = Path(temp)
        env = os.environ.copy()
        env.update({
            "ACADEMIC_HUB_PORT": str(port),
            "ACADEMIC_HUB_DB": str(temp_dir / "academic_hub.sqlite3"),
            "ACADEMIC_HUB_UPLOAD_DIR": str(temp_dir / "uploads"),
        })
        process = subprocess.Popen(
            [sys.executable, "start_preview.py"], cwd=str(ROOT), env=env,
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
        base = f"http://127.0.0.1:{port}"
        try:
            health = None
            for _ in range(60):
                try:
                    code, _, body = request(base, "/api/health")
                    if code == 200:
                        health = json.loads(body)
                        break
                except (OSError, TimeoutError):
                    pass
                time.sleep(0.2)
            check(health is not None and health.get("ok") is True, "isolated Academic Hub test server starts")

            code, _, body = request(base, "/api/playground/php/status")
            check(code == 403, "PHP runtime status requires an authenticated session")

            code, headers, body = request(
                base, "/api/auth/login", method="POST",
                body={"email": "learner@academichub.local", "password": "learner123"},
                headers={"Origin": base},
            )
            check(code == 200, "Learner can authenticate for PHP Playground")
            learner_payload = json.loads(body)
            learner_cookie = headers.get("Set-Cookie", "").split(";", 1)[0]
            learner_headers = {"Origin": base, "Cookie": learner_cookie, "X-CSRF-Token": learner_payload["csrf"]}

            code, _, body = request(base, "/api/playground/php/status", headers={"Cookie": learner_cookie})
            status = json.loads(body)
            check(code == 200 and status.get("available") is True, "authenticated Learner can check local PHP runtime")

            code, _, body = request(
                base, "/api/playground/php/run", method="POST",
                body={"code": "<?php echo 'NO-CSRF'; ?>", "mode": "console"},
                headers={"Origin": base, "Cookie": learner_cookie},
            )
            check(code == 403, "PHP execution rejects a missing CSRF token")

            code, _, body = request(
                base, "/api/playground/php/run", method="POST",
                body={"code": "<?php echo 'API-PHP-OK'; ?>", "mode": "console"},
                headers=learner_headers,
            )
            result = json.loads(body)
            check(code == 200 and result.get("success") and result.get("output") == "API-PHP-OK",
                  "authenticated Learner can execute PHP Console code")

            code, _, body = request(
                base, "/api/playground/php/run", method="POST",
                body={"code": "<?php echo $_SERVER['REQUEST_METHOD'] . ':' . ($_POST['nama'] ?? ''); ?>",
                      "mode": "web", "method": "POST", "requestData": {"nama": "Budi"}},
                headers=learner_headers,
            )
            result = json.loads(body)
            check(code == 200 and result.get("success") and result.get("output") == "POST:Budi",
                  "authenticated Learner can execute the Chapter 05 POST simulator")

            code, headers, body = request(
                base, "/api/auth/login", method="POST",
                body={"email": "lecturer@academichub.local", "password": "lecturer123"},
                headers={"Origin": base},
            )
            check(code == 200, "Lecturer test account can authenticate")
            lecturer_payload = json.loads(body)
            lecturer_cookie = headers.get("Set-Cookie", "").split(";", 1)[0]
            lecturer_headers = {"Origin": base, "Cookie": lecturer_cookie, "X-CSRF-Token": lecturer_payload["csrf"]}
            code, _, body = request(
                base, "/api/playground/php/run", method="POST",
                body={"code": "<?php echo 'blocked'; ?>", "mode": "console"},
                headers=lecturer_headers,
            )
            check(code == 403, "PHP Playground execution is restricted to Learner role")

            print("PHP PLAYGROUND API VERIFICATION: PASS")
        finally:
            process.terminate()
            try:
                process.wait(timeout=4)
            except subprocess.TimeoutExpired:
                process.kill()
                process.wait(timeout=2)


if __name__ == "__main__":
    main()
