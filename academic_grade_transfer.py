from __future__ import annotations

import hashlib
import hmac
import json
import math
import secrets
import sqlite3
from datetime import datetime, timedelta, timezone
from typing import Any


TABLES = ["grade_transfer_mappings", "grade_transfer_receipts"]
ROW_STATUSES = ("ready", "missing", "unchanged", "locked")
SOURCES = ("assignment", "quiz")
JAKARTA = timezone(timedelta(hours=7))


def initialize(con: sqlite3.Connection) -> None:
    entry_columns = {row["name"] for row in con.execute("PRAGMA table_info(grade_entries)")}
    entry_additions = {
        "write_revision": "INTEGER NOT NULL DEFAULT 0",
        "source_type": "TEXT NOT NULL DEFAULT ''",
        "source_id": "TEXT NOT NULL DEFAULT ''",
        "source_title": "TEXT NOT NULL DEFAULT ''",
        "source_result_id": "TEXT NOT NULL DEFAULT ''",
    }
    for column, definition in entry_additions.items():
        if column not in entry_columns:
            con.execute(f"ALTER TABLE grade_entries ADD COLUMN {column} {definition}")
    if not _has_column(con, "grade_components", "rubric"):
        con.execute("ALTER TABLE grade_components ADD COLUMN rubric TEXT NOT NULL DEFAULT ''")
    final_columns = {row["name"] for row in con.execute("PRAGMA table_info(final_grades)")}
    if "reopened_at" not in final_columns:
        con.execute("ALTER TABLE final_grades ADD COLUMN reopened_at TEXT NOT NULL DEFAULT ''")
        con.execute("ALTER TABLE final_grades ADD COLUMN reopened_by TEXT REFERENCES users(id) ON DELETE SET NULL")
        con.execute("ALTER TABLE final_grades ADD COLUMN reopen_reason TEXT NOT NULL DEFAULT ''")
    con.execute("""
        CREATE TABLE IF NOT EXISTS grade_transfer_mappings (
            component_id TEXT PRIMARY KEY REFERENCES grade_components(id) ON DELETE CASCADE,
            source_type TEXT NOT NULL CHECK(source_type IN ('assignment','quiz')),
            source_id TEXT NOT NULL,
            source_title TEXT NOT NULL,
            updated_by TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            updated_at TEXT NOT NULL
        )
    """)
    con.execute("""
        CREATE TABLE IF NOT EXISTS grade_transfer_receipts (
            actor_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            component_id TEXT NOT NULL REFERENCES grade_components(id) ON DELETE CASCADE,
            preview_token TEXT NOT NULL,
            source_type TEXT NOT NULL,
            source_id TEXT NOT NULL,
            result_json TEXT NOT NULL,
            PRIMARY KEY(actor_id, preview_token)
        )
    """)


def _has_column(con: sqlite3.Connection, table: str, column: str) -> bool:
    return any(row["name"] == column for row in con.execute(f"PRAGMA table_info({table})"))


def _source_date(source: dict) -> str:
    stamp = source["due_at"] or source["created_at"]
    try:
        value = datetime.fromisoformat(stamp.replace("Z", "+00:00"))
        if value.tzinfo:
            value = value.astimezone(JAKARTA)
        return value.date().isoformat()
    except (ValueError, AttributeError):
        return ""


def _legacy_scope_matches(con: sqlite3.Connection, source: dict, offering: sqlite3.Row) -> bool:
    terms = con.execute("""
        SELECT DISTINCT t.id, t.start_date, t.end_date
        FROM course_offerings o JOIN academic_terms t ON t.id=o.term_id
        WHERE o.course_id=?
    """, (offering["course_id"],)).fetchall()
    if len(terms) == 1:
        return terms[0]["id"] == offering["term_id"]
    day = _source_date(source)
    matches = [
        term["id"] for term in terms
        if day and term["start_date"] and term["end_date"] and term["start_date"] <= day <= term["end_date"]
    ]
    # A legacy course-wide item has no semester field. Ambiguous items need an explicitly scoped LMS item.
    return matches == [offering["term_id"]]


def _eligible_sources(con: sqlite3.Connection, offering: sqlite3.Row, user: dict, kind: str) -> list[dict]:
    tables = {"assignment": "lms_assignments", "quiz": "lms_quizzes"}
    table = tables[kind]
    scoped = _has_column(con, table, "offering_id")
    teacher = " AND s.lecturer_id=?" if user["role"] != "admin" else ""
    scope = " AND (s.offering_id IS NULL OR s.offering_id='' OR s.offering_id=?)" if scoped else ""
    scope_column = "s.offering_id" if scoped else "NULL"
    # A closed item can still be transferred after submissions have ended.
    if kind == "assignment":
        max_score = "s.max_score"
    else:
        max_score = "COALESCE((SELECT SUM(q.points) FROM lms_quiz_questions q WHERE q.quiz_id=s.id),0)"
    args: list[str] = [offering["course_id"]]
    if scoped:
        args.append(offering["id"])
    if teacher:
        args.append(user["id"])
    rows = con.execute(f"""
        SELECT s.id, s.title, s.status, s.due_at, s.created_at, s.updated_at, s.lecturer_id,
               {scope_column} AS offering_id, {max_score} AS max_score
        FROM {table} s
        WHERE s.course_id=? AND s.status IN ('published','closed'){scope}{teacher}
        ORDER BY s.title, s.id
    """, args).fetchall()
    sources = []
    for row in rows:
        source = dict(row)
        if source["max_score"] <= 0:
            continue
        if source["offering_id"] or _legacy_scope_matches(con, source, offering):
            sources.append(source)
    return sources


def _source_view(kind: str, source: dict) -> dict:
    return {
        "id": source["id"], "type": kind, "title": source["title"],
        "maxScore": source["max_score"], "offeringId": source["offering_id"],
    }


def options(con: sqlite3.Connection, user: dict, offering: sqlite3.Row) -> dict:
    sources = [
        _source_view(kind, source)
        for kind in SOURCES for source in _eligible_sources(con, offering, user, kind)
    ]
    mappings = con.execute("""
        SELECT m.* FROM grade_transfer_mappings m
        JOIN grade_components c ON c.id=m.component_id WHERE c.offering_id=?
    """, (offering["id"],)).fetchall()
    return {"ok": True, "offeringId": offering["id"], "termId": offering["term_id"],
            "sources": sources, "mappings": [dict(row) for row in mappings]}


def offered_roster(con: sqlite3.Connection, offering_id: str) -> list[sqlite3.Row]:
    return con.execute("""
        SELECT u.id AS learner_id, u.name AS learner_name, u.student_id
        FROM academic_enrollments e JOIN users u ON e.learner_id=u.id
        WHERE e.offering_id=? AND e.status='active'
        ORDER BY u.name COLLATE NOCASE,u.student_id,u.id
    """, (offering_id,)).fetchall()


def _source_scores(con: sqlite3.Connection, source: dict, kind: str, offering_id: str) -> dict[str, dict]:
    if kind == "assignment":
        revisions_exist = con.execute("""
            SELECT 1 FROM sqlite_master WHERE type='table' AND name='lms_submission_revisions'
        """).fetchone()
        open_revision = """
            AND NOT EXISTS (
                SELECT 1 FROM lms_submission_revisions rev
                WHERE rev.submission_id=r.id AND rev.resolved_at=''
            )
        """ if revisions_exist else ""
        rows = con.execute(f"""
            SELECT r.id, r.learner_id, r.score, ? AS max_score, r.feedback,
                   r.submitted_at, r.graded_at, r.updated_at
            FROM lms_submissions r JOIN academic_enrollments e ON e.learner_id=r.learner_id
            WHERE r.assignment_id=? AND r.status='graded' AND r.score IS NOT NULL
              AND e.offering_id=? AND e.status='active' {open_revision}
        """, (source["max_score"], source["id"], offering_id)).fetchall()
        return {row["learner_id"]: dict(row) for row in rows}

    rows = con.execute("""
        SELECT r.id, r.learner_id, r.score,r.max_score,r.submitted_at,r.attempt_no,
               COALESCE((
                   SELECT group_concat(comments.feedback, char(10)) FROM (
                       SELECT a.feedback FROM lms_quiz_answers a
                       WHERE a.attempt_id=r.id AND a.feedback <> '' ORDER BY a.question_id
                   ) comments
               ),'') AS feedback
        FROM lms_quiz_attempts r JOIN academic_enrollments e ON e.learner_id=r.learner_id
        WHERE r.quiz_id=? AND r.status='graded' AND r.score IS NOT NULL AND r.max_score>0
          AND e.offering_id=? AND e.status='active'
        ORDER BY r.score/r.max_score DESC,r.submitted_at DESC,r.attempt_no DESC,r.id
    """, (source["id"], offering_id)).fetchall()
    scored: dict[str, dict] = {}
    for row in rows:
        scored.setdefault(row["learner_id"], dict(row))
    return scored


def _dump(value: Any) -> str:
    return json.dumps(value, sort_keys=True, separators=(",", ":"), ensure_ascii=False)


def _transfer_data(con: sqlite3.Connection, user: dict, offering: sqlite3.Row, body: dict) -> tuple[dict, dict]:
    if body.get("termId") != offering["term_id"]:
        raise ValueError("Semester tujuan tidak sesuai dengan kelas yang dipilih.")
    kind, source_id = body.get("sourceType"), body.get("sourceId")
    if kind not in SOURCES or not isinstance(source_id, str) or not source_id or len(source_id) > 120:
        raise ValueError("Pilih tugas atau kuis LMS sebagai sumber nilai.")
    component_id = body.get("componentId")
    if not isinstance(component_id, str) or not component_id or len(component_id) > 120:
        raise ValueError("Pilih komponen buku nilai.")
    component = con.execute(
        "SELECT * FROM grade_components WHERE id=? AND offering_id=?",
        (component_id, offering["id"]),
    ).fetchone()
    if component is None:
        raise ValueError("Komponen buku nilai tidak tersedia pada kelas ini.")
    source = next((item for item in _eligible_sources(con, offering, user, kind) if item["id"] == source_id), None)
    if source is None:
        raise ValueError("Sumber LMS tidak tersedia untuk kelas dan semester ini.")
    current = {
        row["learner_id"]: dict(row)
        for row in con.execute("SELECT * FROM grade_entries WHERE component_id=?", (component_id,))
    }
    final = {
        row["learner_id"]: dict(row)
        for row in con.execute("SELECT * FROM final_grades WHERE offering_id=?", (offering["id"],))
    }
    roster = offered_roster(con, offering["id"])
    results = _source_scores(con, source, kind, offering["id"])
    rows, counts = [], dict.fromkeys(ROW_STATUSES, 0)
    for member in roster:
        learner_id = member["learner_id"]
        result = results.get(learner_id)
        old = current.get(learner_id)
        old_score = old["score"] if old else None
        source_feedback = (result or {}).get("feedback", "")[:1000]
        old_feedback = (old or {}).get("feedback", "")
        feedback = source_feedback or old_feedback
        valid = (
            result is not None and math.isfinite(result["score"])
            and math.isfinite(result["max_score"]) and 0 <= result["score"] <= result["max_score"]
            and result["max_score"] > 0
        )
        maximum = component["max_score"]
        proposed = min(maximum, round(result["score"] / result["max_score"] * maximum, 6)) if valid else None
        if (final.get(learner_id) or {}).get("status") == "published":
            status, reason = "locked", "Nilai akhir sudah terbit. Administrator dapat membuka koreksi."
        elif not valid:
            status = "missing"
            reason = "Skor LMS perlu diperiksa karena di luar rentang." if result else "Belum ada nilai LMS yang siap dipindahkan."
        elif old_score == proposed and (old or {}).get("feedback", "") == feedback:
            status, reason = "unchanged", "Skor di buku nilai sudah sama."
        else:
            status, reason = "ready", "Skor siap dipindahkan."
        rows.append({
            "learnerId": learner_id, "learnerName": member["learner_name"], "studentId": member["student_id"],
            "status": status, "reason": reason, "sourceScore": result["score"] if valid else None,
            "sourceMax": result["max_score"] if valid else None, "oldScore": old_score,
            "proposedScore": proposed, "contribution": round(proposed / maximum * component["weight"], 4)
            if proposed is not None else None, "feedback": feedback, "oldFeedback": old_feedback,
        })
        counts[status] += 1
    mapping = con.execute("SELECT * FROM grade_transfer_mappings WHERE component_id=?", (component_id,)).fetchone()
    state = {
        "actorId": user["id"], "offering": dict(offering), "component": dict(component),
        "kind": kind, "source": source, "roster": [dict(row) for row in roster],
        "entries": current, "final": final, "sourceScores": results,
        "mapping": dict(mapping) if mapping else None,
    }
    token = hashlib.sha256(_dump(state).encode()).hexdigest()
    preview = {
        "ok": True, "previewToken": token, "termId": offering["term_id"], "offeringId": offering["id"],
        "component": {"id": component_id, "name": component["name"], "weight": component["weight"],
                      "maxScore": component["max_score"]},
        "source": _source_view(kind, source), "rows": rows, "counts": counts,
    }
    return preview, results


def preview(con: sqlite3.Connection, user: dict, offering: sqlite3.Row, body: dict) -> dict:
    return _transfer_data(con, user, offering, body)[0]


def save_entry(con: sqlite3.Connection, component_id: str, learner_id: str, score: float,
               feedback: str, actor_id: str, stamp: str, source: tuple[str, str, str, str] = ("", "", "", "")) -> str:
    existing = con.execute(
        "SELECT id FROM grade_entries WHERE component_id=? AND learner_id=?", (component_id, learner_id),
    ).fetchone()
    entry_id = existing["id"] if existing else f"ge-{secrets.token_hex(9)}"
    con.execute("""
        INSERT INTO grade_entries(id,component_id,learner_id,score,feedback,updated_by,updated_at,write_revision,
                                  source_type,source_id,source_title,source_result_id)
        VALUES(?,?,?,?,?,?,?,1,?,?,?,?)
        ON CONFLICT(component_id,learner_id) DO UPDATE SET
          score=excluded.score,feedback=excluded.feedback,updated_by=excluded.updated_by,updated_at=excluded.updated_at,
          write_revision=grade_entries.write_revision+1,source_type=excluded.source_type,source_id=excluded.source_id,
          source_title=excluded.source_title,source_result_id=excluded.source_result_id
    """, (entry_id, component_id, learner_id, score, feedback, actor_id, stamp, *source))
    return entry_id


def apply(con: sqlite3.Connection, user: dict, offering: sqlite3.Row, body: dict, stamp: str) -> dict:
    token = body.get("previewToken")
    component_id, kind, source_id = body.get("componentId"), body.get("sourceType"), body.get("sourceId")
    if not isinstance(token, str) or len(token) != 64 or any(char not in "0123456789abcdef" for char in token):
        raise ValueError("Buka pratinjau sebelum menyimpan nilai.")
    receipt = con.execute("""
        SELECT r.* FROM grade_transfer_receipts r JOIN grade_components c ON c.id=r.component_id
        WHERE r.actor_id=? AND r.preview_token=? AND c.offering_id=?
    """, (user["id"], token, offering["id"])).fetchone()
    if receipt:
        if (component_id, kind, source_id, body.get("termId")) != (
            receipt["component_id"], receipt["source_type"], receipt["source_id"], offering["term_id"],
        ):
            raise RuntimeError("Pilihan transfer berubah. Buka pratinjau lagi.")
        return {**json.loads(receipt["result_json"]), "replayed": True}
    try:
        data, source_scores = _transfer_data(con, user, offering, body)
    except ValueError as exc:
        raise RuntimeError("Sumber atau tujuan transfer berubah. Buka pratinjau lagi.") from exc
    if not hmac.compare_digest(token, data["previewToken"]):
        raise RuntimeError("Data nilai berubah setelah pratinjau. Buka pratinjau lagi.")
    ready = [row for row in data["rows"] if row["status"] == "ready"]
    unchanged = data["counts"]["unchanged"]
    if not ready and not unchanged:
        raise ValueError("Belum ada nilai yang dapat dipindahkan pada pilihan ini.")
    for row in ready:
        learner_id = row["learnerId"]
        source = (kind, source_id, data["source"]["title"], source_scores[learner_id]["id"])
        save_entry(con, component_id, learner_id, row["proposedScore"], row["feedback"], user["id"], stamp, source)
    con.execute("""
        INSERT INTO grade_transfer_mappings(component_id,source_type,source_id,source_title,updated_by,updated_at)
        VALUES(?,?,?,?,?,?) ON CONFLICT(component_id) DO UPDATE SET source_type=excluded.source_type,
        source_id=excluded.source_id,source_title=excluded.source_title,updated_by=excluded.updated_by,
        updated_at=excluded.updated_at
    """, (component_id, kind, source_id, data["source"]["title"], user["id"], stamp))
    result = {"ok": True, "applied": len(ready), "counts": data["counts"], "replayed": False}
    con.execute("""
        INSERT INTO grade_transfer_receipts(actor_id,component_id,preview_token,source_type,source_id,result_json)
        VALUES(?,?,?,?,?,?)
    """, (user["id"], component_id, token, kind, source_id, _dump(result)))
    return result


def _components(con: sqlite3.Connection, offering_id: str) -> list[sqlite3.Row]:
    return con.execute("""
        SELECT * FROM grade_components WHERE offering_id=? ORDER BY created_at,name,id
    """, (offering_id,)).fetchall()


def publication_readiness(con: sqlite3.Connection, offering: sqlite3.Row) -> dict:
    components = _components(con, offering["id"])
    weight = sum((row["weight"] for row in components), 0.0)
    scales = con.execute("""
        SELECT * FROM grade_scales WHERE term_id=? ORDER BY sort_order,id
    """, (offering["term_id"],)).fetchall()
    finals = {
        row["learner_id"]: dict(row) for row in con.execute("""
            SELECT f.*,u.name AS reopened_by_name FROM final_grades f
            LEFT JOIN users u ON u.id=f.reopened_by WHERE f.offering_id=?
        """, (offering["id"],))
    }
    entries: dict[str, dict] = {}
    for row in con.execute("""
        SELECT e.learner_id,e.component_id,e.score FROM grade_entries e
        JOIN grade_components c ON c.id=e.component_id WHERE c.offering_id=?
    """, (offering["id"],)):
        entries.setdefault(row["learner_id"], {})[row["component_id"]] = row["score"]
    rows, counts = [], dict.fromkeys(("published", "ready", "incomplete"), 0)
    for person in offered_roster(con, offering["id"]):
        learner_id = person["learner_id"]
        final = finals.get(learner_id, {})
        by_component = entries.get(learner_id, {})
        missing = [row["name"] for row in components if row["id"] not in by_component]
        total, scale = None, None
        if final.get("status") == "published":
            state, reason, total = "published", "Nilai akhir sudah terbit.", final["numeric_score"]
        elif not components or abs(weight - 100.0) > 0.001:
            state, reason = "incomplete", "Total bobot komponen harus 100%."
        elif missing:
            state, reason = "incomplete", "Masih ada komponen yang belum dinilai."
        elif not scales:
            state, reason = "incomplete", "Skala nilai semester belum tersedia."
        else:
            raw_score = sum(by_component[row["id"]] / row["max_score"] * row["weight"] for row in components)
            scale = next((row for row in scales if row["min_score"] <= raw_score <= row["max_score"]), None)
            total = round(raw_score, 2)
            state, reason = ("ready", "Nilai siap dipublikasikan.") if scale else (
                "incomplete", "Nilai akhir tidak masuk dalam rentang skala semester.",
            )
        counts[state] += 1
        rows.append({
            "learnerId": learner_id, "learnerName": person["learner_name"], "studentId": person["student_id"],
            "status": state, "reason": reason, "missingComponents": missing, "projectedScore": total,
            "letterGrade": scale["letter"] if scale else final.get("letter_grade"),
            "gradePoint": scale["grade_point"] if scale else final.get("grade_point"),
            "reopenedAt": final.get("reopened_at") or None, "reopenedByName": final.get("reopened_by_name"),
            "reopenReason": final.get("reopen_reason") or None,
        })
    return {"ok": True, "offeringId": offering["id"], "termId": offering["term_id"],
            "weightTotal": round(weight, 6), "scaleReady": bool(scales), "counts": counts, "rows": rows}


def learner_details(con: sqlite3.Connection, learner_id: str) -> dict:
    offers = con.execute("""
        SELECT o.id,o.term_id,t.name AS term_name,o.course_id,c.name AS course_name,o.section,
               f.id AS final_id,f.status,f.numeric_score,f.letter_grade,f.grade_point,f.published_at
        FROM course_offerings o JOIN academic_terms t ON t.id=o.term_id JOIN courses c ON c.id=o.course_id
        LEFT JOIN final_grades f ON f.offering_id=o.id AND f.learner_id=?
        WHERE f.status='published' OR EXISTS (
            SELECT 1 FROM academic_enrollments e WHERE e.offering_id=o.id
            AND e.learner_id=? AND e.status IN ('active','completed')
        )
        ORDER BY t.academic_year DESC,t.created_at DESC,c.name,o.section
    """, (learner_id, learner_id)).fetchall()
    offerings = []
    for offer in offers:
        published = offer["status"] == "published"
        components = _components(con, offer["id"])
        grades = {}
        if published:
            grades = {
                row["component_id"]: row
                for row in con.execute("""
                    SELECT e.component_id,e.score,e.feedback,e.source_title FROM grade_entries e
                    JOIN grade_components c ON c.id=e.component_id WHERE e.learner_id=? AND c.offering_id=?
                """, (learner_id, offer["id"]))
            }
        offering = {
            "offeringId": offer["id"], "termId": offer["term_id"], "termName": offer["term_name"],
            "courseId": offer["course_id"], "courseName": offer["course_name"], "section": offer["section"],
            "status": "published" if published else "pending",
            "finalGradeId": offer["final_id"],
            "weightTotal": round(sum(row["weight"] for row in components), 4),
            "finalGrade": {"id": offer["final_id"], "numericScore": offer["numeric_score"], "letterGrade": offer["letter_grade"],
                           "gradePoint": offer["grade_point"], "publishedAt": offer["published_at"]} if published else None,
            "components": [],
        }
        for component in components:
            grade = grades.get(component["id"])
            score = grade["score"] if grade else None
            offering["components"].append({
                "id": component["id"], "name": component["name"], "weight": component["weight"],
                "rubric": component["rubric"],
                "maxScore": component["max_score"], "score": score,
                "contribution": round(score / component["max_score"] * component["weight"], 4) if grade else None,
                "feedback": grade["feedback"] if grade else None,
                "sourceTitle": (grade["source_title"] or None) if grade else None,
                "status": "published" if grade else "pending",
            })
        offerings.append(offering)
    return {"ok": True, "offerings": offerings}
