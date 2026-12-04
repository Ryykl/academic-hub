from __future__ import annotations

import json
import re
import secrets
import sqlite3
from datetime import date, datetime, timezone
from typing import Any

import academic_grade_transfer as grade_transfer
from lms_management import _notify as notify_learner


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")


def new_id(prefix: str) -> str:
    return f"{prefix}-{secrets.token_hex(9)}"


def slug(value: str) -> str:
    value = re.sub(r"[^a-z0-9]+", "-", str(value).lower()).strip("-")
    return value[:70] or "term"


def require_role(user: dict[str, Any], *roles: str) -> None:
    if not user or user.get("role") not in roles:
        raise PermissionError("Anda tidak memiliki izin untuk melakukan tindakan ini.")


def text(value: Any, label: str, limit: int = 160, required: bool = False) -> str:
    value = str(value or "").strip()
    if required and not value:
        raise ValueError(f"{label} wajib diisi.")
    if len(value) > limit:
        raise ValueError(f"{label} maksimal {limit} karakter.")
    return value


def int_value(value: Any, label: str, minimum: int = 0, maximum: int = 100000) -> int:
    try:
        result = int(value)
    except (TypeError, ValueError):
        raise ValueError(f"{label} harus berupa bilangan bulat.")
    if result < minimum or result > maximum:
        raise ValueError(f"{label} harus berada pada rentang {minimum}–{maximum}.")
    return result


def number_value(value: Any, label: str, minimum: float = 0, maximum: float = 100000) -> float:
    try:
        result = float(value)
    except (TypeError, ValueError):
        raise ValueError(f"{label} harus berupa angka.")
    if not (minimum <= result <= maximum):
        raise ValueError(f"{label} harus berada pada rentang {minimum}–{maximum}.")
    return result


def validate_date(value: Any, label: str, required: bool = False) -> str:
    value = text(value, label, 10, required)
    if value:
        try:
            value = datetime.strptime(value, "%Y-%m-%d").date().isoformat()
        except ValueError:
            raise ValueError(f"{label} harus berformat YYYY-MM-DD.")
    return value


def validate_time(value: Any, label: str) -> str:
    value = text(value, label, 5, True)
    if not re.fullmatch(r"(?:[01]\d|2[0-3]):[0-5]\d", value):
        raise ValueError(f"{label} harus berformat HH:MM.")
    return value


def row_dict(row: sqlite3.Row | None) -> dict[str, Any] | None:
    return dict(row) if row else None


def audit(con: sqlite3.Connection, user: dict[str, Any], action: str, entity: str, detail: str) -> None:
    con.execute(
        "INSERT INTO audit_events(id,at,actor_id,actor,role,action,entity,detail) VALUES(?,?,?,?,?,?,?,?)",
        (new_id("audit"), now_iso(), user["id"], user["name"], user["role"], action[:80], entity[:100], detail[:1000]),
    )


def am_init(con: sqlite3.Connection, seed: dict[str, Any]) -> None:
    con.executescript("""
    CREATE TABLE IF NOT EXISTS academic_terms (
      id TEXT PRIMARY KEY, name TEXT NOT NULL, academic_year TEXT NOT NULL,
      term TEXT NOT NULL CHECK(term IN ('Ganjil','Genap','Antara')),
      semester_label TEXT NOT NULL DEFAULT '', program TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','active','archived')),
      registration_open INTEGER NOT NULL DEFAULT 0 CHECK(registration_open IN (0,1)),
      max_sks INTEGER, start_date TEXT NOT NULL DEFAULT '', end_date TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL,
      UNIQUE(academic_year,term,semester_label,program)
    );
    CREATE TABLE IF NOT EXISTS course_offerings (
      id TEXT PRIMARY KEY, term_id TEXT NOT NULL REFERENCES academic_terms(id) ON DELETE CASCADE,
      course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE RESTRICT,
      lecturer_id TEXT REFERENCES users(id) ON DELETE SET NULL,
      section TEXT NOT NULL DEFAULT 'A', capacity INTEGER,
      status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','open','closed')),
      created_at TEXT NOT NULL, updated_at TEXT NOT NULL,
      UNIQUE(term_id,course_id,section)
    );
    CREATE INDEX IF NOT EXISTS idx_offerings_term_status ON course_offerings(term_id,status);
    CREATE INDEX IF NOT EXISTS idx_offerings_lecturer ON course_offerings(lecturer_id);
    CREATE TABLE IF NOT EXISTS rooms (
      id TEXT PRIMARY KEY, code TEXT NOT NULL UNIQUE COLLATE NOCASE, name TEXT NOT NULL,
      capacity INTEGER, location TEXT NOT NULL DEFAULT '', room_type TEXT NOT NULL DEFAULT 'Classroom',
      status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','inactive')), created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS class_schedules (
      id TEXT PRIMARY KEY, offering_id TEXT NOT NULL REFERENCES course_offerings(id) ON DELETE CASCADE,
      day_of_week INTEGER NOT NULL CHECK(day_of_week BETWEEN 1 AND 7),
      start_time TEXT NOT NULL, end_time TEXT NOT NULL,
      room_id TEXT NOT NULL REFERENCES rooms(id) ON DELETE RESTRICT,
      start_date TEXT NOT NULL DEFAULT '', end_date TEXT NOT NULL DEFAULT '',
      notes TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_schedule_offering ON class_schedules(offering_id);
    CREATE INDEX IF NOT EXISTS idx_schedule_room_day ON class_schedules(room_id,day_of_week);
    CREATE TABLE IF NOT EXISTS academic_enrollments (
      id TEXT PRIMARY KEY, learner_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      term_id TEXT NOT NULL REFERENCES academic_terms(id) ON DELETE CASCADE,
      offering_id TEXT NOT NULL REFERENCES course_offerings(id) ON DELETE RESTRICT,
      course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE RESTRICT,
      status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','withdrawn','completed')) ,
      source TEXT NOT NULL DEFAULT 'krs', enrolled_at TEXT NOT NULL,
      UNIQUE(learner_id,offering_id)
    );
    CREATE INDEX IF NOT EXISTS idx_academic_enrollments_term ON academic_enrollments(term_id,learner_id,status);
    CREATE TABLE IF NOT EXISTS registration_requests (
      id TEXT PRIMARY KEY, learner_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      offering_id TEXT NOT NULL REFERENCES course_offerings(id) ON DELETE CASCADE,
      status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected','cancelled')),
      requested_at TEXT NOT NULL, decided_by TEXT REFERENCES users(id) ON DELETE SET NULL,
      decided_at TEXT NOT NULL DEFAULT '', decision_note TEXT NOT NULL DEFAULT '',
      UNIQUE(learner_id,offering_id)
    );
    CREATE INDEX IF NOT EXISTS idx_registration_status ON registration_requests(status,requested_at);
    CREATE TABLE IF NOT EXISTS grade_scales (
      id TEXT PRIMARY KEY, term_id TEXT NOT NULL REFERENCES academic_terms(id) ON DELETE CASCADE,
      letter TEXT NOT NULL, min_score REAL NOT NULL, max_score REAL NOT NULL,
      grade_point REAL NOT NULL, is_passing INTEGER NOT NULL DEFAULT 1 CHECK(is_passing IN (0,1)),
      sort_order INTEGER NOT NULL DEFAULT 0, UNIQUE(term_id,letter)
    );
    CREATE TABLE IF NOT EXISTS grade_components (
      id TEXT PRIMARY KEY, offering_id TEXT NOT NULL REFERENCES course_offerings(id) ON DELETE CASCADE,
      name TEXT NOT NULL, weight REAL NOT NULL, max_score REAL NOT NULL,
      created_by TEXT NOT NULL REFERENCES users(id), created_at TEXT NOT NULL,
      UNIQUE(offering_id,name)
    );
    CREATE INDEX IF NOT EXISTS idx_grade_components_offering ON grade_components(offering_id);
    CREATE TABLE IF NOT EXISTS grade_entries (
      id TEXT PRIMARY KEY, component_id TEXT NOT NULL REFERENCES grade_components(id) ON DELETE CASCADE,
      learner_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      score REAL NOT NULL, feedback TEXT NOT NULL DEFAULT '',
      updated_by TEXT NOT NULL REFERENCES users(id), updated_at TEXT NOT NULL,
      UNIQUE(component_id,learner_id)
    );
    CREATE TABLE IF NOT EXISTS final_grades (
      id TEXT PRIMARY KEY, learner_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      offering_id TEXT NOT NULL REFERENCES course_offerings(id) ON DELETE CASCADE,
      numeric_score REAL NOT NULL, letter_grade TEXT NOT NULL, grade_point REAL NOT NULL,
      status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published')),
      calculated_at TEXT NOT NULL, published_at TEXT NOT NULL DEFAULT '',
      UNIQUE(learner_id,offering_id)
    );
    CREATE INDEX IF NOT EXISTS idx_final_grades_learner ON final_grades(learner_id,status);
    CREATE TABLE IF NOT EXISTS advisor_assignments (
      id TEXT PRIMARY KEY, term_id TEXT NOT NULL REFERENCES academic_terms(id) ON DELETE CASCADE,
      lecturer_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      learner_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      assigned_at TEXT NOT NULL, UNIQUE(term_id,learner_id)
    );
    CREATE INDEX IF NOT EXISTS idx_advisor_lecturer ON advisor_assignments(lecturer_id,term_id);
    """)
    grade_transfer.initialize(con)
    columns = {r["name"] for r in con.execute("PRAGMA table_info(enrollments)")}
    if "term_id" not in columns:
        con.execute("ALTER TABLE enrollments ADD COLUMN term_id TEXT REFERENCES academic_terms(id) ON DELETE SET NULL")
    if "offering_id" not in columns:
        con.execute("ALTER TABLE enrollments ADD COLUMN offering_id TEXT REFERENCES course_offerings(id) ON DELETE SET NULL")
    if "source" not in columns:
        con.execute("ALTER TABLE enrollments ADD COLUMN source TEXT NOT NULL DEFAULT 'legacy'")

    sem_row = con.execute("SELECT payload_json FROM app_config WHERE key='semester'").fetchone()
    sem = json.loads(sem_row["payload_json"]) if sem_row else {}
    year = text(sem.get("academicYear") or "2026/2027", "Tahun akademik", 20, True)
    term = sem.get("term") if sem.get("term") in {"Ganjil", "Genap", "Antara"} else "Ganjil"
    label = text(seed.get("semester", "III"), "Label semester", 30, True)
    program = text(seed.get("program", "Sistem Informasi"), "Program studi", 100, True)
    name = text(sem.get("name") or f"Semester {label} · {program}", "Nama semester", 160, True)
    term_id = "term-" + slug(f"{year}-{term}-{label}-{program}")
    con.execute("""INSERT OR IGNORE INTO academic_terms
      (id,name,academic_year,term,semester_label,program,status,registration_open,max_sks,start_date,end_date,created_at)
      VALUES(?,?,?,?,?,?,'active',0,NULL,?,?,?)""", (term_id,name,year,term,label,program,sem.get("startDate", ""),sem.get("endDate", ""),now_iso()))
    con.execute("INSERT OR REPLACE INTO app_meta(key,value) VALUES('academic_management_default_term',?)", (term_id,))
    con.execute("INSERT OR REPLACE INTO app_meta(key,value) VALUES('academic_management_schema','1')")


def academic_reset_demo(con: sqlite3.Connection, seed: dict[str, Any]) -> None:
    for table in ["final_grades","grade_entries","grade_components","registration_requests","academic_enrollments","class_schedules","advisor_assignments","course_offerings","grade_scales","academic_terms","rooms"]:
        con.execute(f"DELETE FROM {table}")
    am_init(con, seed)


def _term(con: sqlite3.Connection, term_id: str):
    return con.execute("SELECT * FROM academic_terms WHERE id=?", (term_id,)).fetchone()


def _offering(con: sqlite3.Connection, offering_id: str):
    return con.execute("""SELECT o.*, c.name AS course_name, c.code AS course_code, c.sks,
      u.name AS lecturer_name, t.name AS term_name, t.academic_year, t.term AS term_kind,
      t.semester_label, t.program, t.status AS term_status, t.registration_open, t.max_sks,
      t.start_date AS term_start_date, t.end_date AS term_end_date
      FROM course_offerings o JOIN courses c ON c.id=o.course_id
      JOIN academic_terms t ON t.id=o.term_id LEFT JOIN users u ON u.id=o.lecturer_id
      WHERE o.id=?""", (offering_id,)).fetchone()


def _assigned(con: sqlite3.Connection, user: dict[str, Any], offering_id: str) -> bool:
    row = con.execute("SELECT lecturer_id FROM course_offerings WHERE id=?", (offering_id,)).fetchone()
    return bool(row and row["lecturer_id"] == user["id"] and con.execute(
        "SELECT 1 FROM teaching_assignments WHERE lecturer_id=? AND course_id=(SELECT course_id FROM course_offerings WHERE id=?)",
        (user["id"], offering_id),
    ).fetchone())


def _require_offering_access(con: sqlite3.Connection, user: dict[str, Any], offering_id: str):
    if user["role"] == "admin":
        return _offering(con, offering_id)
    if user["role"] == "lecturer" and _assigned(con, user, offering_id):
        return _offering(con, offering_id)
    raise PermissionError("Anda tidak ditugaskan pada kelas ini.")


def _date_ranges_overlap(a_start: str, a_end: str, b_start: str, b_end: str, day: int) -> bool:
    def parse(value: str, default: date) -> date:
        return datetime.strptime(value, "%Y-%m-%d").date() if value else default

    start = max(parse(a_start,date.min),parse(b_start,date.min))
    end = min(parse(a_end,date.max),parse(b_end,date.max))
    return (end - start).days >= (day - start.isoweekday()) % 7


def _time_overlap(a_start: str, a_end: str, b_start: str, b_end: str) -> bool:
    return a_start < b_end and b_start < a_end


def _schedule_conflict(con: sqlite3.Connection, offering_id: str, day: int, start: str, end: str,
                       room_id: str, start_date: str, end_date: str, ignore_id: str = "") -> str | None:
    target = _offering(con, offering_id)
    if not target:
        return None
    rows = con.execute("""SELECT s.*, o.lecturer_id, o.section, c.name AS course_name, r.code AS room_code,
      t.start_date AS term_start_date, t.end_date AS term_end_date
      FROM class_schedules s JOIN course_offerings o ON o.id=s.offering_id
      JOIN courses c ON c.id=o.course_id JOIN rooms r ON r.id=s.room_id JOIN academic_terms t ON t.id=o.term_id
      WHERE s.day_of_week=? AND s.id<>?""", (day, ignore_id)).fetchall()
    for row in rows:
        if not _time_overlap(start, end, row["start_time"], row["end_time"]):
            continue
        if not _date_ranges_overlap(start_date or target["term_start_date"], end_date or target["term_end_date"],
                                    row["start_date"] or row["term_start_date"], row["end_date"] or row["term_end_date"], day):
            continue
        if row["room_id"] == room_id:
            return f"Bentrok ruang {row['room_code']} dengan {row['course_name']} (kelas {row['section']})."
        if row["offering_id"] == offering_id:
            return "Jadwal kelas ini sudah mencakup hari dan waktu tersebut."
        if target and target["lecturer_id"] and row["lecturer_id"] == target["lecturer_id"]:
            return f"Bentrok jadwal dosen {target['lecturer_name']} dengan {row['course_name']}."
    return None


def _learner_schedule_conflict(con: sqlite3.Connection, learner_id: str, offering_id: str, schedule_id: str = "") -> str | None:
    target_schedules = con.execute("""SELECT s.*, t.start_date AS term_start_date,t.end_date AS term_end_date FROM class_schedules s
      JOIN course_offerings o ON o.id=s.offering_id JOIN academic_terms t ON t.id=o.term_id
      WHERE s.offering_id=? AND (?='' OR s.id=?)""", (offering_id,schedule_id,schedule_id)).fetchall()
    if not target_schedules:
        return None
    existing = con.execute("""SELECT s.*, c.name AS course_name, o.section, t.start_date AS term_start_date,t.end_date AS term_end_date FROM academic_enrollments e
      JOIN class_schedules s ON s.offering_id=e.offering_id JOIN courses c ON c.id=e.course_id
      JOIN course_offerings o ON o.id=e.offering_id JOIN academic_terms t ON t.id=o.term_id
      WHERE e.learner_id=? AND e.status='active' AND e.offering_id<>?
      UNION ALL
      SELECT s.*, c.name AS course_name, o.section, t.start_date AS term_start_date,t.end_date AS term_end_date FROM registration_requests rr
      JOIN course_offerings o ON o.id=rr.offering_id JOIN class_schedules s ON s.offering_id=o.id
      JOIN courses c ON c.id=o.course_id JOIN academic_terms t ON t.id=o.term_id
      WHERE rr.learner_id=? AND rr.status='pending' AND rr.offering_id<>?""", (learner_id, offering_id, learner_id, offering_id)).fetchall()
    for a in target_schedules:
        for b in existing:
            if a["day_of_week"] == b["day_of_week"] and _time_overlap(a["start_time"],a["end_time"],b["start_time"],b["end_time"]) and _date_ranges_overlap(
                    a["start_date"] or a["term_start_date"], a["end_date"] or a["term_end_date"],
                    b["start_date"] or b["term_start_date"], b["end_date"] or b["term_end_date"], a["day_of_week"]):
                days = ("Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu")
                return f"Bentrok dengan jadwal {b['course_name']} kelas {b['section']}, {days[b['day_of_week'] - 1]} pukul {b['start_time']}–{b['end_time']}."
    return None


def _effective_capacity(con: sqlite3.Connection, offering_id: str) -> int | None:
    offering = _offering(con, offering_id)
    if not offering:
        return None
    capacities = []
    if offering["capacity"] is not None:
        capacities.append(int(offering["capacity"]))
    room = con.execute("SELECT MIN(r.capacity) AS cap FROM class_schedules s JOIN rooms r ON r.id=s.room_id WHERE s.offering_id=? AND r.capacity IS NOT NULL", (offering_id,)).fetchone()
    if room and room["cap"] is not None:
        capacities.append(int(room["cap"]))
    return min(capacities) if capacities else None


def _approved_sks(con: sqlite3.Connection, learner_id: str, term_id: str) -> int:
    return int(con.execute("""SELECT COALESCE(SUM(c.sks),0) AS n FROM academic_enrollments e
      JOIN courses c ON c.id=e.course_id WHERE e.learner_id=? AND e.term_id=? AND e.status='active'""", (learner_id, term_id)).fetchone()["n"])


def _default_term_id(con: sqlite3.Connection) -> str | None:
    default_term = con.execute("SELECT value FROM app_meta WHERE key='academic_management_default_term'").fetchone()
    return default_term["value"] if default_term else None


def _term_credits(con: sqlite3.Connection, learner_id: str, term_id: str) -> dict:
    legacy = con.execute("""SELECT COALESCE(SUM(c.sks),0) AS n FROM enrollments e
      JOIN courses c ON c.id=e.course_id WHERE e.user_id=? AND e.status='active'
      AND NOT EXISTS(SELECT 1 FROM academic_enrollments ae WHERE ae.learner_id=e.user_id
        AND ae.course_id=e.course_id AND ae.term_id=? AND ae.status='active')""",
      (learner_id, term_id)).fetchone()["n"] if _default_term_id(con) == term_id else 0
    pending = con.execute("""SELECT COALESCE(SUM(c.sks),0) AS n FROM registration_requests rr
      JOIN course_offerings o ON o.id=rr.offering_id JOIN courses c ON c.id=o.course_id
      WHERE rr.learner_id=? AND o.term_id=? AND rr.status='pending'""", (learner_id, term_id)).fetchone()["n"]
    return {"termId":term_id,"approvedSks":_approved_sks(con, learner_id, term_id),"legacySks":int(legacy),"pendingSks":int(pending)}


def _seats(con: sqlite3.Connection, offering_id: str) -> dict:
    approved = con.execute("SELECT COUNT(*) FROM academic_enrollments WHERE offering_id=? AND status='active'", (offering_id,)).fetchone()[0]
    pending = con.execute("SELECT COUNT(*) FROM registration_requests WHERE offering_id=? AND status='pending'", (offering_id,)).fetchone()[0]
    capacity = _effective_capacity(con, offering_id)
    return {
        "approved_count":approved, "pending_count":pending, "effective_capacity":capacity,
        "seats_available":None if capacity is None else max(0, capacity - approved - pending),
    }


def _valid_lecturer(con: sqlite3.Connection, offering) -> bool:
    return bool(con.execute("""SELECT 1 FROM teaching_assignments ta JOIN users u ON u.id=ta.lecturer_id
      WHERE ta.course_id=? AND ta.lecturer_id=? AND u.role='lecturer' AND u.status='active'""",
      (offering["course_id"], offering["lecturer_id"])).fetchone())


def _krs_block_reason(con: sqlite3.Connection, learner_id: str, offering, *, approving: bool = False, seats: dict | None = None) -> str:
    if offering["status"] != "open" or offering["term_status"] != "active":
        return "Semester atau penawaran kelas tidak lagi aktif." if approving else "KRS untuk kelas ini belum dibuka."
    if not approving and not offering["registration_open"]:
        return "KRS untuk kelas ini belum dibuka."
    if not _valid_lecturer(con, offering):
        return "Dosen pengampu aktif belum ditetapkan."
    if approving and not con.execute("SELECT 1 FROM users WHERE id=? AND role='learner' AND status='active'",(learner_id,)).fetchone():
        return "Akun mahasiswa belum aktif."

    course_id, term_id = offering["course_id"], offering["term_id"]
    active = con.execute("""SELECT 1 FROM academic_enrollments
      WHERE learner_id=? AND course_id=? AND term_id=? AND status='active'""", (learner_id, course_id, term_id)).fetchone()
    legacy = term_id == _default_term_id(con) and con.execute("""SELECT 1 FROM enrollments
      WHERE user_id=? AND course_id=? AND status='active'""", (learner_id, course_id)).fetchone()
    if active or legacy:
        return "Anda sudah terdaftar pada mata kuliah ini." if not approving else "Mahasiswa sudah terdaftar pada mata kuliah ini di semester tersebut."
    if not approving and con.execute("""SELECT 1 FROM registration_requests rr JOIN course_offerings o ON o.id=rr.offering_id
      WHERE rr.learner_id=? AND o.course_id=? AND o.term_id=? AND rr.status IN ('pending','approved')""",
      (learner_id, course_id, term_id)).fetchone():
        return "Pengajuan untuk mata kuliah ini sudah ada pada semester ini."

    seats = _seats(con, offering["id"]) if seats is None else seats
    reserved = seats["approved_count"] if approving else seats["approved_count"] + seats["pending_count"]
    if seats["effective_capacity"] is not None and reserved >= seats["effective_capacity"]:
        return "Kuota kelas atau ruang sudah penuh." if approving else "Kuota kelas/ruang sudah penuh atau seluruh kursi sedang diajukan."
    if offering["max_sks"] is not None:
        credits = _term_credits(con, learner_id, term_id)
        total = credits["approvedSks"] + credits["legacySks"] + (0 if approving else credits["pendingSks"])
        if total + offering["sks"] > offering["max_sks"]:
            return f"Batas SKS semester akan terlampaui ({total} + {offering['sks']} > {offering['max_sks']} SKS)."
    return _learner_schedule_conflict(con, learner_id, offering["id"]) or ""


def _term_readiness(con: sqlite3.Connection, term: dict, offerings: list[dict], grade_scales) -> dict:
    term_id = term["id"]
    classes = [row for row in offerings if row["term_id"] == term_id and row["status"] != "closed"]
    open_classes = [row for row in classes if row["status"] == "open"]
    targets = open_classes or classes
    missing_lecturer = [row for row in targets if not _valid_lecturer(con, row)]
    missing_schedule = [row for row in targets if not row["has_schedule"]]
    missing_quota = [row for row in targets if row["effective_capacity"] is None]
    scales = sorted((row for row in grade_scales if row["term_id"] == term_id), key=lambda row: row["min_score"])
    # Final grades are stored to two decimals. A gap greater than 0.01 leaves a score without a letter.
    covers_scores = bool(scales and scales[0]["min_score"] == 0 and scales[-1]["max_score"] == 100 and
        all(right["min_score"] - left["max_score"] <= .010001 for left, right in zip(scales, scales[1:])))

    def check(key, status, detail, rows=()):
        return {"key":key,"status":status,"detail":detail,"offeringIds":[row["id"] for row in rows],
            "classes":[f"{row['course_name']} · Kelas {row['section']}" for row in rows]}

    def class_check(key, missing, ready, detail):
        if not targets:
            return check(key,"missing","Tambahkan penawaran kelas untuk memeriksa bagian ini.")
        return check(key,"missing" if missing else "ready",detail if missing else ready,missing)

    return {"termId":term_id,"checks":[
        check("active","ready" if term["status"] == "active" else "missing","Semester aktif." if term["status"] == "active" else "Aktifkan semester untuk membuka KRS."),
        check("offerings","ready" if open_classes else "missing", f"{len(open_classes)} kelas dibuka untuk pengajuan." if open_classes else "Belum ada kelas berstatus Dibuka."),
        class_check("lecturer",missing_lecturer,"Dosen aktif sudah ditetapkan.","Tetapkan dosen aktif untuk kelas berikut."),
        class_check("timetable",missing_schedule,"Jadwal tersedia untuk setiap kelas.","Isi jadwal untuk kelas berikut."),
        class_check("quota",missing_quota,"Kuota efektif tersedia untuk setiap kelas.","Kelas berikut berjalan tanpa batas kursi. Isi kapasitas kelas atau ruang jika kuota perlu dibatasi."),
        check("sks","ready" if term["max_sks"] is not None else "optional", f"Batas semester {term['max_sks']} SKS." if term["max_sks"] is not None else "Belum diatur. KRS berjalan tanpa batas SKS semester."),
        check("gradeScale","ready" if covers_scores else "missing", "Rentang mencakup nilai 0 sampai 100." if covers_scores else "Lengkapi skala nilai dari 0 sampai 100 sebelum publikasi nilai akhir."),
    ]}


def _approve_registration(con: sqlite3.Connection, actor: dict[str, Any], request_id: str, decision: str, note: str = "") -> dict[str, Any]:
    require_role(actor, "admin")
    req = con.execute("SELECT * FROM registration_requests WHERE id=?", (request_id,)).fetchone()
    if not req:
        raise ValueError("Pengajuan KRS tidak ditemukan.")
    if req["status"] != "pending":
        raise ValueError("Pengajuan ini sudah diproses.")
    if decision not in {"approved", "rejected"}:
        raise ValueError("Keputusan harus approved atau rejected.")
    if decision == "approved":
        offering = _offering(con, req["offering_id"])
        reason = _krs_block_reason(con, req["learner_id"], offering, approving=True)
        if reason:
            raise ValueError(reason)
        con.execute("""INSERT INTO academic_enrollments(id,learner_id,term_id,offering_id,course_id,status,source,enrolled_at)
          VALUES(?,?,?,?,?,'active','krs',?)""", (new_id("aenr"),req["learner_id"],offering["term_id"],req["offering_id"],offering["course_id"],now_iso()))
    con.execute("UPDATE registration_requests SET status=?,decided_by=?,decided_at=?,decision_note=? WHERE id=?", (decision,actor["id"],now_iso(),text(note,"Catatan keputusan",500),request_id))
    audit(con, actor, "KRS_DECISION", "registration", f"{request_id} → {decision}")
    return {"ok": True, "status": decision}


def _academic_export(con: sqlite3.Connection) -> dict[str, Any]:
    tables = ["academic_terms","rooms","course_offerings","class_schedules","academic_enrollments","registration_requests","grade_scales","grade_components","grade_entries","final_grades","advisor_assignments"]
    tables.extend(grade_transfer.TABLES)
    result = {}
    for table in tables:
        result[table] = [dict(r) for r in con.execute(f"SELECT * FROM {table}").fetchall()]
    return result


def _academic_import(con: sqlite3.Connection, payload: Any) -> None:
    if not isinstance(payload, dict):
        return
    insert_order = ["academic_terms","rooms","course_offerings","class_schedules","academic_enrollments","registration_requests","grade_scales","grade_components","grade_entries","final_grades","advisor_assignments"]
    delete_order = ["final_grades","grade_entries","grade_components","registration_requests","academic_enrollments","class_schedules","advisor_assignments","course_offerings","grade_scales","academic_terms","rooms"]
    insert_order.extend(grade_transfer.TABLES)
    delete_order = grade_transfer.TABLES + delete_order
    for table in delete_order:
        if isinstance(payload.get(table), list):
            con.execute(f"DELETE FROM {table}")
    for table in insert_order:
        rows = payload.get(table)
        if not isinstance(rows, list):
            continue
        cols = [r["name"] for r in con.execute(f"PRAGMA table_info({table})")]
        for row in rows:
            if not isinstance(row, dict):
                continue
            values = {k: v for k, v in row.items() if k in cols}
            if not values:
                continue
            keys = list(values)
            con.execute(f"INSERT INTO {table}({','.join(keys)}) VALUES({','.join('?' for _ in keys)})", [values[k] for k in keys])
    active_term = con.execute("SELECT id FROM academic_terms WHERE status='active' ORDER BY created_at DESC LIMIT 1").fetchone()
    if active_term:
        con.execute("INSERT OR REPLACE INTO app_meta(key,value) VALUES('academic_management_default_term',?)", (active_term["id"],))
    else:
        con.execute("DELETE FROM app_meta WHERE key='academic_management_default_term'")


def academic_overview(con: sqlite3.Connection, user: dict[str, Any]) -> dict[str, Any]:
    role, uid = user["role"], user["id"]
    terms = [dict(r) for r in con.execute("SELECT * FROM academic_terms ORDER BY academic_year DESC,created_at DESC").fetchall()]
    if role == "admin":
        offerings = con.execute("""SELECT o.*,c.name AS course_name,c.code AS course_code,c.sks,u.name AS lecturer_name,t.name AS term_name,t.academic_year,t.term AS term_kind,t.semester_label,t.program,t.status AS term_status,t.registration_open,t.max_sks
          FROM course_offerings o JOIN courses c ON c.id=o.course_id JOIN academic_terms t ON t.id=o.term_id LEFT JOIN users u ON u.id=o.lecturer_id ORDER BY t.created_at DESC,c.name,o.section""").fetchall()
        regs = con.execute("""SELECT rr.*,u.name AS learner_name,u.student_id,c.name AS course_name,c.code AS course_code,c.sks,o.section,t.name AS term_name
          FROM registration_requests rr JOIN users u ON u.id=rr.learner_id JOIN course_offerings o ON o.id=rr.offering_id JOIN courses c ON c.id=o.course_id JOIN academic_terms t ON t.id=o.term_id ORDER BY rr.requested_at DESC""").fetchall()
        academic_enrollments = con.execute("""SELECT e.*,u.name AS learner_name,u.student_id,c.name AS course_name,c.code AS course_code,c.sks,o.section,t.name AS term_name,t.academic_year,t.term AS term_kind
          FROM academic_enrollments e JOIN users u ON u.id=e.learner_id JOIN courses c ON c.id=e.course_id JOIN course_offerings o ON o.id=e.offering_id JOIN academic_terms t ON t.id=e.term_id ORDER BY t.created_at DESC,c.name""").fetchall()
        rooms = con.execute("SELECT * FROM rooms ORDER BY code").fetchall()
        schedules = con.execute("""SELECT s.*,o.course_id,o.section,c.name AS course_name,r.code AS room_code,r.name AS room_name,u.name AS lecturer_name
          FROM class_schedules s JOIN course_offerings o ON o.id=s.offering_id JOIN courses c ON c.id=o.course_id JOIN rooms r ON r.id=s.room_id LEFT JOIN users u ON u.id=o.lecturer_id ORDER BY s.day_of_week,s.start_time""").fetchall()
        advisors = con.execute("""SELECT a.*,l.name AS lecturer_name,s.name AS learner_name,s.student_id,t.name AS term_name
          FROM advisor_assignments a JOIN users l ON l.id=a.lecturer_id JOIN users s ON s.id=a.learner_id JOIN academic_terms t ON t.id=a.term_id ORDER BY t.created_at DESC,s.name""").fetchall()
        grade_scales = con.execute("SELECT gs.*,t.name AS term_name FROM grade_scales gs JOIN academic_terms t ON t.id=gs.term_id ORDER BY t.created_at DESC,gs.sort_order,gs.min_score DESC").fetchall()
        components = con.execute("SELECT * FROM grade_components ORDER BY offering_id,created_at").fetchall()
        entries = con.execute("SELECT * FROM grade_entries ORDER BY updated_at DESC").fetchall()
        finals = con.execute("""SELECT f.*,u.name AS learner_name,u.student_id,c.name AS course_name,c.sks,o.term_id,t.name AS term_name,t.academic_year,t.term AS term_kind
          FROM final_grades f JOIN users u ON u.id=f.learner_id JOIN course_offerings o ON o.id=f.offering_id JOIN courses c ON c.id=o.course_id JOIN academic_terms t ON t.id=o.term_id ORDER BY f.calculated_at DESC""").fetchall()
        users = con.execute("SELECT id,name,email,role,status,student_id,employee_id,program FROM users ORDER BY name").fetchall()
        advisee_academic_enrollments=[]; advisee_final_grades=[]
    elif role == "lecturer":
        offerings = con.execute("""SELECT o.*,c.name AS course_name,c.code AS course_code,c.sks,u.name AS lecturer_name,t.name AS term_name,t.academic_year,t.term AS term_kind,t.semester_label,t.program,t.status AS term_status,t.registration_open,t.max_sks
          FROM course_offerings o JOIN courses c ON c.id=o.course_id JOIN academic_terms t ON t.id=o.term_id LEFT JOIN users u ON u.id=o.lecturer_id
          WHERE o.lecturer_id=? AND EXISTS(SELECT 1 FROM teaching_assignments ta WHERE ta.lecturer_id=o.lecturer_id AND ta.course_id=o.course_id)
          ORDER BY t.created_at DESC,c.name,o.section""",(uid,)).fetchall()
        ids = [r["id"] for r in offerings]
        if ids:
            marks = ",".join("?" for _ in ids)
            regs = con.execute(f"""SELECT rr.*,u.name AS learner_name,u.student_id,c.name AS course_name,c.code AS course_code,c.sks,o.section,t.name AS term_name
              FROM registration_requests rr JOIN users u ON u.id=rr.learner_id JOIN course_offerings o ON o.id=rr.offering_id JOIN courses c ON c.id=o.course_id JOIN academic_terms t ON t.id=o.term_id WHERE rr.offering_id IN ({marks}) ORDER BY rr.requested_at DESC""",ids).fetchall()
            academic_enrollments = con.execute(f"""SELECT e.*,u.name AS learner_name,u.student_id,c.name AS course_name,c.code AS course_code,c.sks,o.section,t.name AS term_name,t.academic_year,t.term AS term_kind
              FROM academic_enrollments e JOIN users u ON u.id=e.learner_id JOIN courses c ON c.id=e.course_id JOIN course_offerings o ON o.id=e.offering_id JOIN academic_terms t ON t.id=e.term_id WHERE e.offering_id IN ({marks}) ORDER BY c.name""",ids).fetchall()
            schedules = con.execute(f"""SELECT s.*,o.course_id,o.section,c.name AS course_name,r.code AS room_code,r.name AS room_name,u.name AS lecturer_name FROM class_schedules s JOIN course_offerings o ON o.id=s.offering_id JOIN courses c ON c.id=o.course_id JOIN rooms r ON r.id=s.room_id LEFT JOIN users u ON u.id=o.lecturer_id WHERE s.offering_id IN ({marks}) ORDER BY s.day_of_week,s.start_time""",ids).fetchall()
            components = con.execute(f"SELECT * FROM grade_components WHERE offering_id IN ({marks}) ORDER BY offering_id,created_at",ids).fetchall()
            comp_ids = [r["id"] for r in components]
            entries = con.execute(f"SELECT * FROM grade_entries WHERE component_id IN ({','.join('?' for _ in comp_ids)}) ORDER BY updated_at DESC",comp_ids).fetchall() if comp_ids else []
            finals = con.execute(f"SELECT f.*,u.name AS learner_name,u.student_id FROM final_grades f JOIN users u ON u.id=f.learner_id WHERE f.offering_id IN ({marks}) ORDER BY f.calculated_at DESC",ids).fetchall()
        else:
            regs=[]; academic_enrollments=[]; schedules=[]; components=[]; entries=[]; finals=[]
        rooms = con.execute("SELECT * FROM rooms WHERE status='active' ORDER BY code").fetchall()
        advisors = con.execute("""SELECT a.*,l.name AS lecturer_name,s.name AS learner_name,s.student_id,t.name AS term_name FROM advisor_assignments a JOIN users l ON l.id=a.lecturer_id JOIN users s ON s.id=a.learner_id JOIN academic_terms t ON t.id=a.term_id WHERE a.lecturer_id=? ORDER BY t.created_at DESC,s.name""",(uid,)).fetchall()
        grade_scales = con.execute("SELECT * FROM grade_scales ORDER BY term_id,sort_order,min_score DESC").fetchall()
        advisee_ids = [r["learner_id"] for r in advisors]
        if advisee_ids:
            marks_adv=','.join('?' for _ in advisee_ids)
            advisee_academic_enrollments=con.execute(f"""SELECT e.*,u.name AS learner_name,u.student_id,c.name AS course_name,c.code AS course_code,c.sks,o.section,t.name AS term_name,t.academic_year,t.term AS term_kind
              FROM academic_enrollments e JOIN users u ON u.id=e.learner_id JOIN courses c ON c.id=e.course_id JOIN course_offerings o ON o.id=e.offering_id JOIN academic_terms t ON t.id=e.term_id WHERE e.learner_id IN ({marks_adv}) ORDER BY t.created_at DESC,c.name""",advisee_ids).fetchall()
            advisee_final_grades=con.execute(f"""SELECT f.*,c.name AS course_name,c.sks,o.term_id,t.name AS term_name,t.academic_year,t.term AS term_kind FROM final_grades f JOIN course_offerings o ON o.id=f.offering_id JOIN courses c ON c.id=o.course_id JOIN academic_terms t ON t.id=o.term_id WHERE f.learner_id IN ({marks_adv}) ORDER BY t.created_at DESC,c.name""",advisee_ids).fetchall()
        else:
            advisee_academic_enrollments=[]; advisee_final_grades=[]
        student_ids = sorted(set(advisee_ids + [r["learner_id"] for r in regs] + [r["learner_id"] for r in academic_enrollments]))
        users = con.execute(f"SELECT id,name,email,role,status,student_id,employee_id,program FROM users WHERE id IN ({','.join('?' for _ in student_ids)}) ORDER BY name",student_ids).fetchall() if student_ids else []
    else:
        offerings = con.execute("""SELECT o.*,c.name AS course_name,c.code AS course_code,c.sks,u.name AS lecturer_name,t.name AS term_name,t.academic_year,t.term AS term_kind,t.semester_label,t.program,t.status AS term_status,t.registration_open,t.max_sks
          FROM course_offerings o JOIN courses c ON c.id=o.course_id JOIN academic_terms t ON t.id=o.term_id LEFT JOIN users u ON u.id=o.lecturer_id
          WHERE (o.status='open' AND t.status='active') OR o.id IN (SELECT offering_id FROM registration_requests WHERE learner_id=?) OR o.id IN (SELECT offering_id FROM academic_enrollments WHERE learner_id=?) ORDER BY t.created_at DESC,c.name,o.section""",(uid,uid)).fetchall()
        regs = con.execute("""SELECT rr.*,u.name AS learner_name,u.student_id,c.name AS course_name,c.code AS course_code,c.sks,o.section,t.name AS term_name
          FROM registration_requests rr JOIN users u ON u.id=rr.learner_id JOIN course_offerings o ON o.id=rr.offering_id JOIN courses c ON c.id=o.course_id JOIN academic_terms t ON t.id=o.term_id WHERE rr.learner_id=? ORDER BY rr.requested_at DESC""",(uid,)).fetchall()
        academic_enrollments = con.execute("""SELECT e.*,u.name AS learner_name,u.student_id,c.name AS course_name,c.code AS course_code,c.sks,o.section,t.name AS term_name,t.academic_year,t.term AS term_kind
          FROM academic_enrollments e JOIN users u ON u.id=e.learner_id JOIN courses c ON c.id=e.course_id JOIN course_offerings o ON o.id=e.offering_id JOIN academic_terms t ON t.id=e.term_id WHERE e.learner_id=? ORDER BY t.created_at DESC,c.name""",(uid,)).fetchall()
        offering_ids = [r["id"] for r in offerings]
        if offering_ids:
            marks=','.join('?' for _ in offering_ids)
            schedules=con.execute(f"""SELECT s.*,o.course_id,o.section,c.name AS course_name,r.code AS room_code,r.name AS room_name,u.name AS lecturer_name FROM class_schedules s JOIN course_offerings o ON o.id=s.offering_id JOIN courses c ON c.id=o.course_id JOIN rooms r ON r.id=s.room_id LEFT JOIN users u ON u.id=o.lecturer_id WHERE s.offering_id IN ({marks}) ORDER BY s.day_of_week,s.start_time""",offering_ids).fetchall()
        else: schedules=[]
        rooms=[]; advisors=con.execute("""SELECT a.*,l.name AS lecturer_name,s.name AS learner_name,s.student_id,t.name AS term_name FROM advisor_assignments a JOIN users l ON l.id=a.lecturer_id JOIN users s ON s.id=a.learner_id JOIN academic_terms t ON t.id=a.term_id WHERE a.learner_id=? ORDER BY t.created_at DESC""",(uid,)).fetchall()
        grade_scales=con.execute("SELECT * FROM grade_scales ORDER BY term_id,sort_order,min_score DESC").fetchall()
        components=[]; entries=[]
        finals=con.execute("""SELECT f.*,c.name AS course_name,c.sks,o.term_id,t.name AS term_name,t.academic_year,t.term AS term_kind FROM final_grades f JOIN course_offerings o ON o.id=f.offering_id JOIN courses c ON c.id=o.course_id JOIN academic_terms t ON t.id=o.term_id WHERE f.learner_id=? AND f.status='published' ORDER BY t.created_at DESC,c.name""",(uid,)).fetchall()
        users=[]
        advisee_academic_enrollments=[]; advisee_final_grades=[]

    course_rows = [dict(r) for r in con.execute("SELECT id,code,name,sks FROM courses ORDER BY name").fetchall()] if role == "admin" else []
    default_term = _default_term_id(con)
    schedule_ids = {row["offering_id"] for row in schedules}
    offering_details = []
    for row in offerings:
        offering = dict(row)
        offering.update(_seats(con, offering["id"]))
        offering["has_schedule"] = offering["id"] in schedule_ids
        if role == "learner":
            reason = _krs_block_reason(con, uid, offering, seats=offering)
            offering["eligibility"] = {"canApply":not reason,"reason":reason}
        offering_details.append(offering)
    registration_details = [dict(row) for row in regs]
    offering_by_id = {row["id"]:row for row in offering_details}
    for req in registration_details:
        offering = offering_by_id.get(req["offering_id"])
        if offering:
            req["term_id"] = offering["term_id"]
        if role == "admin" and req["status"] == "pending" and offering:
            reason = _krs_block_reason(con, req["learner_id"], offering, approving=True, seats=offering)
            req["decisionEligibility"] = {"canApprove":not reason,"reason":reason}
    return {
        "ok": True,
        "terms": [dict(r) for r in terms],
        "defaultTermId": default_term,
        "offerings": offering_details,
        "registrations": registration_details,
        "termCredits": [{**_term_credits(con, uid, term["id"]), "maxSks":term["max_sks"]}
            for term in terms] if role == "learner" else [],
        "termReadiness": [_term_readiness(con, term, offering_details, grade_scales) for term in terms] if role == "admin" else [],
        "academicEnrollments": [dict(r) for r in academic_enrollments],
        "adviseeAcademicEnrollments": [dict(r) for r in advisee_academic_enrollments],
        "adviseeFinalGrades": [dict(r) for r in advisee_final_grades],
        "rooms": [dict(r) for r in rooms],
        "schedules": [dict(r) for r in schedules],
        "advisors": [dict(r) for r in advisors],
        "gradeScales": [dict(r) for r in grade_scales],
        "gradeComponents": [dict(r) for r in components],
        "gradeEntries": [dict(r) for r in entries] if role in {"lecturer","admin"} else [],
        "finalGrades": [dict(r) for r in finals],
        "users": [dict(r) for r in users],
        "courses": course_rows,
    }


def academic_get(con: sqlite3.Connection, user: dict[str, Any], path: str):
    if path == "/api/academic/overview":
        return academic_overview(con, user)
    if path == "/api/academic/my-grade-details":
        require_role(user, "learner")
        return grade_transfer.learner_details(con, user["id"])
    match = re.fullmatch(r"/api/academic/(grade-transfer-options|grade-publication)/([^/]+)", path)
    if match:
        require_role(user, "lecturer", "admin")
        offering = _require_offering_access(con, user, match[2])
        if not offering:
            raise PermissionError("Kelas tidak tersedia.")
        if match[1] == "grade-transfer-options":
            return grade_transfer.options(con, user, offering)
        return grade_transfer.publication_readiness(con, offering)
    return None


def academic_post(con: sqlite3.Connection, user: dict[str, Any], path: str, body: dict[str, Any]):
    if path in {"/api/academic/grade-transfer/preview", "/api/academic/grade-transfer/apply"}:
        require_role(user, "lecturer")
        applying = path.endswith("/apply")
        if not con.in_transaction:
            con.execute("BEGIN IMMEDIATE" if applying else "BEGIN")
        offering_id = text(body.get("offeringId"), "Kelas", 120, True)
        offering = _require_offering_access(con, user, offering_id)
        if not applying:
            return grade_transfer.preview(con, user, offering, body)
        result = grade_transfer.apply(con, user, offering, body, now_iso())
        if not result["replayed"]:
            audit(con, user, "GRADE_TRANSFER", "grade-entry", f"{offering['course_name']} · kelas {offering['section']} · {result['applied']} nilai dari LMS")
        return result

    if path == "/api/academic/terms":
        require_role(user,"admin")
        year=text(body.get("academicYear"),"Tahun akademik",20,True)
        term=text(body.get("term"),"Periode",20,True)
        if term not in {"Ganjil","Genap","Antara"}: raise ValueError("Periode harus Ganjil, Genap, atau Antara.")
        label=text(body.get("semesterLabel"),"Label semester",30,True)
        program=text(body.get("program"),"Program studi",100,True)
        name=text(body.get("name"),"Nama semester",160,True)
        status=body.get("status","draft")
        if status not in {"draft","active","archived"}: raise ValueError("Status semester tidak valid.")
        max_sks=None if body.get("maxSks") in (None,"") else int_value(body["maxSks"],"Batas SKS",1,60)
        start=validate_date(body.get("startDate"),"Tanggal mulai")
        end=validate_date(body.get("endDate"),"Tanggal selesai")
        if start and end and start>end: raise ValueError("Tanggal selesai harus setelah tanggal mulai.")
        tid="term-"+slug(f"{year}-{term}-{label}-{program}")
        con.execute("""INSERT INTO academic_terms(id,name,academic_year,term,semester_label,program,status,registration_open,max_sks,start_date,end_date,created_at)
          VALUES(?,?,?,?,?,?,?,0,?,?,?,?)""",(tid,name,year,term,label,program,status,max_sks,start,end,now_iso()))
        audit(con,user,"CREATE","academic-term",name)
        return {"ok":True,"termId":tid}

    if path == "/api/academic/offerings":
        require_role(user,"admin")
        term_id=text(body.get("termId"),"Semester",120,True); course_id=text(body.get("courseId"),"Mata kuliah",120,True)
        section=text(body.get("section") or "A","Kelas",20,True)
        term_row=_term(con,term_id)
        if not term_row: raise ValueError("Semester tidak ditemukan.")
        if not con.execute("SELECT 1 FROM courses WHERE id=?",(course_id,)).fetchone(): raise ValueError("Mata kuliah tidak ditemukan.")
        lecturer_id=text(body.get("lecturerId"),"Dosen",120)
        if lecturer_id:
            lecturer=con.execute("SELECT role,status FROM users WHERE id=?",(lecturer_id,)).fetchone()
            if not lecturer or lecturer["role"]!="lecturer" or lecturer["status"]!="active": raise ValueError("Dosen harus merupakan akun Lecturer aktif.")
            if not con.execute("SELECT 1 FROM teaching_assignments WHERE lecturer_id=? AND course_id=?",(lecturer_id,course_id)).fetchone(): raise ValueError("Dosen belum ditugaskan pada mata kuliah ini di Lecturer Assignments.")
        capacity=None if body.get("capacity") in (None,"") else int_value(body["capacity"],"Kapasitas",1,10000)
        status=body.get("status","draft")
        if status not in {"draft","open","closed"}: raise ValueError("Status penawaran kelas tidak valid.")
        if status=="open" and not lecturer_id: raise ValueError("Tetapkan dosen sebelum membuka kelas untuk KRS.")
        oid=new_id("off")
        con.execute("INSERT INTO course_offerings(id,term_id,course_id,lecturer_id,section,capacity,status,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?)",(oid,term_id,course_id,lecturer_id or None,section,capacity,status,now_iso(),now_iso()))
        audit(con,user,"CREATE","course-offering",f"{course_id} · {section}")
        return {"ok":True,"offeringId":oid}

    if path == "/api/academic/rooms":
        require_role(user,"admin")
        code=text(body.get("code"),"Kode ruang",30,True); name=text(body.get("name"),"Nama ruang",100,True)
        capacity=None if body.get("capacity") in (None,"") else int_value(body["capacity"],"Kapasitas ruang",1,10000)
        location=text(body.get("location"),"Lokasi",160); room_type=text(body.get("roomType") or "Classroom","Jenis ruang",60)
        rid=new_id("room")
        con.execute("INSERT INTO rooms(id,code,name,capacity,location,room_type,status,created_at) VALUES(?,?,?,?,?,?,'active',?)",(rid,code,name,capacity,location,room_type,now_iso()))
        audit(con,user,"CREATE","room",f"{code} · {name}")
        return {"ok":True,"roomId":rid}

    if path == "/api/academic/schedules":
        require_role(user,"admin")
        offering_id=text(body.get("offeringId"),"Kelas",120,True)
        offering = _offering(con,offering_id)
        if not offering: raise ValueError("Penawaran kelas tidak ditemukan.")
        day=int_value(body.get("dayOfWeek"),"Hari",1,7)
        start=validate_time(body.get("startTime"),"Waktu mulai"); end=validate_time(body.get("endTime"),"Waktu selesai")
        if start>=end: raise ValueError("Waktu selesai harus setelah waktu mulai.")
        room_id=text(body.get("roomId"),"Ruang",120,True)
        room=con.execute("SELECT * FROM rooms WHERE id=? AND status='active'",(room_id,)).fetchone()
        if not room: raise ValueError("Ruang tidak ditemukan atau tidak aktif.")
        if room["capacity"] is not None:
            active_count=con.execute("SELECT COUNT(*) AS n FROM academic_enrollments WHERE offering_id=? AND status='active'",(offering_id,)).fetchone()["n"]
            pending_count=con.execute("SELECT COUNT(*) AS n FROM registration_requests WHERE offering_id=? AND status='pending'",(offering_id,)).fetchone()["n"]
            if active_count+pending_count>room["capacity"]: raise ValueError("Kapasitas ruang lebih kecil dari jumlah peserta terdaftar dan pengajuan pending.")
        start_date=validate_date(body.get("startDate"),"Tanggal mulai"); end_date=validate_date(body.get("endDate"),"Tanggal selesai")
        if start_date and end_date and start_date>end_date: raise ValueError("Rentang tanggal jadwal tidak valid.")
        if (start_date and offering["term_start_date"] and start_date < offering["term_start_date"]) or (
                end_date and offering["term_end_date"] and end_date > offering["term_end_date"]):
            raise ValueError("Tanggal jadwal harus berada dalam rentang periode kuliah.")
        if not _date_ranges_overlap(start_date or offering["term_start_date"],end_date or offering["term_end_date"],"","",day):
            raise ValueError("Hari yang dipilih tidak muncul dalam rentang tanggal jadwal.")
        conflict=_schedule_conflict(con,offering_id,day,start,end,room_id,start_date,end_date)
        if conflict: raise ValueError(conflict)
        sid=new_id("sch")
        con.execute("INSERT INTO class_schedules(id,offering_id,day_of_week,start_time,end_time,room_id,start_date,end_date,notes,created_at) VALUES(?,?,?,?,?,?,?,?,?,?)",(sid,offering_id,day,start,end,room_id,start_date,end_date,text(body.get("notes"),"Catatan",300),now_iso()))
        members = con.execute("""SELECT learner_id FROM academic_enrollments WHERE offering_id=? AND status='active'
          UNION SELECT learner_id FROM registration_requests WHERE offering_id=? AND status='pending'""",(offering_id,offering_id))
        for learner_id, in members:
            conflict = _learner_schedule_conflict(con,learner_id,offering_id,sid)
            if conflict:
                raise ValueError(f"Jadwal berbenturan untuk peserta terdaftar atau pengajuan aktif. {conflict}")
        audit(con,user,"CREATE","class-schedule",f"{offering_id} · {day} {start}-{end}")
        return {"ok":True,"scheduleId":sid}

    if path == "/api/academic/registrations":
        require_role(user,"learner")
        offering_id=text(body.get("offeringId"),"Penawaran kelas",120,True)
        offering=_offering(con,offering_id)
        if not offering: raise ValueError("Kelas tidak ditemukan.")
        reason = _krs_block_reason(con, user["id"], offering)
        if reason:
            raise ValueError(reason)
        duplicate = con.execute("SELECT id FROM registration_requests WHERE learner_id=? AND offering_id=?",(user["id"],offering_id)).fetchone()
        rid=duplicate["id"] if duplicate else new_id("krs")
        con.execute("""INSERT INTO registration_requests(id,learner_id,offering_id,status,requested_at,decided_by,decided_at,decision_note)
          VALUES(?,?,?,'pending',?,NULL,'','') ON CONFLICT(learner_id,offering_id) DO UPDATE SET status='pending',requested_at=excluded.requested_at,decided_by=NULL,decided_at='',decision_note=''""",(rid,user["id"],offering_id,now_iso()))
        audit(con,user,"KRS_REQUEST","registration",f"Pengajuan {offering['course_name']} · {offering['section']}")
        return {"ok":True,"registrationId":rid,"status":"pending"}

    if path.startswith("/api/academic/registrations/") and path.endswith("/decision"):
        request_id=path.split("/")[-2]
        return _approve_registration(con,user,request_id,body.get("decision"),body.get("note",""))

    if path.startswith("/api/academic/registrations/") and path.endswith("/cancel"):
        require_role(user,"learner")
        request_id=path.split("/")[-2]
        req=con.execute("SELECT * FROM registration_requests WHERE id=? AND learner_id=?",(request_id,user["id"])).fetchone()
        if not req: raise ValueError("Pengajuan KRS tidak ditemukan.")
        if req["status"]!="pending": raise ValueError("Hanya pengajuan pending yang dapat dibatalkan oleh mahasiswa.")
        con.execute("UPDATE registration_requests SET status='cancelled' WHERE id=?",(request_id,))
        audit(con,user,"KRS_CANCEL","registration",request_id)
        return {"ok":True}

    if path == "/api/academic/advisors":
        require_role(user,"admin")
        term_id=text(body.get("termId"),"Semester",120,True); lecturer_id=text(body.get("lecturerId"),"Dosen wali",120,True); learner_id=text(body.get("learnerId"),"Mahasiswa",120,True)
        if not _term(con,term_id): raise ValueError("Semester tidak ditemukan.")
        lecturer=con.execute("SELECT role,status FROM users WHERE id=?",(lecturer_id,)).fetchone(); learner=con.execute("SELECT role,status FROM users WHERE id=?",(learner_id,)).fetchone()
        if not lecturer or lecturer["role"]!="lecturer" or lecturer["status"]!="active": raise ValueError("Dosen wali harus akun Lecturer aktif.")
        if not learner or learner["role"]!="learner" or learner["status"]!="active": raise ValueError("Mahasiswa harus akun Learner aktif.")
        aid=new_id("advisor")
        con.execute("INSERT INTO advisor_assignments(id,term_id,lecturer_id,learner_id,assigned_at) VALUES(?,?,?,?,?)",(aid,term_id,lecturer_id,learner_id,now_iso()))
        audit(con,user,"ASSIGN","academic-advisor",f"{lecturer_id} → {learner_id}")
        return {"ok":True,"assignmentId":aid}

    if path == "/api/academic/grade-scales":
        require_role(user,"admin")
        term_id=text(body.get("termId"),"Semester",120,True)
        if not _term(con,term_id): raise ValueError("Semester tidak ditemukan.")
        letter=text(body.get("letter"),"Huruf mutu",5,True).upper()
        min_score=number_value(body.get("minScore"),"Nilai minimum",0,100); max_score=number_value(body.get("maxScore"),"Nilai maksimum",0,100)
        point=number_value(body.get("gradePoint"),"Bobot mutu",0,10)
        if min_score>max_score: raise ValueError("Nilai minimum tidak boleh melebihi nilai maksimum.")
        overlap=con.execute("SELECT 1 FROM grade_scales WHERE term_id=? AND min_score<=? AND max_score>=?",(term_id,max_score,min_score)).fetchone()
        if overlap: raise ValueError("Rentang nilai bertumpang tindih dengan skala yang sudah ada.")
        passing=1 if body.get("isPassing") else 0
        sort_order=int_value(body.get("sortOrder",0),"Urutan",0,1000)
        sid=new_id("scale")
        con.execute("INSERT INTO grade_scales(id,term_id,letter,min_score,max_score,grade_point,is_passing,sort_order) VALUES(?,?,?,?,?,?,?,?)",(sid,term_id,letter,min_score,max_score,point,passing,sort_order))
        audit(con,user,"CREATE","grade-scale",f"{letter} {min_score}-{max_score}")
        return {"ok":True,"scaleId":sid}

    if path == "/api/academic/grade-components":
        require_role(user,"lecturer")
        if not con.in_transaction:
            con.execute("BEGIN IMMEDIATE")
        offering_id=text(body.get("offeringId"),"Kelas",120,True)
        offering=_require_offering_access(con,user,offering_id)
        name=text(body.get("name"),"Komponen penilaian",100,True)
        rubric=text(body.get("rubric"),"Rubrik",2000)
        weight=number_value(body.get("weight"),"Bobot",0.01,100)
        max_score=number_value(body.get("maxScore"),"Skor maksimum",0.01,100000)
        total=con.execute("SELECT COALESCE(SUM(weight),0) AS n FROM grade_components WHERE offering_id=?",(offering_id,)).fetchone()["n"]
        if float(total)+weight>100.0001: raise ValueError("Total bobot komponen tidak boleh melebihi 100%.")
        if con.execute("SELECT 1 FROM final_grades WHERE offering_id=? AND status='published' LIMIT 1",(offering_id,)).fetchone(): raise ValueError("Nilai akhir sudah dipublikasikan. Hubungi Administrator untuk membuka koreksi nilai.")
        cid=new_id("gc")
        con.execute("INSERT INTO grade_components(id,offering_id,name,weight,max_score,created_by,created_at,rubric) VALUES(?,?,?,?,?,?,?,?)",(cid,offering_id,name,weight,max_score,user["id"],now_iso(),rubric))
        audit(con,user,"CREATE","grade-component",f"{offering['course_name']} · {name}")
        return {"ok":True,"componentId":cid}

    if path == "/api/academic/grade-entries":
        require_role(user,"lecturer")
        if not con.in_transaction:
            con.execute("BEGIN IMMEDIATE")
        component_id=text(body.get("componentId"),"Komponen",120,True)
        component=con.execute("SELECT * FROM grade_components WHERE id=?",(component_id,)).fetchone()
        if not component: raise ValueError("Komponen penilaian tidak ditemukan.")
        offering=_require_offering_access(con,user,component["offering_id"])
        learner_id=text(body.get("learnerId"),"Mahasiswa",120,True)
        if not con.execute("SELECT 1 FROM academic_enrollments WHERE learner_id=? AND offering_id=? AND status='active'",(learner_id,component["offering_id"])).fetchone(): raise PermissionError("Mahasiswa tidak terdaftar pada kelas ini.")
        if con.execute("SELECT 1 FROM final_grades WHERE learner_id=? AND offering_id=? AND status='published'",(learner_id,component["offering_id"])).fetchone(): raise ValueError("Nilai akhir mahasiswa sudah dipublikasikan.")
        score=number_value(body.get("score"),"Nilai",0,float(component["max_score"]))
        feedback=text(body.get("feedback"),"Feedback",1000)
        eid=grade_transfer.save_entry(con,component_id,learner_id,score,feedback,user["id"],now_iso())
        audit(con,user,"GRADE_ENTRY","grade-entry",f"{offering['course_name']} · {learner_id} · {component['name']}")
        return {"ok":True,"entryId":eid}

    if path.startswith("/api/academic/final-grades/") and path.endswith("/reopen"):
        require_role(user,"admin")
        if not con.in_transaction:
            con.execute("BEGIN IMMEDIATE")
        final_id=path.split("/")[-2]
        row=con.execute("""SELECT f.*,c.name AS course_name FROM final_grades f
                           JOIN course_offerings o ON o.id=f.offering_id JOIN courses c ON c.id=o.course_id
                           WHERE f.id=?""",(final_id,)).fetchone()
        if not row: raise ValueError("Nilai akhir tidak ditemukan.")
        if row["status"] != "published":
            raise ValueError("Nilai akhir sudah terbuka untuk koreksi.")
        reason=text(body.get("reason"),"Alasan koreksi",500)
        reopened_at=now_iso()
        con.execute("""UPDATE final_grades SET status='draft',published_at='',reopened_at=?,reopened_by=?,reopen_reason=?
                       WHERE id=?""",(reopened_at,user["id"],reason,final_id))
        audit(con,user,"REOPEN","final-grade",f"{final_id}{': ' + reason if reason else ''}")
        notify_learner(con,row["learner_id"],"final_grade_reopened","Koreksi nilai akhir dibuka",
                       row["course_name"],"learner-transcript",final_id)
        return {"ok":True,"reopenedAt":reopened_at}

    if path == "/api/academic/finalize-grades":
        require_role(user,"lecturer")
        if not con.in_transaction:
            con.execute("BEGIN IMMEDIATE")
        offering_id=text(body.get("offeringId"),"Kelas",120,True)
        offering=_require_offering_access(con,user,offering_id)
        if not con.execute("SELECT 1 FROM grade_components WHERE offering_id=? LIMIT 1",(offering_id,)).fetchone():
            raise ValueError("Tambahkan komponen penilaian terlebih dahulu.")
        publication=grade_transfer.publication_readiness(con,offering)
        weight_total=publication["weightTotal"]
        if abs(weight_total-100)>0.001: raise ValueError(f"Total bobot harus tepat 100%. Saat ini {weight_total:.2f}%.")
        if not publication["scaleReady"]: raise ValueError("Skala nilai semester belum dikonfigurasi Administrator.")
        if not publication["rows"]: raise ValueError("Belum ada mahasiswa yang disetujui pada kelas ini.")
        published=0; incomplete=[]
        for lr in publication["rows"]:
            learner_id=lr["learnerId"]
            if lr["status"]=="incomplete":
                incomplete.append(learner_id)
            if lr["status"]!="ready":
                continue
            existing=con.execute("SELECT * FROM final_grades WHERE learner_id=? AND offering_id=?",(learner_id,offering_id)).fetchone()
            fid=existing["id"] if existing else new_id("fg")
            con.execute("""INSERT INTO final_grades(id,learner_id,offering_id,numeric_score,letter_grade,grade_point,status,calculated_at,published_at)
              VALUES(?,?,?,?,?,?,'published',?,?) ON CONFLICT(learner_id,offering_id) DO UPDATE SET numeric_score=excluded.numeric_score,letter_grade=excluded.letter_grade,grade_point=excluded.grade_point,status='published',calculated_at=excluded.calculated_at,published_at=excluded.published_at""",(fid,learner_id,offering_id,lr["projectedScore"],lr["letterGrade"],lr["gradePoint"],now_iso(),now_iso()))
            notify_learner(con,learner_id,"final_grade_published","Nilai akhir diterbitkan",
                           offering["course_name"],"learner-transcript",fid)
            published+=1
        audit(con,user,"PUBLISH","final-grades",f"{offering['course_name']} · {published} nilai dipublikasikan")
        return {"ok":True,"published":published,"incomplete":incomplete,"weightTotal":round(weight_total,2)}

    return None


def academic_put(con: sqlite3.Connection, user: dict[str, Any], path: str, body: dict[str, Any]):
    match=re.fullmatch(r"/api/academic/terms/([^/]+)",path)
    if match:
        require_role(user,"admin"); tid=match.group(1)
        if not _term(con,tid): raise ValueError("Semester tidak ditemukan.")
        fields={"name":("name",160),"status":("status",20),"startDate":("start_date",10),"endDate":("end_date",10)}
        updates={}
        for incoming,(column,limit) in fields.items():
            if incoming in body:
                value=text(body[incoming],incoming,limit, incoming=="name")
                if incoming=="status" and value not in {"draft","active","archived"}: raise ValueError("Status semester tidak valid.")
                if incoming in {"startDate","endDate"}: value=validate_date(value,incoming)
                updates[column]=value
        if "registrationOpen" in body: updates["registration_open"]=1 if body["registrationOpen"] else 0
        if "maxSks" in body: updates["max_sks"]=None if body["maxSks"] in (None,"") else int_value(body["maxSks"],"Batas SKS",1,60)
        existing = _term(con,tid)
        effective_status = updates.get("status",existing["status"])
        if updates.get("registration_open") and effective_status != "active":
            raise ValueError("Aktifkan semester sebelum membuka KRS.")
        if "status" in updates and effective_status != "active":
            updates["registration_open"] = 0
        start = updates.get("start_date",existing["start_date"])
        end = updates.get("end_date",existing["end_date"])
        if start and end and start > end:
            raise ValueError("Tanggal selesai harus setelah tanggal mulai.")
        if updates.get("start_date") or updates.get("end_date"):
            if con.execute("""SELECT 1 FROM class_schedules s JOIN course_offerings o ON o.id=s.offering_id
                WHERE o.term_id=? AND ((s.start_date<>'' AND ?<>'' AND s.start_date<?) OR
                (s.end_date<>'' AND ?<>'' AND s.end_date>?)) LIMIT 1""",(tid,start,start,end,end)).fetchone():
                raise ValueError("Ubah jadwal di luar rentang semester sebelum mengubah tanggal periode.")
        if updates.get("max_sks") is not None:
            learner_ids={r["learner_id"] for r in con.execute("SELECT learner_id FROM academic_enrollments WHERE term_id=? AND status='active' UNION SELECT rr.learner_id FROM registration_requests rr JOIN course_offerings o ON o.id=rr.offering_id WHERE o.term_id=? AND rr.status='pending'",(tid,tid)).fetchall()}
            default_term=con.execute("SELECT value FROM app_meta WHERE key='academic_management_default_term'").fetchone()
            if default_term and default_term["value"]==tid:
                learner_ids.update(r["user_id"] for r in con.execute("SELECT DISTINCT user_id FROM enrollments WHERE status='active'").fetchall())
            for learner_id in learner_ids:
                credits = _term_credits(con,learner_id,tid)
                if credits["approvedSks"] + credits["legacySks"] + credits["pendingSks"] > updates["max_sks"]:
                    raise ValueError("Batas SKS baru lebih kecil dari beban yang sudah disetujui, sedang diajukan, atau tercatat legacy untuk setidaknya satu mahasiswa.")
        if not updates: raise ValueError("Tidak ada perubahan semester.")
        sql=",".join(f"{k}=?" for k in updates)
        con.execute(f"UPDATE academic_terms SET {sql} WHERE id=?",[*updates.values(),tid])
        audit(con,user,"UPDATE","academic-term",tid)
        return {"ok":True}

    match=re.fullmatch(r"/api/academic/offerings/([^/]+)",path)
    if match:
        require_role(user,"admin"); oid=match.group(1)
        offering=_offering(con,oid)
        if not offering: raise ValueError("Penawaran kelas tidak ditemukan.")
        updates={}
        if "lecturerId" in body:
            lid=text(body["lecturerId"],"Dosen",120)
            if lid:
                lecturer=con.execute("SELECT role,status FROM users WHERE id=?",(lid,)).fetchone()
                if not lecturer or lecturer["role"]!="lecturer" or lecturer["status"]!="active": raise ValueError("Dosen harus akun Lecturer aktif.")
                if not con.execute("SELECT 1 FROM teaching_assignments WHERE lecturer_id=? AND course_id=?",(lid,offering["course_id"])).fetchone(): raise ValueError("Dosen belum ditugaskan pada mata kuliah ini.")
            updates["lecturer_id"]=lid or None
        if "capacity" in body: updates["capacity"]=None if body["capacity"] in (None,"") else int_value(body["capacity"],"Kapasitas",1,10000)
        if "status" in body:
            status=body["status"]
            if status not in {"draft","open","closed"}: raise ValueError("Status kelas tidak valid.")
            updates["status"]=status
        if "section" in body: updates["section"]=text(body["section"],"Kelas",20,True)
        effective_lecturer=updates.get("lecturer_id",offering["lecturer_id"])
        effective_status=updates.get("status",offering["status"])
        if effective_status=="open" and not effective_lecturer: raise ValueError("Tetapkan dosen sebelum membuka kelas.")
        if "capacity" in updates and updates["capacity"] is not None:
            occupied=con.execute("SELECT COUNT(*) AS n FROM academic_enrollments WHERE offering_id=? AND status='active'",(oid,)).fetchone()["n"]
            pending=con.execute("SELECT COUNT(*) AS n FROM registration_requests WHERE offering_id=? AND status='pending'",(oid,)).fetchone()["n"]
            if updates["capacity"] < occupied+pending: raise ValueError("Kapasitas baru tidak boleh lebih kecil dari jumlah peserta terdaftar dan pengajuan pending.")
        if not updates: raise ValueError("Tidak ada perubahan kelas.")
        updates["updated_at"]=now_iso(); sql=",".join(f"{k}=?" for k in updates)
        con.execute(f"UPDATE course_offerings SET {sql} WHERE id=?",[*updates.values(),oid])
        if "lecturer_id" in updates and updates["lecturer_id"]:
            for schedule in con.execute("SELECT * FROM class_schedules WHERE offering_id=?",(oid,)):
                conflict = _schedule_conflict(con,oid,schedule["day_of_week"],schedule["start_time"],schedule["end_time"],
                    schedule["room_id"],schedule["start_date"],schedule["end_date"],schedule["id"])
                if conflict:
                    raise ValueError(conflict)
        audit(con,user,"UPDATE","course-offering",oid)
        return {"ok":True}

    match=re.fullmatch(r"/api/academic/rooms/([^/]+)",path)
    if match:
        require_role(user,"admin"); rid=match.group(1)
        if not con.execute("SELECT 1 FROM rooms WHERE id=?",(rid,)).fetchone(): raise ValueError("Ruang tidak ditemukan.")
        updates={}
        for key,col,limit in [("code","code",30),("name","name",100),("location","location",160),("roomType","room_type",60)]:
            if key in body: updates[col]=text(body[key],key,limit,key in {"code","name"})
        if "capacity" in body: updates["capacity"]=None if body["capacity"] in (None,"") else int_value(body["capacity"],"Kapasitas",1,10000)
        if "status" in body:
            if body["status"] not in {"active","inactive"}: raise ValueError("Status ruang tidak valid.")
            updates["status"]=body["status"]
        effective_status=updates.get("status",con.execute("SELECT status FROM rooms WHERE id=?",(rid,)).fetchone()["status"])
        if effective_status=="inactive" and con.execute("SELECT 1 FROM class_schedules WHERE room_id=? LIMIT 1",(rid,)).fetchone(): raise ValueError("Ruang masih digunakan pada jadwal. Hapus atau pindahkan jadwal terlebih dahulu.")
        if updates.get("capacity") is not None:
            for offering_id, in con.execute("SELECT DISTINCT offering_id FROM class_schedules WHERE room_id=?",(rid,)):
                seats = _seats(con,offering_id)
                if updates["capacity"] < seats["approved_count"] + seats["pending_count"]:
                    raise ValueError("Kapasitas ruang tidak boleh lebih kecil dari peserta terdaftar dan pengajuan pending pada tiap kelas.")
        if not updates: raise ValueError("Tidak ada perubahan ruang.")
        sql=",".join(f"{k}=?" for k in updates)
        con.execute(f"UPDATE rooms SET {sql} WHERE id=?",[*updates.values(),rid])
        audit(con,user,"UPDATE","room",rid)
        return {"ok":True}

    return None


def academic_delete(con: sqlite3.Connection, user: dict[str, Any], path: str):
    match=re.fullmatch(r"/api/academic/schedules/([^/]+)",path)
    if match:
        require_role(user,"admin"); sid=match.group(1)
        con.execute("DELETE FROM class_schedules WHERE id=?",(sid,)); audit(con,user,"DELETE","class-schedule",sid)
        return {"ok":True}
    match=re.fullmatch(r"/api/academic/grade-scales/([^/]+)",path)
    if match:
        require_role(user,"admin"); sid=match.group(1)
        scale=con.execute("SELECT * FROM grade_scales WHERE id=?",(sid,)).fetchone()
        if not scale: raise ValueError("Skala nilai tidak ditemukan.")
        used=con.execute("SELECT 1 FROM final_grades f JOIN course_offerings o ON o.id=f.offering_id WHERE o.term_id=? AND f.letter_grade=? AND f.status='published' LIMIT 1",(scale["term_id"],scale["letter"])).fetchone()
        if used: raise ValueError("Skala nilai ini sudah digunakan oleh nilai final yang dipublikasikan dan tidak dapat dihapus.")
        con.execute("DELETE FROM grade_scales WHERE id=?",(sid,)); audit(con,user,"DELETE","grade-scale",sid)
        return {"ok":True}
    match=re.fullmatch(r"/api/academic/advisors/([^/]+)",path)
    if match:
        require_role(user,"admin"); aid=match.group(1)
        con.execute("DELETE FROM advisor_assignments WHERE id=?",(aid,)); audit(con,user,"DELETE","academic-advisor",aid)
        return {"ok":True}
    match=re.fullmatch(r"/api/academic/grade-components/([^/]+)",path)
    if match:
        require_role(user,"lecturer"); cid=match.group(1)
        comp=con.execute("SELECT * FROM grade_components WHERE id=?",(cid,)).fetchone()
        if not comp: raise ValueError("Komponen tidak ditemukan.")
        _require_offering_access(con,user,comp["offering_id"])
        if con.execute("SELECT 1 FROM final_grades WHERE offering_id=? AND status='published'",(comp["offering_id"],)).fetchone(): raise ValueError("Nilai sudah dipublikasikan; penghapusan diblokir.")
        con.execute("DELETE FROM grade_components WHERE id=?",(cid,)); audit(con,user,"DELETE","grade-component",cid)
        return {"ok":True}
    return None
