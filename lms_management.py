from __future__ import annotations

import base64
import binascii
import hashlib
import json
import math
import re
import secrets
import sqlite3
import uuid
from datetime import date, datetime, time, timedelta, timezone
from pathlib import Path
from typing import Any

MAX_FILE_BYTES = 4 * 1024 * 1024
CAMPUS_TIMEZONE = timezone(timedelta(hours=7), "WIB")
LMS_TABLES = (
    "lms_files", "lms_materials", "lms_assignments", "lms_submissions",
    "lms_submission_versions", "lms_submission_revisions", "lms_questions", "lms_quizzes",
    "lms_quiz_questions", "lms_quiz_attempts", "lms_quiz_answers", "lms_discussions",
    "lms_discussion_posts", "lms_notifications", "lms_resource_bookmarks",
)
ALLOWED_FILES = {
    ".pdf": "application/pdf",
    ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ".txt": "text/plain",
    ".csv": "text/csv",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
}


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")

def _moment(value: str, *, end_of_day: bool = True) -> datetime | None:
    if not value:
        return None
    try:
        if re.fullmatch(r"\d{4}-\d{2}-\d{2}", value):
            clock = time.max if end_of_day else time.min
            return datetime.combine(date.fromisoformat(value), clock, CAMPUS_TIMEZONE)
        result = datetime.fromisoformat(value.replace("Z", "+00:00"))
        return result if result.tzinfo else result.replace(tzinfo=CAMPUS_TIMEZONE)
    except (ValueError, OverflowError):
        return None


def _deadline(value: Any, label: str, *, end_of_day: bool = True, strict: bool = True) -> str:
    value = clean(value, label, 40)
    moment = _moment(value, end_of_day=end_of_day)
    if strict and value and moment is None:
        raise ValueError(f"{label} harus berupa tanggal atau waktu yang valid.")
    return moment.astimezone(timezone.utc).isoformat().replace("+00:00", "Z") if moment else ""


def new_id(prefix: str) -> str:
    return f"{prefix}-{uuid.uuid4().hex[:20]}"


def jdump(value: Any) -> str:
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"), sort_keys=True)


def jload(value: str | None, default: Any = None) -> Any:
    try:
        return json.loads(value) if value else default
    except (TypeError, json.JSONDecodeError):
        return default


def clean(value: Any, label: str, limit: int, required: bool = False) -> str:
    result = str(value or "").strip()
    if required and not result:
        raise ValueError(f"{label} wajib diisi.")
    if len(result) > limit:
        raise ValueError(f"{label} maksimal {limit} karakter.")
    return result


def require_role(user: dict[str, Any], *roles: str) -> None:
    if user.get("role") not in roles:
        raise PermissionError("Role Anda tidak memiliki izin untuk tindakan ini.")


def course_exists(con: sqlite3.Connection, course_id: str) -> bool:
    return con.execute("SELECT 1 FROM courses WHERE id=?", (course_id,)).fetchone() is not None


def can_access_course(con: sqlite3.Connection, user: dict[str, Any], course_id: str) -> bool:
    if user["role"] == "admin":
        return course_exists(con, course_id)
    if user["role"] == "lecturer":
        return bool(con.execute("""SELECT 1 FROM teaching_assignments WHERE lecturer_id=? AND course_id=?
            UNION SELECT 1 FROM course_offerings WHERE lecturer_id=? AND course_id=? LIMIT 1""",
            (user["id"], course_id, user["id"], course_id)).fetchone())
    if user["role"] == "learner":
        return bool(con.execute("""SELECT 1 FROM enrollments WHERE user_id=? AND course_id=? AND status='active'
            UNION SELECT 1 FROM academic_enrollments WHERE learner_id=? AND course_id=? AND status='active' LIMIT 1""",
            (user["id"], course_id, user["id"], course_id)).fetchone())
    return False


def require_course(con: sqlite3.Connection, user: dict[str, Any], course_id: str) -> None:
    if not course_exists(con, course_id):
        raise ValueError("Mata kuliah tidak ditemukan.")
    if not can_access_course(con, user, course_id):
        raise PermissionError("Anda tidak memiliki akses ke mata kuliah ini.")


def _offering_ids(con: sqlite3.Connection, user: dict[str, Any]) -> set[str]:
    if user["role"] == "learner":
        rows = con.execute("SELECT offering_id FROM academic_enrollments WHERE learner_id=? AND status='active'", (user["id"],))
        return {r[0] for r in rows}
    rows = con.execute("SELECT id FROM course_offerings WHERE lecturer_id=?", (user["id"],))
    return {r[0] for r in rows}


def _scope_allowed(user: dict, row: sqlite3.Row, scoped: set[str], courses: set[str]) -> bool:
    if user["role"] == "admin":
        return True
    if row["course_id"] not in courses:
        return False
    if row["offering_id"]:
        return row["offering_id"] in scoped
    return user["role"] == "learner" or row["lecturer_id"] == user["id"]


def _require_content_scope(con: sqlite3.Connection, user: dict, row: sqlite3.Row) -> None:
    require_course(con, user, row["course_id"])
    if not _scope_allowed(user, row, _offering_ids(con, user), {row["course_id"]}):
        raise PermissionError("Anda tidak memiliki akses ke kelas atau aktivitas ini.")


def _validated_offering(con: sqlite3.Connection, user: dict, course_id: str, value: Any) -> str | None:
    offering_id = clean(value, "Kelas", 120)
    if not offering_id:
        return None
    row = con.execute("SELECT course_id,lecturer_id FROM course_offerings WHERE id=?", (offering_id,)).fetchone()
    if not row or row["course_id"] != course_id:
        raise ValueError("Kelas tidak sesuai dengan mata kuliah.")
    if user["role"] != "admin" and offering_id not in _offering_ids(con, user):
        raise PermissionError("Anda tidak memiliki akses ke kelas ini.")
    return offering_id


def audit(con: sqlite3.Connection, user: dict[str, Any], action: str, entity: str, detail: str) -> None:
    con.execute("INSERT INTO audit_events(id,at,actor_id,actor,role,action,entity,detail) VALUES(?,?,?,?,?,?,?,?)",
                (new_id("audit"), now_iso(), user["id"], user["name"], user["role"], action, entity, detail[:1000]))


def lms_init(con: sqlite3.Connection) -> None:
    con.executescript("""
    CREATE TABLE IF NOT EXISTS lms_files (
      id TEXT PRIMARY KEY, uploader_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      course_id TEXT REFERENCES courses(id) ON DELETE CASCADE, original_name TEXT NOT NULL,
      stored_name TEXT NOT NULL UNIQUE, mime_type TEXT NOT NULL, size_bytes INTEGER NOT NULL,
      sha256 TEXT NOT NULL, visibility TEXT NOT NULL DEFAULT 'course' CHECK(visibility IN ('course','private','submission')),
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_lms_files_course ON lms_files(course_id,created_at DESC);
    CREATE TABLE IF NOT EXISTS lms_materials (
      id TEXT PRIMARY KEY, course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      lecturer_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '', week_label TEXT NOT NULL DEFAULT '', file_id TEXT REFERENCES lms_files(id) ON DELETE SET NULL,
      external_url TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published')),
      created_at TEXT NOT NULL, updated_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_lms_material_course ON lms_materials(course_id,status,created_at DESC);
    CREATE TABLE IF NOT EXISTS lms_assignments (
      id TEXT PRIMARY KEY, course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      lecturer_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, title TEXT NOT NULL,
      instructions TEXT NOT NULL DEFAULT '', due_at TEXT NOT NULL DEFAULT '', max_score REAL NOT NULL DEFAULT 100,
      attachment_file_id TEXT REFERENCES lms_files(id) ON DELETE SET NULL,
      status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published','closed')),
      allow_late INTEGER NOT NULL DEFAULT 0 CHECK(allow_late IN (0,1)), created_at TEXT NOT NULL, updated_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_lms_assignment_course ON lms_assignments(course_id,status,due_at);
    CREATE INDEX IF NOT EXISTS idx_lms_assignment_attachment ON lms_assignments(attachment_file_id);
    CREATE TABLE IF NOT EXISTS lms_submissions (
      id TEXT PRIMARY KEY, assignment_id TEXT NOT NULL REFERENCES lms_assignments(id) ON DELETE CASCADE,
      learner_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, text_content TEXT NOT NULL DEFAULT '',
      file_id TEXT REFERENCES lms_files(id) ON DELETE SET NULL, status TEXT NOT NULL DEFAULT 'submitted' CHECK(status IN ('submitted','resubmitted','graded')),
      submitted_at TEXT NOT NULL, updated_at TEXT NOT NULL, score REAL, feedback TEXT NOT NULL DEFAULT '',
      graded_by TEXT REFERENCES users(id) ON DELETE SET NULL, graded_at TEXT NOT NULL DEFAULT '',
      UNIQUE(assignment_id,learner_id)
    );
    CREATE INDEX IF NOT EXISTS idx_lms_submission_learner ON lms_submissions(learner_id,submitted_at DESC);
    CREATE TABLE IF NOT EXISTS lms_questions (
      id TEXT PRIMARY KEY, course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      lecturer_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, prompt TEXT NOT NULL,
      question_type TEXT NOT NULL CHECK(question_type IN ('single_choice','true_false','short_answer')),
      options_json TEXT NOT NULL DEFAULT '[]', answer_key_json TEXT NOT NULL,
      explanation TEXT NOT NULL DEFAULT '', points REAL NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL, updated_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_lms_questions_course ON lms_questions(course_id,lecturer_id);
    CREATE TABLE IF NOT EXISTS lms_quizzes (
      id TEXT PRIMARY KEY, course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      lecturer_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, title TEXT NOT NULL,
      instructions TEXT NOT NULL DEFAULT '', duration_minutes INTEGER NOT NULL DEFAULT 20,
      available_from TEXT NOT NULL DEFAULT '', due_at TEXT NOT NULL DEFAULT '', attempts_allowed INTEGER NOT NULL DEFAULT 1,
      shuffle_questions INTEGER NOT NULL DEFAULT 0 CHECK(shuffle_questions IN (0,1)),
      status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published','closed')),
      created_at TEXT NOT NULL, updated_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_lms_quiz_course ON lms_quizzes(course_id,status,due_at);
    CREATE TABLE IF NOT EXISTS lms_quiz_questions (
      quiz_id TEXT NOT NULL REFERENCES lms_quizzes(id) ON DELETE CASCADE,
      question_id TEXT NOT NULL REFERENCES lms_questions(id) ON DELETE RESTRICT,
      position INTEGER NOT NULL DEFAULT 0, points REAL NOT NULL DEFAULT 1,
      PRIMARY KEY(quiz_id,question_id)
    );
    CREATE TABLE IF NOT EXISTS lms_quiz_attempts (
      id TEXT PRIMARY KEY, quiz_id TEXT NOT NULL REFERENCES lms_quizzes(id) ON DELETE CASCADE,
      learner_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, attempt_no INTEGER NOT NULL,
      started_at TEXT NOT NULL, submitted_at TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'in_progress' CHECK(status IN ('in_progress','needs_review','graded','expired')),
      score REAL, max_score REAL NOT NULL, auto_score REAL NOT NULL DEFAULT 0, manual_score REAL NOT NULL DEFAULT 0,
      UNIQUE(quiz_id,learner_id,attempt_no)
    );
    CREATE INDEX IF NOT EXISTS idx_lms_attempt_learner ON lms_quiz_attempts(learner_id,started_at DESC);
    CREATE TABLE IF NOT EXISTS lms_quiz_answers (
      attempt_id TEXT NOT NULL REFERENCES lms_quiz_attempts(id) ON DELETE CASCADE,
      question_id TEXT NOT NULL REFERENCES lms_questions(id) ON DELETE RESTRICT,
      answer_json TEXT NOT NULL DEFAULT 'null', is_correct INTEGER, awarded_points REAL,
      feedback TEXT NOT NULL DEFAULT '', graded_by TEXT REFERENCES users(id) ON DELETE SET NULL,
      PRIMARY KEY(attempt_id,question_id)
    );
    CREATE TABLE IF NOT EXISTS lms_discussions (
      id TEXT PRIMARY KEY, course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      author_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, title TEXT NOT NULL,
      body TEXT NOT NULL, is_pinned INTEGER NOT NULL DEFAULT 0 CHECK(is_pinned IN (0,1)),
      is_locked INTEGER NOT NULL DEFAULT 0 CHECK(is_locked IN (0,1)), created_at TEXT NOT NULL, updated_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_lms_discussion_course ON lms_discussions(course_id,is_pinned,updated_at DESC);
    CREATE TABLE IF NOT EXISTS lms_discussion_posts (
      id TEXT PRIMARY KEY, discussion_id TEXT NOT NULL REFERENCES lms_discussions(id) ON DELETE CASCADE,
      author_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, body TEXT NOT NULL,
      parent_id TEXT REFERENCES lms_discussion_posts(id) ON DELETE SET NULL, created_at TEXT NOT NULL, edited_at TEXT NOT NULL DEFAULT ''
    );
    CREATE INDEX IF NOT EXISTS idx_lms_posts_discussion ON lms_discussion_posts(discussion_id,created_at);
    CREATE TABLE IF NOT EXISTS lms_notifications (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      notification_type TEXT NOT NULL, title TEXT NOT NULL, body TEXT NOT NULL,
      target_page TEXT NOT NULL DEFAULT 'lms-notifications', target_id TEXT NOT NULL DEFAULT '',
      read_at TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_lms_notifications_user ON lms_notifications(user_id,created_at DESC);
    CREATE TABLE IF NOT EXISTS lms_resource_bookmarks (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      material_id TEXT NOT NULL REFERENCES lms_materials(id) ON DELETE CASCADE, created_at TEXT NOT NULL,
      UNIQUE(user_id,material_id)
    );
    CREATE TABLE IF NOT EXISTS lms_submission_versions (
      submission_id TEXT NOT NULL REFERENCES lms_submissions(id) ON DELETE CASCADE,
      version INTEGER NOT NULL, text_content TEXT NOT NULL,
      file_id TEXT REFERENCES lms_files(id) ON DELETE SET NULL,
      status TEXT NOT NULL, submitted_at TEXT NOT NULL,
      score REAL, feedback TEXT NOT NULL DEFAULT '', graded_at TEXT NOT NULL DEFAULT '',
      PRIMARY KEY(submission_id,version)
    );
    CREATE TABLE IF NOT EXISTS lms_submission_revisions (
      id TEXT PRIMARY KEY, submission_id TEXT NOT NULL REFERENCES lms_submissions(id) ON DELETE CASCADE,
      reason TEXT NOT NULL, due_at TEXT NOT NULL,
      requested_by TEXT REFERENCES users(id) ON DELETE SET NULL,
      requested_at TEXT NOT NULL, resolved_at TEXT NOT NULL DEFAULT ''
    );
    CREATE INDEX IF NOT EXISTS idx_lms_version_file ON lms_submission_versions(file_id);
    CREATE UNIQUE INDEX IF NOT EXISTS idx_lms_revision_open ON lms_submission_revisions(submission_id) WHERE resolved_at='';
    """)
    for table in ("lms_files", "lms_assignments", "lms_quizzes"):
        if "offering_id" not in {row[1] for row in con.execute(f"PRAGMA table_info({table})")}:
            con.execute(f"ALTER TABLE {table} ADD COLUMN offering_id TEXT")
        con.execute(f"CREATE INDEX IF NOT EXISTS idx_{table}_offering ON {table}(offering_id)")
    if "dedup_key" not in {row[1] for row in con.execute("PRAGMA table_info(lms_notifications)")}:
        con.execute("ALTER TABLE lms_notifications ADD COLUMN dedup_key TEXT")
    con.execute("CREATE UNIQUE INDEX IF NOT EXISTS idx_lms_notice_dedup ON lms_notifications(user_id,dedup_key)")
    _backfill_submissions(con)
    con.execute("INSERT OR REPLACE INTO app_meta(key,value) VALUES('lms_schema_version','2')")


def _backfill_submissions(con: sqlite3.Connection) -> None:
    con.execute("""INSERT OR IGNORE INTO lms_submission_versions
        (submission_id,version,text_content,file_id,status,submitted_at,score,feedback,graded_at)
        SELECT id,1,text_content,file_id,status,submitted_at,score,feedback,graded_at FROM lms_submissions""")


def _enrolled_users(con: sqlite3.Connection, course_id: str, offering_id: str | None = None) -> list[str]:
    if offering_id:
        rows = con.execute("SELECT learner_id AS id FROM academic_enrollments WHERE course_id=? AND offering_id=? AND status='active'",
                           (course_id, offering_id))
    else:
        rows = con.execute("""SELECT user_id AS id FROM enrollments WHERE course_id=? AND status='active'
            UNION SELECT learner_id AS id FROM academic_enrollments WHERE course_id=? AND status='active'""", (course_id, course_id))
    return [r["id"] for r in rows]


def _notify(con: sqlite3.Connection, user_id: str, kind: str, title: str, body: str, target_page: str = "lms-notifications", target_id: str = "", *, dedup_key: str | None = None) -> None:
    con.execute("""INSERT INTO lms_notifications(id,user_id,notification_type,title,body,target_page,target_id,created_at,dedup_key)
        VALUES(?,?,?,?,?,?,?,?,?) ON CONFLICT(user_id,dedup_key) DO NOTHING""",
        (new_id("ntf"), user_id, kind, title[:160], body[:1000], target_page, target_id, now_iso(), dedup_key))


def _notify_course_lecturers(con: sqlite3.Connection, course_id: str, exclude_user: str, kind: str, title: str, body: str, target_page: str, target_id: str) -> None:
    lecturer_ids = {r["lecturer_id"] for r in con.execute("SELECT lecturer_id FROM teaching_assignments WHERE course_id=? UNION SELECT lecturer_id FROM course_offerings WHERE course_id=? AND lecturer_id IS NOT NULL", (course_id, course_id))}
    for lecturer_id in lecturer_ids:
        if lecturer_id != exclude_user:
            _notify(con, lecturer_id, kind, title, body, target_page, target_id)


def _notify_course(con: sqlite3.Connection, course_id: str, exclude_user: str, kind: str, title: str, body: str, target_page: str, target_id: str, offering_id: str | None = None) -> None:
    for learner_id in _enrolled_users(con, course_id, offering_id):
        if learner_id != exclude_user:
            _notify(con, learner_id, kind, title, body, target_page, target_id)
    if offering_id:
        lecturer = con.execute("SELECT lecturer_id FROM course_offerings WHERE id=?", (offering_id,)).fetchone()
        if lecturer and lecturer[0] and lecturer[0] != exclude_user:
            _notify(con, lecturer[0], kind, title, body, target_page, target_id)
        return
    lecturer_ids = {r["lecturer_id"] for r in con.execute("SELECT lecturer_id FROM teaching_assignments WHERE course_id=? UNION SELECT lecturer_id FROM course_offerings WHERE course_id=? AND lecturer_id IS NOT NULL", (course_id, course_id))}
    for lecturer_id in lecturer_ids:
        if lecturer_id != exclude_user:
            _notify(con, lecturer_id, kind, title, body, target_page, target_id)


def _notify_responsible_lecturers(con: sqlite3.Connection, task: sqlite3.Row, learner_id: str, kind: str, title: str, body: str, target_page: str, target_id: str) -> None:
    if task["offering_id"]:
        lecturer = con.execute("SELECT lecturer_id FROM course_offerings WHERE id=?", (task["offering_id"],)).fetchone()
        if lecturer and lecturer[0]:
            _notify(con, lecturer[0], kind, title, body, target_page, target_id)
        return
    _notify_course_lecturers(con, task["course_id"], learner_id, kind, title, body, target_page, target_id)


def _file_row(con: sqlite3.Connection, file_id: str, user: dict[str, Any], course_id: str | None = None):
    row = con.execute("SELECT * FROM lms_files WHERE id=?", (file_id,)).fetchone()
    if not row:
        raise ValueError("File tidak ditemukan.")
    if course_id and row["course_id"] != course_id:
        raise ValueError("File tidak sesuai dengan mata kuliah.")
    if row["course_id"] and not can_access_course(con, user, row["course_id"]):
        raise PermissionError("Anda tidak memiliki akses ke file ini.")
    if user["role"] == "admin":
        return row
    scoped = _offering_ids(con, user)
    if row["offering_id"] and row["offering_id"] not in scoped:
        raise PermissionError("Anda tidak memiliki akses ke lampiran kelas ini.")
    if row["visibility"] in {"private", "submission"} and row["uploader_id"] != user["id"]:
        submissions = con.execute("""SELECT a.course_id,a.lecturer_id,a.offering_id
            FROM lms_submissions s JOIN lms_assignments a ON a.id=s.assignment_id
            WHERE s.file_id=? OR EXISTS(
                SELECT 1 FROM lms_submission_versions v WHERE v.submission_id=s.id AND v.file_id=?)""", (file_id, file_id))
        courses = {row["course_id"]}
        if user["role"] != "lecturer" or not any(_scope_allowed(user, item, scoped, courses) for item in submissions):
            raise PermissionError("Anda tidak memiliki akses ke lampiran pengumpulan ini.")
    if row["visibility"] == "course" and row["uploader_id"] != user["id"]:
        refs = list(con.execute("SELECT offering_id,course_id,lecturer_id,status FROM lms_assignments WHERE attachment_file_id=?", (file_id,)))
        if (refs or row["offering_id"]) and not any(
            _scope_allowed(user, item, scoped, {row["course_id"]}) and (user["role"] != "learner" or item["status"] in {"published", "closed"})
            for item in refs
        ) and not con.execute("SELECT 1 FROM lms_materials WHERE file_id=? AND status='published'", (file_id,)).fetchone():
            raise PermissionError("Anda tidak memiliki akses ke lampiran tugas ini.")
    return row


def _file_meta(row: sqlite3.Row) -> dict[str, Any]:
    return {"id": row["id"], "courseId": row["course_id"], "offeringId": row["offering_id"], "originalName": row["original_name"],
            "mimeType": row["mime_type"], "sizeBytes": row["size_bytes"], "visibility": row["visibility"], "createdAt": row["created_at"]}


def _question_for_learner(row: sqlite3.Row) -> dict[str, Any]:
    return {"id": row["id"], "courseId": row["course_id"], "prompt": row["prompt"], "questionType": row["question_type"],
            "options": jload(row["options_json"], []), "points": row["points"]}


def _course_rows(con: sqlite3.Connection, user: dict[str, Any]) -> list[dict[str, Any]]:
    rows = con.execute("SELECT id,code,name,sks,payload_json FROM courses ORDER BY name").fetchall()
    return [{"id": r["id"], "code": r["code"], "name": r["name"], "sks": r["sks"]}
            for r in rows if can_access_course(con, user, r["id"])]


def _attempt_end(started: datetime, duration: int, due_at: str) -> datetime:
    timer_end = started + timedelta(minutes=duration)
    deadline = _moment(due_at)
    return min(timer_end, deadline) if deadline else timer_end


def _open_revision(con: sqlite3.Connection, submission_id: str) -> sqlite3.Row | None:
    return con.execute("SELECT * FROM lms_submission_revisions WHERE submission_id=? AND resolved_at=''", (submission_id,)).fetchone()


def _submission_payload(con: sqlite3.Connection, row: sqlite3.Row, user: dict) -> dict:
    requests = con.execute("""SELECT * FROM lms_submission_revisions
        WHERE submission_id=? ORDER BY requested_at DESC,rowid DESC""", (row["id"],)).fetchall()
    active = next((item for item in requests if not item["resolved_at"]), None)
    history = con.execute("""SELECT version,text_content,file_id,status,submitted_at,score,feedback,graded_at
        FROM lms_submission_versions WHERE submission_id=? ORDER BY version DESC""", (row["id"],))
    return {
        "id": row["id"], "assignmentId": row["assignment_id"], "assignmentTitle": row["assignment_title"],
        "courseId": row["course_id"], "offeringId": row["offering_id"], "learnerId": row["learner_id"],
        "learnerName": row["learner_name"] if "learner_name" in row.keys() else user["name"],
        "textContent": row["text_content"], "fileId": row["file_id"], "status": row["status"],
        "submittedAt": row["submitted_at"], "score": row["score"], "feedback": row["feedback"], "gradedAt": row["graded_at"],
        "revisionRequested": active is not None, "revisionReason": active["reason"] if active else "",
        "revisionDueAt": active["due_at"] if active else "", "revisionRequestedAt": active["requested_at"] if active else "",
        "history": [
            {"version": v["version"], "textContent": v["text_content"], "fileId": v["file_id"], "status": v["status"],
             "submittedAt": v["submitted_at"], "score": v["score"], "feedback": v["feedback"], "gradedAt": v["graded_at"]}
            for v in history
        ],
        "revisionHistory": [
            {"id": item["id"], "reason": item["reason"], "dueAt": item["due_at"],
             "requestedAt": item["requested_at"], "resolvedAt": item["resolved_at"]}
            for item in requests
        ],
    }


def _assignment_payload(row: sqlite3.Row, now: datetime, submission: dict | None = None) -> dict:
    due = _deadline(row["due_at"], "Tenggat", strict=False)
    revision_open = bool(submission and submission["revisionRequested"])
    current_due = submission["revisionDueAt"] if revision_open else due
    deadline = _moment(current_due)
    overdue = bool(deadline and now > deadline)
    if revision_open:
        status = "revision_requested"
    elif submission:
        status = "graded" if submission["status"] == "graded" else "submitted"
    else:
        status = "not_submitted"
    can_submit = row["status"] == "published" and status != "graded" and (not overdue or (not revision_open and bool(row["allow_late"])))
    return {
        "id": row["id"], "courseId": row["course_id"], "offeringId": row["offering_id"], "lecturerId": row["lecturer_id"],
        "title": row["title"], "instructions": row["instructions"], "dueAt": due, "effectiveDueAt": current_due,
        "dueState": ("overdue" if overdue else "upcoming") if deadline else "none", "canSubmit": can_submit,
        "learnerStatus": status, "maxScore": row["max_score"], "attachmentFileId": row["attachment_file_id"],
        "status": row["status"], "allowLate": bool(row["allow_late"]), "createdAt": row["created_at"],
    }


def _notifications(con: sqlite3.Connection, user: dict, assignments: list[dict], submissions: list[dict], quizzes: list[dict], attempts: list[dict], now: datetime) -> list[dict]:
    assignment_ids = {item["id"] for item in assignments}
    submission_by_id = {item["id"]: item for item in submissions}
    quiz_ids = {item["id"] for item in quizzes}
    attempts_by_id = {item["id"]: item for item in attempts}
    reminder_targets = set()
    if user["role"] == "learner":
        for assignment in assignments:
            due_at = assignment["effectiveDueAt"]
            due = _moment(due_at)
            if assignment["canSubmit"] and assignment["learnerStatus"] in {"not_submitted", "revision_requested"} and due and now <= due <= now + timedelta(days=2):
                key = f"assignment-due:{assignment['id']}:{due_at}"
                reminder_targets.add(key)
                _notify(con, user["id"], "assignment_due", "Tenggat tugas mendekat", assignment["title"],
                        "lms-assignments", assignment["id"], dedup_key=key)

    result = []
    priorities = {"assignment_revision": 0, "assignment_due": 1, "assignment_grade": 2, "quiz_grade": 2,
                  "final_grade_published": 2, "final_grade_reopened": 2, "assignment": 3, "submission": 3}
    for row in con.execute("SELECT * FROM lms_notifications WHERE user_id=? ORDER BY created_at DESC,rowid DESC", (user["id"],)):
        target = row["target_id"]
        kind = row["notification_type"]
        if row["target_page"] == "lms-assignments":
            if target in submission_by_id and kind != "submission":
                target = submission_by_id[target]["assignmentId"]
            if target not in assignment_ids and target not in submission_by_id:
                continue
            if kind == "assignment_due" and row["dedup_key"] not in reminder_targets:
                continue
        elif row["target_page"] == "lms-quizzes":
            if target not in quiz_ids and target not in attempts_by_id:
                continue
        result.append({"id": row["id"], "type": kind, "title": row["title"], "body": row["body"],
                       "targetPage": row["target_page"], "targetId": target, "readAt": row["read_at"],
                       "createdAt": row["created_at"]})
    result.sort(key=lambda item: (bool(item["readAt"]), priorities.get(item["type"], 4)))
    return result[:100]


def lms_get(con: sqlite3.Connection, user: dict[str, Any], path: str) -> dict[str, Any] | None:
    match = re.fullmatch(r"/api/lms/attempts/([^/]+)", path)
    if not match: return None
    attempt_id = match.group(1)
    row = con.execute("""SELECT a.*,q.title,q.instructions,q.duration_minutes,q.due_at,q.course_id,q.lecturer_id,q.offering_id,
        q.status AS quiz_status FROM lms_quiz_attempts a JOIN lms_quizzes q ON q.id=a.quiz_id WHERE a.id=?""", (attempt_id,)).fetchone()
    if not row: raise ValueError("Percobaan kuis tidak ditemukan.")
    _require_content_scope(con, user, row)
    if user["role"] == "learner":
        if row["learner_id"] != user["id"]: raise PermissionError("Anda tidak dapat membuka percobaan pengguna lain.")
        if row["quiz_status"] == "draft": raise ValueError("Kuis belum tersedia.")
    started = _moment(row["started_at"])
    ends = _attempt_end(started, row["duration_minutes"], row["due_at"])
    if row["status"] == "in_progress":
        if row["quiz_status"] == "closed" or datetime.now(timezone.utc) > ends + timedelta(seconds=30):
            con.execute("UPDATE lms_quiz_attempts SET status='expired' WHERE id=?", (attempt_id,))
            row = dict(row); row["status"] = "expired"
    detail = _quiz_detail(con, row["quiz_id"], False)
    return {"ok": True, "attemptId": row["id"], "status": row["status"], "startedAt": row["started_at"],
            "endsAt": ends.isoformat(), "durationMinutes": row["duration_minutes"], "title": row["title"], "instructions": row["instructions"],
            "questions": detail["questions"] if user["role"] == "learner" else []}


def lms_overview(con: sqlite3.Connection, user: dict[str, Any]) -> dict[str, Any]:
    courses = _course_rows(con, user)
    course_ids = {c["id"] for c in courses}
    scoped = _offering_ids(con, user)
    offering_rows = con.execute("""SELECT o.*,t.name AS term_name FROM course_offerings o
        JOIN academic_terms t ON t.id=o.term_id ORDER BY t.created_at DESC,o.course_id,o.section""")
    offerings = [{"id": r["id"], "courseId": r["course_id"], "termId": r["term_id"],
                  "termName": r["term_name"], "section": r["section"], "status": r["status"]}
                 for r in offering_rows if user["role"] == "admin" or r["id"] in scoped]
    if user["role"] == "admin":
        mats = con.execute("SELECT * FROM lms_materials ORDER BY updated_at DESC").fetchall()
        questions = con.execute("SELECT * FROM lms_questions ORDER BY updated_at DESC").fetchall()
        discussions = con.execute("SELECT d.*,u.name AS author_name FROM lms_discussions d JOIN users u ON u.id=d.author_id ORDER BY d.is_pinned DESC,d.updated_at DESC").fetchall()
        files = con.execute("SELECT * FROM lms_files ORDER BY created_at DESC").fetchall()
    elif user["role"] == "lecturer":
        assigned_sql = "SELECT course_id FROM teaching_assignments WHERE lecturer_id=? UNION SELECT course_id FROM course_offerings WHERE lecturer_id=?"
        scope = (user["id"], user["id"])
        mats = con.execute(f"SELECT * FROM lms_materials WHERE lecturer_id=? AND course_id IN ({assigned_sql}) ORDER BY updated_at DESC", (user["id"], *scope)).fetchall()
        questions = con.execute(f"SELECT * FROM lms_questions WHERE lecturer_id=? AND course_id IN ({assigned_sql}) ORDER BY updated_at DESC", (user["id"], *scope)).fetchall()
        discussions = con.execute(f"SELECT d.*,u.name AS author_name FROM lms_discussions d JOIN users u ON u.id=d.author_id WHERE d.course_id IN ({assigned_sql}) ORDER BY d.is_pinned DESC,d.updated_at DESC", scope).fetchall()
        files = con.execute(f"SELECT * FROM lms_files WHERE course_id IN ({assigned_sql}) ORDER BY created_at DESC", scope).fetchall()
    else:
        mats = con.execute("SELECT * FROM lms_materials WHERE status='published' AND course_id IN (SELECT course_id FROM enrollments WHERE user_id=? AND status='active' UNION SELECT course_id FROM academic_enrollments WHERE learner_id=? AND status='active') ORDER BY updated_at DESC", (user["id"], user["id"])).fetchall()
        questions = []
        discussions = con.execute("SELECT d.*,u.name AS author_name FROM lms_discussions d JOIN users u ON u.id=d.author_id WHERE d.course_id IN (SELECT course_id FROM enrollments WHERE user_id=? AND status='active' UNION SELECT course_id FROM academic_enrollments WHERE learner_id=? AND status='active') ORDER BY d.is_pinned DESC,d.updated_at DESC", (user["id"], user["id"])).fetchall()
        files = con.execute("SELECT * FROM lms_files WHERE course_id IN (SELECT course_id FROM enrollments WHERE user_id=? AND status='active' UNION SELECT course_id FROM academic_enrollments WHERE learner_id=? AND status='active') AND visibility='course' ORDER BY created_at DESC", (user["id"], user["id"])).fetchall()
    learner = user["role"] == "learner"
    learner_clause = " WHERE s.learner_id=?" if learner else ""
    params = (user["id"],) if learner else ()
    subs = con.execute("""SELECT s.*,a.title AS assignment_title,a.course_id,a.offering_id,a.lecturer_id,
        a.status AS assignment_status,u.name AS learner_name FROM lms_submissions s
        JOIN lms_assignments a ON a.id=s.assignment_id JOIN users u ON u.id=s.learner_id"""
        + learner_clause + " ORDER BY s.submitted_at DESC", params).fetchall()
    submissions = [_submission_payload(con, row, user) for row in subs
                   if _scope_allowed(user, row, scoped, course_ids) and (not learner or row["assignment_status"] != "draft")]
    own_submissions = {item["assignmentId"]: item for item in submissions} if learner else {}
    now = datetime.now(timezone.utc)
    assignments = [_assignment_payload(row, now, own_submissions.get(row["id"]))
                   for row in con.execute("SELECT * FROM lms_assignments ORDER BY due_at,created_at")
                   if _scope_allowed(user, row, scoped, course_ids)
                   and (not learner or row["status"] == "published" or (row["status"] == "closed" and row["id"] in own_submissions))]
    learner_clause = " WHERE a.learner_id=?" if learner else ""
    attempt_rows = con.execute("""SELECT a.*,q.title AS quiz_title,q.course_id,q.offering_id,q.lecturer_id,
        q.status AS quiz_status,u.name AS learner_name FROM lms_quiz_attempts a
        JOIN lms_quizzes q ON q.id=a.quiz_id JOIN users u ON u.id=a.learner_id"""
        + learner_clause + " ORDER BY a.started_at DESC", params).fetchall()
    attempts = [row for row in attempt_rows if _scope_allowed(user, row, scoped, course_ids)
                and (not learner or row["quiz_status"] != "draft")]
    attempted_quizzes = {row["quiz_id"] for row in attempts}
    quizzes = [row for row in con.execute("SELECT * FROM lms_quizzes ORDER BY updated_at DESC")
               if _scope_allowed(user, row, scoped, course_ids)
               and (not learner or row["status"] == "published" or (row["status"] == "closed" and row["id"] in attempted_quizzes))]
    materials = [{"id": r["id"], "courseId": r["course_id"], "lecturerId": r["lecturer_id"], "title": r["title"], "description": r["description"], "weekLabel": r["week_label"], "fileId": r["file_id"], "externalUrl": r["external_url"], "status": r["status"], "createdAt": r["created_at"], "updatedAt": r["updated_at"]} for r in mats]
    question_list = []
    for r in questions:
        question_list.append({"id": r["id"], "courseId": r["course_id"], "lecturerId": r["lecturer_id"], "prompt": r["prompt"], "questionType": r["question_type"], "options": jload(r["options_json"], []), "answerKey": jload(r["answer_key_json"], None), "explanation": r["explanation"], "points": r["points"]})
    quiz_list = []
    for r in quizzes:
        qs = con.execute("SELECT q.*,qq.position,qq.points AS quiz_points FROM lms_quiz_questions qq JOIN lms_questions q ON q.id=qq.question_id WHERE qq.quiz_id=? ORDER BY qq.position", (r["id"],)).fetchall()
        quiz_list.append({"id": r["id"], "courseId": r["course_id"], "offeringId": r["offering_id"], "lecturerId": r["lecturer_id"], "title": r["title"], "instructions": r["instructions"], "durationMinutes": r["duration_minutes"], "availableFrom": _deadline(r["available_from"], "Mulai tersedia", end_of_day=False, strict=False), "dueAt": _deadline(r["due_at"], "Tenggat", strict=False), "attemptsAllowed": r["attempts_allowed"], "shuffleQuestions": bool(r["shuffle_questions"]), "status": r["status"], "questions": [({**_question_for_learner(q), "points": q["quiz_points"]} if learner else {**_question_for_learner(q), "answerKey": jload(q["answer_key_json"], None), "explanation": q["explanation"], "points": q["quiz_points"]}) for q in qs], "createdAt": r["created_at"]})
    discussion_list = []
    for r in discussions:
        posts = con.execute("SELECT p.*,u.name AS author_name,u.role AS author_role FROM lms_discussion_posts p JOIN users u ON u.id=p.author_id WHERE p.discussion_id=? ORDER BY p.created_at", (r["id"],)).fetchall()
        discussion_list.append({"id": r["id"], "courseId": r["course_id"], "authorId": r["author_id"], "authorName": r["author_name"], "title": r["title"], "body": r["body"], "isPinned": bool(r["is_pinned"]), "isLocked": bool(r["is_locked"]), "createdAt": r["created_at"], "posts": [{"id": p["id"], "authorId": p["author_id"], "authorName": p["author_name"], "authorRole": p["author_role"], "body": p["body"], "createdAt": p["created_at"]} for p in posts]})
    bookmarks = con.execute("SELECT material_id FROM lms_resource_bookmarks WHERE user_id=?", (user["id"],)).fetchall()
    file_list = []
    for row in files:
        try:
            _file_row(con, row["id"], user)
        except PermissionError:
            continue
        file_list.append(_file_meta(row))
    attempt_list = []
    for r in attempts:
        item = {"id": r["id"], "quizId": r["quiz_id"], "quizTitle": r["quiz_title"], "courseId": r["course_id"], "offeringId": r["offering_id"], "learnerId": r["learner_id"], "learnerName": r["learner_name"], "attemptNo": r["attempt_no"], "startedAt": r["started_at"], "submittedAt": r["submitted_at"], "status": r["status"], "score": r["score"], "maxScore": r["max_score"]}
        if user["role"] in {"lecturer", "admin"}:
            answer_rows = con.execute("SELECT a.*,q.prompt,q.question_type,qq.points FROM lms_quiz_answers a JOIN lms_questions q ON q.id=a.question_id JOIN lms_quiz_questions qq ON qq.question_id=q.id AND qq.quiz_id=? WHERE a.attempt_id=?", (r["quiz_id"], r["id"])).fetchall()
            item["answers"] = [{"questionId": a["question_id"], "prompt": a["prompt"], "questionType": a["question_type"], "answer": jload(a["answer_json"], None), "points": a["points"], "awardedPoints": a["awarded_points"], "feedback": a["feedback"]} for a in answer_rows]
        attempt_list.append(item)
    notice_list = _notifications(con, user, assignments, submissions, quiz_list, attempt_list, now)
    return {"ok": True, "role": user["role"], "courses": courses, "offerings": offerings, "materials": materials, "assignments": assignments,
            "submissions": submissions, "questions": question_list, "quizzes": quiz_list, "discussions": discussion_list,
            "notifications": notice_list, "files": file_list, "attempts": attempt_list, "bookmarks": [r["material_id"] for r in bookmarks]}


def _quiz_detail(con: sqlite3.Connection, quiz_id: str, include_key: bool = False) -> dict[str, Any]:
    quiz = con.execute("SELECT * FROM lms_quizzes WHERE id=?", (quiz_id,)).fetchone()
    if not quiz:
        raise ValueError("Kuis tidak ditemukan.")
    rows = con.execute("SELECT q.*,qq.position,qq.points AS quiz_points FROM lms_quiz_questions qq JOIN lms_questions q ON q.id=qq.question_id WHERE qq.quiz_id=? ORDER BY qq.position", (quiz_id,)).fetchall()
    questions = []
    for r in rows:
        q = _question_for_learner(r)
        q["points"] = r["quiz_points"]
        if include_key:
            q["answerKey"] = jload(r["answer_key_json"], None)
            q["explanation"] = r["explanation"]
        questions.append(q)
    return {"id": quiz["id"], "courseId": quiz["course_id"], "title": quiz["title"], "instructions": quiz["instructions"],
            "durationMinutes": quiz["duration_minutes"], "dueAt": quiz["due_at"], "questions": questions}


def _ensure_file_owner(con: sqlite3.Connection, file_id: str, user: dict[str, Any], course_id: str):
    row = _file_row(con, file_id, user, course_id)
    if row["uploader_id"] != user["id"] and user["role"] != "admin":
        raise PermissionError("File lampiran harus diunggah oleh akun Anda.")
    return row


def _assignment_attachment(con: sqlite3.Connection, file_id: str, user: dict, course_id: str, offering_id: str | None) -> None:
    if file_id:
        row = _ensure_file_owner(con, file_id, user, course_id)
        if row["visibility"] != "course" or (row["offering_id"] and row["offering_id"] != offering_id):
            raise ValueError("Lampiran tugas harus dapat dibuka oleh peserta kelas yang dipilih.")


def _submission_for_grading(con: sqlite3.Connection, user: dict, submission_id: str) -> sqlite3.Row:
    require_role(user, "lecturer", "admin")
    row = con.execute("""SELECT s.*,a.course_id,a.offering_id,a.lecturer_id,a.max_score,a.title,a.status AS assignment_status
        FROM lms_submissions s JOIN lms_assignments a ON a.id=s.assignment_id WHERE s.id=?""", (submission_id,)).fetchone()
    if not row:
        raise ValueError("Pengumpulan tidak ditemukan.")
    _require_content_scope(con, user, row)
    return row


def lms_post(con: sqlite3.Connection, user: dict[str, Any], path: str, body: dict[str, Any], upload_dir: Path) -> dict[str, Any] | None:
    if path == "/api/lms/files":
        course_id = clean(body.get("courseId"), "Mata kuliah", 100, True)
        require_course(con, user, course_id)
        offering_id = _validated_offering(con, user, course_id, body.get("offeringId"))
        filename = clean(body.get("filename"), "Nama file", 180, True)
        ext = Path(filename).suffix.lower()
        mime = ALLOWED_FILES.get(ext)
        if not mime:
            raise ValueError("Format file tidak diizinkan. Gunakan PDF, DOCX, PPTX, XLSX, TXT, CSV, PNG, JPG, atau WEBP.")
        supplied_mime = clean(body.get("mimeType"), "MIME type", 120)
        if supplied_mime and supplied_mime not in {mime, "application/octet-stream"}:
            raise ValueError("Tipe file tidak sesuai dengan ekstensi.")
        try:
            raw = base64.b64decode(str(body.get("dataBase64", "")), validate=True)
        except (binascii.Error, ValueError):
            raise ValueError("Data file tidak valid.")
        if not raw or len(raw) > MAX_FILE_BYTES:
            raise ValueError("Ukuran file harus antara 1 byte dan 4 MB.")
        if ext == ".pdf" and not raw.startswith(b"%PDF-"):
            raise ValueError("Konten file tidak sesuai dengan format PDF.")
        if ext in {".png"} and not raw.startswith(b"\x89PNG\r\n\x1a\n"):
            raise ValueError("Konten file tidak sesuai dengan PNG.")
        if ext in {".jpg", ".jpeg"} and not raw.startswith(b"\xff\xd8\xff"):
            raise ValueError("Konten file tidak sesuai dengan JPEG.")
        if ext in {".docx", ".pptx", ".xlsx"} and not raw.startswith(b"PK\x03\x04"):
            raise ValueError("Konten file Office tidak valid.")
        visibility = body.get("visibility", "course")
        if visibility not in {"course", "private", "submission"}:
            raise ValueError("Visibilitas file tidak valid.")
        file_id = new_id("file")
        stored = f"{uuid.uuid4().hex}{ext}"
        target = upload_dir / stored
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(raw)
        digest = hashlib.sha256(raw).hexdigest()
        con.execute("INSERT INTO lms_files(id,uploader_id,course_id,offering_id,original_name,stored_name,mime_type,size_bytes,sha256,visibility,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)",
                    (file_id, user["id"], course_id, offering_id, Path(filename).name, stored, mime, len(raw), digest, visibility, now_iso()))
        audit(con, user, "UPLOAD", "lms-file", f"{filename} · {len(raw)} bytes")
        return {"ok": True, "file": {"id": file_id, "offeringId": offering_id, "originalName": Path(filename).name, "mimeType": mime, "sizeBytes": len(raw)}}

    if path == "/api/lms/materials":
        require_role(user, "lecturer", "admin")
        course_id = clean(body.get("courseId"), "Mata kuliah", 100, True)
        require_course(con, user, course_id)
        title = clean(body.get("title"), "Judul materi", 180, True)
        description = clean(body.get("description"), "Deskripsi", 5000)
        week = clean(body.get("weekLabel"), "Pertemuan", 80)
        url = clean(body.get("externalUrl"), "URL eksternal", 1000)
        if url and not re.match(r"^https://", url, re.I):
            raise ValueError("URL eksternal harus menggunakan HTTPS.")
        file_id = clean(body.get("fileId"), "File", 100)
        if file_id:
            _assignment_attachment(con, file_id, user, course_id, None)
        status = body.get("status", "draft")
        if status not in {"draft", "published"}:
            raise ValueError("Status materi tidak valid.")
        mid = new_id("mat"); stamp = now_iso()
        con.execute("INSERT INTO lms_materials(id,course_id,lecturer_id,title,description,week_label,file_id,external_url,status,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)",
                    (mid, course_id, user["id"], title, description, week, file_id or None, url, status, stamp, stamp))
        if status == "published": _notify_course(con, course_id, user["id"], "material", "Materi baru tersedia", title, "lms-classroom", mid)
        audit(con, user, "CREATE", "lms-material", title)
        return {"ok": True, "id": mid}

    if path == "/api/lms/assignments":
        require_role(user, "lecturer", "admin")
        course_id = clean(body.get("courseId"), "Mata kuliah", 100, True)
        require_course(con, user, course_id)
        offering_id = _validated_offering(con, user, course_id, body.get("offeringId"))
        title = clean(body.get("title"), "Judul tugas", 180, True)
        instructions = clean(body.get("instructions"), "Instruksi", 8000)
        due = _deadline(body.get("dueAt"), "Tenggat")
        max_score = float(body.get("maxScore", 100))
        if not 0 < max_score <= 1000: raise ValueError("Skor maksimum harus lebih dari 0 dan maksimal 1000.")
        file_id = clean(body.get("attachmentFileId"), "Lampiran", 100)
        _assignment_attachment(con, file_id, user, course_id, offering_id)
        status = body.get("status", "draft")
        if status not in {"draft", "published"}: raise ValueError("Status tugas tidak valid.")
        allow_late = 1 if body.get("allowLate") else 0
        aid = new_id("asg"); stamp = now_iso()
        con.execute("INSERT INTO lms_assignments(id,course_id,offering_id,lecturer_id,title,instructions,due_at,max_score,attachment_file_id,status,allow_late,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)",
                    (aid, course_id, offering_id, user["id"], title, instructions, due, max_score, file_id or None, status, allow_late, stamp, stamp))
        if status == "published":
            _notify_course(con, course_id, user["id"], "assignment", "Tugas baru dipublikasikan", title, "lms-assignments", aid, offering_id)
        audit(con, user, "CREATE", "lms-assignment", title)
        return {"ok": True, "id": aid}

    if path == "/api/lms/submissions":
        require_role(user, "learner")
        assignment_id = clean(body.get("assignmentId"), "Tugas", 100, True)
        assignment = con.execute("SELECT * FROM lms_assignments WHERE id=?", (assignment_id,)).fetchone()
        if not assignment or assignment["status"] != "published": raise ValueError("Tugas tidak tersedia.")
        _require_content_scope(con, user, assignment)
        old = con.execute("SELECT * FROM lms_submissions WHERE assignment_id=? AND learner_id=?", (assignment_id, user["id"])).fetchone()
        revision = _open_revision(con, old["id"]) if old else None
        due = _moment(revision["due_at"] if revision else assignment["due_at"])
        if due and datetime.now(timezone.utc) > due and (revision or not assignment["allow_late"]):
            raise ValueError("Tenggat revisi telah lewat." if revision else "Tenggat tugas telah lewat dan pengumpulan terlambat tidak diizinkan.")
        text_content = clean(body.get("textContent"), "Jawaban", 10000)
        file_id = clean(body.get("fileId"), "File", 100)
        if not text_content and not file_id: raise ValueError("Isi jawaban atau lampiran wajib disertakan.")
        if file_id:
            file = _ensure_file_owner(con, file_id, user, assignment["course_id"])
            if file["visibility"] == "course" or (file["offering_id"] and file["offering_id"] != assignment["offering_id"]):
                raise ValueError("Unggah lampiran jawaban sebagai file pengumpulan untuk kelas ini.")
        if old and not revision:
            if old["status"] == "graded":
                raise ValueError("Jawaban sudah dinilai. Pengiriman baru memerlukan permintaan revisi.")
            if old["text_content"] == text_content and old["file_id"] == (file_id or None):
                return {"ok": True, "submissionId": old["id"], "status": old["status"]}
        sid = old["id"] if old else new_id("sub"); stamp = now_iso(); status = "resubmitted" if old else "submitted"
        con.execute("""INSERT INTO lms_submissions(id,assignment_id,learner_id,text_content,file_id,status,submitted_at,updated_at,score,feedback,graded_by,graded_at)
          VALUES(?,?,?,?,?,?,?,?,NULL,'',NULL,'') ON CONFLICT(assignment_id,learner_id) DO UPDATE SET text_content=excluded.text_content,file_id=excluded.file_id,status=excluded.status,submitted_at=excluded.submitted_at,updated_at=excluded.updated_at,score=NULL,feedback='',graded_by=NULL,graded_at=''""",
          (sid, assignment_id, user["id"], text_content, file_id or None, status, stamp, stamp))
        con.execute("""INSERT INTO lms_submission_versions(submission_id,version,text_content,file_id,status,submitted_at)
            SELECT ?,COALESCE(MAX(version),0)+1,?,?,?,? FROM lms_submission_versions WHERE submission_id=?""",
            (sid, text_content, file_id or None, status, stamp, sid))
        if revision:
            con.execute("UPDATE lms_submission_revisions SET resolved_at=? WHERE id=?", (stamp, revision["id"]))
        _notify_responsible_lecturers(con, assignment, user["id"], "submission", "Pengumpulan tugas masuk",
                                      f"{user['name']} mengumpulkan {assignment['title']}", "lms-assignments", sid)
        audit(con, user, "SUBMIT", "lms-assignment", assignment["title"])
        return {"ok": True, "submissionId": sid, "status": status}

    if path == "/api/lms/questions":
        require_role(user, "lecturer", "admin")
        course_id = clean(body.get("courseId"), "Mata kuliah", 100, True); require_course(con, user, course_id)
        prompt = clean(body.get("prompt"), "Pertanyaan", 3000, True)
        qtype = body.get("questionType")
        if qtype not in {"single_choice", "true_false", "short_answer"}: raise ValueError("Jenis soal tidak didukung.")
        options = body.get("options", [])
        if qtype == "single_choice":
            if not isinstance(options, list) or not 2 <= len(options) <= 6: raise ValueError("Pilihan ganda harus memiliki 2–6 opsi.")
            normalized = []
            for i, option in enumerate(options):
                if not isinstance(option, dict): raise ValueError("Format opsi tidak valid.")
                oid = clean(option.get("id") or f"opt{i+1}", "ID opsi", 30, True)
                text = clean(option.get("text"), "Teks opsi", 500, True)
                normalized.append({"id": oid, "text": text})
            if len({o["id"] for o in normalized}) != len(normalized): raise ValueError("ID opsi tidak boleh duplikat.")
            answer_key = clean(body.get("answerKey"), "Kunci jawaban", 30, True)
            if answer_key not in {o["id"] for o in normalized}: raise ValueError("Kunci jawaban harus sesuai salah satu opsi.")
        elif qtype == "true_false":
            normalized = [{"id": "true", "text": "Benar"}, {"id": "false", "text": "Salah"}]
            answer_key = body.get("answerKey")
            if answer_key not in {"true", "false"}: raise ValueError("Kunci benar/salah tidak valid.")
        else:
            normalized = []
            answer_key = clean(body.get("answerKey"), "Jawaban acuan", 1000, True)
        points = float(body.get("points", 1))
        if not 0 < points <= 100: raise ValueError("Poin soal harus lebih dari 0 dan maksimal 100.")
        qid = new_id("q"); stamp = now_iso()
        con.execute("INSERT INTO lms_questions(id,course_id,lecturer_id,prompt,question_type,options_json,answer_key_json,explanation,points,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)",
                    (qid, course_id, user["id"], prompt, qtype, jdump(normalized), jdump(answer_key), clean(body.get("explanation"), "Pembahasan", 2000), points, stamp, stamp))
        audit(con, user, "CREATE", "lms-question", qid)
        return {"ok": True, "id": qid}

    if path == "/api/lms/quizzes":
        require_role(user, "lecturer", "admin")
        course_id = clean(body.get("courseId"), "Mata kuliah", 100, True); require_course(con, user, course_id)
        offering_id = _validated_offering(con, user, course_id, body.get("offeringId"))
        title = clean(body.get("title"), "Judul kuis", 180, True)
        instructions = clean(body.get("instructions"), "Instruksi", 5000)
        duration = int(body.get("durationMinutes", 20)); attempts_allowed = int(body.get("attemptsAllowed", 1))
        if not 1 <= duration <= 240: raise ValueError("Durasi kuis harus 1–240 menit.")
        if not 1 <= attempts_allowed <= 10: raise ValueError("Batas percobaan harus 1–10.")
        qids = body.get("questionIds", [])
        if not isinstance(qids, list) or not 1 <= len(qids) <= 100: raise ValueError("Pilih minimal satu dan maksimal 100 soal.")
        if len(set(qids)) != len(qids): raise ValueError("Soal kuis tidak boleh duplikat.")
        selected = []
        for i, qid in enumerate(qids):
            q = con.execute("SELECT * FROM lms_questions WHERE id=? AND course_id=?", (qid, course_id)).fetchone()
            if not q or (user["role"] == "lecturer" and q["lecturer_id"] != user["id"]): raise PermissionError("Salah satu soal tidak dapat digunakan pada kuis ini.")
            selected.append((qid, float(body.get("pointsByQuestion", {}).get(qid, q["points"])), i))
        if any(not math.isfinite(points) or points <= 0 or points > 100 for _, points, _ in selected): raise ValueError("Poin setiap soal harus lebih dari 0 dan maksimal 100.")
        available_from = _deadline(body.get("availableFrom"), "Mulai tersedia", end_of_day=False)
        due_at = _deadline(body.get("dueAt"), "Tenggat")
        if available_from and due_at and _moment(available_from) >= _moment(due_at):
            raise ValueError("Tenggat harus setelah waktu mulai tersedia.")
        qid = new_id("quiz"); stamp = now_iso(); status = body.get("status", "draft")
        if status not in {"draft", "published"}: raise ValueError("Status kuis tidak valid.")
        con.execute("INSERT INTO lms_quizzes(id,course_id,offering_id,lecturer_id,title,instructions,duration_minutes,available_from,due_at,attempts_allowed,shuffle_questions,status,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
                    (qid, course_id, offering_id, user["id"], title, instructions, duration, available_from, due_at, attempts_allowed, 1 if body.get("shuffleQuestions") else 0, status, stamp, stamp))
        for question_id, points, position in selected:
            con.execute("INSERT INTO lms_quiz_questions(quiz_id,question_id,position,points) VALUES(?,?,?,?)", (qid, question_id, position, points))
        if status == "published":
            _notify_course(con, course_id, user["id"], "quiz", "Kuis baru tersedia", title, "lms-quizzes", qid, offering_id)
        audit(con, user, "CREATE", "lms-quiz", title)
        return {"ok": True, "id": qid}

    if path.startswith("/api/lms/quizzes/") and path.endswith("/attempts"):
        require_role(user, "learner")
        quiz_id = path.split("/")[-2]
        quiz = con.execute("SELECT * FROM lms_quizzes WHERE id=?", (quiz_id,)).fetchone()
        if not quiz or quiz["status"] != "published": raise ValueError("Kuis tidak tersedia.")
        _require_content_scope(con, user, quiz)
        now = now_iso()
        current = _moment(now)
        start = _moment(quiz["available_from"], end_of_day=False)
        deadline = _moment(quiz["due_at"])
        if start and current < start: raise ValueError("Kuis belum dibuka.")
        if deadline and current > deadline: raise ValueError("Waktu pengerjaan kuis telah berakhir.")
        count = con.execute("SELECT COUNT(*) AS n FROM lms_quiz_attempts WHERE quiz_id=? AND learner_id=?", (quiz_id, user["id"])).fetchone()["n"]
        if count >= quiz["attempts_allowed"]: raise ValueError("Batas percobaan kuis telah tercapai.")
        attempt_id = new_id("attempt"); attempt_no = count + 1
        max_score = con.execute("SELECT COALESCE(SUM(points),0) AS n FROM lms_quiz_questions WHERE quiz_id=?", (quiz_id,)).fetchone()["n"]
        con.execute("INSERT INTO lms_quiz_attempts(id,quiz_id,learner_id,attempt_no,started_at,max_score) VALUES(?,?,?,?,?,?)", (attempt_id, quiz_id, user["id"], attempt_no, now, max_score))
        detail = _quiz_detail(con, quiz_id, False)
        if quiz["shuffle_questions"]: secrets.SystemRandom().shuffle(detail["questions"])
        return {"ok": True, "attemptId": attempt_id, "startedAt": now, "durationMinutes": quiz["duration_minutes"],
                "endsAt": _attempt_end(current, quiz["duration_minutes"], quiz["due_at"]).isoformat(), "questions": detail["questions"]}

    if path.startswith("/api/lms/attempts/") and path.endswith("/submit"):
        require_role(user, "learner")
        attempt_id = path.split("/")[-2]
        attempt = con.execute("SELECT a.*,q.title AS quiz_title,q.course_id,q.lecturer_id,q.offering_id,q.duration_minutes,q.due_at,q.status AS quiz_status FROM lms_quiz_attempts a JOIN lms_quizzes q ON q.id=a.quiz_id WHERE a.id=? AND a.learner_id=?", (attempt_id, user["id"])).fetchone()
        if not attempt: raise ValueError("Percobaan kuis tidak ditemukan.")
        _require_content_scope(con, user, attempt)
        if attempt["quiz_status"] != "published": raise ValueError("Kuis sudah ditutup.")
        if attempt["status"] != "in_progress": raise ValueError("Percobaan kuis sudah dikirim.")
        if datetime.now(timezone.utc) > _attempt_end(_moment(attempt["started_at"]), attempt["duration_minutes"], attempt["due_at"]) + timedelta(seconds=30):
            raise ValueError("Waktu pengerjaan telah habis. Jawaban tidak dapat dikirim lagi.")
        answers = body.get("answers", {})
        if not isinstance(answers, dict): raise ValueError("Format jawaban tidak valid.")
        rows = con.execute("SELECT q.*,qq.points AS quiz_points FROM lms_quiz_questions qq JOIN lms_questions q ON q.id=qq.question_id WHERE qq.quiz_id=?", (attempt["quiz_id"],)).fetchall()
        auto_score = 0.0; manual_pending = False
        for q in rows:
            raw_answer = answers.get(q["id"], "")
            if raw_answer is None: raw_answer = ""
            if not isinstance(raw_answer, str): raise ValueError("Setiap jawaban harus berupa teks.")
            raw_answer = clean(raw_answer, "Jawaban", 5000)
            key = jload(q["answer_key_json"], None)
            awarded = None; correct = None
            if q["question_type"] in {"single_choice", "true_false"}:
                correct = int(str(raw_answer) == str(key))
                awarded = float(q["quiz_points"]) if correct else 0.0
                auto_score += awarded
            else:
                manual_pending = True
            con.execute("INSERT INTO lms_quiz_answers(attempt_id,question_id,answer_json,is_correct,awarded_points) VALUES(?,?,?,?,?)",
                        (attempt_id, q["id"], jdump(raw_answer), correct, awarded))
        status = "needs_review" if manual_pending else "graded"
        score = None if manual_pending else auto_score
        con.execute("UPDATE lms_quiz_attempts SET submitted_at=?,status=?,score=?,auto_score=? WHERE id=?", (now_iso(), status, score, auto_score, attempt_id))
        _notify_responsible_lecturers(con, attempt, user["id"], "quiz_submission", "Jawaban kuis masuk",
                                      f"{user['name']} menyelesaikan {attempt['quiz_title']}", "lms-quizzes", attempt_id)
        if status == "graded":
            _notify(con, user["id"], "quiz_grade", "Nilai kuis tersedia", attempt["quiz_title"], "lms-quizzes", attempt_id)
        audit(con, user, "SUBMIT", "lms-quiz-attempt", attempt["quiz_title"])
        return {"ok": True, "status": status, "autoScore": auto_score, "maxScore": attempt["max_score"], "message": "Jawaban terkirim dan menunggu pemeriksaan dosen." if manual_pending else "Kuis selesai dan dinilai otomatis."}

    if path.startswith("/api/lms/attempts/") and path.endswith("/grade"):
        require_role(user, "lecturer", "admin")
        attempt_id = path.split("/")[-2]
        attempt = con.execute("SELECT a.*,q.course_id,q.lecturer_id,q.offering_id FROM lms_quiz_attempts a JOIN lms_quizzes q ON q.id=a.quiz_id WHERE a.id=?", (attempt_id,)).fetchone()
        if not attempt: raise ValueError("Percobaan kuis tidak ditemukan.")
        _require_content_scope(con, user, attempt)
        question_id = clean(body.get("questionId"), "Soal", 100, True)
        answer = con.execute("SELECT a.*,q.question_type,qq.points FROM lms_quiz_answers a JOIN lms_questions q ON q.id=a.question_id JOIN lms_quiz_questions qq ON qq.question_id=q.id AND qq.quiz_id=? WHERE a.attempt_id=? AND a.question_id=?", (attempt["quiz_id"], attempt_id, question_id)).fetchone()
        if not answer or answer["question_type"] != "short_answer": raise ValueError("Jawaban uraian tidak ditemukan.")
        score = float(body.get("score"))
        if not math.isfinite(score) or score < 0 or score > answer["points"]: raise ValueError("Nilai melebihi rentang poin soal.")
        con.execute("UPDATE lms_quiz_answers SET awarded_points=?,feedback=?,graded_by=? WHERE attempt_id=? AND question_id=?", (score, clean(body.get("feedback"), "Feedback", 1000), user["id"], attempt_id, question_id))
        pending = con.execute("SELECT COUNT(*) AS n FROM lms_quiz_answers WHERE attempt_id=? AND awarded_points IS NULL", (attempt_id,)).fetchone()["n"]
        if pending == 0:
            total = con.execute("SELECT COALESCE(SUM(awarded_points),0) AS n FROM lms_quiz_answers WHERE attempt_id=?", (attempt_id,)).fetchone()["n"]
            con.execute("UPDATE lms_quiz_attempts SET status='graded',score=?,manual_score=? WHERE id=?", (total, total - attempt["auto_score"], attempt_id))
            _notify(con, attempt["learner_id"], "quiz_grade", "Nilai kuis tersedia", "Dosen telah menyelesaikan penilaian kuis.", "lms-quizzes", attempt_id)
        audit(con, user, "GRADE", "lms-quiz-attempt", attempt_id)
        return {"ok": True, "pendingAnswers": pending}

    if path.startswith("/api/lms/submissions/") and path.endswith("/grade"):
        submission_id = path.split("/")[-2]
        row = _submission_for_grading(con, user, submission_id)
        if _open_revision(con, submission_id):
            raise ValueError("Tunggu mahasiswa mengirim revisi sebelum memberi nilai baru.")
        score = float(body.get("score"))
        if not math.isfinite(score) or score < 0 or score > row["max_score"]: raise ValueError("Nilai berada di luar rentang skor maksimum.")
        stamp = now_iso()
        feedback = clean(body.get("feedback"), "Umpan balik", 3000)
        con.execute("UPDATE lms_submissions SET score=?,feedback=?,status='graded',graded_by=?,graded_at=?,updated_at=? WHERE id=?", (score, feedback, user["id"], stamp, stamp, submission_id))
        con.execute("""UPDATE lms_submission_versions SET score=?,feedback=?,graded_at=?
            WHERE submission_id=? AND version=(SELECT MAX(version) FROM lms_submission_versions WHERE submission_id=?)""",
            (score, feedback, stamp, submission_id, submission_id))
        _notify(con, row["learner_id"], "assignment_grade", "Tugas telah dinilai", f"Nilai untuk {row['title']} sudah tersedia.", "lms-assignments", row["assignment_id"])
        audit(con, user, "GRADE", "lms-submission", submission_id)
        return {"ok": True}

    if match := re.fullmatch(r"/api/lms/submissions/([^/]+)/request-revision", path):
        submission_id = match[1]
        row = _submission_for_grading(con, user, submission_id)
        if row["assignment_status"] != "published":
            raise ValueError("Buka tugas sebelum meminta revisi.")
        if row["learner_id"] not in _enrolled_users(con, row["course_id"], row["offering_id"]):
            raise ValueError("Mahasiswa sudah tidak terdaftar untuk tugas ini.")
        reason = clean(body.get("reason"), "Alasan revisi", 3000, True)
        due = _deadline(body.get("dueAt"), "Tenggat revisi")
        if not due or _moment(due) <= datetime.now(timezone.utc):
            raise ValueError("Tenggat revisi harus berada setelah waktu sekarang.")
        active = _open_revision(con, submission_id)
        if active and active["reason"] == reason and active["due_at"] == due:
            return {"ok": True, "id": active["id"]}
        stamp = now_iso()
        revision_id = new_id("revision")
        con.execute("UPDATE lms_submission_revisions SET resolved_at=? WHERE submission_id=? AND resolved_at=''", (stamp, submission_id))
        con.execute("""INSERT INTO lms_submission_revisions(id,submission_id,reason,due_at,requested_by,requested_at)
            VALUES(?,?,?,?,?,?)""", (revision_id, submission_id, reason, due, user["id"], stamp))
        _notify(con, row["learner_id"], "assignment_revision", "Dosen meminta revisi", row["title"], "lms-assignments", row["assignment_id"])
        audit(con, user, "REQUEST_REVISION", "lms-submission", submission_id)
        return {"ok": True, "id": revision_id}

    if path == "/api/lms/discussions":
        course_id = clean(body.get("courseId"), "Mata kuliah", 100, True); require_course(con, user, course_id)
        title = clean(body.get("title"), "Judul diskusi", 180, True); text = clean(body.get("body"), "Isi diskusi", 6000, True)
        did = new_id("discussion"); stamp = now_iso()
        con.execute("INSERT INTO lms_discussions(id,course_id,author_id,title,body,created_at,updated_at) VALUES(?,?,?,?,?,?,?)", (did, course_id, user["id"], title, text, stamp, stamp))
        _notify_course(con, course_id, user["id"], "discussion", "Diskusi baru", title, "lms-discussions", did)
        audit(con, user, "CREATE", "lms-discussion", title)
        return {"ok": True, "id": did}

    if path.startswith("/api/lms/discussions/") and path.endswith("/posts"):
        discussion_id = path.split("/")[-2]
        discussion = con.execute("SELECT * FROM lms_discussions WHERE id=?", (discussion_id,)).fetchone()
        if not discussion: raise ValueError("Diskusi tidak ditemukan.")
        require_course(con, user, discussion["course_id"])
        if discussion["is_locked"] and user["role"] == "learner": raise PermissionError("Diskusi dikunci oleh dosen.")
        text = clean(body.get("body"), "Balasan", 6000, True)
        parent_id = clean(body.get("parentId"), "Balasan induk", 100)
        if parent_id and not con.execute("SELECT 1 FROM lms_discussion_posts WHERE id=? AND discussion_id=?", (parent_id, discussion_id)).fetchone(): raise ValueError("Balasan induk tidak ditemukan pada diskusi ini.")
        pid = new_id("post"); stamp = now_iso()
        con.execute("INSERT INTO lms_discussion_posts(id,discussion_id,author_id,body,parent_id,created_at) VALUES(?,?,?,?,?,?)", (pid, discussion_id, user["id"], text, parent_id or None, stamp))
        con.execute("UPDATE lms_discussions SET updated_at=? WHERE id=?", (stamp, discussion_id))
        _notify_course(con, discussion["course_id"], user["id"], "discussion_reply", "Balasan diskusi baru", f"Ada balasan pada: {discussion['title']}", "lms-discussions", discussion_id)
        audit(con, user, "POST", "lms-discussion", discussion_id)
        return {"ok": True, "id": pid}

    if path.startswith("/api/lms/materials/") and path.endswith("/bookmark"):
        require_role(user, "learner")
        material_id = path.split("/")[-2]
        material = con.execute("SELECT * FROM lms_materials WHERE id=? AND status='published'", (material_id,)).fetchone()
        if not material: raise ValueError("Materi tidak ditemukan.")
        require_course(con, user, material["course_id"])
        bid = new_id("bookmark")
        con.execute("INSERT OR IGNORE INTO lms_resource_bookmarks(id,user_id,material_id,created_at) VALUES(?,?,?,?)", (bid, user["id"], material_id, now_iso()))
        return {"ok": True}

    if path.startswith("/api/lms/notifications/") and path.endswith("/read"):
        notification_id = path.split("/")[-2]
        row = con.execute("SELECT id FROM lms_notifications WHERE id=? AND user_id=?", (notification_id, user["id"])).fetchone()
        if not row: raise ValueError("Notifikasi tidak ditemukan.")
        con.execute("UPDATE lms_notifications SET read_at=? WHERE id=? AND read_at=''", (now_iso(), notification_id))
        return {"ok": True}
    if path == "/api/lms/notifications/read-all":
        con.execute("UPDATE lms_notifications SET read_at=? WHERE user_id=? AND read_at=''", (now_iso(), user["id"]))
        return {"ok": True}
    return None


def lms_put(con: sqlite3.Connection, user: dict[str, Any], path: str, body: dict[str, Any]) -> dict[str, Any] | None:
    if path.startswith("/api/lms/materials/"):
        require_role(user, "lecturer", "admin")
        mid = path.rsplit("/", 1)[-1]
        row = con.execute("SELECT * FROM lms_materials WHERE id=?", (mid,)).fetchone()
        if not row: raise ValueError("Materi tidak ditemukan.")
        require_course(con, user, row["course_id"])
        if user["role"] == "lecturer" and row["lecturer_id"] != user["id"]: raise PermissionError("Anda bukan pembuat materi ini.")
        status = body.get("status", row["status"])
        if status not in {"draft", "published"}: raise ValueError("Status materi tidak valid.")
        title = clean(body.get("title", row["title"]), "Judul materi", 180, True)
        desc = clean(body.get("description", row["description"]), "Deskripsi", 5000)
        week = clean(body.get("weekLabel", row["week_label"]), "Pertemuan", 80)
        file_id = clean(body.get("fileId", row["file_id"]), "File", 100)
        if file_id and file_id != row["file_id"]: _assignment_attachment(con, file_id, user, row["course_id"], None)
        url = clean(body.get("externalUrl", row["external_url"]), "URL", 1000)
        if url and not re.match(r"^https://", url, re.I): raise ValueError("URL harus HTTPS.")
        con.execute("UPDATE lms_materials SET title=?,description=?,week_label=?,file_id=?,external_url=?,status=?,updated_at=? WHERE id=?", (title, desc, week, file_id or None, url, status, now_iso(), mid))
        if row["status"] != "published" and status == "published": _notify_course(con, row["course_id"], user["id"], "material", "Materi baru tersedia", title, "lms-classroom", mid)
        audit(con, user, "UPDATE", "lms-material", title)
        return {"ok": True}
    if path.startswith("/api/lms/assignments/"):
        require_role(user, "lecturer", "admin")
        aid = path.rsplit("/", 1)[-1]
        row = con.execute("SELECT * FROM lms_assignments WHERE id=?", (aid,)).fetchone()
        if not row: raise ValueError("Tugas tidak ditemukan.")
        _require_content_scope(con, user, row)
        status = body.get("status", row["status"])
        if status not in {"draft", "published", "closed"}: raise ValueError("Status tugas tidak valid.")
        offering_id = _validated_offering(con, user, row["course_id"], body.get("offeringId", row["offering_id"]))
        if offering_id != row["offering_id"] and (row["status"] != "draft" or con.execute(
            "SELECT 1 FROM lms_submissions WHERE assignment_id=? LIMIT 1", (aid,)
        ).fetchone()):
            raise ValueError("Kelas hanya dapat dipindah saat tugas masih berupa draf tanpa pengumpulan.")
        title = clean(body.get("title", row["title"]), "Judul tugas", 180, True)
        instructions = clean(body.get("instructions", row["instructions"]), "Instruksi", 8000)
        due = _deadline(body["dueAt"], "Tenggat") if "dueAt" in body else row["due_at"]
        allow_late = int(bool(body.get("allowLate", row["allow_late"])))
        max_score = float(body.get("maxScore", row["max_score"]))
        if not 0 < max_score <= 1000: raise ValueError("Skor maksimum harus lebih dari 0 dan maksimal 1000.")
        if max_score != row["max_score"] and con.execute("""SELECT 1 FROM lms_submission_versions v
            JOIN lms_submissions s ON s.id=v.submission_id WHERE s.assignment_id=? AND v.score IS NOT NULL LIMIT 1""", (aid,)).fetchone():
            raise ValueError("Skor maksimum tidak dapat diubah setelah tugas dinilai.")
        file_id = clean(body.get("attachmentFileId", row["attachment_file_id"]), "Lampiran", 100)
        if offering_id != row["offering_id"] or file_id != (row["attachment_file_id"] or ""):
            _assignment_attachment(con, file_id, user, row["course_id"], offering_id)
        con.execute("""UPDATE lms_assignments SET status=?,offering_id=?,title=?,instructions=?,due_at=?,allow_late=?,
            max_score=?,attachment_file_id=?,updated_at=? WHERE id=?""",
            (status, offering_id, title, instructions, due, allow_late, max_score, file_id or None, now_iso(), aid))
        if row["status"] != "published" and status == "published":
            _notify_course(con, row["course_id"], user["id"], "assignment", "Tugas baru dipublikasikan", title, "lms-assignments", aid, offering_id)
        audit(con, user, "UPDATE", "lms-assignment", title)
        return {"ok": True}
    if path.startswith("/api/lms/quizzes/"):
        require_role(user, "lecturer", "admin")
        qid = path.rsplit("/", 1)[-1]
        row = con.execute("SELECT * FROM lms_quizzes WHERE id=?", (qid,)).fetchone()
        if not row: raise ValueError("Kuis tidak ditemukan.")
        _require_content_scope(con, user, row)
        status = body.get("status", row["status"])
        if status not in {"draft", "published", "closed"}: raise ValueError("Status kuis tidak valid.")
        offering_id = _validated_offering(con, user, row["course_id"], body.get("offeringId", row["offering_id"]))
        if offering_id != row["offering_id"] and (row["status"] != "draft" or con.execute(
            "SELECT 1 FROM lms_quiz_attempts WHERE quiz_id=? LIMIT 1", (qid,)
        ).fetchone()):
            raise ValueError("Kelas hanya dapat dipindah saat kuis masih berupa draf tanpa percobaan.")
        title = clean(body.get("title", row["title"]), "Judul kuis", 180, True)
        instructions = clean(body.get("instructions", row["instructions"]), "Instruksi", 5000)
        starts = _deadline(body["availableFrom"], "Mulai tersedia", end_of_day=False) if "availableFrom" in body else row["available_from"]
        due = _deadline(body["dueAt"], "Tenggat") if "dueAt" in body else row["due_at"]
        start_time, end_time = _moment(starts, end_of_day=False), _moment(due)
        if start_time and end_time and start_time >= end_time:
            raise ValueError("Tenggat harus setelah waktu mulai tersedia.")
        con.execute("""UPDATE lms_quizzes SET status=?,offering_id=?,title=?,instructions=?,available_from=?,due_at=?,updated_at=?
            WHERE id=?""", (status, offering_id, title, instructions, starts, due, now_iso(), qid))
        if row["status"] != "published" and status == "published":
            _notify_course(con, row["course_id"], user["id"], "quiz", "Kuis baru tersedia", title, "lms-quizzes", qid, offering_id)
        audit(con, user, "UPDATE", "lms-quiz", title)
        return {"ok": True}
    if path.startswith("/api/lms/discussions/"):
        require_role(user, "lecturer", "admin")
        did = path.rsplit("/", 1)[-1]
        row = con.execute("SELECT * FROM lms_discussions WHERE id=?", (did,)).fetchone()
        if not row: raise ValueError("Diskusi tidak ditemukan.")
        require_course(con, user, row["course_id"])
        if user["role"] == "lecturer" and row["course_id"] not in {r["course_id"] for r in con.execute("SELECT course_id FROM teaching_assignments WHERE lecturer_id=? UNION SELECT course_id FROM course_offerings WHERE lecturer_id=?", (user["id"], user["id"]))}: raise PermissionError("Anda tidak dapat memoderasi diskusi ini.")
        con.execute("UPDATE lms_discussions SET is_locked=?,is_pinned=?,updated_at=? WHERE id=?", (1 if body.get("isLocked", row["is_locked"]) else 0, 1 if body.get("isPinned", row["is_pinned"]) else 0, now_iso(), did))
        audit(con, user, "MODERATE", "lms-discussion", did)
        return {"ok": True}
    return None


def lms_delete(con: sqlite3.Connection, user: dict[str, Any], path: str, upload_dir: Path) -> dict[str, Any] | None:
    bookmark_match = re.fullmatch(r"/api/lms/materials/([^/]+)/bookmark", path)
    if bookmark_match:
        require_role(user, "learner")
        material_id = bookmark_match.group(1)
        con.execute("DELETE FROM lms_resource_bookmarks WHERE user_id=? AND material_id=?", (user["id"], material_id))
        return {"ok": True}
    file_match = re.fullmatch(r"/api/lms/files/([^/]+)", path)
    if file_match:
        require_role(user, "admin")
        file_id = file_match.group(1)
        row = con.execute("SELECT * FROM lms_files WHERE id=?", (file_id,)).fetchone()
        if not row: raise ValueError("File tidak ditemukan.")
        refs = con.execute("""SELECT (SELECT COUNT(*) FROM lms_materials WHERE file_id=?)
            +(SELECT COUNT(*) FROM lms_assignments WHERE attachment_file_id=?)
            +(SELECT COUNT(*) FROM lms_submissions WHERE file_id=?)
            +(SELECT COUNT(*) FROM lms_submission_versions WHERE file_id=?) AS n""",
            (file_id, file_id, file_id, file_id)).fetchone()["n"]
        if refs: raise ValueError("File masih digunakan sebagai lampiran konten akademik.")
        target=(upload_dir / row["stored_name"]).resolve()
        if upload_dir.resolve() in target.parents and target.is_file(): target.unlink()
        con.execute("DELETE FROM lms_files WHERE id=?", (file_id,))
        audit(con,user,"DELETE","lms-file",row["original_name"])
        return {"ok": True}
    match = re.fullmatch(r"/api/lms/(materials|assignments|questions|quizzes|discussions)/([^/]+)", path)
    if not match: return None
    kind, item_id = match.groups()
    table = {"materials":"lms_materials", "assignments":"lms_assignments", "questions":"lms_questions", "quizzes":"lms_quizzes", "discussions":"lms_discussions"}[kind]
    row = con.execute(f"SELECT * FROM {table} WHERE id=?", (item_id,)).fetchone()
    if not row: raise ValueError("Data tidak ditemukan.")
    if kind in {"assignments", "quizzes"}:
        require_role(user, "lecturer", "admin")
        _require_content_scope(con, user, row)
        dependent, foreign_key = ("lms_submissions", "assignment_id") if kind == "assignments" else ("lms_quiz_attempts", "quiz_id")
        if con.execute(f"SELECT 1 FROM {dependent} WHERE {foreign_key}=? LIMIT 1", (item_id,)).fetchone():
            raise ValueError("Aktivitas sudah memiliki riwayat. Gunakan status ditutup untuk menghentikan pengumpulan.")
    elif user["role"] == "lecturer":
        require_course(con, user, row["course_id"])
        if row["lecturer_id"] != user["id"] if "lecturer_id" in row.keys() else row["author_id"] != user["id"]:
            raise PermissionError("Anda bukan pemilik konten ini.")
    elif user["role"] != "admin":
        raise PermissionError("Role Anda tidak dapat menghapus konten ini.")
    if kind == "questions" and con.execute("SELECT 1 FROM lms_quiz_questions WHERE question_id=?", (item_id,)).fetchone():
        raise ValueError("Soal sudah digunakan dalam kuis dan tidak dapat dihapus.")
    con.execute(f"DELETE FROM {table} WHERE id=?", (item_id,))
    audit(con, user, "DELETE", f"lms-{kind[:-1]}", item_id)
    return {"ok": True}


def lms_download(con: sqlite3.Connection, user: dict[str, Any], file_id: str, upload_dir: Path) -> tuple[dict[str, Any], bytes]:
    row = _file_row(con, file_id, user)
    path = (upload_dir / row["stored_name"]).resolve()
    if upload_dir.resolve() not in path.parents or not path.is_file():
        raise ValueError("Berkas fisik tidak ditemukan. Pulihkan folder data/uploads/lms dari backup.")
    return dict(row), path.read_bytes()


def lms_export(con: sqlite3.Connection, upload_dir: Path) -> dict[str, Any]:
    result: dict[str, Any] = {}
    total = 0
    for table in LMS_TABLES:
        result[table] = [dict(r) for r in con.execute(f"SELECT * FROM {table}")]
    for file_row in result["lms_files"]:
        p = (upload_dir / file_row["stored_name"]).resolve()
        if upload_dir.resolve() not in p.parents or not p.is_file():
            raise ValueError(f"File {file_row['original_name']} tidak ditemukan; backup tidak dapat dibuat lengkap.")
        raw = p.read_bytes(); total += len(raw)
        if total > 25 * 1024 * 1024: raise ValueError("Total lampiran LMS melebihi 25 MB. Gunakan backup seluruh folder project.")
        file_row["data_base64"] = base64.b64encode(raw).decode("ascii")
    return result


def lms_import(con: sqlite3.Connection, payload: dict[str, Any], upload_dir: Path) -> None:
    if not isinstance(payload, dict): raise ValueError("Data LMS pada backup tidak valid.")
    for table in reversed(LMS_TABLES): con.execute(f"DELETE FROM {table}")
    upload_dir.mkdir(parents=True, exist_ok=True)
    file_fields = ["id","uploader_id","course_id","offering_id","original_name","stored_name","mime_type","size_bytes","sha256","visibility","created_at"]
    for row in payload.get("lms_files", []):
        if not con.execute("SELECT 1 FROM users WHERE id=?", (row.get("uploader_id"),)).fetchone(): continue
        try: raw = base64.b64decode(row.get("data_base64", ""), validate=True)
        except Exception: continue
        if len(raw) != int(row.get("size_bytes", -1)) or hashlib.sha256(raw).hexdigest() != row.get("sha256"): continue
        stored = f"{uuid.uuid4().hex}{Path(row.get('original_name','file.bin')).suffix.lower()}"
        (upload_dir / stored).write_bytes(raw)
        row["stored_name"] = stored
        con.execute(f"INSERT INTO lms_files({','.join(file_fields)}) VALUES({','.join('?' for _ in file_fields)})", tuple(row.get(k) for k in file_fields))
    fields = {
      "lms_materials":["id","course_id","lecturer_id","title","description","week_label","file_id","external_url","status","created_at","updated_at"],
      "lms_assignments":["id","course_id","offering_id","lecturer_id","title","instructions","due_at","max_score","attachment_file_id","status","allow_late","created_at","updated_at"],
      "lms_submissions":["id","assignment_id","learner_id","text_content","file_id","status","submitted_at","updated_at","score","feedback","graded_by","graded_at"],
      "lms_submission_versions":["submission_id","version","text_content","file_id","status","submitted_at","score","feedback","graded_at"],
      "lms_submission_revisions":["id","submission_id","reason","due_at","requested_by","requested_at","resolved_at"],
      "lms_questions":["id","course_id","lecturer_id","prompt","question_type","options_json","answer_key_json","explanation","points","created_at","updated_at"],
      "lms_quizzes":["id","course_id","offering_id","lecturer_id","title","instructions","duration_minutes","available_from","due_at","attempts_allowed","shuffle_questions","status","created_at","updated_at"],
      "lms_quiz_questions":["quiz_id","question_id","position","points"],
      "lms_quiz_attempts":["id","quiz_id","learner_id","attempt_no","started_at","submitted_at","status","score","max_score","auto_score","manual_score"],
      "lms_quiz_answers":["attempt_id","question_id","answer_json","is_correct","awarded_points","feedback","graded_by"],
      "lms_discussions":["id","course_id","author_id","title","body","is_pinned","is_locked","created_at","updated_at"],
      "lms_discussion_posts":["id","discussion_id","author_id","body","parent_id","created_at","edited_at"],
      "lms_notifications":["id","user_id","notification_type","title","body","target_page","target_id","read_at","created_at","dedup_key"],
      "lms_resource_bookmarks":["id","user_id","material_id","created_at"]
    }
    for table in LMS_TABLES:
        if table == "lms_files": continue
        cols = fields[table]
        for row in payload.get(table, []):
            if not isinstance(row, dict): continue
            if table in {"lms_materials","lms_assignments","lms_questions","lms_quizzes","lms_discussions"} and not con.execute("SELECT 1 FROM courses WHERE id=?", (row.get("course_id"),)).fetchone(): continue
            try: con.execute(f"INSERT INTO {table}({','.join(cols)}) VALUES({','.join('?' for _ in cols)})", tuple(row.get(k) for k in cols))
            except sqlite3.IntegrityError: continue
    _backfill_submissions(con)


def lms_reset(con: sqlite3.Connection, upload_dir: Path) -> None:
    for table in reversed(LMS_TABLES):
        con.execute(f"DELETE FROM {table}")
    for p in upload_dir.glob("*"):
        if p.is_file(): p.unlink()
