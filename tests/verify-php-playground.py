from __future__ import annotations

import json
import os
import re
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from php_runtime import MAX_OUTPUT_BYTES, php_status, run_php  # noqa: E402


def check(condition: bool, message: str) -> None:
    if not condition:
        raise AssertionError(message)
    print(f"PASS: {message}")


def load_course_data():
    source = (ROOT / "js" / "course-data.js").read_text(encoding="utf-8")
    match = re.search(r"window\.JWL_COURSE_DATA\s*=\s*(\[.*\])\s*;\s*$", source, re.S)
    check(bool(match), "course data array can be extracted")
    return json.loads(match.group(1))


def main() -> None:
    status = php_status()
    check(status.get("available") is True, "PHP CLI is detected")
    check(bool(status.get("version")), "PHP version is reported")

    console = run_php(
        '<?php $angka = 7; echo "Hasil: " . ($angka * 6) . PHP_EOL; ?>',
        user_id="test-console",
    )
    check(console["success"] and "Hasil: 42" in console["output"], "PHP Console executes and returns output")

    web_get = run_php(
        '<?php echo $_SERVER["REQUEST_METHOD"] . ":" . ($_GET["nama"] ?? ""); ?>',
        mode="web", method="GET", request_data={"nama": "Budi"}, user_id="test-web-get",
    )
    check(web_get["success"] and web_get["output"] == "GET:Budi", "GET request simulator populates $_GET and REQUEST_METHOD")

    web_post = run_php(
        '<?php echo $_SERVER["REQUEST_METHOD"] . ":" . ($_POST["nim"] ?? ""); ?>',
        mode="web", method="POST", request_data={"nim": "2026001"}, user_id="test-web-post",
    )
    check(web_post["success"] and web_post["output"] == "POST:2026001", "POST request simulator populates $_POST and REQUEST_METHOD")

    syntax = run_php('<?php if (', user_id="test-syntax")
    check(not syntax["success"] and "Parse error" in syntax["output"], "PHP syntax errors are returned to the Playground")

    restricted = run_php(
        '<?php echo function_exists("shell_exec") ? "enabled" : "disabled"; '
        'echo "|"; $value = @file_get_contents("/etc/passwd"); echo $value === false ? "blocked" : "read"; ?>',
        user_id="test-restrictions",
    )
    check("disabled|blocked" in restricted["output"], "process functions are disabled and open_basedir blocks outside reads")

    timeout = run_php('<?php while (true) { } ?>', user_id="test-timeout")
    check(not timeout["success"] and "execution time" in timeout["output"].lower(), "infinite loops are stopped by PHP execution limit")

    output_limit = run_php('<?php while (true) { echo str_repeat("X", 4096); } ?>', user_id="test-output-limit")
    check(output_limit["outputLimited"] and len(output_limit["output"].encode("utf-8")) <= MAX_OUTPUT_BYTES + 100,
          "excessive output is capped")

    chapters = {item["id"]: item for item in load_course_data()}
    expected = {3: 8, 4: 6, 5: 5, 6: 5, 7: 6}
    for chapter_id, step_index in expected.items():
        blocks = chapters[chapter_id]["steps"][step_index]["blocks"]
        check(any(block.get("type") == "php-playground" for block in blocks),
              f"Chapter {chapter_id:02d} contains its PHP Playground")
    check(
        chapters[5]["steps"][5]["blocks"][-1].get("mode") == "web",
        "Chapter 05 uses the GET/POST request simulator mode",
    )
    inline_expectations = {
        3: (7, "Demonstrasi: variabel, konstanta, komentar, dan perhitungan"),
        4: (5, "Demonstrasi: operasi aritmatika dan penggabungan string"),
        7: (5, "Demonstrasi: empat bentuk perulangan"),
    }
    for chapter_id, (step_index, expected_title) in inline_expectations.items():
        step = chapters[chapter_id]["steps"][step_index]
        check(step["title"] == expected_title, f"Chapter {chapter_id:02d} inline editor is in its demonstration step")
        check(any(block.get("inlinePlayground") for block in step["blocks"]),
              f"Chapter {chapter_id:02d} demonstration source has an inline PHP editor")
    chapter6_blocks = chapters[6]["steps"][5]["blocks"]
    php_snippet_index = next(i for i, block in enumerate(chapter6_blocks)
                             if block.get("type") == "snippet" and block.get("language") == "php")
    check(chapter6_blocks[php_snippet_index + 1].get("type") == "php-playground",
          "Chapter 06 PHP Playground sits immediately after its PHP demonstration snippet")

    backend = (ROOT / "backend_server.py").read_text(encoding="utf-8")
    frontend = (ROOT / "js" / "app.js").read_text(encoding="utf-8")
    api_client = (ROOT / "js" / "backend-client.js").read_text(encoding="utf-8")
    check("/api/playground/php/run" in backend and "/api/playground/php/status" in backend,
          "authenticated PHP backend routes are wired")
    check("runPhp: payload" in api_client and "phpStatus:" in api_client,
          "frontend API client exposes PHP status and execution")
    check("renderPhpPlaygroundBlock" in frontend and "runPhpExercise" in frontend,
          "Learning Engine renders and runs PHP Playground blocks")

    print("\nPHP PLAYGROUND VERIFICATION: PASS")


if __name__ == "__main__":
    main()
