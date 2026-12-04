from __future__ import annotations

import http.cookiejar
import json
import os
import sqlite3
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CHECK_COUNT = 0


def assert_true(condition, message):
    global CHECK_COUNT
    CHECK_COUNT += 1
    if not condition:
        raise AssertionError(message)
    print("PASS", message)


class Client:
    def __init__(self, base):
        self.base = base
        self.jar = http.cookiejar.CookieJar()
        self.opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(self.jar))
        self.csrf = None

    def request(self, path, method="GET", body=None, expect=None):
        headers = {}
        data = None
        if body is not None:
            headers["Content-Type"] = "application/json"
            headers["Origin"] = self.base
            data = json.dumps(body).encode("utf-8")
        if self.csrf:
            headers["X-CSRF-Token"] = self.csrf
        req = urllib.request.Request(self.base + path, data=data, headers=headers, method=method)
        try:
            with self.opener.open(req, timeout=5) as response:
                status = response.status
                payload = json.loads(response.read().decode("utf-8")) if "json" in response.headers.get("Content-Type", "") else response.read()
        except urllib.error.HTTPError as exc:
            status = exc.code
            raw = exc.read()
            try:
                payload = json.loads(raw.decode("utf-8"))
            except Exception:
                payload = raw
        if isinstance(payload, dict) and payload.get("csrf"):
            self.csrf = payload["csrf"]
        if expect is not None and status != expect:
            raise AssertionError(f"{method} {path}: expected {expect}, got {status}: {payload}")
        return status, payload

    def login(self, email, password):
        status, payload = self.request("/api/auth/login", "POST", {"email": email, "password": password}, 200)
        self.csrf = payload["csrf"]
        return payload

    def logout(self):
        self.request("/api/auth/logout", "POST", {}, 200)
        self.csrf = None

    def save_state(self, state):
        payload = dict(state)
        payload.pop("users", None)
        payload.pop("audit", None)
        payload.pop("selectedGradeItemId", None)
        return self.request("/api/state", "PUT", {"state": payload}, 200)[1]


def main():
    with tempfile.TemporaryDirectory(prefix="academic-hub-test-") as tmp:
        db = Path(tmp) / "test.sqlite3"
        # Find an available ephemeral TCP port.
        import socket
        sock = socket.socket()
        sock.bind(("127.0.0.1", 0))
        port = sock.getsockname()[1]
        sock.close()
        env = os.environ.copy()
        env["ACADEMIC_HUB_DB"] = str(db)
        env["ACADEMIC_HUB_PORT"] = str(port)
        proc = subprocess.Popen([sys.executable, str(ROOT / "backend_server.py")], cwd=ROOT, env=env, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        base = f"http://127.0.0.1:{port}"
        try:
            for _ in range(50):
                try:
                    with urllib.request.urlopen(base + "/api/health", timeout=1) as response:
                        if response.status == 200:
                            break
                except Exception:
                    time.sleep(0.1)
            else:
                raise AssertionError("Backend test server did not start")

            guest = Client(base)
            status, health = guest.request("/api/health", expect=200)
            assert_true(health["database"] == "SQLite", "Health endpoint reports SQLite backend")
            _, boot = guest.request("/api/bootstrap", expect=200)
            assert_true(boot["authenticated"] is False, "Unauthenticated bootstrap does not create a session")
            assert_true(boot["learningProgress"] is None, "Fresh Learner account does not falsely mark Java Web opening as already completed")
            assert_true(guest.request("/api/admin/backup")[0] == 403, "Guest cannot access administrator backup")
            with urllib.request.urlopen(base + "/index.html", timeout=3) as response:
                assert_true(response.status == 200 and b"Academic Hub" in response.read(), "Frontend is served by the same backend origin")
            try:
                urllib.request.urlopen(base + "/data/academic_hub.sqlite3", timeout=3)
                raise AssertionError("SQLite database file was publicly served")
            except urllib.error.HTTPError as exc:
                assert_true(exc.code == 404, "SQLite database file is not exposed as a static asset")
            for private_url in ["/backend_server.py", "/%64ata/academic_hub.sqlite3", "/docs/API_REFERENCE_v0.3.md"]:
                try:
                    urllib.request.urlopen(base + private_url, timeout=3)
                    raise AssertionError(f"Private path was exposed: {private_url}")
                except urllib.error.HTTPError as exc:
                    assert_true(exc.code == 404, f"Private path is not statically exposed: {private_url}")

            admin = Client(base)
            a = admin.login("admin@academichub.local", "admin123")
            assert_true(a["user"]["role"] == "admin", "Administrator authentication succeeds")
            assert_true(len(a["state"]["users"]) == 3, "Seeded demo users are stored in the database")
            assert_true(admin.request("/api/admin/backup")[0] == 200, "Administrator can export a database-backed JSON backup")
            backup = admin.request("/api/admin/backup")[1]
            assert_true(all("password" not in u and "passwordHash" not in u for u in backup["state"]["users"]), "Portable backup excludes passwords and password hashes")
            assert_true(admin.request("/api/admin/users", "POST", {"name":"Learner Two", "email":"learner2@example.edu", "role":"learner", "academicId":"SI-002", "password":"StrongPass123!"})[0] == 201, "Administrator can create a user with server-side password hashing")
            created_learner = next(u for u in admin.request("/api/bootstrap")[1]["state"]["users"] if u["email"] == "learner2@example.edu")
            assert_true("password" not in created_learner, "API never returns a user's password")
            account_security = Client(base)
            account_security.login("learner2@example.edu", "StrongPass123!")
            assert_true(account_security.request("/api/auth/change-password", "POST", {"currentPassword":"StrongPass123!", "newPassword":"NewStrongPass123!"})[0] == 200, "Learner can change their own password with current-password verification")
            account_security.logout()
            old_password_client = Client(base)
            assert_true(old_password_client.request("/api/auth/login", "POST", {"email":"learner2@example.edu", "password":"StrongPass123!"})[0] == 403, "Old password is rejected after password change")
            new_password_client = Client(base)
            new_password_client.login("learner2@example.edu", "NewStrongPass123!")
            assert_true(True, "New password authenticates successfully")
            new_password_client.logout()
            status, created_lecturer_result = admin.request("/api/admin/users", "POST", {"name":"Lecturer Two", "email":"lecturer2@example.edu", "role":"lecturer", "academicId":"DSN-002", "password":"StrongPass123!"})
            assert_true(status == 201, "Administrator can create lecturer accounts")
            created_lecturer = created_lecturer_result["user"]
            state = admin.request("/api/bootstrap")[1]["state"]
            state["enrollments"].append({"id":"enr-learner2-jwp", "userId":created_learner["id"], "courseId":"JWP", "status":"active", "enrolledAt":"2026-11-25T00:00:00Z"})
            state["teachingAssignments"].append({"id":"teach-lecturer2-jwp", "lecturerId":created_lecturer["id"], "courseId":"JWP", "assignedAt":"2026-11-25T00:00:00Z"})
            admin.save_state(state)
            assert_true(admin.request("/api/admin/users", "POST", {"name":"Bad User", "email":"bad@example.edu", "role":"learner", "password":"1234567890"})[0] == 201, "Admin user creation endpoint remains available after academic sync")

            lecturer = Client(base)
            l = lecturer.login("lecturer2@example.edu", "StrongPass123!")
            assert_true(l["user"]["role"] == "lecturer" and len(l["state"]["teachingAssignments"]) == 1, "Lecturer sees only assigned course scope")
            state = l["state"]
            state["materials"].append({"id":"mat-jwp-001", "courseId":"JWP", "week":"Pertemuan 1", "title":"Pengantar Java Web", "description":"Materi pengantar", "url":"https://example.edu/material", "status":"published", "authorId":created_lecturer["id"], "createdAt":"2026-11-25T00:00:00Z"})
            state["assignments"].append({"id":"asg-jwp-001", "courseId":"JWP", "type":"Tugas", "title":"Tugas HTML", "description":"Buat halaman HTML", "dueDate":"2026-12-01", "points":100, "status":"published", "authorId":created_lecturer["id"], "createdAt":"2026-11-25T00:00:00Z"})
            lecturer.save_state(state)
            assert_true(True, "Lecturer can publish course materials and assignments for assigned course")
            bad_state = lecturer.request("/api/bootstrap")[1]["state"]
            bad_state["materials"].append({"id":"mat-outside-scope", "courseId":"ADS", "title":"Unauthorized", "description":"", "url":"", "status":"published", "authorId":created_lecturer["id"], "createdAt":"2026-11-25T00:00:00Z"})
            status, denied = lecturer.request("/api/state", "PUT", {"state":{k:v for k,v in bad_state.items() if k not in {"users","audit","selectedGradeItemId"}}})
            assert_true(status == 403, "Lecturer cannot publish content outside assigned courses")
            lecturer.logout()

            learner = Client(base)
            u = learner.login("learner@academichub.local", "learner123")
            assert_true(len(u["state"]["materials"]) == 1 and u["state"]["materials"][0]["id"] == "mat-jwp-001", "Published lecturer material is visible to enrolled learner")
            state = u["state"]
            unauthorized = dict(state)
            unauthorized["materials"] = [{"id":"learner-forged-material", "courseId":"JWP", "title":"Forged", "description":"", "url":"", "status":"published", "authorId":"demo-learner"}]
            assert_true(learner.request("/api/state", "PUT", {"state":{k:v for k,v in unauthorized.items() if k not in {"users","audit","selectedGradeItemId"}}})[0] == 403, "Learner cannot forge lecturer-managed course materials")
            state["submissions"].append({"id":"sub-jwp-001", "userId":"demo-learner", "courseId":"JWP", "kind":"assignment", "itemId":"asg-jwp-001", "answer":"<!doctype html><title>Test</title>", "url":"", "submittedAt":"2026-11-25T00:00:00Z"})
            learner.save_state(state)
            assert_true(learner.request("/api/learning-progress", "PUT", {"progress":{"version":1,"completed":["1:0"],"lastActive":{"chapterId":1,"stepIndex":0},"chapterLastStep":{}}})[0] == 200, "Legacy numeric Java Web learning progress remains accepted")
            stable_progress = {"version":2,"completed":["1:0","9:m09-s05","20:m20-war-webxml"],"lastActive":{"chapterId":9,"stepIndex":6},"lastActiveStepId":"m09-s05","chapterLastStep":{"9":6},"chapterLastStepIds":{"9":"m09-s05"}}
            assert_true(learner.request("/api/learning-progress", "PUT", {"progress":stable_progress})[0] == 200, "Stable step-ID learning progress is accepted")
            _, progress_boot = learner.request("/api/bootstrap")
            saved_progress = progress_boot.get("learningProgress") or {}
            assert_true("9:m09-s05" in saved_progress.get("completed",[]) and saved_progress.get("lastActiveStepId") == "m09-s05", "Stable completion and last-active step IDs survive backend bootstrap")
            assert_true(learner.request("/api/learner-space", "PUT", {"space":{"completedMeetings":["JWP|1"],"tasks":[],"resources":[],"events":[],"grades":{},"notes":{}}})[0] == 200, "Academic checklist persists to learner-specific database record")
            assert_true(learner.request("/api/admin/users", "POST", {"name":"Nope", "email":"nope@example.edu", "role":"learner", "password":"StrongPass123!"})[0] == 403, "Learner cannot create users through administrator API")
            assert_true(learner.request("/api/admin/backup")[0] == 403, "Learner cannot export administrator backup")
            learner.logout()

            lecturer_again = Client(base)
            lecturer_again.login("lecturer2@example.edu", "StrongPass123!")
            state = lecturer_again.request("/api/bootstrap")[1]["state"]
            submission = state["submissions"][0]
            state["grades"].append({"userId":submission["userId"], "itemId":submission["itemId"], "courseId":"JWP", "itemTitle":"Tugas HTML", "score":92, "feedback":"Struktur baik.", "updatedAt":"2026-11-25T00:00:00Z", "graderId":created_lecturer["id"]})
            lecturer_again.save_state(state)
            assert_true(True, "Lecturer can grade submissions from assigned course")
            lecturer_again.logout()

            learner_again = Client(base)
            la = learner_again.login("learner@academichub.local", "learner123")
            assert_true(len(la["state"]["grades"]) == 1 and la["state"]["grades"][0]["score"] == 92, "Learner Grade Tracker reads lecturer-entered grade from shared database")
            assert_true(la["learningProgress"]["completed"] == ["1:0", "20:m20-war-webxml", "9:m09-s05"], "Legacy and stable Java Web progress keys are restored from database on login")
            assert_true(la["learningProgress"]["lastActiveStepId"] == "m09-s05", "Stable last-active Learning Step is restored from database on login")
            assert_true(la["learnerSpace"]["completedMeetings"] == ["JWP|1"], "Learner academic checklist is restored from database on login")
            learner_again.logout()

            learner_two = Client(base)
            second = learner_two.login("learner2@example.edu", "NewStrongPass123!")
            assert_true(second["state"]["submissions"] == [] and second["state"]["grades"] == [], "Learner cannot read another Learner's submissions or grades")
            learner_two.logout()

            lecturer_a = Client(base)
            lecturer_b = Client(base)
            lecturer_a.login("lecturer2@example.edu", "StrongPass123!")
            lecturer_b.login("lecturer2@example.edu", "StrongPass123!")
            state_a = lecturer_a.request("/api/bootstrap")[1]["state"]
            state_b = lecturer_b.request("/api/bootstrap")[1]["state"]
            state_a["materials"][0]["title"] = "Materi diubah sesi A"
            lecturer_a.save_state(state_a)
            state_b["materials"][0]["title"] = "Materi diubah sesi B"
            conflict_state = {k:v for k,v in state_b.items() if k not in {"users","audit","selectedGradeItemId"}}
            conflict_status, conflict_payload = lecturer_b.request("/api/state", "PUT", {"state":conflict_state})
            assert_true(conflict_status == 409, "Concurrent edits to the same academic record are detected instead of silently overwritten")
            lecturer_a.logout()
            lecturer_b.logout()

            admin_restore = Client(base)
            admin_restore.login("admin@academichub.local", "admin123")
            legacy_backup = admin_restore.request("/api/admin/backup")[1]
            assert_true(legacy_backup["learningProgress"]["demo-learner"]["completed"] == ["1:0", "20:m20-war-webxml", "9:m09-s05"], "Portable backup includes legacy and stable Java Web learner progress")
            assert_true(legacy_backup["learnerSpaces"]["demo-learner"]["completedMeetings"] == ["JWP|1"], "Portable backup includes Learner personal checklist")
            legacy_backup["schema"] = "academic-hub-role-preview-v1"
            legacy_backup["state"]["teachingAssignments"] = []  # v0.2's demo Lecturer access was implicit in frontend code.
            legacy_backup["state"]["users"].append({"id":"legacy-restored-user", "name":"Restored User", "email":"restored@example.edu", "role":"learner", "status":"active", "studentId":"REST-01"})
            import_status, import_result = admin_restore.request("/api/admin/import", "POST", legacy_backup)
            assert_true(import_status == 200 and len(import_result["temporaryCredentials"]) == 1, "v0.2 legacy backup imports and issues a temporary password for metadata-only accounts")
            temporary = import_result["temporaryCredentials"][0]
            restored_user = Client(base)
            restored_user.login(temporary["email"], temporary["password"])
            assert_true(True, "Restored account can authenticate using its temporary password")
            restored_user.logout()
            demo_lecturer = Client(base)
            demo_state = demo_lecturer.login("lecturer@academichub.local", "lecturer123")
            assert_true(len(demo_state["state"]["teachingAssignments"]) == 7, "Legacy migration materializes v0.2 demo Lecturer implicit access as seven database assignments")
            demo_lecturer.logout()
            admin_restore.logout()

            # Restart the server against the same database and verify persistence survives process restart.
            proc.terminate()
            proc.wait(timeout=5)
            proc = subprocess.Popen([sys.executable, str(ROOT / "backend_server.py")], cwd=ROOT, env=env, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            for _ in range(50):
                try:
                    with urllib.request.urlopen(base + "/api/health", timeout=1) as response:
                        if response.status == 200:
                            break
                except Exception:
                    time.sleep(0.1)
            else:
                raise AssertionError("Backend did not restart against the persisted database")
            after_restart = Client(base)
            persisted = after_restart.login("learner@academichub.local", "learner123")
            assert_true(len(persisted["state"]["grades"]) == 1 and persisted["state"]["grades"][0]["score"] == 92, "Academic data persists after backend process restart")
            assert_true(persisted["learningProgress"]["completed"] == ["1:0", "20:m20-war-webxml", "9:m09-s05"] and persisted["learningProgress"]["lastActiveStepId"] == "m09-s05", "Legacy and stable Java Web progress persists after backend process restart")
            after_restart.logout()

            # Verify stored credentials are hashes and not plaintext.
            with sqlite3.connect(db) as con:
                row = con.execute("SELECT password_hash FROM users WHERE email='learner2@example.edu'").fetchone()
                assert_true(row and row[0].startswith("pbkdf2_sha256$") and "StrongPass123!" not in row[0], "SQLite stores PBKDF2 password hashes, not plaintext passwords")
                assert_true(con.execute("SELECT COUNT(*) FROM audit_events").fetchone()[0] >= 8, "Server-side audit trail records authenticated actions")
            print(f"Backend integration checks: {CHECK_COUNT}/{CHECK_COUNT} PASS")
        finally:
            proc.terminate()
            try:
                proc.wait(timeout=5)
            except subprocess.TimeoutExpired:
                proc.kill()
                proc.wait(timeout=5)


if __name__ == "__main__":
    main()
