# Migration Guide — v0.3.0 to v0.4.0

## Database migration

- v0.4 adds the Academic Management tables idempotently during first launch.
- Existing v0.3 tables are preserved.
- The existing Semester III configuration is materialized as an `academic_terms` row.
- Existing v0.3 `enrollments` are not rewritten because the table has a unique `(user_id, course_id)` constraint and supports the older synchronous frontend state model.
- New approved KRS rows are stored in `academic_enrollments`, which is term- and offering-specific and supports repeated course offerings across terms.
- No class offering, room, schedule, grade scale, or grade history is automatically fabricated.

## User data migration

### Direct SQLite migration

1. Stop the v0.3 server cleanly with `Ctrl+C` so SQLite can checkpoint its write-ahead log.
2. Copy `data/academic_hub.sqlite3` from v0.3 into v0.4's `data/` folder. Keep a separate safety copy.
3. Start v0.4. Its idempotent `am_init` migration adds Academic Management tables without rebuilding the v0.3 user, course, enrollment, learning-progress, or personal-space tables.
4. Do not open the same SQLite file concurrently from v0.3 and v0.4.

### Portable JSON backup

1. Export a JSON backup from v0.3 Administrator → System Settings & Backup.
2. Open v0.4, login as Administrator, and import the JSON backup.
3. v0.4 imports v0.3 account metadata, academic state, Java Web progress, and Learner spaces. Password hashes are excluded from portable JSON.
4. Existing accounts in the target database retain their existing passwords. Imported metadata-only accounts receive temporary credentials displayed once.
5. When a v0.4 backup is imported, the `academicManagement` table snapshot is restored as well.

## First KRS setup

- Open the initial Semester III KRS window in Administrator → Periode Akademik & KRS.
- Create course offerings and assign a Lecturer already authorized for the course.
- Create room inventory and schedules.
- Configure official grade scales before final-grade publication.
- Create a new Learner account to test KRS from a clean enrollment state. The demo Learner already has legacy v0.3 enrollments for the seven Semester III courses.
