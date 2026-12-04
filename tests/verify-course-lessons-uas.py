from __future__ import annotations

import json
import runpy
import shutil
import sqlite3
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
support = runpy.run_path(str(ROOT / "tests" / "verify-p1-workflow.py"))
request = support["request"]
session = support["session"]
check = support["check"]
server = support["server"]


def validate_json_catalog():
    lessons_dir = ROOT / "sources" / "course_lessons"
    files = sorted(lessons_dir.glob("*.json"))
    check(len(files) == 92, f"Expected 92 lesson JSON files (71 existing + 21 new ADS, OS, and PBO2 lessons from RPS), found {len(files)}")
    seen = set()
    by_course = {}
    for path in files:
        raw = path.read_text(encoding="utf-8")
        check("\u2014" not in raw, f"No em dash in {path.name}")
        data = json.loads(raw)
        key = (data["courseId"], data["meetingNo"])
        check(key not in seen, f"No duplicate (courseId, meetingNo): {key}")
        seen.add(key)
        by_course[data["courseId"]] = by_course.get(data["courseId"], 0) + 1
        check(bool(data.get("title")) and bool(data.get("objective")) and len(data.get("sections", [])) >= 3,
              f"Complete content sections in {path.name}")
        practice = data.get("practice", {})
        if practice.get("type") == "quiz":
            qs = practice.get("questions", [])
            check(len(qs) == 3, f"Three quiz questions in {path.name}")
            for q in qs:
                keys = [k for k, _ in q["choices"]]
                check(q["answer"] in keys and bool(q.get("explanation")), f"Valid answer key in {path.name}:{q['id']}")
    expected_counts = {"ADS": 15, "JK": 21, "PBD2": 14, "PBO2": 14, "OS": 14, "STAT2": 14}
    check(by_course == expected_counts, f"Per-course lesson counts match {expected_counts}: got {by_course}")


def exercise_quiz_api():
    with tempfile.TemporaryDirectory(prefix="academic-uas-") as temporary:
        database = Path(temporary) / "uas.sqlite3"
        shutil.copyfile(ROOT / "data" / "academic_hub.sqlite3", database)
        with server(database) as base:
            learner = session(base, "learner")
            peer = session(base, "learner")
            teacher = session(base, "lecturer")
            admin = session(base, "admin")

            catalog = request(learner, "/api/course-lessons")
            total_authored = sum(1 for c in catalog["courses"] for m in c["meetings"] if m["hasLesson"])
            check(total_authored == 92, f"Catalog exposes all 92 authored lessons (got {total_authored})")

            stat9 = request(learner, "/api/course-lessons/STAT2/9")
            check(stat9["lesson"].get("pptUrl") == "/api/course-lessons/STAT2/9/ppt" and len(stat9["lesson"]["sections"]) == 5,
                  "STAT2 P9 exposes 5-step PPT learning sequence and pptUrl")
            ppt_bytes = request(learner, "/api/course-lessons/STAT2/9/ppt")
            check(ppt_bytes.startswith(b"PK"), "Authorized learner can download lecturer PPTX for STAT2 P9")
            route = "/api/course-lessons/ADS/11"
            detail = request(learner, route)
            lesson = detail["lesson"]
            check(lesson["practice"]["type"] == "quiz" and "datasetUrl" not in lesson,
                  "Quiz lesson returns quiz schema without datasetUrl")
            check(all("answer" not in q and "explanation" not in q for q in lesson["practice"]["questions"]),
                  "Public quiz payload strips answer keys and explanations before submission")

            # Submit all correct answers for ADS/11 (a, b, a)
            payload = {"requestId": "uas-ads11-pass", "answers": {"q1": "a", "q2": "b", "q3": "a"}}
            graded = request(learner, route + "/attempts", payload)["attempt"]
            check(graded["score"] == 3 and graded["maxScore"] == 3 and graded["type"] == "quiz",
                  "Server grades quiz attempt accurately (3/3)")
            replay = request(learner, route + "/attempts", payload)["attempt"]
            check(replay["id"] == graded["id"], "Idempotent retry returns same quiz attempt")
            request(learner, route + "/attempts", {**payload, "answers": {"q1": "b", "q2": "b", "q3": "a"}}, status=400)
            check(len(request(peer, route)["attempts"]) == 1, "Quiz attempt persists for fresh session")

            # Lecturer review + backup/restore round trip
            request(teacher, route + "/approval", {"approved": True, "note": "Materi UAS diperiksa."})
            check(request(learner, route)["review"]["approved"] is True, "Lecturer review works on quiz lesson")
            backup = request(admin, "/api/admin/backup")
            request(admin, "/api/admin/import", backup)
            check(len(request(learner, route)["attempts"]) == 1, "Backup/restore preserves quizAttempts")

            request(admin, "/api/admin/reset-demo", {})
            learner = session(base, "learner")
            check(request(learner, route)["attempts"] == [], "Demo reset clears quizAttempts")

        with sqlite3.connect(database) as db:
            check(db.execute("PRAGMA integrity_check").fetchone() == ("ok",)
                  and db.execute("PRAGMA foreign_key_check").fetchall() == [],
                  "SQLite passes integrity and foreign key checks after quiz attempts")


if __name__ == "__main__":
    validate_json_catalog()
    exercise_quiz_api()
    print("OK: verify-course-lessons-uas.py passed")
