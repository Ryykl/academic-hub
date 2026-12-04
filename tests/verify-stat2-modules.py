"""Verifikasi integrasi modul Statistik II (bab 22-35) pada pembaca belajar."""
from __future__ import annotations

import json
import runpy
import sys
import tempfile
from contextlib import contextmanager
from pathlib import Path
from threading import Thread

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
sys.path.insert(0, str(ROOT / "tools"))

import backend_server as hub
import convert_lessons_to_modules as converter
import learning_progress

CLIENT = runpy.run_path(str(ROOT / "tests" / "verify-backend.py"))["Client"]
NEW_COURSES = ("ADS", "JK", "OS", "PBD2", "PBO2")
SUPPORTED_BLOCKS = {"p", "callout", "h", "list", "cards", "quiz", "code", "snippet", "php-playground", "multi-file", "sql-lab"}


def check(condition, message):
    assert condition, message
    print("PASS", message, flush=True)


def load_js(path, marker):
    text = path.read_text(encoding="utf-8")
    return json.loads(text.split(marker, 1)[1].strip().removesuffix(";"))


def read(path):
    return (ROOT / path).read_text(encoding="utf-8")


def verify_data():
    chapters = load_js(ROOT / "js" / "course-data-stat2.js", "window.STAT2_COURSE_DATA =")
    jwp = load_js(ROOT / "js" / "course-data.js", "window.JWL_COURSE_DATA =")
    check(len(chapters) == 14 and [c["id"] for c in chapters] == list(range(22, 36)),
          "Statistik II memiliki 14 bab dengan ID 22 sampai 35")
    check({c["id"] for c in chapters}.isdisjoint({c["id"] for c in jwp}),
          "ID bab Statistik II tidak bentrok dengan Java Web")
    check(all(c.get("courseId") == "STAT2" for c in chapters), "Setiap bab Statistik II membawa courseId STAT2")
    check(all(c["steps"] for c in chapters), "Setiap bab Statistik II memiliki langkah")
    step_ids = [s["id"] for c in chapters for s in c["steps"]]
    blocks = {b["type"] for c in chapters for s in c["steps"] for b in s.get("blocks", [])}
    check(len(step_ids) == len(set(step_ids)) == 82 and blocks <= SUPPORTED_BLOCKS,
          "82 ID langkah Statistik II unik dan jenis blok didukung pembaca")
    expected = converter.render([converter.chapter_from_lesson(lesson) for lesson in converter.load_lessons()])
    check(read("js/course-data-stat2.js") == expected,
          "js/course-data-stat2.js sama dengan keluaran konverter dari sources/course_lessons")
    check(b"\r" not in (ROOT / "js" / "course-data-stat2.js").read_bytes(),
          "Keluaran konverter memakai akhir baris LF di semua sistem operasi")


def verify_new_courses():
    jwp_ids = {c["id"] for c in load_js(ROOT / "js" / "course-data.js", "window.JWL_COURSE_DATA =")}
    stat2_ids = {c["id"] for c in load_js(ROOT / "js" / "course-data-stat2.js", "window.STAT2_COURSE_DATA =")}
    seen = jwp_ids | stat2_ids
    all_step_ids = set()
    cur = learning_progress.curriculum()
    for code in NEW_COURSES:
        course = converter.COURSES[code]
        name = f"js/course-data-{code.lower()}.js"
        chapters = load_js(ROOT / name, f"window.{course.global_name} =")
        lessons = converter.load_lessons(code)
        ids = [c["id"] for c in chapters]
        check(ids == [course.chapter_base + lesson["meetingNo"] for lesson in lessons],
              f"{code}: ID bab mengikuti meetingNo pada blok {course.chapter_base + 1}-{course.chapter_base + course.capacity}")
        check(seen.isdisjoint(ids) and len(ids) == len(set(ids)), f"{code}: ID bab tidak bentrok dengan mata kuliah lain")
        seen |= set(ids)
        check(all(c.get("courseId") == code and c["steps"] for c in chapters), f"{code}: setiap bab membawa courseId dan langkah")
        steps = [s["id"] for c in chapters for s in c["steps"]]
        blocks = {b["type"] for c in chapters for s in c["steps"] for b in s.get("blocks", [])}
        check(len(steps) == len(set(steps)) and not set(steps) & all_step_ids and blocks <= SUPPORTED_BLOCKS,
              f"{code}: {len(steps)} ID langkah unik dan jenis blok didukung pembaca")
        all_step_ids |= set(steps)
        expected = converter.render([converter.chapter_from_lesson(lesson, code) for lesson in lessons], code)
        check(read(name) == expected and b"\r" not in (ROOT / name).read_bytes(),
              f"{name} sama dengan keluaran konverter dan memakai akhir baris LF")
        first = chapters[0]
        key = f"{first['id']}:{first['steps'][0]['id']}"
        check(set(ids) <= set(cur) and learning_progress.completion_key(key) == key
              and learning_progress.completion_key(f"{first['id']}:{first['steps'][0]['id']}-x") is None,
              f"{code}: server membaca bab dan memvalidasi kunci progres")


def verify_static():
    index = read("index.html")
    check(0 <= index.index("js/course-data.js") < index.index("js/course-data-stat2.js") < index.index("js/app.js"),
          "index.html memuat data Statistik II setelah Java Web dan sebelum app.js")
    positions = [index.index(f"js/course-data-{code.lower()}.js") for code in NEW_COURSES]
    check(index.index("js/course-data-stat2.js") < min(positions) and positions == sorted(positions)
          and max(positions) < index.index("js/app.js"),
          "index.html memuat data ADS, JK, OS, PBD2, PBO2 setelah Statistik II dan sebelum app.js")
    app = read("js/app.js")
    check(all(f"'{code}_COURSE_DATA'" in app for code in ("STAT2", *NEW_COURSES)) and "hasCourseAccess(chapter.courseId)" in app,
          "app.js memuat dan menyaring bab enam mata kuliah tambahan menurut akses")
    catalog = load_js(ROOT / "js" / "academic-data.js", "window.ACADEMIC_DATA =")
    names = {course["id"]: course["name"] for course in catalog["courses"]}
    for code in ("STAT2", *NEW_COURSES):
        groups = {c["group"] for c in load_js(ROOT / "js" / f"course-data-{code.lower()}.js", f"window.{code}_COURSE_DATA =")}
        check(groups == {names[code]} == {converter.COURSES[code].group},
              f"{code}: nama grup pembaca sama dengan nama mata kuliah di katalog")
    check("getProgress: scope" in app and all("getProgress?.('JWP')" in read(f) for f in
          ("js/academic-hub.js", "js/role-portal.js")),
          "Progres Java Web diminta dengan cakupan JWP")
    check(app.count("sameCourseStep(") >= 3, "Navigasi sebelumnya/berikutnya dibatasi pada mata kuliah yang sama")
    check("chapterCourseId(context.chapterId) === 'JWP'" in app,
          "Kuis non-Java Web tidak memanggil Knowledge Check tersimpan")


def verify_curriculum():
    cur = learning_progress.curriculum()
    expected = 21 + sum(len(converter.load_lessons(code)) for code in converter.COURSES)
    check(len(cur) == expected and len(learning_progress.jwp_chapter_ids()) == 21,
          f"Server membaca 21 bab Java Web dan {expected - 21} bab mata kuliah lain (total {expected})")
    check(learning_progress.completion_key("22:m22-s01") == "22:m22-s01"
          and learning_progress.completion_key("22:m22-s99") is None
          and learning_progress.completion_key("36:m36-s01") is None,
          "Kunci progres Statistik II divalidasi terhadap kurikulum")
    check(learning_progress.completion_key("3:0") == "3:0", "Kunci progres Java Web lama tetap valid")


@contextmanager
def server():
    with tempfile.TemporaryDirectory(prefix="ah_stat2_") as tmp:
        hub.DB_PATH = Path(tmp) / "t.sqlite3"
        hub.UPLOAD_DIR = Path(tmp) / "uploads"
        hub.init_db()
        with hub.ThreadingHTTPServer((hub.HOST, 0), hub.Handler) as http:
            hub.PORT = http.server_port
            worker = Thread(target=http.serve_forever, daemon=True)
            worker.start()
            try:
                yield f"http://{hub.HOST}:{hub.PORT}"
            finally:
                http.shutdown()
                worker.join(timeout=5)


def verify_api():
    with server() as base:
        learner = CLIENT(base)
        learner.login("learner@academichub.local", "learner123")
        endpoint = "/api/learning-progress"
        # Database baru belum punya baris progres: pembacaan kosong berarti revisi dasar 0.
        progress = learner.request(endpoint, expect=200)[1]["progress"] or {}
        op = {"id": "stat2-test-a", "kind": "completion", "key": "22:m22-s01", "completed": True,
              "baseRevision": progress.get("revision", 0)}
        saved = learner.request(endpoint, "PUT", {"operation": op}, expect=200)[1]["progress"]
        check("22:m22-s01" in saved["completed"], "Server menerima tanda selesai langkah Statistik II")
        bad = dict(op, id="stat2-test-bad", key="22:m22-s99", baseRevision=saved["revision"])
        status = learner.request(endpoint, "PUT", {"operation": bad})[0]
        check(status >= 400, f"Server menolak langkah Statistik II yang tidak ada (status {status})")
        pos = {"id": "stat2-test-pos", "kind": "position", "chapterId": 23, "stepIndex": 1,
               "stepId": learning_progress.curriculum()[23][1]["id"], "baseRevision": saved["revision"]}
        after = learner.request(endpoint, "PUT", {"operation": pos}, expect=200)[1]["progress"]
        check(after["lastActive"] == {"chapterId": 23, "stepIndex": 1}, "Posisi baca bab Statistik II tersimpan")
        attempt = {"attemptId": "stat2-kc", "chapterId": 22, "stepKey": "22:m22-s06",
                   "blockIndex": 1, "questionIndex": 0, "choice": 0}
        status = learner.request("/api/knowledge-check/attempts", "POST", attempt)[0]
        check(status == 400, f"Knowledge Check tersimpan menolak bab di luar Java Web (status {status})")


def verify_converter_registry():
    converter.check_id_ranges()
    courses = converter.COURSES
    check({"STAT2", "ADS", "JK", "OS", "PBD2", "PBO2"} <= set(courses), "Konverter mengenal STAT2, ADS, JK, OS, PBD2, PBO2")
    check(courses["STAT2"].chapter_base == 21 and courses["STAT2"].global_name == "STAT2_COURSE_DATA",
          "STAT2 tetap memakai basis ID 21 dan global STAT2_COURSE_DATA")
    spans = sorted((c.chapter_base + 1, c.chapter_base + c.capacity) for c in courses.values())
    check(all(a[1] < b[0] for a, b in zip(spans, spans[1:])) and spans[0][0] > 21 and spans[-1][1] <= converter.MAX_CHAPTER_ID,
          "Blok ID mata kuliah tidak bertumpang tindih dengan Java Web dan berada di bawah batas server")
    for module in (learning_progress.STEP_KEY, __import__("knowledge_check").STEP_KEY):
        check(module.fullmatch("501:m501-s01") and module.fullmatch("22:m22-s01") and not module.fullmatch("1000:x"),
              "STEP_KEY server menerima ID bab 1-3 digit")


def verify_dashboard_progress():
    app, hubjs, portal = read("js/app.js"), read("js/academic-hub.js"), read("js/role-portal.js")
    check("getModuleProgress: courseId" in app and "!hasCourseAccess(courseId)" in app,
          "app.js menyediakan progres modul per mata kuliah dengan pemeriksaan akses")
    check("getModuleProgress" in hubjs and portal.count("getModuleProgress") >= 1,
          "Dasbor akademik, beranda, dan analitik membaca progres modul")
    check(r"#lesson=(\d{1,3}):" in app, "Tautan langsung menerima ID bab tiga digit")


def main():
    verify_dashboard_progress()
    verify_converter_registry()
    verify_data()
    verify_new_courses()
    verify_static()
    verify_curriculum()
    verify_api()
    print("Statistik II module verification complete.")


if __name__ == "__main__":
    main()
