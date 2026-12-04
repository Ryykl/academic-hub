"""Course meeting catalog and supplemental practice for Academic Hub."""
from __future__ import annotations

import csv
import io
import json
import math
import re
import uuid
from functools import lru_cache
from pathlib import Path
from statistics import correlation
from urllib.parse import quote, unquote, urlsplit

from lms_management import can_access_course, now_iso, require_course

ROOT = Path(__file__).resolve().parent
CATALOG = ROOT / "js" / "academic-data.js"
RPS_DIR = ROOT / "sources" / "rps"
PPT_DIR = ROOT / "sources" / "ppt"
LESSONS_DIR = ROOT / "sources" / "course_lessons"
PATH = re.compile(r"/api/course-lessons/([^/]+)/(\d{1,4})(?:/([a-z-]+))?$")


def init(con):
    con.executescript("""
    CREATE TABLE IF NOT EXISTS course_lesson_material_links (
      course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      meeting_no INTEGER NOT NULL CHECK(meeting_no > 0),
      material_id TEXT NOT NULL REFERENCES lms_materials(id) ON DELETE CASCADE,
      linked_by TEXT REFERENCES users(id) ON DELETE SET NULL,
      linked_at TEXT NOT NULL,
      PRIMARY KEY (course_id, meeting_no, material_id)
    );
    CREATE TABLE IF NOT EXISTS course_lesson_reviews (
      course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      meeting_no INTEGER NOT NULL CHECK(meeting_no > 0),
      lesson_version INTEGER NOT NULL,
      approved INTEGER NOT NULL CHECK(approved IN (0,1)),
      reviewer_id TEXT REFERENCES users(id) ON DELETE SET NULL,
      note TEXT NOT NULL,
      reviewed_at TEXT NOT NULL,
      PRIMARY KEY (course_id, meeting_no, lesson_version)
    );
    CREATE TABLE IF NOT EXISTS course_lesson_attempts (
      id TEXT NOT NULL,
      learner_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      meeting_no INTEGER NOT NULL CHECK(meeting_no > 0),
      lesson_version INTEGER NOT NULL,
      coefficient REAL NOT NULL,
      interpretation TEXT NOT NULL,
      claim TEXT NOT NULL,
      score INTEGER NOT NULL CHECK(score BETWEEN 0 AND 3),
      feedback_json TEXT NOT NULL,
      submitted_at TEXT NOT NULL,
      PRIMARY KEY (learner_id, course_id, meeting_no, id)
    );
    CREATE INDEX IF NOT EXISTS course_lesson_attempts_scope
      ON course_lesson_attempts(learner_id, course_id, meeting_no, submitted_at DESC);
    CREATE TABLE IF NOT EXISTS course_lesson_quiz_attempts (
      id TEXT NOT NULL,
      learner_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      meeting_no INTEGER NOT NULL CHECK(meeting_no > 0),
      lesson_version INTEGER NOT NULL,
      answers_json TEXT NOT NULL,
      score INTEGER NOT NULL CHECK(score >= 0),
      max_score INTEGER NOT NULL CHECK(max_score > 0),
      feedback_json TEXT NOT NULL,
      submitted_at TEXT NOT NULL,
      PRIMARY KEY (learner_id, course_id, meeting_no, id)
    );
    CREATE INDEX IF NOT EXISTS course_lesson_quiz_attempts_scope
      ON course_lesson_quiz_attempts(learner_id, course_id, meeting_no, submitted_at DESC);
    """)


@lru_cache(maxsize=1)
def course_sources():
    raw = CATALOG.read_text(encoding="utf-8").split("=", 1)[1].strip().removesuffix(";")
    return {course["id"]: course for course in json.loads(raw)["courses"]}


@lru_cache(maxsize=1)
def lesson_registry():
    items = [json.loads(path.read_text(encoding="utf-8")) for path in sorted(LESSONS_DIR.glob("*.json"))]
    result = {(lesson["courseId"], lesson["meetingNo"]): lesson for lesson in items}
    if len(result) != len(items):
        raise ValueError("Materi pertemuan terdaftar lebih dari sekali.")
    return result


def _practice_type(lesson):
    if not lesson or not lesson.get("practice"):
        return "none"
    return lesson["practice"].get("type", "pearson")


def _public_lesson(lesson, root):
    if not lesson:
        return None
    data = dict(lesson)
    if lesson.get("dataset"):
        data["datasetUrl"] = f"{root}/dataset"
    if lesson.get("pptFile"):
        data["pptUrl"] = f"{root}/ppt"
    practice = lesson.get("practice")
    if practice and practice.get("type") == "quiz":
        data["practice"] = {
            "type": "quiz",
            "instruction": practice.get("instruction", ""),
            "questions": [
                {"id": q["id"], "prompt": q["prompt"], "choices": q["choices"]}
                for q in practice.get("questions", [])
            ],
        }
    return data


def _sources(course_id, meeting):
    course = course_sources().get(course_id, {})
    return [row for row in course.get("meetings", []) if len(row) > 3 and row[1] == meeting]


def _meetings(course):
    source = course_sources().get(course["id"], {})
    rows = source.get("meetings", [])
    if not rows:
        return []
    planned = int(source["sks"]) * 7
    return sorted(set(range(1, planned + 1)) | {row[1] for row in rows if isinstance(row[1], int) and row[1] > 0})


def _course(con, user, course_id):
    require_course(con, user, course_id)
    return con.execute("SELECT id,name,code,sks FROM courses WHERE id=?", (course_id,)).fetchone()


def _meeting(con, user, course_id, meeting):
    course = _course(con, user, course_id)
    if meeting not in _meetings(course):
        raise ValueError("Nomor pertemuan belum terdaftar pada katalog mata kuliah ini.")
    return course


def _root_url(course_id, meeting):
    return f"/api/course-lessons/{quote(course_id, safe='')}/{meeting}"


def _material(row):
    external = row["external_url"] or ""
    try:
        parsed = urlsplit(external)
        if parsed.scheme not in {"http", "https"} or not parsed.netloc:
            external = ""
    except (ValueError, TypeError):
        external = ""
    attachment = f"/api/lms/files/{quote(row['file_id'], safe='')}" if row["file_id"] else None
    return {"id": row["id"], "title": row["title"], "description": row["description"],
            "attachmentUrl": attachment, "externalUrl": external}


def _review(con, course_id, meeting, lesson):
    row = con.execute("""
      SELECT r.approved,r.note,r.reviewed_at,u.name FROM course_lesson_reviews r
      LEFT JOIN users u ON u.id=r.reviewer_id
      WHERE r.course_id=? AND r.meeting_no=? AND r.lesson_version=?
    """, (course_id, meeting, lesson["version"])).fetchone()
    if not row:
        return {"approved": False, "note": "", "reviewedBy": None, "reviewedAt": None}
    return {"approved": bool(row["approved"]), "note": row["note"],
            "reviewedBy": row["name"], "reviewedAt": row["reviewed_at"]}


def _attempt(row):
    return {"id": row["id"], "version": row["lesson_version"], "type": "pearson",
            "coefficient": row["coefficient"], "interpretation": row["interpretation"],
            "claim": row["claim"], "score": row["score"], "maxScore": 3,
            "feedback": json.loads(row["feedback_json"]), "submittedAt": row["submitted_at"]}


def _quiz_attempt(row):
    return {"id": row["id"], "version": row["lesson_version"], "type": "quiz",
            "answers": json.loads(row["answers_json"]), "score": row["score"],
            "maxScore": row["max_score"], "feedback": json.loads(row["feedback_json"]),
            "submittedAt": row["submitted_at"]}


def _history(con, user, course_id, meeting, lesson=None):
    if _practice_type(lesson) == "quiz":
        return [_quiz_attempt(row) for row in con.execute("""
          SELECT * FROM course_lesson_quiz_attempts WHERE learner_id=? AND course_id=? AND meeting_no=?
          ORDER BY submitted_at DESC, rowid DESC LIMIT 20
        """, (user["id"], course_id, meeting))]
    return [_attempt(row) for row in con.execute("""
      SELECT * FROM course_lesson_attempts WHERE learner_id=? AND course_id=? AND meeting_no=?
      ORDER BY submitted_at DESC, rowid DESC LIMIT 20
    """, (user["id"], course_id, meeting))]


def _catalog(con, user):
    linked = {}
    for row in con.execute("""
      SELECT l.course_id,l.meeting_no,COUNT(*) AS material_count
      FROM course_lesson_material_links l JOIN lms_materials m ON m.id=l.material_id AND m.course_id=l.course_id
      WHERE m.status='published' GROUP BY l.course_id,l.meeting_no
    """):
        linked[row["course_id"], row["meeting_no"]] = row["material_count"]
    result = []
    for row in con.execute("SELECT id,name,code,sks FROM courses ORDER BY name,id").fetchall():
        course_id = row["id"]
        if not can_access_course(con, user, course_id):
            continue
        slots = []
        for meeting in _meetings(row):
            evidence = _sources(course_id, meeting)
            slots.append({"meetingNo": meeting, "topics": [str(item[3]) for item in evidence if item[3]],
                          "sourceRowCount": len(evidence), "hasLesson": (course_id, meeting) in lesson_registry(),
                          "linkedMaterialCount": linked.get((course_id, meeting), 0)})
        result.append({**dict(row), "meetings": slots})
    return {"ok": True, "role": user["role"], "courses": result}


def _detail(con, user, course_id, meeting):
    course = _meeting(con, user, course_id, meeting)
    rows = _sources(course_id, meeting)
    lesson = lesson_registry().get((course_id, meeting))
    root = _root_url(course_id, meeting)
    source = course_sources().get(course_id, {}).get("source")
    source_page = lesson.get("sourcePage") if lesson else None
    source_url = f"{root}/rps" + (f"#page={source_page}" if source_page else "") if source else None
    materials = con.execute("""
      SELECT m.* FROM course_lesson_material_links l JOIN lms_materials m ON m.id=l.material_id AND m.course_id=l.course_id
      WHERE l.course_id=? AND l.meeting_no=? AND m.status='published' ORDER BY m.title,m.id
    """, (course_id, meeting)).fetchall()
    editable = user["role"] in {"admin", "lecturer"} and bool(rows)
    candidates = []
    if editable:
        candidates = con.execute("""
          SELECT m.* FROM lms_materials m WHERE m.course_id=? AND m.status='published'
          AND (?='admin' OR lecturer_id=?) ORDER BY m.title,m.id
        """, (course_id, user["role"], user["id"])).fetchall()
    return {
        "ok": True, "course": dict(course), "meetingNo": meeting, "role": user["role"],
        "source": {"title": source, "page": source_page, "url": source_url,
                   "rows": [{"week": row[0], "topic": row[3], "learningOutcome": row[7] if len(row) > 7 else ""} for row in rows]},
        "lesson": _public_lesson(lesson, root),
        "review": _review(con, course_id, meeting, lesson) if lesson else None,
        "attempts": _history(con, user, course_id, meeting, lesson) if lesson and user["role"] == "learner" else [],
        "materials": [{**_material(row), "canUnlink": editable and (user["role"] == "admin" or row["lecturer_id"] == user["id"])}
                      for row in materials],
        "candidates": [_material(row) for row in candidates],
        "canManageMaterials": editable, "canReview": user["role"] in {"admin", "lecturer"} and bool(lesson)
    }


def _record_quiz_attempt(con, user, course_id, meeting, lesson, body):
    questions = lesson["practice"].get("questions", [])
    if not questions:
        raise ValueError("Pertemuan ini belum memiliki soal latihan.")
    raw_answers = body.get("answers")
    if not isinstance(raw_answers, dict):
        raise ValueError("Lengkapi jawaban untuk semua pertanyaan.")
    normalized = {}
    for index, question in enumerate(questions, 1):
        qid = question["id"]
        valid_keys = {key for key, _ in question["choices"]}
        chosen = raw_answers.get(qid)
        if not isinstance(chosen, str) or chosen not in valid_keys:
            raise ValueError(f"Pilih jawaban yang valid untuk pertanyaan {index}.")
        normalized[qid] = chosen
    attempt_id = body.get("requestId") or uuid.uuid4().hex
    if not isinstance(attempt_id, str) or not re.fullmatch(r"[A-Za-z0-9_-]{8,100}", attempt_id):
        raise ValueError("Identitas pengiriman latihan tidak sah.")
    identity = (user["id"], course_id, meeting, attempt_id)
    lookup = "SELECT * FROM course_lesson_quiz_attempts WHERE learner_id=? AND course_id=? AND meeting_no=? AND id=?"
    old = con.execute(lookup, identity).fetchone()
    answers_serialized = json.dumps(normalized, ensure_ascii=False, sort_keys=True)
    if old:
        if old["answers_json"] != answers_serialized:
            raise ValueError("Identitas pengiriman sudah dipakai untuk jawaban lain.")
        return {"ok": True, "attempt": _quiz_attempt(old), "attempts": _history(con, user, course_id, meeting, lesson)}
    items = []
    for index, question in enumerate(questions, 1):
        qid = question["id"]
        correct = normalized[qid] == question["answer"]
        items.append({
            "criterion": f"Pertanyaan {index}",
            "correct": correct,
            "message": question["explanation"],
        })
    con.execute("""
      INSERT INTO course_lesson_quiz_attempts
      (id,learner_id,course_id,meeting_no,lesson_version,answers_json,score,max_score,feedback_json,submitted_at)
      VALUES(?,?,?,?,?,?,?,?,?,?)
    """, (attempt_id, user["id"], course_id, meeting, lesson["version"], answers_serialized,
          sum(item["correct"] for item in items), len(items),
          json.dumps(items, ensure_ascii=False), now_iso()))
    row = con.execute(lookup, identity).fetchone()
    return {"ok": True, "attempt": _quiz_attempt(row), "attempts": _history(con, user, course_id, meeting, lesson)}


def _record_attempt(con, user, course_id, meeting, lesson, body):
    if user["role"] != "learner":
        raise PermissionError("Latihan dikumpulkan dari portal mahasiswa.")
    kind = _practice_type(lesson)
    if kind == "quiz":
        return _record_quiz_attempt(con, user, course_id, meeting, lesson, body)
    if (course_id, meeting) != ("STAT2", 3):
        raise ValueError("Pertemuan ini belum memiliki latihan yang dinilai otomatis.")
    try:
        value = float(str(body.get("coefficient", "")).strip().replace(",", "."))
    except (ValueError, TypeError):
        raise ValueError("Masukkan koefisien antara −1 dan 1.") from None
    if not math.isfinite(value) or not -1 <= value <= 1:
        raise ValueError("Masukkan koefisien antara −1 dan 1.")
    interpretation = body.get("interpretation")
    claim = body.get("claim")
    practice = lesson["practice"]
    if interpretation not in [key for key, _ in practice["interpretations"]] or claim not in [key for key, _ in practice["claims"]]:
        raise ValueError("Pilih interpretasi dan kesimpulan yang sesuai.")
    attempt_id = body.get("requestId") or uuid.uuid4().hex
    if not isinstance(attempt_id, str) or not re.fullmatch(r"[A-Za-z0-9_-]{8,100}", attempt_id):
        raise ValueError("Identitas pengiriman latihan tidak sah.")
    identity = (user["id"], course_id, meeting, attempt_id)
    lookup = "SELECT * FROM course_lesson_attempts WHERE learner_id=? AND course_id=? AND meeting_no=? AND id=?"
    old = con.execute(lookup, identity).fetchone()
    if old:
        if (old["coefficient"], old["interpretation"], old["claim"]) != (value, interpretation, claim):
            raise ValueError("Identitas pengiriman sudah dipakai untuk jawaban lain.")
        return {"ok": True, "attempt": _attempt(old), "attempts": _history(con, user, course_id, meeting, lesson)}
    pairs = lesson["dataset"]["rows"]
    expected = correlation([row[1] for row in pairs], [row[2] for row in pairs])
    items = [
        {"criterion": "Koefisien", "correct": abs(expected-value) <= 0.005,
         "message": f"Koefisien r = {expected:.3f} dari delapan pasangan data. Periksa bahwa kedua rentang berisi baris yang sama."},
        {"criterion": "Interpretasi", "correct": interpretation == "positive",
         "message": "Tanda positif menunjukkan bahwa skor cenderung meningkat seiring bertambahnya jam latihan. Besar r menunjukkan hubungan linier kuat dalam data latihan."},
        {"criterion": "Batas kesimpulan", "correct": claim == "association",
         "message": "Hubungan yang tampak pada data latihan adalah asosiasi dalam sampel. Desain latihan ini belum cukup untuk menyimpulkan sebab-akibat atau mewakili semua mahasiswa."}
    ]
    con.execute("""
      INSERT INTO course_lesson_attempts
      (id,learner_id,course_id,meeting_no,lesson_version,coefficient,interpretation,claim,score,feedback_json,submitted_at)
      VALUES(?,?,?,?,?,?,?,?,?,?,?)
    """, (attempt_id, user["id"], course_id, meeting, lesson["version"], value, interpretation, claim,
          sum(item["correct"] for item in items), json.dumps(items, ensure_ascii=False), now_iso()))
    row = con.execute(lookup, identity).fetchone()
    return {"ok": True, "attempt": _attempt(row), "attempts": _history(con, user, course_id, meeting, lesson)}


def _set_review(con, user, course_id, meeting, lesson, body):
    if user["role"] not in {"admin", "lecturer"}:
        raise PermissionError("Hanya pengampu atau administrator dapat meninjau materi.")
    approved = body.get("approved")
    note = body.get("note", "")
    if not isinstance(approved, bool) or not isinstance(note, str) or len(note.strip()) > 1000:
        raise ValueError("Pilih status tinjauan dan masukkan catatan maksimal 1.000 karakter.")
    con.execute("""
      INSERT INTO course_lesson_reviews(course_id,meeting_no,lesson_version,approved,reviewer_id,note,reviewed_at)
      VALUES(?,?,?,?,?,?,?) ON CONFLICT(course_id,meeting_no,lesson_version) DO UPDATE SET
      approved=excluded.approved, reviewer_id=excluded.reviewer_id, note=excluded.note, reviewed_at=excluded.reviewed_at
    """, (course_id, meeting, lesson["version"], int(approved), user["id"], note.strip(), now_iso()))
    return {"ok": True, "review": _review(con, course_id, meeting, lesson)}


def _set_material(con, user, course_id, meeting, body):
    if user["role"] not in {"admin", "lecturer"}:
        raise PermissionError("Hanya pengampu atau administrator dapat menautkan materi.")
    if not _sources(course_id, meeting):
        raise ValueError("Pilih pertemuan yang sudah memiliki referensi RPS.")
    material_id = body.get("materialId")
    linked = body.get("linked")
    if not isinstance(material_id, str) or not material_id or not isinstance(linked, bool):
        raise ValueError("Pilih materi dan tindakan yang sesuai.")
    row = con.execute("SELECT lecturer_id,status FROM lms_materials WHERE id=? AND course_id=?", (material_id, course_id)).fetchone()
    if not row or (user["role"] == "lecturer" and row["lecturer_id"] != user["id"]):
        raise PermissionError("Anda tidak memiliki izin untuk mengelola tautan materi ini.")
    if linked:
        if row["status"] != "published":
            raise ValueError("Publikasikan materi di LMS sebelum menautkannya.")
        con.execute("INSERT OR IGNORE INTO course_lesson_material_links VALUES(?,?,?,?,?)", (course_id, meeting, material_id, user["id"], now_iso()))
    else:
        con.execute("DELETE FROM course_lesson_material_links WHERE course_id=? AND meeting_no=? AND material_id=?", (course_id, meeting, material_id))
    return _detail(con, user, course_id, meeting)


def get(con, user, path):
    if path == "/api/course-lessons":
        return _catalog(con, user)
    match = PATH.fullmatch(path)
    if match and match[3] is None:
        return _detail(con, user, unquote(match[1]), int(match[2]))
    return None


def post(con, user, path, body):
    match = PATH.fullmatch(path)
    if not match or match[3] not in {"attempts", "materials", "approval"}:
        return None
    course_id, meeting, action = unquote(match[1]), int(match[2]), match[3]
    _meeting(con, user, course_id, meeting)
    if action == "materials":
        return _set_material(con, user, course_id, meeting, body)
    lesson = lesson_registry().get((course_id, meeting))
    if lesson is None:
        raise ValueError("Pertemuan ini belum memiliki latihan tambahan.")
    if action == "approval":
        return _set_review(con, user, course_id, meeting, lesson, body)
    return _record_attempt(con, user, course_id, meeting, lesson, body)


def download(con, user, path):
    match = PATH.fullmatch(path)
    if not match or match[3] not in {"rps", "dataset", "ppt"}:
        return None
    course_id, meeting, action = unquote(match[1]), int(match[2]), match[3]
    _meeting(con, user, course_id, meeting)
    if action == "rps":
        filename = course_sources().get(course_id, {}).get("source")
        pdf = RPS_DIR / filename if filename and Path(filename).name == filename else None
        if pdf is None or not pdf.is_file():
            raise ValueError("Berkas RPS belum tersedia.")
        return pdf.read_bytes(), filename, "application/pdf"
    lesson = lesson_registry().get((course_id, meeting))
    if action == "ppt":
        rel = lesson.get("pptFile") if lesson else None
        target = (PPT_DIR / rel).resolve() if rel else None
        if not target or PPT_DIR.resolve() not in target.parents or not target.is_file():
            raise ValueError("Berkas slide dosen belum tersedia.")
        return target.read_bytes(), target.name, "application/vnd.openxmlformats-officedocument.presentationml.presentation"
    if not lesson or not lesson.get("dataset"):
        raise ValueError("Data latihan belum tersedia.")
    dataset = lesson["dataset"]
    stream = io.StringIO(newline="")
    writer = csv.writer(stream, lineterminator="\r\n")
    writer.writerow(dataset["columns"])
    writer.writerows(dataset["rows"])
    return stream.getvalue().encode("utf-8"), dataset["filename"], "text/csv; charset=utf-8"


BACKUP_TABLES = {
    "materialLinks": ("course_lesson_material_links", ("course_id", "meeting_no", "material_id", "linked_by", "linked_at")),
    "reviews": ("course_lesson_reviews", ("course_id", "meeting_no", "lesson_version", "approved", "reviewer_id", "note", "reviewed_at")),
    "attempts": ("course_lesson_attempts", ("id", "learner_id", "course_id", "meeting_no", "lesson_version", "coefficient", "interpretation", "claim", "score", "feedback_json", "submitted_at")),
    "quizAttempts": ("course_lesson_quiz_attempts", ("id", "learner_id", "course_id", "meeting_no", "lesson_version", "answers_json", "score", "max_score", "feedback_json", "submitted_at")),
}


def export(con):
    return {key: [dict(row) for row in con.execute(f"SELECT * FROM {table} ORDER BY rowid")]
            for key, (table, _) in BACKUP_TABLES.items()}


def reset(con):
    for table, _ in BACKUP_TABLES.values():
        con.execute(f"DELETE FROM {table}")


def restore(con, snapshot):
    if not isinstance(snapshot, dict):
        raise ValueError("Format cadangan materi per pertemuan tidak valid.")
    reset(con)
    for key, (table, columns) in BACKUP_TABLES.items():
        rows = snapshot.get(key, [])
        if not isinstance(rows, list):
            raise ValueError("Daftar cadangan materi per pertemuan tidak valid.")
        fields = ",".join(columns)
        placeholders = ",".join("?" for _ in columns)
        for row in rows:
            if not isinstance(row, dict) or any(column not in row for column in columns):
                raise ValueError("Entri cadangan materi per pertemuan tidak lengkap.")
            course_id = row["course_id"]
            if not con.execute("SELECT 1 FROM courses WHERE id=?", (course_id,)).fetchone():
                continue
            if key == "materialLinks":
                if not con.execute("SELECT 1 FROM lms_materials WHERE id=? AND course_id=?", (row["material_id"], course_id)).fetchone():
                    continue
                if row["linked_by"] and not con.execute("SELECT 1 FROM users WHERE id=?", (row["linked_by"],)).fetchone():
                    row = {**row, "linked_by": None}
            elif key == "reviews" and row["reviewer_id"]:
                if not con.execute("SELECT 1 FROM users WHERE id=? AND role IN ('lecturer','admin')", (row["reviewer_id"],)).fetchone():
                    row = {**row, "reviewer_id": None, "approved": 0}
            elif key in {"attempts", "quizAttempts"}:
                if not con.execute("SELECT 1 FROM users WHERE id=? AND role='learner'", (row["learner_id"],)).fetchone():
                    continue
                try:
                    feedback = json.loads(row["feedback_json"])
                except (ValueError, TypeError):
                    raise ValueError("Umpan balik pada cadangan tidak valid.") from None
                if not isinstance(feedback, list) or any(not isinstance(item, dict) for item in feedback):
                    raise ValueError("Umpan balik pada cadangan tidak valid.")
                if key == "quizAttempts":
                    try:
                        answers = json.loads(row["answers_json"])
                    except (ValueError, TypeError):
                        raise ValueError("Jawaban kuis pada cadangan tidak valid.") from None
                    if not isinstance(answers, dict):
                        raise ValueError("Jawaban kuis pada cadangan tidak valid.")
            con.execute(f"INSERT INTO {table}({fields}) VALUES({placeholders})", tuple(row[column] for column in columns))
