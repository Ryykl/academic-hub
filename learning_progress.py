from __future__ import annotations

import hashlib
import json
import re
import sqlite3
from functools import lru_cache
from pathlib import Path
from typing import Any


COURSE_DATA = Path(__file__).resolve().parent / "js" / "course-data.js"
# Bab mata kuliah lain tidak boleh bentrok dengan 21 bab Java Web: STAT2 memakai ID 22-35,
# lalu satu blok 100 ID per mata kuliah (ADS 101+, JK 201+, OS 301+, PBD2 401+, PBO2 501+).
# Berkas js/course-data-<kode>.js dibuat oleh tools/convert_lessons_to_modules.py --course <KODE>.
EXTRA_COURSE_CODES = ("STAT2", "ADS", "JK", "OS", "PBD2", "PBO2")
EXTRA_COURSE_DATA = tuple(
    (code, Path(__file__).resolve().parent / "js" / f"course-data-{code.lower()}.js", f"window.{code}_COURSE_DATA =")
    for code in EXTRA_COURSE_CODES
)
STEP_ID = re.compile(r"[A-Za-z0-9_-]{1,80}")
STEP_KEY = re.compile(r"(\d{1,3}):([A-Za-z0-9_-]{1,80})")
OPERATION_ID = re.compile(r"[A-Za-z0-9_-]{1,100}")
MAX_REVISION = (1 << 53) - 1


def init(con: sqlite3.Connection) -> None:
    con.execute("""
        CREATE TABLE IF NOT EXISTS learning_progress_operations (
            user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            operation_id TEXT NOT NULL,
            request_hash TEXT NOT NULL,
            field_revision INTEGER NOT NULL,
            PRIMARY KEY(user_id, operation_id)
        )
    """)


def _read_chapters(path: Path, marker: str) -> list[dict]:
    # The generated JS file is also the browser's source for step identities and order.
    text = path.read_text(encoding="utf-8")
    data = text.split(marker, 1)[1].strip().removesuffix(";")
    return json.loads(data)


@lru_cache(maxsize=1)
def jwp_chapter_ids() -> frozenset[int]:
    """ID bab Java Web saja; dipakai fitur yang khusus Java Web, misalnya Knowledge Check."""
    return frozenset(chapter["id"] for chapter in _read_chapters(COURSE_DATA, "window.JWL_COURSE_DATA ="))


@lru_cache(maxsize=1)
def curriculum() -> dict[int, list[dict]]:
    chapters = {chapter["id"]: chapter["steps"] for chapter in _read_chapters(COURSE_DATA, "window.JWL_COURSE_DATA =")}
    for course_id, path, marker in EXTRA_COURSE_DATA:
        if not path.exists():
            continue
        for chapter in _read_chapters(path, marker):
            if chapter["id"] in chapters:
                raise ValueError(f"ID bab {chapter['id']} pada {course_id} bentrok dengan kurikulum lain.")
            chapters[chapter["id"]] = chapter["steps"]
    return chapters


def integer(value: Any) -> int | None:
    if type(value) is int:
        return value
    if isinstance(value, str) and re.fullmatch(r"\d{1,10}", value):
        return int(value)
    return None


def revision(value: Any) -> int:
    return value if type(value) is int and 0 <= value <= MAX_REVISION else 0


def get_step(chapter: Any, index: Any, step_id: Any = None, *, legacy: bool = False):
    chapter_id = integer(chapter)
    steps = curriculum().get(chapter_id, [])
    if step_id:
        match = next((i for i, step in enumerate(steps) if step.get("id") == step_id), None)
        if match is not None:
            return chapter_id, match, step_id
        if not legacy:
            return None
    step_index = integer(index)
    if step_index is None or step_index < 0:
        return None
    if legacy:
        step_index = next(
            (i for i, step in enumerate(steps) if step.get("legacyIndex") == step_index),
            step_index
        )
    if step_index >= len(steps):
        return None
    return chapter_id, step_index, steps[step_index].get("id")


def completion_key(value: Any, *, keep_historical: bool = False) -> str | None:
    match = STEP_KEY.fullmatch(value) if isinstance(value, str) else None
    if not match:
        return None
    chapter = int(match[1])
    ref = match[2]
    numeric = ref.isascii() and ref.isdecimal()
    target = get_step(chapter, ref if numeric else None, None if numeric else ref, legacy=numeric)
    if target:
        chapter, index, step_id = target
        return f"{chapter}:{step_id or index}"
    # Retain historical keys that may refer to lessons outside the installed curriculum.
    if keep_historical and chapter in curriculum() and (not numeric or len(ref) <= 2):
        return f"{chapter}:{ref}"
    return None


def set_position(state: dict, step: tuple) -> None:
    chapter, index, step_id = step
    chapter_key = str(chapter)
    state["lastActive"] = {"chapterId": chapter, "stepIndex": index}
    state["lastActiveStepId"] = step_id
    state["chapterLastStep"][chapter_key] = index
    if step_id:
        state["chapterLastStepIds"][chapter_key] = step_id
    else:
        state["chapterLastStepIds"].pop(chapter_key, None)


def object_value(value: Any) -> dict:
    return value if isinstance(value, dict) else {}


def normalize(value: Any) -> dict:
    data = object_value(value)
    completed = data.get("completed")
    completed = completed if isinstance(completed, list) else []
    recorded_revision = revision(data.get("revision"))
    state = {
        "version": 2,
        "completed": sorted({key for item in completed if (key := completion_key(item, keep_historical=True))}),
        "lastActive": None,
        "lastActiveStepId": None,
        "chapterLastStep": {},
        "chapterLastStepIds": {},
        "revision": recorded_revision,
        "stepRevisions": {},
        "positionRevision": min(recorded_revision, revision(data.get("positionRevision"))),
    }
    for key, field_revision in object_value(data.get("stepRevisions")).items():
        canonical = completion_key(key, keep_historical=True)
        if canonical:
            old_revision = state["stepRevisions"].get(canonical, 0)
            state["stepRevisions"][canonical] = max(old_revision, min(recorded_revision, revision(field_revision)))

    last = object_value(data.get("lastActive"))
    resume = get_step(last.get("chapterId"), last.get("stepIndex"), data.get("lastActiveStepId"), legacy=True)
    if resume:
        chapter, index, step_id = resume
        state["lastActive"] = {"chapterId": chapter, "stepIndex": index}
        state["lastActiveStepId"] = step_id

    chapter_indices = object_value(data.get("chapterLastStep"))
    chapter_ids = object_value(data.get("chapterLastStepIds"))
    for chapter in sorted(chapter_indices.keys() | chapter_ids.keys()):
        step = get_step(chapter, chapter_indices.get(chapter), chapter_ids.get(chapter), legacy=True)
        if step:
            chapter_id, index, step_id = step
            state["chapterLastStep"][str(chapter_id)] = index
            if step_id:
                state["chapterLastStepIds"][str(chapter_id)] = step_id
    return state


def encode(value: Any) -> str:
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"), sort_keys=True)


def decode(data: str) -> dict | None:
    try:
        value = json.loads(data)
    except (TypeError, ValueError):
        return None
    return normalize(value) if isinstance(value, dict) else None


def read(con: sqlite3.Connection, learner_id: str) -> dict | None:
    row = con.execute("SELECT payload_json FROM learning_progress WHERE user_id=?", (learner_id,)).fetchone()
    return decode(row["payload_json"]) if row else None


def store(con: sqlite3.Connection, learner_id: str, state: dict, updated_at: str) -> None:
    con.execute("""INSERT INTO learning_progress(user_id, payload_json, updated_at) VALUES(?, ?, ?)
        ON CONFLICT(user_id) DO UPDATE SET payload_json=excluded.payload_json, updated_at=excluded.updated_at
    """, (learner_id, encode(state), updated_at))


def conflict(learner_id: str, state: dict, message: str) -> tuple[int, dict]:
    return 409, {"ok": False, "learnerId": learner_id, "error": message, "progress": state}


def save_snapshot(con: sqlite3.Connection, learner_id: str, data: Any, updated_at: str) -> tuple[int, dict]:
    if not isinstance(data, dict) or not isinstance(data.get("completed", []), list):
        raise ValueError("Format progres tidak valid.")
    current = read(con, learner_id)
    if current and current["revision"]:
        return conflict(learner_id, current, "Muat ulang Academic Hub untuk menyinkronkan perubahan per langkah.")
    old_fields = {key: data[key] for key in (
        "completed", "lastActive", "lastActiveStepId", "chapterLastStep", "chapterLastStepIds"
    ) if key in data}
    old_fields["completed"] = data.get("completed", [])[:300]
    progress = normalize(old_fields)
    store(con, learner_id, progress, updated_at)
    return 200, {"ok": True, "learnerId": learner_id, "progress": progress}


def operation_target(operation: dict) -> tuple[str, tuple]:
    kind = operation.get("kind")
    if kind == "completion":
        key = completion_key(operation.get("key"))
        completed = operation.get("completed")
        if key and isinstance(completed, bool):
            return kind, (key, completed)
    if kind == "position":
        step_id = operation.get("stepId")
        if step_id is not None and (not isinstance(step_id, str) or not STEP_ID.fullmatch(step_id)):
            raise ValueError("Identitas langkah belajar tidak valid.")
        step = get_step(operation.get("chapterId"), operation.get("stepIndex"), step_id)
        if step:
            return kind, step
    raise ValueError("Perubahan progres atau langkah belajar tidak valid.")


def target_state(state: dict, kind: str, target: tuple) -> tuple[int, bool]:
    if kind == "completion":
        key, completed = target
        return state["stepRevisions"].get(key, 0), (key in state["completed"]) == completed
    chapter, index, step_id = target
    unchanged = state["lastActive"] == {"chapterId": chapter, "stepIndex": index}
    unchanged = unchanged and state["lastActiveStepId"] == step_id
    unchanged = unchanged and state["chapterLastStep"].get(str(chapter)) == index
    return state["positionRevision"], unchanged


def apply_target(state: dict, kind: str, target: tuple, field_revision: int) -> None:
    if kind == "position":
        set_position(state, target)
        state["positionRevision"] = field_revision
    else:
        key, completed = target
        keys = set(state["completed"])
        if completed:
            keys.add(key)
        else:
            keys.discard(key)
        state["completed"] = sorted(keys)
        state["stepRevisions"][key] = field_revision


def save_operation(con: sqlite3.Connection, learner_id: str, operation: Any, updated_at: str) -> tuple[int, dict]:
    if not isinstance(operation, dict):
        raise ValueError("Format perubahan progres tidak valid.")
    operation_id = operation.get("id")
    base = operation.get("baseRevision")
    if not isinstance(operation_id, str) or not OPERATION_ID.fullmatch(operation_id) or type(base) is not int or base != revision(base):
        raise ValueError("Identitas atau revisi perubahan progres tidak valid.")
    fingerprint = hashlib.sha256(encode(operation).encode("utf-8")).hexdigest()
    state = read(con, learner_id) or normalize(None)
    receipt = con.execute("""SELECT request_hash, field_revision FROM learning_progress_operations
        WHERE user_id=? AND operation_id=?""", (learner_id, operation_id)).fetchone()
    if receipt:
        if receipt["request_hash"] != fingerprint:
            raise ValueError("Identitas perubahan sudah digunakan untuk data berbeda.")
        return 200, {"ok": True, "learnerId": learner_id, "progress": state, "operationRevision": receipt["field_revision"]}

    kind, target = operation_target(operation)
    field_revision, unchanged = target_state(state, kind, target)
    if base > state["revision"] or (base < field_revision and not unchanged):
        return conflict(learner_id, state, "Progres sudah berubah di perangkat lain.")

    if not unchanged or state["revision"] == 0:
        if state["revision"] >= MAX_REVISION:
            raise ValueError("Batas revisi progres terlampaui.")
        state["revision"] += 1
        if not unchanged:
            field_revision = state["revision"]
            apply_target(state, kind, target, field_revision)
        store(con, learner_id, state, updated_at)
    con.execute("""INSERT INTO learning_progress_operations(user_id, operation_id, request_hash, field_revision)
        VALUES(?, ?, ?, ?)""", (learner_id, operation_id, fingerprint, field_revision))
    return 200, {"ok": True, "learnerId": learner_id, "progress": state, "operationRevision": field_revision}


def restore_snapshots(con: sqlite3.Connection, snapshots: dict, updated_at: str) -> None:
    existing = {
        row["user_id"]: decode(row["payload_json"])
        for row in con.execute("SELECT user_id, payload_json FROM learning_progress")
    }
    valid = {row[0] for row in con.execute("SELECT id FROM users WHERE role='learner'")}
    incoming = {
        learner_id: progress for learner_id, progress in snapshots.items()
        if learner_id in valid and isinstance(progress, dict)
    }
    for learner_id in (valid & existing.keys()) | incoming.keys():
        restored = normalize(incoming.get(learner_id))
        previous = existing.get(learner_id)
        if previous or restored["revision"]:
            # Fence operations queued before a restore, including previously untouched steps.
            new_revision = max(previous["revision"] if previous else 0, restored["revision"]) + 1
            if new_revision > MAX_REVISION:
                raise ValueError("Revisi progres pada backup melampaui batas.")
            restored["revision"] = new_revision
            restored["positionRevision"] = new_revision
            memo = set(restored["stepRevisions"]) | set(restored["completed"])
            if previous:
                memo.update(previous["stepRevisions"])
                memo.update(previous["completed"])
            for chapter, steps in curriculum().items():
                memo.update(f"{chapter}:{step.get('id') or index}" for index, step in enumerate(steps))
            restored["stepRevisions"] = dict.fromkeys(sorted(memo), new_revision)
        store(con, learner_id, restored, updated_at)
