# Backend & Database Architecture — v0.3.0

## 1. Runtime architecture

```text
Browser (same-origin)
  ├── Original Java Web Lab UI / V21 opening
  ├── Academic Hub Learner Portal
  ├── Academic Hub Lecturer Portal
  └── Academic Hub Administrator Portal
           │ REST / JSON + HttpOnly session cookie + CSRF token
           ▼
Python 3.14 local API server (127.0.0.1:8890)
  ├── Authentication and session service
  ├── Server-side role / enrollment / course authorization
  ├── Academic state service
  ├── Java Web progress service
  ├── Backup / restore service
  └── Audit service
           │ SQLite transactions
           ▼
SQLite: data/academic_hub.sqlite3
```

The static frontend and API are served from the same origin. No CORS allowance is configured. The server binds to loopback only.

## 2. Database entities

| Table | Purpose |
|---|---|
| `users` | Account identity, role, status, academic ID, PBKDF2 password hash |
| `sessions` | Hashed session token, CSRF token, expiry, per-session change snapshot |
| `courses` | Seven source-backed RPS courses and administrator-added courses |
| `enrollments` | Learner-to-course relationship |
| `teaching_assignments` | Lecturer-to-course relationship |
| `academic_records` | Typed academic activity records with user/course/author foreign keys and JSON payload |
| `app_config` | Semester configuration and course metadata overrides |
| `audit_events` | Server-generated activity and authentication audit trail |
| `learning_progress` | Learner-specific Java Web Lab chapter/step progress |
| `learner_spaces` | Learner-specific meeting checklist, personal tasks, resources, events, grades, and notes |
| `login_attempts` | Failed-login throttling state |
| `app_meta` | Database schema version and creation metadata |

`academic_records.entity_type` is constrained by application logic to the supported activity collections: materials, assignments, assessments, submissions, grades, attendance, announcements, calendar events, notes, bookmarks, and learning history. User, course, and author references are indexed and protected by foreign keys.

## 3. Default seed

On an empty database, the server creates:

- Three demonstration accounts (Learner, Lecturer, Administrator).
- Seven source-backed RPS courses.
- Seven default enrollments for the demonstration Learner.
- Seven default teaching assignments for the demonstration Lecturer.
- Initial semester configuration for Semester III, Sistem Informasi.

The database is not shipped in the ZIP. It is created on first launch.

## 4. Authentication lifecycle

1. Browser requests `GET /api/bootstrap`.
2. If no valid session cookie exists, the API returns an unauthenticated bootstrap response.
3. Browser submits email/password to `POST /api/auth/login`.
4. Backend verifies PBKDF2-HMAC-SHA256 password hash using constant-time comparison.
5. Backend creates a random session token, stores only its SHA-256 hash, and sets an HttpOnly, SameSite=Strict cookie.
6. API returns a CSRF token for subsequent authenticated writes.
7. Every protected request revalidates the session, account status, role, and relevant data ownership.
8. Logout deletes the session and expires the cookie.

Session lifetime is eight hours. Six failed login attempts for the same email trigger a five-minute lockout.

## 5. Role and data boundaries

### Learner
- Reads own enrollment, published materials/assignments/assessments for enrolled courses, own submissions, grades, attendance, notes, bookmarks, history, Java Web progress, and personal checklist.
- Can create/update/delete only their own submissions, notes, bookmarks, and history.
- Cannot create course content, grades, attendance, users, or course assignments.

### Lecturer
- Reads assigned courses, enrolled learners in those courses, and related submissions, grades, attendance, and course content.
- Can manage materials, assignments, assessments, attendance, grades, announcements, and calendar events only within assigned courses.
- Cannot manage user roles, enrollments, or global course configuration.

### Administrator
- Manages users, roles, account status, courses, semester metadata, enrollments, and Lecturer course assignments.
- Can export/import backups and inspect server-side audit events.
- Does not receive a Learner's private personal notes or Java Web progress as part of the standard admin bootstrap.

Client-side navigation is only a usability layer. The backend repeats authorization checks before accepting writes.

## 6. Concurrency and data synchronization

The browser retains an in-memory working copy for the existing synchronous renderer. On bootstrap/login, the backend stores a filtered snapshot in the session. On write, the browser submits the changed state. The backend compares the incoming state with the session snapshot and current database rows, applies only changed records, and returns HTTP 409 if the same record has changed since the snapshot. This prevents stale clients from silently overwriting concurrent edits to the same record.

Writes execute within SQLite transaction contexts. Foreign keys protect user/course references. The frontend serializes its queued state writes to preserve action order.

## 7. Java Web Lab integration

- `javaWebLabV2_meta_v1` remains the browser's immediate rendering cache.
- The authoritative learner progress record is `learning_progress` in SQLite.
- On authenticated Learner bootstrap, progress is hydrated from SQLite before the lesson engine initializes.
- On progress persistence, the same progress structure is sent to `PUT /api/learning-progress`.
- The V21 opening asset, chapter/step source, code editor, live preview, Knowledge Check, and original navigation are not rewritten by this backend milestone.

## 8. Personal academic checklist

The legacy Academic Hub checklist is hydrated from `learner_spaces` and written through `PUT /api/learner-space`. It remains private to the authenticated Learner.

## 9. Backup and restore

- `GET /api/admin/backup` returns a portable JSON snapshot.
- Password hashes are excluded. Learner-specific Java Web progress and personal checklist records are included by user ID.
- `POST /api/admin/import` supports the v0.2 legacy export schema and the v0.3 backup schema.
- Existing accounts are preserved by email match. Legacy plaintext passwords are hashed during import. If a restored account has no password in the JSON backup, the API generates a temporary password and returns it once to the importing Administrator.
- Full local backup is performed by stopping the server and copying the entire project folder, including the SQLite database file.
