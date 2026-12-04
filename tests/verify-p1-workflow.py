from __future__ import annotations

from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from base64 import b64encode
import math
import runpy
import shutil
import sqlite3
import tempfile


ROOT = Path(__file__).resolve().parents[1]
support = runpy.run_path(str(ROOT / "tests" / "verify-learning-progress-api.py"))
Client = support["CLIENT"]
server = support["server"]
PASSWORD = "PhaseOneTest123!"


def check(condition, name):
    assert condition, name
    print("PASS", name, flush=True)


def request(client, path, body=None, *, method=None, status=200):
    return client.request(path, method or ("GET" if body is None else "POST"), body, expect=status)[1]


def item(rows, value, field="id"):
    return next((row for row in rows if row[field] == value), None)


def overview(client):
    return request(client, "/api/academic/overview")


def lms(client):
    return request(client, "/api/lms/overview")


def session(base, role):
    client = Client(base)
    client.login(f"{role}@academichub.local", f"{role}123")
    return client


def create_user(admin, base, name, role="learner"):
    email = f"p1-{name}@example.test"
    result = request(admin, "/api/admin/users", {
        "name": f"Uji P1 {name}", "email": email, "password": PASSWORD,
        "role": role, "studentId": f"SI-P1-{name}", "employeeId": f"P1-{name}",
    }, status=201)
    client = Client(base)
    client.login(email, PASSWORD)
    return client, result["user"]["id"]


def create_offering(admin, term_id, course, section, lecturer_id="demo-lecturer", capacity=None):
    return request(admin, "/api/academic/offerings", {
        "termId": term_id, "courseId": course, "section": section,
        "status": "open" if lecturer_id else "draft", "lecturerId": lecturer_id,
        "capacity": capacity,
    })["offeringId"]


def create_schedule(admin, class_id, code, seats, day, start, end):
    room = request(admin, "/api/academic/rooms", {"code": code, "name": code, "capacity": seats})["roomId"]
    return request(admin, "/api/academic/schedules", {
        "offeringId": class_id, "roomId": room, "dayOfWeek": day,
        "startTime": start, "endTime": end,
    })


def approve(admin, learner, offering_id):
    pending = request(learner, "/api/academic/registrations", {"offeringId": offering_id})
    assert pending["status"] == "pending", pending
    result = request(admin, f"/api/academic/registrations/{pending['registrationId']}/decision", {
        "decision": "approved", "note": "Kelas sesuai jadwal.",
    })
    assert result["status"] == "approved", result


def create_scale(admin, term):
    request(admin, "/api/academic/grade-scales", {
        "termId": term, "letter": "L", "minScore": 0, "maxScore": 100,
        "gradePoint": 3.0, "isPassing": True,
    })


def require_class_eligibility(offer, can_apply):
    assert offer["eligibility"]["canApply"] is can_apply, offer
    return offer


def test_krs(admin, teacher, clients, ids, db_path):
    alpha, beta, gamma, outsider, other_teacher = clients
    alpha_id, _, _, _, other_id = ids
    today = date.today()
    term = request(admin, "/api/academic/terms", {
        "name": "Semester Uji P1", "academicYear": f"{today.year}/{today.year + 1}",
        "term": "Genap", "semesterLabel": "P1", "program": "Sistem Informasi",
        "status": "active", "startDate": (today - timedelta(days=5)).isoformat(),
        "endDate": (today + timedelta(days=50)).isoformat(),
    })["termId"]
    readiness = item(overview(admin)["termReadiness"], term, "termId")
    initial_checks = {entry["key"]: entry for entry in readiness["checks"]}
    check({"active", "offerings", "lecturer", "timetable", "quota", "sks", "gradeScale"}.issubset(initial_checks),
          "Semester readiness lists dates/status, classes, lecturers, timetable, quota, credits and scale")

    draft = create_offering(admin, term, "ADS", "Draft", lecturer_id=None)
    readiness = item(overview(admin)["termReadiness"], term, "termId")
    issues = {entry["key"]: entry for entry in readiness["checks"]}
    check(draft in issues["lecturer"]["offeringIds"] and draft in issues["timetable"]["offeringIds"],
          "Admin readiness links the draft classes missing a lecturer and timetable before any class is open")
    class_a = create_offering(admin, term, "JWP", "A", capacity=5)
    class_b = create_offering(admin, term, "JWP", "B", capacity=1)
    with sqlite3.connect(db_path) as db:
        # Academic Hub assigns Lecturer Assignments through the legacy state model.
        db.execute("INSERT INTO teaching_assignments(id,lecturer_id,course_id,assigned_at) VALUES(?,?,?,?)",
                   ("p1-instructor-schedule-fixture", other_id, "JK", datetime.now(timezone.utc).isoformat()))
    class_conflict = create_offering(admin, term, "JK", "X", lecturer_id=other_id, capacity=2)
    create_schedule(admin, class_a, "P1-A", 3, 1, "08:00", "10:00")
    create_schedule(admin, class_b, "P1-B", 4, 2, "08:00", "10:00")
    create_schedule(admin, class_conflict, "P1-X", 2, 1, "09:00", "10:00")
    request(admin, f"/api/academic/terms/{term}", {"registrationOpen": True, "maxSks": 12}, method="PUT")
    check("termReadiness" not in overview(alpha) or not overview(alpha)["termReadiness"],
          "Learner receives only the relevant KRS information")

    offering = require_class_eligibility(item(overview(alpha)["offerings"], class_a), True)
    check(offering["effective_capacity"] == 3 and offering["seats_available"] == 3 and offering["has_schedule"],
          "KRS shows the smaller of class and room capacity and an available timetable")
    first = request(alpha, "/api/academic/registrations", {"offeringId": class_a})
    check(first["status"] == "pending", "Learner submits a request from an eligible class")
    require_class_eligibility(item(overview(alpha)["offerings"], class_b), False)
    request(alpha, "/api/academic/registrations", {"offeringId": class_b}, status=400)
    seats = item(overview(beta)["offerings"], class_a)
    check(seats["pending_count"] == 1 and seats["seats_available"] == 2,
          "Pending request reserves a seat and cannot duplicate another class of the same course")
    request(admin, f"/api/academic/registrations/{first['registrationId']}/decision", {
        "decision": "approved", "note": "Kelas sesuai jadwal.",
    })
    decision = item(overview(alpha)["registrations"], first["registrationId"])
    check(decision["status"] == "approved" and decision["decision_note"] == "Kelas sesuai jadwal."
          and item(overview(alpha)["schedules"], class_a, "offering_id") is not None,
          "KRS approval records the note and exposes the class on the learner timetable")
    require_class_eligibility(item(overview(alpha)["offerings"], class_conflict), False)
    result = request(alpha, "/api/academic/registrations", {"offeringId": class_conflict}, status=400)
    check("bentrok" in result["error"].lower(), "Overlapping class is blocked in both availability and registration")

    approve(admin, beta, class_a)
    approve(admin, gamma, class_a)
    approve(admin, outsider, class_b)
    full = require_class_eligibility(item(overview(outsider)["offerings"], class_a), False)
    check(full["approved_count"] == 3 and full["seats_available"] == 0, "Capacity reflects all three approvals")
    create_scale(admin, term)
    credits = item(overview(alpha)["termCredits"], term, "termId")
    check(credits["approvedSks"] > 0 and credits["pendingSks"] == 0 and credits["maxSks"] == 12,
          "Learner semester summary reports approved, pending and maximum credits")

    initial_count = request(teacher, "/api/intelligence/overview")["metrics"]["learners"]
    check(initial_count == 5, "Lecturer counts current class participants and the legacy demo learner")
    with sqlite3.connect(db_path) as db:
        db.execute("INSERT INTO enrollments(id,user_id,course_id,status,enrolled_at) VALUES(?,?,?,?,?)",
                   ("p1-legacy-overlap-fixture", alpha_id, "JWP", "active", datetime.now(timezone.utc).isoformat()))
    with_overlap = request(teacher, "/api/intelligence/overview")["metrics"]["learners"]
    check(with_overlap == initial_count, "Legacy and KRS enrolments do not count the same person twice")
    return term, class_a, class_b


def notification(client, target, kinds):
    return next((note for note in lms(client)["notifications"]
                 if note["targetId"] == target and note["type"] in kinds), None)


def attach_response(learner, class_id, text_content):
    return request(learner, "/api/lms/files", {
        "courseId": "JWP", "offeringId": class_id, "filename": "jawaban.txt",
        "mimeType": "text/plain", "visibility": "submission",
        "dataBase64": b64encode(text_content).decode("ascii"),
    })["file"]["id"]


def test_lms(teacher, clients, class_a, class_b):
    alpha, beta, gamma, outsider, other_teacher = clients
    now = datetime.now(timezone.utc)
    zone = timezone(timedelta(hours=7))
    soon = (now + timedelta(hours=12)).astimezone(zone).isoformat(timespec="minutes")
    old = (now - timedelta(hours=1)).astimezone(zone).isoformat(timespec="minutes")
    base = {
        "courseId": "JWP", "offeringId": class_a, "title": "Laporan implementasi",
        "instructions": "Kumpulkan hasil.", "dueAt": soon, "maxScore": 20,
        "status": "published", "allowLate": False,
    }
    assignment = request(teacher, "/api/lms/assignments", base)["id"]
    other = request(teacher, "/api/lms/assignments", {**base, "offeringId": class_b})["id"]
    draft = request(teacher, "/api/lms/assignments", {**base, "title": "Draf belum terbit", "status": "draft"})["id"]
    data = lms(alpha)
    own = item(data["assignments"], assignment)
    check(own is not None and own["offeringId"] == class_a and own["canSubmit"]
          and item(data["assignments"], other) is None and item(data["assignments"], draft) is None
          and item(lms(outsider)["assignments"], other) is not None,
          "Published assignment is scoped to its class even when another class uses the same title")
    due = datetime.fromisoformat(own["dueAt"].replace("Z", "+00:00"))
    check(due == datetime.fromisoformat(soon), "LMS retains the same instant for a deadline provided at UTC+07:00")
    published = notification(alpha, assignment, {"assignment"})
    check(published is not None and notification(outsider, assignment, {"assignment"}) is None,
          "Assignment publication notifies the right class")
    reminder = notification(alpha, assignment, {"assignment_due"})
    check(reminder and reminder["id"] == notification(alpha, assignment, {"assignment_due"})["id"],
          "A near-deadline reminder appears once across repeated requests")
    request(alpha, f"/api/lms/notifications/{published['id']}/read", {})
    check(bool(notification(alpha, assignment, {"assignment"})["readAt"]),
          "Read state survives a fresh LMS request")
    request(outsider, "/api/lms/submissions", {"assignmentId": assignment, "textContent": "Kelas B"}, status=403)
    check(True, "Same-course learner from the other class cannot submit")
    first_file = attach_response(alpha, class_a, b"Jawaban pertama")
    sub_a = request(alpha, "/api/lms/submissions", {
        "assignmentId": assignment, "textContent": "Versi satu", "fileId": first_file,
    })["submissionId"]
    sub_b = request(beta, "/api/lms/submissions", {"assignmentId": assignment, "textContent": "Nilai nol"})["submissionId"]
    request(teacher, f"/api/lms/assignments/{assignment}", {"dueAt": old}, method="PUT")
    request(alpha, "/api/lms/submissions", {"assignmentId": assignment, "textContent": "Terlambat"}, status=400)
    revision_input = {"reason": "Tambahkan penjelasan uji.", "dueAt": soon}
    request(other_teacher, f"/api/lms/submissions/{sub_a}/request-revision", revision_input, status=403)
    request(teacher, f"/api/lms/submissions/{sub_a}/request-revision", revision_input)
    revision = item(lms(alpha)["submissions"], sub_a)
    check(revision["revisionRequested"] and revision["revisionReason"] == revision_input["reason"]
          and datetime.fromisoformat(revision["revisionDueAt"].replace("Z", "+00:00")) == datetime.fromisoformat(soon),
          "Only the assigned instructor can request a revision with its own deadline and reason")
    check(notification(alpha, assignment, {"assignment_revision", "revision_requested", "revision"}) is not None
          and not any("Tambahkan penjelasan" in note["body"] for note in lms(beta)["notifications"]),
          "Revision notification reaches its learner and keeps feedback private")
    second_file = attach_response(alpha, class_a, b"Jawaban kedua")
    result = request(alpha, "/api/lms/submissions", {
        "assignmentId": assignment, "textContent": "Versi dua", "fileId": second_file,
    })
    check(result["submissionId"] == sub_a, "Revision reuses the submission ID and can meet its own deadline")
    revised = item(lms(teacher)["submissions"], sub_a)
    history = sorted(revised["history"], key=lambda row: row["version"])
    check(not revised["revisionRequested"] and revised["textContent"] == "Versi dua"
          and history[0]["textContent"] == "Versi satu" and len(history) >= 2
          and history[-1]["textContent"] == "Versi dua",
          "Teacher sees an immutable first and second submission version")
    check(revised["revisionHistory"][0]["resolvedAt"] and
          revised["revisionHistory"][0]["reason"] == revision_input["reason"],
          "Completed revision request remains in the submission history")
    check(history[0]["fileId"] == first_file and history[-1]["fileId"] == second_file and
          request(teacher, f"/api/lms/files/{first_file}") == b"Jawaban pertama",
          "Instructor can download the original attachment even after the student replaces it")
    request(outsider, f"/api/lms/files/{first_file}", status=403)
    request(teacher, f"/api/lms/submissions/{sub_a}/grade", {"score": 16, "feedback": "Penjelasan sudah tepat."})
    request(teacher, f"/api/lms/submissions/{sub_b}/grade", {"score": 0, "feedback": "Perlu latihan ulang."})
    check(item(lms(alpha)["submissions"], sub_a)["score"] == 16
          and item(lms(beta)["submissions"], sub_b)["score"] == 0
          and item(lms(gamma)["submissions"], sub_a) is None,
          "LMS retains valid zero, graded score and own submission visibility")
    check(notification(alpha, assignment, {"assignment_grade"}) is not None,
          "Graded assignment notification links back to the same task")

    question = request(teacher, "/api/lms/questions", {
        "courseId": "JWP", "prompt": "Pilih A.", "questionType": "single_choice",
        "options": [{"id": "A", "text": "A"}, {"id": "B", "text": "B"}],
        "answerKey": "A", "points": 2,
    })["id"]
    quiz = request(teacher, "/api/lms/quizzes", {
        "courseId": "JWP", "offeringId": class_a, "title": "Kuis praktik",
        "status": "published", "dueAt": soon, "questionIds": [question], "attemptsAllowed": 2,
    })["id"]
    request(outsider, f"/api/lms/quizzes/{quiz}/attempts", {}, status=403)
    check(item(lms(outsider)["quizzes"], quiz) is None, "Scoped quiz is hidden and cannot be started from another section")
    for answer in ("A", "B"):
        attempt = request(alpha, f"/api/lms/quizzes/{quiz}/attempts", {})["attemptId"]
        grade = request(alpha, f"/api/lms/attempts/{attempt}/submit", {"answers": {question: answer}})
        assert grade["status"] == "graded", grade
    return assignment, other, quiz


def test_grades(admin, teacher, clients, ids, term, class_a, class_b, sources):
    alpha, beta, gamma, outsider, other_teacher = clients
    alpha_id, beta_id, gamma_id, outsider_id, _ = ids
    assignment, other, quiz = sources
    public_path = f"/api/academic/grade-publication/{class_a}"
    request(other_teacher, public_path, status=403)
    _, ready_or_error = teacher.request(public_path, expect=200)
    check(ready_or_error["weightTotal"] == 0, "Publication readiness reports missing weights before components exist")

    def component(name, weight, maximum):
        return request(teacher, "/api/academic/grade-components", {
            "offeringId": class_a, "name": name, "weight": weight, "maxScore": maximum,
        })["componentId"]

    task_component = component("Tugas", 50, 100)
    quiz_component = component("Kuis", 50, 10)
    options_path = f"/api/academic/grade-transfer-options/{class_a}"
    options = request(teacher, options_path)["sources"]
    check(item(options, assignment)["type"] == "assignment" and item(options, quiz)["type"] == "quiz"
          and item(options, other) is None,
          "Transfer picker shows only published sources available for the specified class")
    request(outsider, options_path, status=403)
    request(other_teacher, options_path, status=403)
    preview_path = "/api/academic/grade-transfer/preview"
    apply_path = "/api/academic/grade-transfer/apply"
    selection = {"offeringId": class_a, "termId": term, "componentId": task_component,
                 "sourceType": "assignment", "sourceId": assignment}
    for invalid in ({"offeringId": class_b}, {"sourceId": other}, {"termId": "unknown-term"}):
        code, _ = teacher.request(preview_path, "POST", {**selection, **invalid})
        check(code in {400, 403, 404, 409}, "Invalid class or semester selection is rejected")
    first = request(teacher, preview_path, selection)
    rows = {row["learnerId"]: row for row in first["rows"]}
    check(set(rows) == {alpha_id, beta_id, gamma_id}, "Preview roster includes only approved members of the chosen class")
    eighty, zero, missing = rows[alpha_id], rows[beta_id], rows[gamma_id]
    check(eighty["sourceScore"] == 16 and eighty["sourceMax"] == 20
          and eighty["proposedScore"] == 80 and eighty["contribution"] == 40
          and zero["proposedScore"] == 0 and zero["status"] == "ready"
          and missing["sourceScore"] is None and missing["status"] == "missing",
          "Preview normalizes 16/20 to 80, applies 50% weight, and distinguishes zero from missing")
    request(teacher, "/api/academic/grade-entries", {
        "componentId": task_component, "learnerId": alpha_id, "score": 33, "feedback": "Edit sejak pratinjau.",
    })
    request(teacher, apply_path, {**selection, "previewToken": first["previewToken"]}, status=409)
    check(True, "A manual score edit invalidates the original preview")
    second = request(teacher, preview_path, selection)
    check(item(second["rows"], alpha_id, "learnerId")["oldScore"] == 33,
          "A fresh preview shows the manually edited score")
    confirm = {**selection, "previewToken": second["previewToken"]}
    applied = request(teacher, apply_path, confirm)
    replay = request(teacher, apply_path, confirm)
    check(applied["applied"] == 2 and replay["replayed"] and replay["applied"] in {0, 2},
          "Transfer applies once, skips missing scores, and acknowledges an idempotent replay")
    entries = [row for row in overview(teacher)["gradeEntries"] if row["component_id"] == task_component]
    check(len(entries) == 2 and item(entries, alpha_id, "learner_id")["score"] == 80
          and item(entries, beta_id, "learner_id")["score"] == 0,
          "Book contains only two unique transferred entries with their proper scores")

    quiz_selection = {**selection, "componentId": quiz_component, "sourceType": "quiz", "sourceId": quiz}
    quiz_preview = request(teacher, preview_path, quiz_selection)
    quiz_row = item(quiz_preview["rows"], alpha_id, "learnerId")
    check(quiz_row["sourceScore"] == 2 and quiz_row["proposedScore"] == 10,
          "Quiz transfer selects the best completed attempt and normalizes to the component maximum")
    request(teacher, apply_path, {**quiz_selection, "previewToken": quiz_preview["previewToken"]})
    learner_path = "/api/academic/my-grade-details"
    before = item(request(alpha, learner_path)["offerings"], class_a, "offeringId")
    check(before["status"] == "pending" and all(row["score"] is None for row in before["components"]),
          "Learner sees unpublished component structure without unreleased grades")

    readiness = request(teacher, public_path)
    check(readiness["weightTotal"] == 100 and readiness["scaleReady"] and readiness["counts"]["ready"] == 1
          and readiness["counts"]["incomplete"] == 2,
          "Publication readiness identifies the configured scale, one ready learner and two incomplete learners")
    result = request(teacher, "/api/academic/finalize-grades", {"offeringId": class_a})
    check(result["published"] == 1 and len(result["incomplete"]) == 2,
          "Publication only releases complete learner grades")
    details = item(request(alpha, learner_path)["offerings"], class_a, "offeringId")
    task_detail = item(details["components"], task_component)
    check(details["status"] == "published" and math.isclose(task_detail["contribution"], 40)
          and task_detail["score"] == 80 and task_detail["feedback"] == "Penjelasan sudah tepat."
          and task_detail["sourceTitle"] == "Laporan implementasi"
          and item(request(outsider, learner_path)["offerings"], class_a, "offeringId") is None,
          "Published learner grade shows only own score, source, feedback and contribution")
    assert outsider_id not in {row["learnerId"] for row in readiness["rows"]}
    locked = request(teacher, preview_path, selection)
    check(item(locked["rows"], alpha_id, "learnerId")["status"] == "locked",
          "Published entry is locked against an LMS re-transfer")
    final_id = item(overview(alpha)["finalGrades"], class_a, "offering_id")["id"]
    request(teacher, f"/api/academic/final-grades/{final_id}/reopen", {}, status=403)
    request(admin, f"/api/academic/final-grades/{final_id}/reopen", {"reason": "Periksa skor praktikum."})
    reopened = item(request(alpha, learner_path)["offerings"], class_a, "offeringId")
    check(reopened["status"] == "pending" and all(row["score"] is None for row in reopened["components"]),
          "Administrator reopens a grade for correction and the learner no longer sees the draft score")
    reopened_record = item(request(teacher, public_path)["rows"], alpha_id, "learnerId")
    check(reopened_record["reopenReason"] == "Periksa skor praktikum." and reopened_record["reopenedAt"],
          "Teacher can trace when and why the published score was reopened")


def test_restore(admin, teacher, class_a, assignment):
    backup = request(admin, "/api/admin/backup")
    check(len(backup["academicManagement"]["grade_transfer_mappings"]) == 2 and
          any(row.get("offering_id") == class_a for row in backup["lms"]["lms_assignments"]) and
          len(backup["lms"]["lms_submission_versions"]) == 3,
          "Backup contains transfer mappings, scoped assignments and all immutable submission versions")
    for _ in range(2):
        request(admin, "/api/admin/import", backup)
    task = item(lms(teacher)["assignments"], assignment)
    options = request(teacher, f"/api/academic/grade-transfer-options/{class_a}")
    check(task["offeringId"] == class_a and len(options["mappings"]) == 2 and
          any(len(sub["history"]) == 2 for sub in lms(teacher)["submissions"] if sub["assignmentId"] == assignment),
          "Repeated restore preserves class scope, score-transfer mapping and the submission history")


def main():
    with tempfile.TemporaryDirectory(prefix="academic-hub-p1-") as scratch:
        database = Path(scratch) / "p1.sqlite3"
        shutil.copyfile(ROOT / "data" / "academic_hub.sqlite3", database)
        with server(database) as base:
            admin = session(base, "admin")
            teacher = session(base, "lecturer")
            accounts = [create_user(admin, base, name) for name in ("alpha", "beta", "gamma", "other")]
            accounts.append(create_user(admin, base, "lecturer", "lecturer"))
            clients, ids = zip(*accounts)
            term, class_a, class_b = test_krs(admin, teacher, clients, ids, database)
            sources = test_lms(teacher, clients, class_a, class_b)
            test_grades(admin, teacher, clients, ids, term, class_a, class_b, sources)
            test_restore(admin, teacher, class_a, sources[0])
        with sqlite3.connect(database) as db:
            check(db.execute("PRAGMA integrity_check").fetchone()[0] == "ok"
                  and not db.execute("PRAGMA foreign_key_check").fetchone(),
                  "Upgraded v0.9.16 database passes integrity and foreign-key checks")
    print("P1 workflow verification passed.", flush=True)


if __name__ == "__main__":
    main()
