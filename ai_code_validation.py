"""Parse-only code checks for Academic Intelligence. User code is never executed here."""
from __future__ import annotations
import os, re, shutil, subprocess, tempfile
from pathlib import Path

MAX_CODE_BYTES = 20 * 1024

def extract_code_blocks(question: str):
    text = str(question or "")
    blocks = []
    for match in re.finditer(r"```([A-Za-z0-9_+.-]*)\s*\n([\s\S]*?)```", text):
        lang = (match.group(1) or "").lower()
        code = match.group(2).strip()
        if code:
            blocks.append({"language": lang, "code": code})
    if not blocks:
        if "<?php" in text:
            blocks.append({"language": "php", "code": text[text.find("<?php"):].strip()})
        elif re.search(r"\b(public\s+class|class\s+\w+|import\s+javax\.servlet|import\s+jakarta\.servlet)\b", text):
            blocks.append({"language": "java", "code": text.strip()})
        elif re.search(r"\b(document\.|console\.|function\s+\w+|const\s+\w+|let\s+\w+)\b", text):
            blocks.append({"language": "javascript", "code": text.strip()})
    return blocks[:3]

def _run_parse_only(command, cwd, timeout=4):
    env = {"PATH": os.environ.get("PATH", ""), "HOME": str(cwd), "TMPDIR": str(cwd), "TEMP": str(cwd), "TMP": str(cwd), "LANG": "C.UTF-8"}
    if os.name == "nt":
        env["SystemRoot"] = os.environ.get("SystemRoot", r"C:\Windows")
    try:
        p = subprocess.run(command, cwd=str(cwd), env=env, stdin=subprocess.DEVNULL,
                           stdout=subprocess.PIPE, stderr=subprocess.STDOUT, timeout=timeout,
                           check=False, creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))
        return {"returnCode": p.returncode, "output": p.stdout.decode("utf-8", "replace")[:1600]}
    except subprocess.TimeoutExpired:
        return {"returnCode": None, "output": "Pemeriksaan sintaks melewati batas waktu."}
    except OSError as exc:
        return {"returnCode": None, "output": str(exc)[:500]}

def validate_code_question(question: str):
    blocks = extract_code_blocks(question)
    if not blocks:
        return None
    checks = []
    for i, block in enumerate(blocks, 1):
        code = block["code"]
        lang = block["language"]
        if len(code.encode("utf-8")) > MAX_CODE_BYTES:
            checks.append({"block": i, "language": lang or "unknown", "status": "not_checked", "method": "size_limit", "detail": f"Kode melebihi batas pemeriksaan {MAX_CODE_BYTES // 1024} KB."})
            continue
        suffix = {"php": ".php", "javascript": ".js", "js": ".js", "java": ".java", "css": ".css"}.get(lang, ".txt")
        with tempfile.TemporaryDirectory(prefix="ah-ai-parse-") as td:
            work = Path(td)
            file = work / ("Snippet" + suffix if suffix == ".java" else "snippet" + suffix)
            file.write_text(code, encoding="utf-8")
            if lang == "php":
                exe = shutil.which("php")
                if not exe:
                    result = {"status": "not_available", "method": "php -n -l", "detail": "PHP CLI tidak ditemukan; sintaks belum diperiksa."}
                else:
                    raw = _run_parse_only([exe, "-n", "-l", str(file)], work)
                    result = {"status": "syntax_valid" if raw["returnCode"] == 0 else "syntax_error" if raw["returnCode"] is not None else "not_checked", "method": "PHP lint only (no execution)", "detail": raw["output"]}
            elif lang in {"javascript", "js"}:
                exe = shutil.which("node")
                if not exe:
                    result = {"status": "not_available", "method": "node --check", "detail": "Node.js tidak ditemukan; sintaks belum diperiksa."}
                else:
                    raw = _run_parse_only([exe, "--check", str(file)], work)
                    result = {"status": "syntax_valid" if raw["returnCode"] == 0 else "syntax_error" if raw["returnCode"] is not None else "not_checked", "method": "Node.js parser only (no execution)", "detail": raw["output"] or "Node.js tidak melaporkan kesalahan sintaks."}
            elif lang == "java":
                if re.search(r"\b(import\s+(javax|jakarta)\.servlet|extends\s+HttpServlet)\b", code):
                    result = {"status": "not_checked", "method": "javac not run", "detail": "Kode memakai Servlet API; pemeriksaan kompilasi memerlukan classpath Servlet/Tomcat yang sesuai."}
                else:
                    exe = shutil.which("javac")
                    class_match = re.search(r"\bpublic\s+(?:final\s+)?class\s+([A-Za-z_$][A-Za-z0-9_$]*)", code)
                    if not class_match:
                        result = {"status": "not_checked", "method": "javac not run", "detail": "Cuplikan Java tidak memuat deklarasi class lengkap; perlu diperiksa bersama file proyek asal."}
                    elif not exe:
                        result = {"status": "not_available", "method": "javac -proc:none", "detail": "JDK compiler tidak ditemukan; kompilasi belum diperiksa."}
                    else:
                        file = work / (class_match.group(1) + ".java")
                        file.write_text(code, encoding="utf-8")
                        raw = _run_parse_only([exe, "-proc:none", "-Xlint:none", "-d", str(work), str(file)], work, timeout=6)
                        result = {"status": "compile_valid" if raw["returnCode"] == 0 else "compile_error" if raw["returnCode"] is not None else "not_checked", "method": "javac compile only; annotation processing disabled", "detail": raw["output"] or "Kompilasi selesai tanpa pesan."}
            elif lang == "css":
                try:
                    import tinycss2
                    parsed = tinycss2.parse_stylesheet(code, skip_whitespace=True, skip_comments=True)
                    errors = [x for x in parsed if x.type == "error"]
                    result = {"status": "syntax_valid" if not errors else "syntax_error", "method": "tinycss2 parse only", "detail": "; ".join(x.message for x in errors)[:1000] if errors else "Parser CSS tidak menemukan error sintaks."}
                except Exception:
                    result = {"status": "not_available", "method": "CSS parser", "detail": "Parser CSS tidak tersedia; sintaks belum diperiksa."}
            else:
                result = {"status": "not_checked", "method": "no safe parser configured", "detail": "Bahasa atau format kode belum memiliki pemeriksa sintaks pada instalasi ini."}
        checks.append({"block": i, "language": lang or "unknown", **result})
    return {"mode": "parse_only_never_execute", "checks": checks}
