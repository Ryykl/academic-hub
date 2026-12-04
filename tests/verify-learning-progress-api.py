from __future__ import annotations

from concurrent.futures import ThreadPoolExecutor
from contextlib import contextmanager
from pathlib import Path
from threading import Thread
import json
import runpy
import shutil
import sqlite3
import sys
import tempfile


ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import backend_server as hub


CLIENT = runpy.run_path(str(ROOT / "tests" / "verify-backend.py"))["Client"]
ENDPOINT = "/api/learning-progress"
SEED_LEARNER = "demo-learner"


def check(condition, message):
    assert condition, message
    print("PASS", message, flush=True)


@contextmanager
def server(db_path):
    hub.DB_PATH = db_path
    hub.UPLOAD_DIR = db_path.parent / "uploads"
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


def learner(base):
    client = CLIENT(base)
    client.login("learner@academichub.local", "learner123")
    return client


def read(client):
    return client.request(ENDPOINT, expect=200)[1]["progress"]


def send(client, op, status=200):
    return client.request(ENDPOINT, "PUT", {"operation": op}, expect=status)[1]["progress"]


def complete(op_id, key, done, revision):
    return {"id": op_id, "kind": "completion", "key": key, "completed": done, "baseRevision": revision}


def position(op_id, chapter, index, step_id, revision):
    return {"id": op_id, "kind": "position", "chapterId": chapter, "stepIndex": index,
            "stepId": step_id, "baseRevision": revision}


def use_legacy_database(db_path):
    shutil.copyfile(ROOT / "data" / "academic_hub.sqlite3", db_path)
    payload = {
        "version": 1,
        "completed": ["1:0", "9:4"],
        "lastActive": {"chapterId": 9, "stepIndex": 4},
        "chapterLastStep": {"1": 0, "9": 4},
    }
    with sqlite3.connect(db_path) as db:
        db.execute("UPDATE learning_progress SET payload_json=? WHERE user_id=?", (json.dumps(payload), SEED_LEARNER))


def test_api(db_path):
    with server(db_path) as base:
        first = learner(base)
        second = learner(base)
        legacy = read(first)
        check(legacy["revision"] >= 0 and "1:0" in legacy["completed"],
              "A database from v0.9.16 keeps legacy numeric completion and exposes sync metadata")
        check(legacy["lastActive"]["chapterId"] == 9 and
              (legacy.get("lastActiveStepId") == "m09-s05" or legacy["lastActive"]["stepIndex"] == 4),
              "The old read position still identifies the same Java Web lesson")
        check(first.request("/api/bootstrap", expect=200)[1]["learningProgress"] == legacy,
              "Bootstrap and the progress endpoint agree")

        baseline = legacy["revision"]
        op_a = complete("p0-test-device-a", "1:1", True, baseline)
        op_b = complete("p0-test-device-b", "2:0", True, baseline)
        with ThreadPoolExecutor(max_workers=2) as pool:
            change_a = pool.submit(send, first, op_a)
            change_b = pool.submit(send, second, op_b)
            change_a.result(timeout=8)
            change_b.result(timeout=8)
        merged = read(second)
        check({"1:0", "1:1", "2:0"}.issubset(merged["completed"]) and
              {"9:4", "9:m09-s05"}.intersection(merged["completed"]),
              "Two concurrent sessions from the same revision keep both changes and old completions")
        check(merged["stepRevisions"]["1:1"] != merged["stepRevisions"]["2:0"],
              "Distinct steps record independent revisions")
        check(merged["lastActive"] == legacy["lastActive"], "Marking lessons preserves the read position")

        stale = complete("p0-test-stale-device", "1:1", False, baseline)
        check(send(first, stale, 409) == merged, "An opposite change at a stale revision returns the current snapshot")
        undone = send(first, complete("p0-test-undo", "1:1", False, merged["revision"]))
        check("1:1" not in undone["completed"] and "2:0" in undone["completed"],
              "A confirmed unmark removes only its intended step")
        check(send(second, op_a) == undone, "Retrying the initial operation cannot undo the newer unmark")

        open_lesson = position("p0-test-position", 20, 10, "m20-war-webxml", undone["revision"])
        resumed = send(second, open_lesson)
        check(resumed["lastActive"] == {"chapterId": 20, "stepIndex": 10}
              and resumed["lastActiveStepId"] == "m20-war-webxml"
              and resumed["chapterLastStepIds"]["20"] == "m20-war-webxml",
              "Read position is stored with the stable step ID and per-chapter resume data")
        check(resumed["completed"] == undone["completed"], "Opening a lesson never changes its completion state")
        stale_position = position("p0-test-stale-position", 1, 3, None, undone["revision"])
        check(send(first, stale_position, 409) == resumed, "A stale read position cannot replace the newer resume target")

        migrated = send(first, complete("p0-test-unmark-legacy", "9:m09-s05", False, resumed["revision"]))
        check(not {"9:4", "9:m09-s05"}.intersection(migrated["completed"]),
              "Unmarking a stable ID also clears its migrated legacy index")
        legacy_overwrite = {"version": 1, "completed": [], "lastActive": {"chapterId": 1, "stepIndex": 0}}
        first.request(ENDPOINT, "PUT", {"progress": legacy_overwrite}, expect=409)
        check(read(first) == migrated, "A stale old browser snapshot cannot replace revisioned data")

        admin = CLIENT(base)
        admin.login("admin@academichub.local", "admin123")
        admin.request(ENDPOINT, expect=403)
        admin.request(ENDPOINT, "PUT", {"operation": op_b}, expect=403)
        guest = CLIENT(base)
        guest.request(ENDPOINT, expect=403)
        check(True, "Only an authenticated learner can read or write learning progress")

        other_email = "progress-learner@example.edu"
        other_password = "StrongProgressPassword123!"
        created = admin.request("/api/admin/users", "POST", {
            "name": "Progress Learner", "email": other_email, "role": "learner",
            "academicId": "P0-002", "password": other_password,
        }, expect=201)[1]["user"]
        state = admin.request("/api/bootstrap", expect=200)[1]["state"]
        state["enrollments"].append({"id": "enr-progress-test", "userId": created["id"], "courseId": "JWP",
                                     "status": "active", "enrolledAt": "2026-11-25T00:00:00Z"})
        admin.save_state(state)
        other = CLIENT(base)
        other.login(other_email, other_password)
        check(read(other) is None, "A fresh learner receives no progress from another account")
        other.opener.addheaders.append(("X-AH-Learner-Id", SEED_LEARNER))
        other.request(ENDPOINT, "PUT", {"operation": op_b}, expect=403)
        other.opener.addheaders.pop()
        separate = send(other, complete(op_b["id"], "1:5", True, 0))
        check(separate["completed"] == ["1:5"] and read(first) == migrated,
              "Operation IDs and changes are scoped to the signed-in learner")

    with server(db_path) as base:
        restarted = learner(base)
        check(read(restarted) == migrated, "Reopening the updated database preserves progress and revisions")
        check(send(restarted, op_a) == migrated, "Idempotency survives a server restart")


if __name__ == "__main__":
    with tempfile.TemporaryDirectory(prefix="academic-hub-p0-") as temp:
        db_path = Path(temp) / "academic_hub.sqlite3"
        use_legacy_database(db_path)
        test_api(db_path)
