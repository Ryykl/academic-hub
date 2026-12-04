# Academic Management Architecture — v0.4.0

## Runtime

```text
Learner Portal ─────┐
Lecturer Portal ────┼── same-origin REST/JSON ── Python 3.14 API ── SQLite
Administrator Portal┘                              │
                                                    ├─ Academic term service
                                                    ├─ Course offering / KRS service
                                                    ├─ Timetable and room conflict service
                                                    ├─ Gradebook and final-grade service
                                                    ├─ Academic advisor service
                                                    ├─ Existing v0.3 learner/course state service
                                                    └─ Audit + backup/restore service
```

- Local API origin: `http://127.0.0.1:8891`
- Database: `data/academic_hub.sqlite3`
- Existing authentication: HttpOnly session cookie, CSRF token, PBKDF2 password hashes, and server-side RBAC.
- New academic actions execute in SQLite transactions.

## Academic workflow

1. Administrator maintains an academic term.
2. Administrator creates course offerings from existing RPS-backed courses and assigns an already-authorized Lecturer.
3. Administrator creates rooms and schedules. Backend checks room and lecturer time conflicts.
4. Administrator opens the KRS period.
5. Learner requests an open offering.
6. Administrator approves or rejects the request. Approval rechecks duplicate course, offering/room capacity, optional maximum SKS, and student timetable conflicts.
7. Approval creates a term-specific `academic_enrollments` row.
8. Lecturer defines assessment components and weights for the offering.
9. Lecturer enters scores for enrolled learners.
10. Final-grade publication requires total component weight = 100%, a configured grade scale, and a complete set of component scores for each learner.
11. Published grades become visible in Learner KHS / transcript. IPS and available-data IPK are weighted by course SKS.
12. Administrator can reopen a published final grade for controlled correction; Lecturer then edits scores and republishes.

## Term-specific enrollment design

The v0.3 `enrollments` table has a unique constraint on `(user_id, course_id)`. Rebuilding it would risk breaking existing state synchronization and old personal data. v0.4 therefore adds a separate `academic_enrollments` table keyed by term and offering. Legacy v0.3 enrollments remain preserved. The initial default term is recorded for duplicate checking against those legacy rows.

## Dosen Wali capability

Dosen Wali is a Lecturer with an explicit `advisor_assignments` relationship for a learner and term. It is not a separate account role. The Lecturer overview exposes only assigned advisees and their academic enrollment / grade summary.

## Non-goals in this milestone

- No invented prerequisite graph.
- No assumed institutional maximum SKS.
- No default letter-grade or grade-point mapping.
- No fictional class timetable or room inventory.
- No historical grade fabrication.
- No official repeat-course replacement policy.
- No public multi-device deployment.
