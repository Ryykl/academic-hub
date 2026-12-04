from __future__ import annotations

import hashlib
import hmac
import json
import logging
import mimetypes
import os
import re
import secrets
import sqlite3
import sys
import threading
import time
import urllib.parse
import webbrowser
from datetime import datetime, timedelta, timezone
from contextlib import contextmanager
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any

from academic_management import am_init, academic_get, academic_post, academic_put, academic_delete, academic_reset_demo, _academic_export, _academic_import
from lms_management import lms_init, lms_get, lms_overview, lms_post, lms_put, lms_delete, lms_download, lms_export, lms_import, lms_reset
from academic_intelligence import init as intelligence_init, overview as intelligence_overview, early_warning as intelligence_early_warning, outcome_progress as intelligence_outcomes, lecturer_performance as intelligence_lecturer, report as intelligence_report, save_outcome as intelligence_save_outcome, assistant as intelligence_assistant, program_analytics as intelligence_program, save_evidence as intelligence_save_evidence
from academic_reasoning import analyze as academic_reasoning_analyze
from local_ai import init as local_ai_init, status as local_ai_status, chat as local_ai_chat, conversations as local_ai_conversations, conversation_detail as local_ai_conversation_detail
import local_ai
import knowledge_check
import course_lessons
from php_runtime import php_status, run_php, PhpRuntimeUnavailable, PhpRateLimitError, PhpRunnerBusyError
import learning_progress

ROOT = Path(__file__).resolve().parent
LOGGER = logging.getLogger(__name__)
DATA_DIR = ROOT / "data"
UPLOAD_DIR = Path(os.environ.get("ACADEMIC_HUB_UPLOAD_DIR", str(DATA_DIR / "uploads"))).resolve()
DB_PATH = Path(os.environ.get("ACADEMIC_HUB_DB", str(DATA_DIR / "academic_hub.sqlite3"))).resolve()
SEED_PATH = DATA_DIR / "academic-data.seed.json"
PORT = int(os.environ.get("ACADEMIC_HUB_PORT", "8903"))
HOST = "127.0.0.1"
SESSION_COOKIE = "ah_session"
SESSION_TTL_HOURS = 8
PBKDF2_ITERATIONS = 310_000
MAX_BODY = 45 * 1024 * 1024
DB_LOCK = threading.RLock()

DEMO_USERS = [
    {"id": "demo-learner", "name": "Ibnu Fajril Huda", "email": "learner@academichub.local", "role": "learner", "password": "learner123", "status": "active", "studentId": "SI-2026-001", "program": "Sistem Informasi"},
    {"id": "demo-lecturer", "name": "Angga Pramadjaya, S.Kom., M.M., M.Kom.", "email": "lecturer@academichub.local", "role": "lecturer", "password": "lecturer123", "status": "active", "employeeId": "DSN-DEMO", "assignedCourseIds": []},
    {"id": "demo-admin", "name": "Administrator", "email": "admin@academichub.local", "role": "admin", "password": "admin123", "status": "active", "employeeId": "ADM-001"},
]
RECORD_TYPES = ["materials", "assignments", "assessments", "submissions", "grades", "attendance", "announcements", "calendarEvents", "notes", "bookmarks", "history"]
STATE_ARRAYS = RECORD_TYPES + ["enrollments", "teachingAssignments", "audit", "extraCourses"]
ROLE_MUTABLE = {
    "learner": {"submissions", "notes", "bookmarks", "history"},
    "lecturer": {"materials", "assignments", "assessments", "grades", "attendance", "announcements", "calendarEvents"},
    "admin": {"enrollments", "teachingAssignments", "extraCourses"},
}


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


def iso_now() -> str:
    return utcnow().isoformat(timespec="seconds").replace("+00:00", "Z")


def json_dumps(value: Any) -> str:
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"), sort_keys=True)


def json_loads(value: str | None, default: Any = None) -> Any:
    if not value:
        return default
    try:
        return json.loads(value)
    except (TypeError, json.JSONDecodeError):
        return default


def connect() -> sqlite3.Connection:
    con = sqlite3.connect(DB_PATH, timeout=15)
    con.row_factory = sqlite3.Row
    con.execute("PRAGMA foreign_keys = ON")
    con.execute("PRAGMA journal_mode = WAL")
    con.execute("PRAGMA busy_timeout = 15000")
    return con


@contextmanager
def db_session():
    con = connect()
    try:
        yield con
        con.commit()
    except Exception:
        con.rollback()
        raise
    finally:
        con.close()


def hash_password(password: str, salt: bytes | None = None) -> str:
    salt = salt or secrets.token_bytes(16)
    derived = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, PBKDF2_ITERATIONS)
    return f"pbkdf2_sha256${PBKDF2_ITERATIONS}${salt.hex()}${derived.hex()}"


def verify_password(password: str, encoded: str) -> bool:
    try:
        algorithm, iterations, salt_hex, expected = encoded.split("$", 3)
        if algorithm != "pbkdf2_sha256":
            return False
        actual = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), bytes.fromhex(salt_hex), int(iterations)).hex()
        return hmac.compare_digest(actual, expected)
    except Exception:
        return False


def safe_user(row: sqlite3.Row | dict[str, Any]) -> dict[str, Any]:
    data = dict(row)
    return {
        "id": data["id"], "name": data["name"], "email": data["email"], "role": data["role"],
        "status": data["status"], "studentId": data.get("student_id", "") or "",
        "employeeId": data.get("employee_id", "") or "", "program": data.get("program", "") or "",
        "assignedCourseIds": json_loads(data.get("assigned_course_ids_json"), []),
    }


def get_seed() -> dict[str, Any]:
    return json.loads(SEED_PATH.read_text(encoding="utf-8"))


def default_state(seed: dict[str, Any]) -> dict[str, Any]:
    courses = seed.get("courses", [])
    return {
        "enrollments": [{"id": f"seed-enr-{c['id']}", "userId": "demo-learner", "courseId": c["id"], "status": "active", "enrolledAt": iso_now()} for c in courses],
        "teachingAssignments": [{"id": f"seed-teach-{c['id']}", "lecturerId": "demo-lecturer", "courseId": c["id"], "assignedAt": iso_now()} for c in courses],
        "materials": [], "assignments": [], "assessments": [], "submissions": [], "grades": [], "attendance": [],
        "announcements": [], "calendarEvents": [], "notes": [], "bookmarks": [], "history": [], "audit": [],
        "courseOverrides": {}, "extraCourses": [], "selectedGradeItemId": "",
        "semester": {"name": f"Semester {seed.get('semester', 'III')} · {seed.get('program', 'Sistem Informasi')}", "academicYear": "2026/2027", "term": "Ganjil", "status": "Aktif", "startDate": "", "endDate": ""},
    }


def init_db() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
    seed = get_seed()
    with DB_LOCK, db_session() as con:
        con.executescript("""
        CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL COLLATE NOCASE UNIQUE,
            role TEXT NOT NULL CHECK(role IN ('learner','lecturer','admin')),
            password_hash TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','inactive')),
            student_id TEXT DEFAULT '', employee_id TEXT DEFAULT '', program TEXT DEFAULT '',
            assigned_course_ids_json TEXT NOT NULL DEFAULT '[]', created_at TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS courses (
            id TEXT PRIMARY KEY, code TEXT DEFAULT '', name TEXT NOT NULL, sks INTEGER NOT NULL DEFAULT 3,
            is_extra INTEGER NOT NULL DEFAULT 0, payload_json TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS sessions (
            token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            csrf_token TEXT NOT NULL, created_at TEXT NOT NULL, expires_at TEXT NOT NULL,
            snapshot_json TEXT NOT NULL DEFAULT '{}'
        );
        CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
        CREATE TABLE IF NOT EXISTS enrollments (
            id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
            status TEXT NOT NULL DEFAULT 'active', enrolled_at TEXT NOT NULL,
            UNIQUE(user_id, course_id)
        );
        CREATE TABLE IF NOT EXISTS teaching_assignments (
            id TEXT PRIMARY KEY, lecturer_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
            assigned_at TEXT NOT NULL, UNIQUE(lecturer_id, course_id)
        );
        CREATE TABLE IF NOT EXISTS academic_records (
            entity_type TEXT NOT NULL, id TEXT NOT NULL,
            user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
            course_id TEXT REFERENCES courses(id) ON DELETE CASCADE,
            author_id TEXT REFERENCES users(id) ON DELETE SET NULL,
            payload_json TEXT NOT NULL, PRIMARY KEY(entity_type, id)
        );
        CREATE INDEX IF NOT EXISTS idx_records_course ON academic_records(course_id, entity_type);
        CREATE INDEX IF NOT EXISTS idx_records_user ON academic_records(user_id, entity_type);
        CREATE INDEX IF NOT EXISTS idx_records_author ON academic_records(author_id, entity_type);
        CREATE TABLE IF NOT EXISTS app_config (key TEXT PRIMARY KEY, payload_json TEXT NOT NULL);
        CREATE TABLE IF NOT EXISTS audit_events (
            id TEXT PRIMARY KEY, at TEXT NOT NULL, actor_id TEXT REFERENCES users(id) ON DELETE SET NULL,
            actor TEXT NOT NULL, role TEXT NOT NULL, action TEXT NOT NULL, entity TEXT NOT NULL, detail TEXT NOT NULL
        );
        CREATE INDEX IF NOT EXISTS idx_audit_at ON audit_events(at DESC);
        CREATE TABLE IF NOT EXISTS learning_progress (
            user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE, payload_json TEXT NOT NULL, updated_at TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS learner_spaces (
            user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE, payload_json TEXT NOT NULL, updated_at TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS login_attempts (
            email TEXT PRIMARY KEY COLLATE NOCASE, failures INTEGER NOT NULL DEFAULT 0, locked_until TEXT NOT NULL DEFAULT ''
        );
        CREATE TABLE IF NOT EXISTS app_meta (key TEXT PRIMARY KEY, value TEXT NOT NULL);
        """)
        learning_progress.init(con)
        # Seed only on an empty database. Never overwrite a user's existing database.
        count = con.execute("SELECT COUNT(*) AS n FROM users").fetchone()["n"]
        if count == 0:
            for u in DEMO_USERS:
                con.execute("""INSERT INTO users(id,name,email,role,password_hash,status,student_id,employee_id,program,assigned_course_ids_json,created_at)
                    VALUES(?,?,?,?,?,?,?,?,?,?,?)""", (
                    u["id"], u["name"], u["email"], u["role"], hash_password(u["password"]), u["status"],
                    u.get("studentId", ""), u.get("employeeId", ""), u.get("program", ""), json_dumps(u.get("assignedCourseIds", [])), iso_now()
                ))
            for c in seed.get("courses", []):
                con.execute("INSERT OR IGNORE INTO courses(id,code,name,sks,is_extra,payload_json) VALUES(?,?,?,?,0,?)",
                            (c["id"], c.get("code", ""), c["name"], int(c.get("sks", 3)), json_dumps(c)))
            state = default_state(seed)
            con.execute("INSERT OR REPLACE INTO app_config(key,payload_json) VALUES('semester',?)", (json_dumps(state["semester"]),))
            con.execute("INSERT OR REPLACE INTO app_config(key,payload_json) VALUES('courseOverrides',?)", (json_dumps({}),))
            for item in state["enrollments"]:
                con.execute("INSERT OR IGNORE INTO enrollments(id,user_id,course_id,status,enrolled_at) VALUES(?,?,?,?,?)", (item["id"], item["userId"], item["courseId"], item["status"], item["enrolledAt"]))
            for item in state["teachingAssignments"]:
                con.execute("INSERT OR IGNORE INTO teaching_assignments(id,lecturer_id,course_id,assigned_at) VALUES(?,?,?,?)", (item["id"], item["lecturerId"], item["courseId"], item["assignedAt"]))
            con.execute("INSERT OR REPLACE INTO app_meta(key,value) VALUES('schema_version','1')")
            con.execute("INSERT OR REPLACE INTO app_meta(key,value) VALUES('created_at',?)", (iso_now(),))
        else:
            # Ensure current RPS seed courses are present without overwriting administrator edits.
            for c in seed.get("courses", []):
                con.execute("INSERT OR IGNORE INTO courses(id,code,name,sks,is_extra,payload_json) VALUES(?,?,?,?,0,?)",
                            (c["id"], c.get("code", ""), c["name"], int(c.get("sks", 3)), json_dumps(c)))
            con.execute("INSERT OR IGNORE INTO app_config(key,payload_json) VALUES('semester',?)", (json_dumps(default_state(seed)["semester"]),))
            con.execute("INSERT OR IGNORE INTO app_config(key,payload_json) VALUES('courseOverrides',?)", (json_dumps({}),))

        # Rename the original placeholder accounts once; names edited later are kept.
        for demo_id, old_name in (("demo-learner", "Mahasiswa Demo"), ("demo-lecturer", "Dosen Demo")):
            new_name = next(u["name"] for u in DEMO_USERS if u["id"] == demo_id)
            con.execute("UPDATE users SET name=? WHERE id=? AND name=?", (new_name, demo_id, old_name))

        am_init(con, seed)
        lms_init(con)
        knowledge_check.init(con)
        course_lessons.init(con)
        intelligence_init(con)
        local_ai_init(con)


def user_row(con: sqlite3.Connection, user_id: str):
    return con.execute("SELECT * FROM users WHERE id=?", (user_id,)).fetchone()


def find_session(con: sqlite3.Connection, cookie_header: str | None):
    if not cookie_header:
        return None
    token = ""
    for part in cookie_header.split(";"):
        name, sep, value = part.strip().partition("=")
        if sep and name == SESSION_COOKIE:
            token = value
            break
    if not token:
        return None
    token_hash = hashlib.sha256(token.encode()).hexdigest()
    row = con.execute("SELECT * FROM sessions WHERE token_hash=?", (token_hash,)).fetchone()
    if not row:
        return None
    if row["expires_at"] < iso_now():
        con.execute("DELETE FROM sessions WHERE token_hash=?", (token_hash,))
        return None
    user = user_row(con, row["user_id"])
    if not user or user["status"] != "active":
        con.execute("DELETE FROM sessions WHERE token_hash=?", (token_hash,))
        return None
    return {"row": row, "user": safe_user(user), "token_hash": token_hash}


def load_state(con: sqlite3.Connection) -> dict[str, Any]:
    state = {"users": [], "enrollments": [], "teachingAssignments": [], "materials": [], "assignments": [], "assessments": [], "submissions": [], "grades": [], "attendance": [], "announcements": [], "calendarEvents": [], "notes": [], "bookmarks": [], "history": [], "audit": [], "courseOverrides": {}, "extraCourses": [], "selectedGradeItemId": "", "semester": {}}
    state["users"] = [safe_user(r) for r in con.execute("SELECT * FROM users ORDER BY role,name")]
    state["enrollments"] = [{"id": r["id"], "userId": r["user_id"], "courseId": r["course_id"], "status": r["status"], "enrolledAt": r["enrolled_at"]} for r in con.execute("SELECT * FROM enrollments")]
    state["teachingAssignments"] = [{"id": r["id"], "lecturerId": r["lecturer_id"], "courseId": r["course_id"], "assignedAt": r["assigned_at"]} for r in con.execute("SELECT * FROM teaching_assignments")]
    for entity in RECORD_TYPES:
        state[entity] = [json_loads(r["payload_json"], {}) for r in con.execute("SELECT payload_json FROM academic_records WHERE entity_type=?", (entity,))]
    state["audit"] = [{"id": r["id"], "at": r["at"], "actorId": r["actor_id"], "actor": r["actor"], "role": r["role"], "action": r["action"], "entity": r["entity"], "detail": r["detail"]} for r in con.execute("SELECT * FROM audit_events ORDER BY at DESC LIMIT 500")]
    for key in ["semester", "courseOverrides"]:
        row = con.execute("SELECT payload_json FROM app_config WHERE key=?", (key,)).fetchone()
        state[key] = json_loads(row["payload_json"], {} if key == "courseOverrides" else {}) if row else {}
    state["extraCourses"] = [json_loads(r["payload_json"], {}) for r in con.execute("SELECT payload_json FROM courses WHERE is_extra=1 ORDER BY name")]
    return state


def user_assigned_courses(con: sqlite3.Connection, user_id: str) -> set[str]:
    return {r["course_id"] for r in con.execute("SELECT course_id FROM teaching_assignments WHERE lecturer_id=?", (user_id,))}


def user_enrolled_courses(con: sqlite3.Connection, user_id: str) -> set[str]:
    return {r["course_id"] for r in con.execute("""
        SELECT course_id FROM enrollments WHERE user_id=? AND status='active'
        UNION SELECT course_id FROM academic_enrollments WHERE learner_id=? AND status='active'
    """, (user_id, user_id))}


def filter_state(con: sqlite3.Connection, full: dict[str, Any], user: dict[str, Any] | None) -> dict[str, Any]:
    if not user:
        return {"users": [], "enrollments": [], "teachingAssignments": [], "materials": [], "assignments": [], "assessments": [], "submissions": [], "grades": [], "attendance": [], "announcements": [], "calendarEvents": [], "notes": [], "bookmarks": [], "history": [], "audit": [], "courseOverrides": full.get("courseOverrides", {}), "extraCourses": full.get("extraCourses", []), "selectedGradeItemId": "", "semester": full.get("semester", {})}
    role, uid = user["role"], user["id"]
    if role == "admin":
        result = {**full, "users": full["users"]}
        # Personal learner notes, bookmarks, and learning history are not part of the admin workspace.
        result["notes"] = []
        result["bookmarks"] = []
        result["history"] = []
        return result
    if role == "learner":
        enrolled = user_enrolled_courses(con, uid)
        result = {k: [] for k in STATE_ARRAYS}
        result.update({"users": [u for u in full["users"] if u["id"] == uid], "courseOverrides": full["courseOverrides"], "extraCourses": full["extraCourses"], "semester": full["semester"], "selectedGradeItemId": ""})
        result["enrollments"] = [e for e in full["enrollments"] if e["userId"] == uid]
        for key in ["materials", "assignments", "assessments"]:
            result[key] = [x for x in full[key] if x.get("courseId") in enrolled and x.get("status") == "published"]
        result["submissions"] = [x for x in full["submissions"] if x.get("userId") == uid]
        result["grades"] = [x for x in full["grades"] if x.get("userId") == uid]
        result["attendance"] = [x for x in full["attendance"] if x.get("userId") == uid]
        result["announcements"] = [x for x in full["announcements"] if x.get("courseId") == "all" or x.get("courseId") in enrolled]
        result["calendarEvents"] = [x for x in full["calendarEvents"] if x.get("courseId") == "all" or x.get("courseId") in enrolled]
        for key in ["notes", "bookmarks", "history"]:
            result[key] = [x for x in full[key] if x.get("userId") == uid]
        result["audit"] = []
        result["teachingAssignments"] = []
        return result
    assigned = user_assigned_courses(con, uid)
    student_ids = {e["userId"] for e in full["enrollments"] if e["courseId"] in assigned and e["status"] == "active"}
    result = {k: [] for k in STATE_ARRAYS}
    result.update({"users": [u for u in full["users"] if u["id"] == uid or u["id"] in student_ids], "courseOverrides": full["courseOverrides"], "extraCourses": full["extraCourses"], "semester": full["semester"], "selectedGradeItemId": full.get("selectedGradeItemId", "")})
    result["teachingAssignments"] = [a for a in full["teachingAssignments"] if a["lecturerId"] == uid]
    result["enrollments"] = [e for e in full["enrollments"] if e["courseId"] in assigned]
    for key in ["materials", "assignments", "assessments", "submissions", "grades", "attendance"]:
        result[key] = [x for x in full[key] if x.get("courseId") in assigned]
    result["announcements"] = [x for x in full["announcements"] if x.get("authorId") == uid or x.get("courseId") in assigned or x.get("courseId") == "all"]
    result["calendarEvents"] = [x for x in full["calendarEvents"] if x.get("authorId") == uid or x.get("courseId") in assigned or x.get("courseId") == "all"]
    result["notes"] = []
    result["bookmarks"] = []
    result["history"] = []
    result["audit"] = []
    return result


def record_key(item: dict[str, Any], entity: str) -> str:
    if item.get("id"):
        return str(item["id"])
    if entity == "grades":
        return f"{item.get('userId','')}|{item.get('itemId','')}"
    if entity == "attendance":
        return f"{item.get('userId','')}|{item.get('courseId','')}|{item.get('meetingNo','')}"
    return hashlib.sha256(json_dumps(item).encode()).hexdigest()[:24]


def same(a: Any, b: Any) -> bool:
    return json_dumps(a) == json_dumps(b)


def course_exists(con: sqlite3.Connection, course_id: str) -> bool:
    return bool(con.execute("SELECT 1 FROM courses WHERE id=?", (course_id,)).fetchone())


def validate_text(value: Any, label: str, maximum: int = 12000, required: bool = False) -> str:
    text = str(value or "").strip()
    if required and not text:
        raise ValueError(f"{label} wajib diisi.")
    if len(text) > maximum:
        raise ValueError(f"{label} melebihi batas {maximum} karakter.")
    return text


def validate_record(con: sqlite3.Connection, role: str, user: dict[str, Any], entity: str, item: dict[str, Any], full: dict[str, Any]) -> None:
    if not isinstance(item, dict):
        raise ValueError("Format record tidak valid.")
    if len(json_dumps(item)) > 100_000:
        raise ValueError("Record terlalu besar.")
    uid = user["id"]
    course_id = str(item.get("courseId", ""))
    if entity in {"materials", "assignments", "assessments", "submissions", "grades", "attendance"} and not course_exists(con, course_id):
        raise ValueError("Mata kuliah tidak ditemukan.")
    if role == "learner":
        if entity in {"submissions", "notes", "bookmarks", "history"} and item.get("userId") != uid:
            raise PermissionError("Learner hanya boleh mengubah data miliknya sendiri.")
        if entity == "submissions":
            if course_id not in user_enrolled_courses(con, uid):
                raise PermissionError("Anda belum terdaftar pada mata kuliah ini.")
            kind = item.get("kind")
            collection = "assignments" if kind == "assignment" else "assessments" if kind == "assessment" else None
            if not collection:
                raise ValueError("Jenis submission tidak valid.")
            target = next((x for x in full[collection] if x.get("id") == item.get("itemId") and x.get("courseId") == course_id and x.get("status") == "published"), None)
            if not target:
                raise PermissionError("Tugas/asesmen tidak tersedia untuk dikumpulkan.")
            validate_text(item.get("answer"), "Jawaban", 20000, True)
            validate_text(item.get("url"), "URL", 2000)
        elif entity == "notes":
            validate_text(item.get("title"), "Judul catatan", 200, True)
            validate_text(item.get("content"), "Isi catatan", 20000)
        elif entity == "bookmarks":
            material = next((m for m in full["materials"] if m.get("id") == item.get("materialId") and m.get("status") == "published" and m.get("courseId") in user_enrolled_courses(con, uid)), None)
            if not material:
                raise PermissionError("Materi yang ditandai tidak tersedia.")
        return
    if role == "lecturer":
        assigned = user_assigned_courses(con, uid)
        if entity in {"materials", "assignments", "assessments"}:
            if course_id not in assigned:
                raise PermissionError("Dosen tidak memiliki penugasan pada mata kuliah ini.")
            existing = next((x for x in full.get(entity, []) if x.get("id") == item.get("id")), None)
            if item.get("authorId") != uid and not (existing and existing.get("authorId") == item.get("authorId")):
                raise PermissionError("Konten baru harus dibuat oleh dosen yang sedang login.")
            if item.get("status") not in {"draft", "published"}:
                raise ValueError("Status publikasi tidak valid.")
            validate_text(item.get("title"), "Judul", 250, True)
        elif entity == "grades":
            if course_id not in assigned or item.get("graderId") != uid:
                raise PermissionError("Dosen tidak berwenang memberi nilai pada mata kuliah ini.")
            if item.get("userId") not in {e["userId"] for e in full["enrollments"] if e["courseId"] == course_id and e["status"] == "active"}:
                raise PermissionError("Mahasiswa tidak terdaftar pada mata kuliah ini.")
            score = float(item.get("score", -1))
            if not 0 <= score <= 100:
                raise ValueError("Nilai harus berada pada rentang 0–100.")
            target = next((x for x in full["assignments"] + full["assessments"] if x.get("id") == item.get("itemId") and x.get("courseId") == course_id), None)
            if not target:
                raise ValueError("Komponen penilaian tidak ditemukan.")
        elif entity == "attendance":
            if course_id not in assigned or item.get("lecturerId") != uid:
                raise PermissionError("Dosen tidak berwenang mencatat kehadiran mata kuliah ini.")
            if item.get("userId") not in {e["userId"] for e in full["enrollments"] if e["courseId"] == course_id and e["status"] == "active"}:
                raise PermissionError("Mahasiswa tidak terdaftar pada mata kuliah ini.")
            if item.get("status") not in {"present", "late", "absent"}:
                raise ValueError("Status kehadiran tidak valid.")
        elif entity in {"announcements", "calendarEvents"}:
            if item.get("authorId") != uid:
                raise PermissionError("Pengumuman harus dibuat oleh dosen yang sedang login.")
            if item.get("courseId") != "all" and item.get("courseId") not in assigned:
                raise PermissionError("Dosen tidak memiliki penugasan pada mata kuliah ini.")
            validate_text(item.get("title"), "Judul", 250, True)
        return
    if role == "admin":
        if entity == "enrollments":
            target = user_row(con, str(item.get("userId", "")))
            if not target or target["role"] != "learner" or target["status"] != "active" or not course_exists(con, course_id):
                raise ValueError("Enrollment harus menghubungkan learner aktif dan mata kuliah yang valid.")
            if item.get("status") not in {"active", "inactive"}:
                raise ValueError("Status enrollment tidak valid.")
        elif entity == "teachingAssignments":
            target = user_row(con, str(item.get("lecturerId", "")))
            if not target or target["role"] != "lecturer" or target["status"] != "active" or not course_exists(con, course_id):
                raise ValueError("Penugasan harus menghubungkan dosen aktif dan mata kuliah yang valid.")
        elif entity == "extraCourses":
            validate_text(item.get("name"), "Nama mata kuliah", 250, True)
            sks = int(item.get("sks", 0))
            if not 1 <= sks <= 8:
                raise ValueError("SKS harus antara 1 sampai 8.")
        return


def replace_record_collection(con: sqlite3.Connection, entity: str, records: list[dict[str, Any]]) -> None:
    con.execute("DELETE FROM academic_records WHERE entity_type=?", (entity,))
    for item in records:
        entity_id = record_key(item, entity)
        user_id = item.get("userId")
        author_id = item.get("authorId") or item.get("graderId") or item.get("lecturerId")
        course_id = item.get("courseId")
        if course_id == "all" or not course_id:
            course_id = None
        if course_id and not course_exists(con, str(course_id)):
            raise ValueError(f"Course reference tidak valid pada {entity}.")
        con.execute("INSERT INTO academic_records(entity_type,id,user_id,course_id,author_id,payload_json) VALUES(?,?,?,?,?,?)",
                    (entity, entity_id, user_id, course_id, author_id, json_dumps(item)))


def upsert_record_collection(con: sqlite3.Connection, entity: str, current: list[dict[str, Any]]) -> None:
    con.execute("DELETE FROM academic_records WHERE entity_type=?", (entity,))
    for item in current:
        entity_id = record_key(item, entity)
        user_id = item.get("userId")
        author_id = item.get("authorId") or item.get("graderId") or item.get("lecturerId")
        course_id = item.get("courseId")
        if course_id == "all" or not course_id:
            course_id = None
        if course_id and not course_exists(con, str(course_id)):
            raise ValueError(f"Course reference tidak valid pada {entity}.")
        con.execute("INSERT INTO academic_records(entity_type,id,user_id,course_id,author_id,payload_json) VALUES(?,?,?,?,?,?)",
                    (entity, entity_id, user_id, course_id, author_id, json_dumps(item)))


def merge_list(base: list[dict[str, Any]], incoming: list[dict[str, Any]], current: list[dict[str, Any]], entity: str, con, role, user, full) -> tuple[list[dict[str, Any]], int]:
    b = {record_key(x, entity): x for x in base if isinstance(x, dict)}
    n = {record_key(x, entity): x for x in incoming if isinstance(x, dict)}
    c = {record_key(x, entity): x for x in current if isinstance(x, dict)}
    changed = 0
    for key in set(b) | set(n):
        old_client, new_client = b.get(key), n.get(key)
        if same(old_client, new_client):
            continue
        if not same(c.get(key), old_client):
            raise RuntimeError(f"Konflik perubahan pada {entity}. Muat ulang halaman lalu ulangi tindakan.")
        if new_client is None:
            c.pop(key, None)
        else:
            validate_record(con, role, user, entity, new_client, full)
            c[key] = new_client
        changed += 1
    return list(c.values()), changed


def merge_object(base: dict[str, Any], incoming: dict[str, Any], current: dict[str, Any]) -> tuple[dict[str, Any], int]:
    result = dict(current)
    changed = 0
    for key in set(base) | set(incoming):
        old, new = base.get(key), incoming.get(key)
        if same(old, new):
            continue
        if not same(current.get(key), old):
            raise RuntimeError("Konflik perubahan konfigurasi kurikulum. Muat ulang halaman.")
        if new is None:
            result.pop(key, None)
        else:
            result[key] = new
        changed += 1
    return result, changed


def validate_state_shape(payload: Any) -> dict[str, Any]:
    if not isinstance(payload, dict):
        raise ValueError("Payload state tidak valid.")
    result = {}
    for key in STATE_ARRAYS:
        value = payload.get(key, [])
        if not isinstance(value, list) or len(value) > 10000:
            raise ValueError(f"Struktur {key} tidak valid.")
        result[key] = value
    for key in ["semester", "courseOverrides"]:
        value = payload.get(key, {})
        if not isinstance(value, dict):
            raise ValueError(f"Struktur {key} tidak valid.")
        result[key] = value
    result["selectedGradeItemId"] = str(payload.get("selectedGradeItemId", ""))[:120]
    return result


def sync_state(con: sqlite3.Connection, session: dict[str, Any], incoming_raw: Any) -> dict[str, Any]:
    user = session["user"]
    role = user["role"]
    incoming = validate_state_shape(incoming_raw)
    base = json_loads(session["row"]["snapshot_json"], {})
    full = load_state(con)
    changed_total = 0
    allowed = ROLE_MUTABLE[role]
    allowed_config = {"courseOverrides", "semester"} if role == "admin" else set()
    for key in STATE_ARRAYS:
        if key == "audit":  # Audit events are server-owned and never accepted from clients.
            continue
        if key not in allowed and not same(base.get(key, []), incoming.get(key, [])):
            raise PermissionError(f"Role {role} tidak diizinkan mengubah koleksi {key}.")
    for key in ["courseOverrides", "semester"]:
        if key not in allowed_config and not same(base.get(key, {}), incoming.get(key, {})):
            raise PermissionError(f"Role {role} tidak diizinkan mengubah konfigurasi {key}.")
    for entity in allowed:
        if entity in {"enrollments", "teachingAssignments"} or entity in RECORD_TYPES or entity == "extraCourses":
            current_list = full.get(entity, [])
            base_list = base.get(entity, [])
            incoming_list = incoming.get(entity, [])
            merged, changed = merge_list(base_list, incoming_list, current_list, entity, con, role, user, full)
            if changed:
                changed_total += changed
                if entity == "enrollments":
                    con.execute("DELETE FROM enrollments")
                    for x in merged:
                        validate_record(con, role, user, entity, x, full)
                        con.execute("INSERT INTO enrollments(id,user_id,course_id,status,enrolled_at) VALUES(?,?,?,?,?)", (x["id"], x["userId"], x["courseId"], x.get("status", "active"), x.get("enrolledAt", iso_now())))
                elif entity == "teachingAssignments":
                    con.execute("DELETE FROM teaching_assignments")
                    for x in merged:
                        validate_record(con, role, user, entity, x, full)
                        con.execute("INSERT INTO teaching_assignments(id,lecturer_id,course_id,assigned_at) VALUES(?,?,?,?)", (x["id"], x["lecturerId"], x["courseId"], x.get("assignedAt", iso_now())))
                elif entity == "extraCourses":
                    merged_ids = {str(x.get("id")) for x in merged}
                    existing_ids = {r["id"] for r in con.execute("SELECT id FROM courses WHERE is_extra=1")}
                    for removed_id in existing_ids - merged_ids:
                        con.execute("DELETE FROM courses WHERE id=? AND is_extra=1", (removed_id,))
                    for x in merged:
                        validate_record(con, role, user, entity, x, full)
                        con.execute("INSERT INTO courses(id,code,name,sks,is_extra,payload_json) VALUES(?,?,?,?,1,?) ON CONFLICT(id) DO UPDATE SET code=excluded.code,name=excluded.name,sks=excluded.sks,payload_json=excluded.payload_json WHERE courses.is_extra=1", (x["id"], x.get("code", ""), x["name"], int(x.get("sks", 3)), json_dumps(x)))
                else:
                    upsert_record_collection(con, entity, merged)
    if role == "admin":
        new_overrides, changed = merge_object(base.get("courseOverrides", {}), incoming.get("courseOverrides", {}), full.get("courseOverrides", {}))
        if changed:
            # Only the editable metadata fields may be overridden. RPS meeting rows remain source-backed.
            allowed_fields = {"code", "name", "sks", "lecturer", "cpmk", "cpl"}
            for course_id, fields in new_overrides.items():
                if not course_exists(con, course_id) or not isinstance(fields, dict) or set(fields) - allowed_fields:
                    raise ValueError("Perubahan katalog mata kuliah tidak valid.")
                if "sks" in fields and not 1 <= int(fields["sks"]) <= 8:
                    raise ValueError("SKS harus antara 1 sampai 8.")
            con.execute("INSERT OR REPLACE INTO app_config(key,payload_json) VALUES('courseOverrides',?)", (json_dumps(new_overrides),))
            changed_total += changed
        if not same(base.get("semester", {}), incoming.get("semester", {})):
            if not same(full.get("semester", {}), base.get("semester", {})):
                raise RuntimeError("Konflik konfigurasi semester. Muat ulang halaman.")
            semester = incoming["semester"]
            for field in ["name", "academicYear", "term", "status", "startDate", "endDate"]:
                validate_text(semester.get(field, ""), f"Semester {field}", 120)
            if semester.get("term") not in {"Ganjil", "Genap", "Antara"} or semester.get("status") not in {"Aktif", "Arsip", "Persiapan"}:
                raise ValueError("Konfigurasi semester tidak valid.")
            con.execute("INSERT OR REPLACE INTO app_config(key,payload_json) VALUES('semester',?)", (json_dumps(semester),))
            changed_total += 1
    if changed_total:
        add_audit(con, user, "SYNC", "academic-data", f"{changed_total} perubahan data tersimpan")
    full_after = load_state(con)
    filtered = filter_state(con, full_after, user)
    con.execute("UPDATE sessions SET snapshot_json=? WHERE token_hash=?", (json_dumps(filtered), session["token_hash"]))
    return {"ok": True, "changed": changed_total, "state": filtered}


def add_audit(con: sqlite3.Connection, user: dict[str, Any] | None, action: str, entity: str, detail: str) -> None:
    uid = user["id"] if user else None
    actor = user["name"] if user else "System"
    role = user["role"] if user else "system"
    con.execute("INSERT INTO audit_events(id,at,actor_id,actor,role,action,entity,detail) VALUES(?,?,?,?,?,?,?,?)",
                ("audit-" + secrets.token_hex(10), iso_now(), uid, actor, role, str(action)[:80], str(entity)[:100], str(detail)[:1000]))


def learner_space(con: sqlite3.Connection, user_id: str) -> dict[str, Any]:
    row = con.execute("SELECT payload_json FROM learner_spaces WHERE user_id=?", (user_id,)).fetchone()
    return json_loads(row["payload_json"], {"completedMeetings": [], "tasks": [], "resources": [], "events": [], "grades": {}, "notes": {}}) if row else {"completedMeetings": [], "tasks": [], "resources": [], "events": [], "grades": {}, "notes": {}}


def bootstrap_payload(con: sqlite3.Connection, user: dict[str, Any] | None, csrf: str | None, token_hash: str | None = None) -> dict[str, Any]:
    full = load_state(con)
    filtered = filter_state(con, full, user)
    if user and token_hash:
        con.execute("UPDATE sessions SET snapshot_json=? WHERE token_hash=?", (json_dumps(filtered), token_hash))
    return {
        "ok": True, "authenticated": bool(user), "user": user, "csrf": csrf,
        "state": filtered, "learningProgress": learning_progress.read(con, user["id"]) if user and user["role"] == "learner" else None,
        "learnerSpace": learner_space(con, user["id"]) if user and user["role"] == "learner" else None,
        "database": "SQLite", "revision": 1,
    }


def require_admin(user: dict[str, Any] | None) -> None:
    if not user or user["role"] != "admin":
        raise PermissionError("Hanya Administrator yang dapat melakukan tindakan ini.")


def create_user(con: sqlite3.Connection, actor: dict[str, Any], body: dict[str, Any]) -> dict[str, Any]:
    require_admin(actor)
    name = validate_text(body.get("name"), "Nama", 160, True)
    email = validate_text(body.get("email"), "Email", 254, True).lower()
    role = body.get("role")
    password = str(body.get("password", ""))
    if not re.fullmatch(r"[^\s@]+@[^\s@]+\.[^\s@]+", email):
        raise ValueError("Format email tidak valid.")
    if role not in {"learner", "lecturer", "admin"}:
        raise ValueError("Role tidak valid.")
    if len(password) < 10 or len(password) > 256:
        raise ValueError("Password awal harus memiliki 10–256 karakter.")
    if con.execute("SELECT 1 FROM users WHERE email=? COLLATE NOCASE", (email,)).fetchone():
        raise ValueError("Email sudah digunakan.")
    academic_id = validate_text(body.get("academicId"), "ID akademik", 80)
    uid = "usr-" + secrets.token_hex(10)
    con.execute("""INSERT INTO users(id,name,email,role,password_hash,status,student_id,employee_id,program,assigned_course_ids_json,created_at)
        VALUES(?,?,?,?,?,'active',?,?,?,?,?)""", (uid, name, email, role, hash_password(password), academic_id if role == "learner" else "", academic_id if role != "learner" else "", "Sistem Informasi", "[]", iso_now()))
    add_audit(con, actor, "CREATE", "user", f"{name} · {role}")
    return safe_user(user_row(con, uid))


def update_user(con: sqlite3.Connection, actor: dict[str, Any], target_id: str, body: dict[str, Any]) -> dict[str, Any]:
    require_admin(actor)
    target = user_row(con, target_id)
    if not target:
        raise ValueError("Pengguna tidak ditemukan.")
    role = body.get("role", target["role"])
    status = body.get("status", target["status"])
    if role not in {"learner", "lecturer", "admin"} or status not in {"active", "inactive"}:
        raise ValueError("Perubahan role/status tidak valid.")
    if target_id == actor["id"] and (role != "admin" or status != "active"):
        raise PermissionError("Administrator tidak dapat menonaktifkan atau menurunkan role akunnya sendiri.")
    if target["role"] == "admin" and target["status"] == "active" and (role != "admin" or status != "active"):
        n = con.execute("SELECT COUNT(*) AS n FROM users WHERE role='admin' AND status='active'").fetchone()["n"]
        if n <= 1:
            raise ValueError("Minimal harus ada satu administrator aktif.")
    con.execute("UPDATE users SET role=?,status=? WHERE id=?", (role, status, target_id))
    if role != target["role"] or status != target["status"]:
        if role != target["role"] or status != target["status"]:
            con.execute("DELETE FROM sessions WHERE user_id=?", (target_id,))
    add_audit(con, actor, "UPDATE", "user", f"{target['name']} · role {target['role']}→{role}, status {target['status']}→{status}")
    return safe_user(user_row(con, target_id))


def delete_user(con: sqlite3.Connection, actor: dict[str, Any], target_id: str) -> None:
    require_admin(actor)
    if target_id == actor["id"]:
        raise PermissionError("Akun administrator yang sedang digunakan tidak dapat dihapus.")
    target = user_row(con, target_id)
    if not target:
        raise ValueError("Pengguna tidak ditemukan.")
    if target["role"] == "admin" and target["status"] == "active":
        n = con.execute("SELECT COUNT(*) AS n FROM users WHERE role='admin' AND status='active'").fetchone()["n"]
        if n <= 1:
            raise ValueError("Minimal harus ada satu administrator aktif.")
    con.execute("DELETE FROM users WHERE id=?", (target_id,))
    add_audit(con, actor, "DELETE", "user", f"{target['name']} dihapus")


def import_legacy(con: sqlite3.Connection, actor: dict[str, Any], body: dict[str, Any]) -> dict[str, Any]:
    require_admin(actor)
    if body.get("schema") not in {"academic-hub-role-preview-v1", "academic-hub-multirole-backup-v1", "academic-hub-backup-v1"}:
        raise ValueError("Format backup tidak dikenali.")
    incoming = body.get("state")
    if not isinstance(incoming, dict):
        raise ValueError("Data state backup tidak ditemukan.")
    # Preserve existing accounts and safely migrate legacy accounts with plaintext passwords to PBKDF2 hashes.
    users = incoming.get("users", [])
    temporary_credentials = []
    for old in users:
        if not isinstance(old, dict) or not old.get("email"):
            continue
        email = str(old["email"]).strip().lower()
        existing = con.execute("SELECT id FROM users WHERE email=? COLLATE NOCASE", (email,)).fetchone()
        if existing:
            continue
        password = str(old.get("password", ""))
        if len(password) < 6:
            password = secrets.token_urlsafe(18)
            temporary_credentials.append({"email": email, "password": password})
        role = old.get("role") if old.get("role") in {"learner", "lecturer", "admin"} else "learner"
        uid = str(old.get("id") or "usr-" + secrets.token_hex(10))
        if user_row(con, uid):
            uid = "usr-" + secrets.token_hex(10)
        try:
            con.execute("""INSERT INTO users(id,name,email,role,password_hash,status,student_id,employee_id,program,assigned_course_ids_json,created_at)
                VALUES(?,?,?,?,?,?,?,?,?,?,?)""", (uid, validate_text(old.get("name"), "Nama", 160, True), email, role, hash_password(password), "active" if old.get("status") != "inactive" else "inactive", old.get("studentId", ""), old.get("employeeId", ""), old.get("program", "Sistem Informasi"), "[]", iso_now()))
        except sqlite3.IntegrityError:
            pass
    # Import is an administrator-only, explicit replacement of mutable academic data.
    full = load_state(con)
    state = validate_state_shape(incoming)
    imported_extra_ids = {str(x.get("id")) for x in state["extraCourses"]}
    for row in con.execute("SELECT id FROM courses WHERE is_extra=1").fetchall():
        if row["id"] not in imported_extra_ids:
            con.execute("DELETE FROM courses WHERE id=? AND is_extra=1", (row["id"],))
    for x in state["extraCourses"]:
        validate_record(con, "admin", actor, "extraCourses", x, full)
        existing_course = con.execute("SELECT is_extra FROM courses WHERE id=?", (x["id"],)).fetchone()
        if existing_course and not existing_course["is_extra"]:
            raise ValueError("ID mata kuliah tambahan bertabrakan dengan kode mata kuliah RPS.")
        con.execute("INSERT INTO courses(id,code,name,sks,is_extra,payload_json) VALUES(?,?,?,?,1,?) ON CONFLICT(id) DO UPDATE SET code=excluded.code,name=excluded.name,sks=excluded.sks,payload_json=excluded.payload_json WHERE courses.is_extra=1", (x["id"], x.get("code", ""), x["name"], int(x.get("sks", 3)), json_dumps(x)))
    # v0.2 granted the demo Lecturer all courses in client code rather than storing explicit assignments.
    # Materialize that legacy implicit permission as database relationships during migration.
    if user_row(con, "demo-lecturer"):
        assigned_pairs = {(x.get("lecturerId"), x.get("courseId")) for x in state["teachingAssignments"]}
        for course_row in con.execute("SELECT id FROM courses").fetchall():
            pair = ("demo-lecturer", course_row["id"])
            if pair not in assigned_pairs:
                state["teachingAssignments"].append({"id": f"migration-demo-teach-{course_row['id']}", "lecturerId": pair[0], "courseId": pair[1], "assignedAt": iso_now()})
    for key in ["enrollments", "teachingAssignments"]:
        for item in state[key]:
            validate_record(con, "admin", actor, key, item, full)
        if key == "enrollments":
            con.execute("DELETE FROM enrollments")
            for x in state[key]:
                con.execute("INSERT INTO enrollments(id,user_id,course_id,status,enrolled_at) VALUES(?,?,?,?,?)", (x["id"], x["userId"], x["courseId"], x.get("status", "active"), x.get("enrolledAt", iso_now())))
        else:
            con.execute("DELETE FROM teaching_assignments")
            for x in state[key]:
                con.execute("INSERT INTO teaching_assignments(id,lecturer_id,course_id,assigned_at) VALUES(?,?,?,?)", (x["id"], x["lecturerId"], x["courseId"], x.get("assignedAt", iso_now())))
    for entity in RECORD_TYPES:
        # Preserve content from the backup only after validating ownership against current account IDs.
        if entity in {"materials", "assignments", "assessments", "announcements", "calendarEvents"}:
            for x in state[entity]:
                author_id = x.get("authorId")
                if author_id and not user_row(con, str(author_id)):
                    raise ValueError(f"Akun pembuat tidak ditemukan pada {entity}.")
        upsert_record_collection(con, entity, state[entity])
    allowed_override_fields = {"code", "name", "sks", "lecturer", "cpmk", "cpl"}
    for course_id, fields in state["courseOverrides"].items():
        if not course_exists(con, str(course_id)) or not isinstance(fields, dict) or set(fields) - allowed_override_fields:
            raise ValueError("Backup berisi perubahan katalog mata kuliah yang tidak valid.")
        if "sks" in fields and not 1 <= int(fields["sks"]) <= 8:
            raise ValueError("Backup berisi nilai SKS yang tidak valid.")
    semester = state["semester"]
    if semester.get("term") not in {"Ganjil", "Genap", "Antara"} or semester.get("status") not in {"Aktif", "Arsip", "Persiapan"}:
        raise ValueError("Backup berisi konfigurasi semester yang tidak valid.")
    con.execute("INSERT OR REPLACE INTO app_config(key,payload_json) VALUES('semester',?)", (json_dumps(semester),))
    con.execute("INSERT OR REPLACE INTO app_config(key,payload_json) VALUES('courseOverrides',?)", (json_dumps(state["courseOverrides"]),))
    if isinstance(body.get("learningProgress"), dict):
        learning_progress.restore_snapshots(con, body["learningProgress"], iso_now())
    if isinstance(body.get("learnerSpaces"), dict):
        con.execute("DELETE FROM learner_spaces")
        for uid, space in body["learnerSpaces"].items():
            account = user_row(con, str(uid))
            if account and account["role"] == "learner" and isinstance(space, dict):
                con.execute("INSERT INTO learner_spaces(user_id,payload_json,updated_at) VALUES(?,?,?)", (uid, json_dumps(space), iso_now()))
    if isinstance(body.get("academicManagement"), dict):
        _academic_import(con, body["academicManagement"])
    if isinstance(body.get("lms"), dict):
        lms_import(con, body["lms"], UPLOAD_DIR / "lms")
    if "knowledgeChecks" in body:
        knowledge_check.import_data(con, body["knowledgeChecks"])
    if "courseLessons" in body:
        course_lessons.restore(con, body["courseLessons"])
    add_audit(con, actor, "IMPORT", "backup", "Backup akademik berhasil diimpor")
    return {"ok": True, "message": "Backup berhasil dipulihkan.", "temporaryCredentials": temporary_credentials}


class Handler(SimpleHTTPRequestHandler):
    server_version = "AcademicHub/0.7"

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def log_message(self, fmt, *args):
        # Keep terminal logs compact; never print request bodies or credentials.
        sys.stdout.write("[AcademicHub] " + (fmt % args) + "\n")

    def end_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        self.send_header("X-Frame-Options", "SAMEORIGIN")
        self.send_header("Permissions-Policy", "camera=(), microphone=(), geolocation=()")
        super().end_headers()

    def send_json(self, status: int, payload: dict[str, Any], headers: dict[str, str] | None = None):
        data = json_dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(data)))
        for k, v in (headers or {}).items():
            self.send_header(k, v)
        self.end_headers()
        self.wfile.write(data)

    def send_bytes(self, status: int, payload: bytes, filename: str, mime_type: str = "application/octet-stream", *, inline: bool = False):
        safe_name = re.sub(r"[^A-Za-z0-9._-]", "_", filename)[:120] or "download.bin"
        disposition = "inline" if inline and mime_type == "application/pdf" else "attachment"
        self.send_response(status)
        self.send_header("Content-Type", mime_type)
        self.send_header("Content-Disposition", f'{disposition}; filename="{safe_name}"')
        self.send_header("Content-Length", str(len(payload)))
        self.send_header("Cache-Control", "private, no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        self.wfile.write(payload)

    def read_json(self) -> dict[str, Any]:
        length = int(self.headers.get("Content-Length", "0") or 0)
        if length <= 0 or length > MAX_BODY:
            raise ValueError("Ukuran request tidak valid.")
        raw = self.rfile.read(length)
        body = json.loads(raw.decode("utf-8"))
        if not isinstance(body, dict):
            raise ValueError("JSON body harus berupa object.")
        return body

    def check_origin(self):
        origin = self.headers.get("Origin")
        if origin and origin not in {f"http://{HOST}:{PORT}", f"http://localhost:{PORT}"}:
            raise PermissionError("Origin request tidak diizinkan.")

    def get_auth(self, con):
        return find_session(con, self.headers.get("Cookie"))

    def require_csrf(self, session):
        self.check_origin()
        if not session:
            raise PermissionError("Sesi tidak aktif. Silakan login kembali.")
        token = self.headers.get("X-CSRF-Token", "")
        if not token or not hmac.compare_digest(token, session["row"]["csrf_token"]):
            raise PermissionError("CSRF token tidak valid. Muat ulang halaman.")

    def require_progress_learner(self, session):
        if not session or session["user"]["role"] != "learner":
            raise PermissionError("Masuk sebagai mahasiswa untuk mengakses progres Java Web.")
        actor_id = session["user"]["id"]
        for name in ("X-AH-Learner-Id", "X-AH-Learner"):
            expected = self.headers.get(name)
            if expected is not None and expected != actor_id:
                raise PermissionError("Sesi mahasiswa telah berubah. Masuk ke akun yang sesuai untuk menyinkronkan progres.")
        return actor_id

    def api_get(self, path):
        with DB_LOCK, db_session() as con:
            session = self.get_auth(con)
            if path == "/api/health":
                self.send_json(200, {"ok": True, "service": "Academic Hub API", "version": "0.7.0", "database": "SQLite", "dbFile": DB_PATH.name})
                return
            if path == "/api/playground/php/status":
                if not session:
                    raise PermissionError("Login diperlukan untuk menggunakan PHP Playground.")
                self.send_json(200, php_status())
                return
            if path == "/api/bootstrap":
                user = session["user"] if session else None
                csrf = session["row"]["csrf_token"] if session else None
                payload = bootstrap_payload(con, user, csrf, session["token_hash"] if session else None)
                self.send_json(200, payload)
                return
            if path == "/api/learning-progress":
                learner_id = self.require_progress_learner(session)
                self.send_json(200, {
                    "ok": True, "learnerId": learner_id, "progress": learning_progress.read(con, learner_id)
                })
                return
            if path == "/api/knowledge-check":
                self.require_progress_learner(session)
                self.send_json(200, knowledge_check.history(con, session["user"]))
                return
            if path == "/api/course-lessons" or path.startswith("/api/course-lessons/"):
                if not session:
                    raise PermissionError("Masuk untuk membuka materi per pertemuan.")
                if path.endswith(("/dataset", "/rps", "/ppt")):
                    attachment = course_lessons.download(con, session["user"], path)
                    if attachment is not None:
                        content, filename, mime = attachment
                        self.send_bytes(200, content, filename, mime, inline=path.endswith("/rps"))
                        return
                result = course_lessons.get(con, session["user"], path)
                if result is not None:
                    self.send_json(200, result)
                    return
            if path.startswith("/api/ai/"):
                if not session:
                    raise PermissionError("Login diperlukan.")
                if path == "/api/ai/status":
                    status = local_ai_status()
                    status["knowledge"] = {
                        "sources": con.execute("SELECT COUNT(*) FROM ai_knowledge_sources").fetchone()[0],
                        "chunks": con.execute("SELECT COUNT(*) FROM ai_knowledge_chunks").fetchone()[0],
                        "courses": con.execute("SELECT COUNT(DISTINCT course_id) FROM ai_knowledge_sources").fetchone()[0],
                        "jwpModules": con.execute("SELECT COUNT(*) FROM ai_knowledge_sources WHERE source_name LIKE 'Academic Hub Learning Steps%'").fetchone()[0],
                        "jwpPptSources": con.execute("SELECT COUNT(*) FROM ai_knowledge_sources WHERE source_type='PPT dosen'").fetchone()[0],
                        "jwpPptChunks": con.execute("SELECT COUNT(*) FROM ai_knowledge_chunks c JOIN ai_knowledge_sources s ON s.id=c.source_id WHERE s.source_type='PPT dosen'").fetchone()[0],
                        "jwpOcrChunks": con.execute("SELECT COUNT(*) FROM ai_knowledge_chunks c JOIN ai_knowledge_sources s ON s.id=c.source_id WHERE s.source_type='OCR PPT'").fetchone()[0],
                        "jwpOfficialDocs": con.execute("SELECT COUNT(*) FROM ai_knowledge_sources WHERE source_type='Dokumentasi resmi'").fetchone()[0],
                        "jwpConcepts": con.execute("SELECT COUNT(*) FROM ai_concepts WHERE course_id='JWP'").fetchone()[0],
                        "jwpConceptRelations": con.execute("SELECT COUNT(*) FROM ai_concept_relations").fetchone()[0],
                        "jwpCodeExamples": con.execute("SELECT COUNT(*) FROM ai_code_examples WHERE course_id='JWP'").fetchone()[0],
                        "jwpErrorPatterns": con.execute("SELECT COUNT(*) FROM ai_error_patterns WHERE course_id='JWP'").fetchone()[0],
                        "jwpAuditSources": con.execute("SELECT COUNT(*) FROM ai_knowledge_sources WHERE course_id='JWP' AND source_type='Audit sumber'").fetchone()[0],
                        "jwpBenchmarks": con.execute("SELECT COUNT(*) FROM ai_reasoning_benchmarks WHERE course_id='JWP'").fetchone()[0],
                        "jwpBenchmarkPending": con.execute("SELECT COUNT(*) FROM ai_reasoning_benchmarks WHERE course_id='JWP' AND human_review='pending'").fetchone()[0]
                    }
                    self.send_json(200, status); return
                if path == "/api/ai/conversations":
                    self.send_json(200, local_ai_conversations(con, session["user"])); return
                if path.startswith("/api/ai/conversations/"):
                    conv_id = urllib.parse.unquote(path.rsplit("/", 1)[-1])
                    self.send_json(200, local_ai_conversation_detail(con, session["user"], conv_id)); return
                if path.startswith("/api/ai/sources/"):
                    locator = urllib.parse.unquote(path.rsplit("/", 1)[-1])
                    self.send_json(200, local_ai.source_detail(con, session["user"], locator))
                    return
                if path.startswith("/api/ai/documents/"):
                    source_id = urllib.parse.unquote(path.rsplit("/", 1)[-1])
                    original, mime = local_ai.source_document(con, session["user"], source_id)
                    self.send_bytes(200, original.read_bytes(), original.name, mime, inline=True)
                    return
            if path.startswith("/api/intelligence/"):
                if not session:
                    raise PermissionError("Login diperlukan.")
                if path == "/api/intelligence/overview":
                    self.send_json(200, intelligence_overview(con, session["user"])); return
                if path == "/api/intelligence/early-warning":
                    self.send_json(200, intelligence_early_warning(con, session["user"])); return
                if path == "/api/intelligence/outcomes":
                    self.send_json(200, {"items": intelligence_outcomes(con, session["user"])}); return
                if path == "/api/intelligence/lecturer-performance":
                    self.send_json(200, intelligence_lecturer(con, session["user"])); return
                if path == "/api/intelligence/report":
                    self.send_json(200, intelligence_report(con, session["user"])); return
                if path == "/api/intelligence/program-analytics":
                    self.send_json(200, intelligence_program(con, session["user"])); return
            if path.startswith("/api/academic/"):
                if not session:
                    raise PermissionError("Login diperlukan.")
                result = academic_get(con, session["user"], path)
                if result is not None:
                    self.send_json(200, result)
                    return
            if path.startswith("/api/lms/attempts/"):
                if not session:
                    raise PermissionError("Login diperlukan.")
                result = lms_get(con, session["user"], path)
                if result is not None:
                    self.send_json(200, result)
                    return
            if path == "/api/lms/overview":
                if not session:
                    raise PermissionError("Login diperlukan.")
                self.send_json(200, lms_overview(con, session["user"]))
                return
            if path == "/api/admin/backup":
                if not session:
                    raise PermissionError("Login diperlukan.")
                require_admin(session["user"])
                full = load_state(con)
                # Password hashes are intentionally excluded from portable JSON backups.
                full["users"] = [{k: v for k, v in u.items() if k != "assignedCourseIds"} for u in full["users"]]
                progress = {r["user_id"]: json_loads(r["payload_json"], {}) for r in con.execute("SELECT user_id,payload_json FROM learning_progress")}
                spaces = {r["user_id"]: json_loads(r["payload_json"], {}) for r in con.execute("SELECT user_id,payload_json FROM learner_spaces")}
                self.send_json(200, {
                    "schema": "academic-hub-multirole-backup-v1",
                    "exportedAt": iso_now(),
                    "state": full,
                    "learningProgress": progress,
                    "learnerSpaces": spaces,
                    "academicManagement": _academic_export(con),
                    "lms": lms_export(con, UPLOAD_DIR / "lms"),
                    "knowledgeChecks": knowledge_check.export_data(con),
                    "courseLessons": course_lessons.export(con),
                    "notice": "Password dan password hash tidak disertakan dalam backup JSON.",
                })
                return
            self.send_json(404, {"ok": False, "error": "Endpoint tidak ditemukan."})

    def api_post(self, path):
        body = self.read_json()
        self.check_origin()
        with DB_LOCK, db_session() as con:
            session = self.get_auth(con)
            if path == "/api/auth/login":
                email = validate_text(body.get("email"), "Email", 254, True).lower()
                password = str(body.get("password", ""))
                attempt = con.execute("SELECT * FROM login_attempts WHERE email=? COLLATE NOCASE", (email,)).fetchone()
                if attempt and attempt["locked_until"] and attempt["locked_until"] > iso_now():
                    raise PermissionError("Terlalu banyak percobaan login. Coba lagi beberapa menit.")
                row = con.execute("SELECT * FROM users WHERE email=? COLLATE NOCASE", (email,)).fetchone()
                if not row or row["status"] != "active" or not verify_password(password, row["password_hash"]):
                    failures = (attempt["failures"] if attempt else 0) + 1
                    locked = (utcnow() + timedelta(minutes=5)).isoformat(timespec="seconds").replace("+00:00", "Z") if failures >= 6 else ""
                    con.execute("INSERT OR REPLACE INTO login_attempts(email,failures,locked_until) VALUES(?,?,?)", (email, failures, locked))
                    con.commit()
                    raise PermissionError("Email/password tidak cocok atau akun sedang nonaktif.")
                con.execute("DELETE FROM login_attempts WHERE email=? COLLATE NOCASE", (email,))
                token = secrets.token_urlsafe(36)
                token_hash = hashlib.sha256(token.encode()).hexdigest()
                csrf = secrets.token_urlsafe(24)
                expires = (utcnow() + timedelta(hours=SESSION_TTL_HOURS)).isoformat(timespec="seconds").replace("+00:00", "Z")
                user = safe_user(row)
                filtered = filter_state(con, load_state(con), user)
                con.execute("INSERT INTO sessions(token_hash,user_id,csrf_token,created_at,expires_at,snapshot_json) VALUES(?,?,?,?,?,?)", (token_hash, user["id"], csrf, iso_now(), expires, json_dumps(filtered)))
                add_audit(con, user, "LOGIN", "session", f"{user['name']} masuk sebagai {user['role']}")
                payload = bootstrap_payload(con, user, csrf, token_hash)
                self.send_json(200, payload, {"Set-Cookie": f"{SESSION_COOKIE}={token}; HttpOnly; SameSite=Strict; Path=/; Max-Age={SESSION_TTL_HOURS*3600}"})
                return
            if path == "/api/auth/logout":
                self.require_csrf(session)
                if session:
                    add_audit(con, session["user"], "LOGOUT", "session", "Pengguna keluar")
                    con.execute("DELETE FROM sessions WHERE token_hash=?", (session["token_hash"],))
                self.send_json(200, {"ok": True}, {"Set-Cookie": f"{SESSION_COOKIE}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0"})
                return
            self.require_csrf(session)
            if path == "/api/auth/change-password":
                user_row_data = user_row(con, session["user"]["id"])
                current_password = str(body.get("currentPassword", ""))
                new_password = str(body.get("newPassword", ""))
                if not verify_password(current_password, user_row_data["password_hash"]):
                    raise PermissionError("Password saat ini tidak cocok.")
                if len(new_password) < 10 or len(new_password) > 256:
                    raise ValueError("Password baru harus memiliki 10–256 karakter.")
                if verify_password(new_password, user_row_data["password_hash"]):
                    raise ValueError("Password baru harus berbeda dari password saat ini.")
                con.execute("UPDATE users SET password_hash=? WHERE id=?", (hash_password(new_password), session["user"]["id"]))
                con.execute("DELETE FROM sessions WHERE user_id=? AND token_hash<>?", (session["user"]["id"], session["token_hash"]))
                add_audit(con, session["user"], "CHANGE_PASSWORD", "account-security", "Pengguna mengganti password")
                self.send_json(200, {"ok": True, "message": "Password berhasil diperbarui."})
                return
            user = session["user"]
            if path == "/api/ai/chat":
                self.send_json(200, local_ai_chat(con, user, body, UPLOAD_DIR / "lms")); return
            if path == "/api/ai/search":
                self.send_json(200, local_ai.search(con, user, body, UPLOAD_DIR / "lms"))
                return
            if path == "/api/knowledge-check/attempts":
                self.require_progress_learner(session)
                con.execute("BEGIN IMMEDIATE")
                result = knowledge_check.submit(con, user, body, iso_now())
                con.commit()
                self.send_json(200, result)
                return
            if path.startswith("/api/course-lessons/"):
                con.execute("BEGIN IMMEDIATE")
                result = course_lessons.post(con, user, path, body)
                if result is not None:
                    con.commit()
                    self.send_json(200, result)
                    return
            if path == "/api/ai/fd-analyze":
                result = academic_reasoning_analyze(body.get("attributes", []), body.get("functionalDependencies", []))
                self.send_json(200, result); return
            if path == "/api/intelligence/outcomes":
                self.send_json(201, intelligence_save_outcome(con, user, body)); return
            if path == "/api/intelligence/evidence":
                self.send_json(201, intelligence_save_evidence(con, user, body)); return
            if path == "/api/intelligence/assistant":
                self.send_json(200, intelligence_assistant(con, user, body)); return
            if path.startswith("/api/academic/"):
                result = academic_post(con, user, path, body)
                if result is not None:
                    con.commit()
                    self.send_json(200, result)
                    return
            if path.startswith("/api/lms/"):
                result = lms_post(con, user, path, body, UPLOAD_DIR / "lms")
                if result is not None:
                    con.commit()
                    self.send_json(200, result)
                    return
            if path == "/api/audit":
                add_audit(con, user, validate_text(body.get("action"), "Action", 80, True), validate_text(body.get("entity"), "Entity", 100, True), validate_text(body.get("detail"), "Detail", 1000))
                self.send_json(200, {"ok": True})
                return
            if path == "/api/admin/users":
                new_user = create_user(con, user, body)
                self.send_json(201, {"ok": True, "user": new_user})
                return
            if path == "/api/admin/import":
                result = import_legacy(con, user, body)
                # Refresh the current administrator session snapshot after import.
                refreshed = filter_state(con, load_state(con), user)
                con.execute("UPDATE sessions SET snapshot_json=? WHERE token_hash=?", (json_dumps(refreshed), session["token_hash"]))
                self.send_json(200, result)
                return
            if path == "/api/admin/reset-demo":
                require_admin(user)
                seed = get_seed()
                state = default_state(seed)
                # Keep the current administrator account and other accounts; reset academic data to initial demo state.
                for entity in RECORD_TYPES:
                    con.execute("DELETE FROM academic_records WHERE entity_type=?", (entity,))
                con.execute("DELETE FROM enrollments")
                con.execute("DELETE FROM teaching_assignments")
                for item in state["enrollments"]:
                    con.execute("INSERT INTO enrollments(id,user_id,course_id,status,enrolled_at) VALUES(?,?,?,?,?)", (item["id"], item["userId"], item["courseId"], item["status"], item["enrolledAt"]))
                for item in state["teachingAssignments"]:
                    con.execute("INSERT INTO teaching_assignments(id,lecturer_id,course_id,assigned_at) VALUES(?,?,?,?)", (item["id"], item["lecturerId"], item["courseId"], item["assignedAt"]))
                con.execute("DELETE FROM courses WHERE is_extra=1")
                con.execute("INSERT OR REPLACE INTO app_config(key,payload_json) VALUES('semester',?)", (json_dumps(state["semester"]),))
                con.execute("INSERT OR REPLACE INTO app_config(key,payload_json) VALUES('courseOverrides',?)", (json_dumps({}),))
                academic_reset_demo(con, seed)
                lms_reset(con, UPLOAD_DIR / "lms")
                knowledge_check.reset(con)
                course_lessons.reset(con)
                learning_progress.restore_snapshots(con, {}, iso_now())
                con.execute("DELETE FROM learner_spaces")
                con.execute("DELETE FROM audit_events")
                con.execute("DELETE FROM sessions WHERE token_hash<>?", (session["token_hash"],))
                add_audit(con, user, "RESET", "demo-data", "Data akademik demo direset")
                filtered = filter_state(con, load_state(con), user)
                con.execute("UPDATE sessions SET snapshot_json=? WHERE token_hash=?", (json_dumps(filtered), session["token_hash"]))
                self.send_json(200, {"ok": True})
                return
            self.send_json(404, {"ok": False, "error": "Endpoint tidak ditemukan."})

    def api_put(self, path):
        body = self.read_json()
        with DB_LOCK, db_session() as con:
            session = self.get_auth(con)
            self.require_csrf(session)
            user = session["user"]
            if path.startswith("/api/academic/"):
                result = academic_put(con, user, path, body)
                if result is not None:
                    self.send_json(200, result)
                    return
            if path.startswith("/api/lms/"):
                result = lms_put(con, user, path, body)
                if result is not None:
                    self.send_json(200, result)
                    return
            if path == "/api/state":
                result = sync_state(con, session, body.get("state"))
                self.send_json(200, result)
                return
            if path == "/api/learning-progress":
                learner_id = self.require_progress_learner(session)
                # Serialize revision reads and writes across server processes, then commit before acknowledging.
                con.execute("BEGIN IMMEDIATE")
                if "operation" in body:
                    status, result = learning_progress.save_operation(con, learner_id, body["operation"], iso_now())
                else:
                    status, result = learning_progress.save_snapshot(con, learner_id, body.get("progress"), iso_now())
                con.commit()
                self.send_json(status, result)
                return
            if path == "/api/learner-space":
                if user["role"] != "learner":
                    raise PermissionError("Ruang akademik pribadi hanya tersedia untuk Learner.")
                space = body.get("space")
                if not isinstance(space, dict):
                    raise ValueError("Format ruang akademik pribadi tidak valid.")
                allowed = {"completedMeetings", "tasks", "resources", "events", "grades", "notes"}
                clean = {"completedMeetings": [], "tasks": [], "resources": [], "events": [], "grades": {}, "notes": {}}
                clean["completedMeetings"] = [str(x)[:100] for x in space.get("completedMeetings", [])[:1000] if isinstance(x, (str, int))]
                for key in ["tasks", "resources", "events"]:
                    clean[key] = space.get(key, [])[:1000] if isinstance(space.get(key, []), list) else []
                    if len(json_dumps(clean[key])) > 500_000:
                        raise ValueError(f"Data {key} terlalu besar.")
                for key in ["grades", "notes"]:
                    clean[key] = space.get(key, {}) if isinstance(space.get(key, {}), dict) else {}
                if len(json_dumps(clean)) > 1_000_000:
                    raise ValueError("Ruang akademik pribadi terlalu besar.")
                con.execute("INSERT OR REPLACE INTO learner_spaces(user_id,payload_json,updated_at) VALUES(?,?,?)", (user["id"], json_dumps(clean), iso_now()))
                self.send_json(200, {"ok": True})
                return
            if path.startswith("/api/admin/users/"):
                require_admin(user)
                target_id = urllib.parse.unquote(path.rsplit("/", 1)[-1])
                updated = update_user(con, user, target_id, body)
                self.send_json(200, {"ok": True, "user": updated})
                return
            self.send_json(404, {"ok": False, "error": "Endpoint tidak ditemukan."})

    def api_delete(self, path):
        with DB_LOCK, db_session() as con:
            session = self.get_auth(con)
            self.require_csrf(session)
            user = session["user"]
            if path.startswith("/api/academic/"):
                result = academic_delete(con, user, path)
                if result is not None:
                    self.send_json(200, result)
                    return
            if path.startswith("/api/lms/"):
                result = lms_delete(con, user, path, UPLOAD_DIR / "lms")
                if result is not None:
                    self.send_json(200, result)
                    return
            require_admin(user if session else None)
            if path.startswith("/api/admin/users/"):
                target_id = urllib.parse.unquote(path.rsplit("/", 1)[-1])
                delete_user(con, user, target_id)
                self.send_json(200, {"ok": True})
                return
            self.send_json(404, {"ok": False, "error": "Endpoint tidak ditemukan."})

    def do_HEAD(self):
        resolved_path = Path(self.translate_path(self.path)).resolve()
        private_roots = [DATA_DIR.resolve(), (ROOT / "tests").resolve(), (ROOT / "docs").resolve(), (ROOT / "checkpoints").resolve(), (ROOT / "sources").resolve()]
        private_files = {(ROOT / "backend_server.py").resolve(), (ROOT / "academic_management.py").resolve(), (ROOT / "start_preview.py").resolve(), (ROOT / ".gitignore").resolve()}
        is_private = resolved_path in private_files or any(resolved_path == private_root or private_root in resolved_path.parents for private_root in private_roots)
        if is_private or resolved_path.suffix.lower() in {".sqlite3", ".sqlite", ".db", ".py", ".pyc"}:
            self.send_error(404, "Not found")
            return
        super().do_HEAD()

    def do_GET(self):
        if self.client_address[0] not in {"127.0.0.1", "::1"}:
            self.send_error(403, "Local-only server")
            return
        path = urllib.parse.urlsplit(self.path).path
        private_roots = [DATA_DIR.resolve(), (ROOT / "tests").resolve(), (ROOT / "docs").resolve(), (ROOT / "checkpoints").resolve(), (ROOT / "sources").resolve()]
        private_files = {(ROOT / "backend_server.py").resolve(), (ROOT / "academic_management.py").resolve(), (ROOT / "start_preview.py").resolve(), (ROOT / ".gitignore").resolve()}
        resolved_path = Path(self.translate_path(self.path)).resolve()
        if path == "/":
            self.send_response(302)
            self.send_header("Location", "/index.html")
            self.end_headers()
            return
        is_private = resolved_path in private_files or any(resolved_path == private_root or private_root in resolved_path.parents for private_root in private_roots)
        if is_private or resolved_path.suffix.lower() in {".sqlite3", ".sqlite", ".db", ".py", ".pyc"}:
            self.send_error(404, "Not found")
            return
        if path.startswith("/api/lms/files/"):
            try:
                with DB_LOCK, db_session() as con:
                    session = self.get_auth(con)
                    if not session:
                        raise PermissionError("Login diperlukan.")
                    file_id = urllib.parse.unquote(path.rsplit("/", 1)[-1])
                    row, content = lms_download(con, session["user"], file_id, UPLOAD_DIR / "lms")
                    self.send_bytes(200, content, row["original_name"], "application/octet-stream")
            except Exception as exc:
                self._api_error(exc)
            return
        if path.startswith("/api/"):
            try:
                self.api_get(path)
            except Exception as exc:
                self._api_error(exc)
            return
        super().do_GET()

    def _api_error(self, exc):
        if isinstance(exc, PermissionError):
            self.send_json(403, {"ok": False, "error": str(exc)})
        elif isinstance(exc, RuntimeError):
            self.send_json(409, {"ok": False, "error": str(exc)})
        elif isinstance(exc, (ValueError, KeyError, TypeError, json.JSONDecodeError)):
            self.send_json(400, {"ok": False, "error": str(exc)})
        elif isinstance(exc, sqlite3.IntegrityError):
            self.send_json(409, {"ok": False, "error": "Data bertentangan dengan relasi database.", "detail": str(exc)})
        else:
            LOGGER.error("Kesalahan internal API %s (%s)", self.command, type(exc).__name__)
            self.send_json(500, {"ok": False, "error": "Server error", "detail": str(exc)})

    def handle_php_playground_run(self):
        content_length = int(self.headers.get("Content-Length", "0") or 0)
        if content_length <= 0 or content_length > 64 * 1024:
            raise ValueError("Ukuran request PHP Playground tidak valid atau terlalu besar.")
        body = self.read_json()
        self.check_origin()
        with DB_LOCK, db_session() as con:
            session = self.get_auth(con)
            self.require_csrf(session)
            actor = session["user"]
            if actor.get("role") != "learner":
                raise PermissionError("PHP Playground Java Web Lab hanya tersedia untuk akun Learner.")
            user_id = actor.get("id", "learner")

        result = run_php(
            body.get("code"),
            mode=body.get("mode", "console"),
            method=body.get("method", "GET"),
            request_data=body.get("requestData", {}),
            user_id=user_id,
        )
        self.send_json(200, result)

    def do_POST(self):
        if self.client_address[0] not in {"127.0.0.1", "::1"}:
            self.send_error(403, "Local-only server")
            return
        path = urllib.parse.urlsplit(self.path).path
        if not path.startswith("/api/"):
            self.send_error(404)
            return
        if path == "/api/playground/php/run":
            try:
                self.handle_php_playground_run()
            except PhpRuntimeUnavailable as exc:
                self.send_json(503, {"ok": False, "error": str(exc)})
            except PhpRateLimitError as exc:
                self.send_json(429, {"ok": False, "error": str(exc)})
            except PhpRunnerBusyError as exc:
                self.send_json(429, {"ok": False, "error": str(exc)})
            except PermissionError as exc:
                self.send_json(403, {"ok": False, "error": str(exc)})
            except (ValueError, KeyError, TypeError, json.JSONDecodeError) as exc:
                self.send_json(400, {"ok": False, "error": str(exc)})
            except Exception as exc:
                LOGGER.error("Kesalahan internal PHP Playground (%s)", type(exc).__name__)
                self.send_json(500, {"ok": False, "error": "PHP Playground mengalami kesalahan internal."})
            return
        try:
            self.api_post(path)
        except Exception as exc:
            self._api_error(exc)

    def do_PUT(self):
        if self.client_address[0] not in {"127.0.0.1", "::1"}:
            self.send_error(403, "Local-only server")
            return
        path = urllib.parse.urlsplit(self.path).path
        if not path.startswith("/api/"):
            self.send_error(404)
            return
        try:
            self.api_put(path)
        except Exception as exc:
            self._api_error(exc)

    def do_PATCH(self):
        if self.client_address[0] not in {"127.0.0.1", "::1"}:
            self.send_error(403, "Local-only server")
            return
        path = urllib.parse.urlsplit(self.path).path
        if not path.startswith("/api/"):
            self.send_error(404)
            return
        try:
            self.api_put(path)
        except Exception as exc:
            self._api_error(exc)

    def do_DELETE(self):
        if self.client_address[0] not in {"127.0.0.1", "::1"}:
            self.send_error(403, "Local-only server")
            return
        path = urllib.parse.urlsplit(self.path).path
        if not path.startswith("/api/"):
            self.send_error(404)
            return
        try:
            self.api_delete(path)
        except Exception as exc:
            self._api_error(exc)


def main():
    init_db()
    server = ThreadingHTTPServer((HOST, PORT), Handler)
    server.daemon_threads = True
    print("Academic Hub Hybrid AI v0.7.0")
    print(f"Database: {DB_PATH}")
    print(f"API health: http://{HOST}:{PORT}/api/health")
    print(f"Open: http://{HOST}:{PORT}/index.html")
    print("Local-only binding enabled. Press Ctrl+C to stop.")
    try:
        webbrowser.open(f"http://{HOST}:{PORT}/index.html")
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nAcademic Hub server stopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
