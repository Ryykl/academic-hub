# Verification Report — Academic Hub v0.4.0

## Scope

Verification covers the v0.3 protected baseline, additive frontend route and asset integrity, backend migration, academic management API workflows, role boundaries, and package integrity. Browser visual acceptance remains an owner-side step because the automated Chromium runtime returned `ERR_BLOCKED_BY_ADMINISTRATOR` when navigating to the local preview.

## API workflow tests

`python tests/verify-academic-management.py` — 34 checks passed

Covered workflows:

- Guest denied access to academic overview.
- Semester III metadata migration.
- Seven RPS course catalog visibility.
- KRS period opening.
- Course offering and room creation.
- Lecturer schedule conflict prevention.
- Learner KRS request and own-request visibility.
- Administrator approval and term-specific enrollment creation.
- Learner timetable visibility.
- Dosen Wali assignment and role-scoped advisee visibility.
- Grade-scale overlap rejection.
- Grade component setup and score entry.
- Weighted final-grade publication.
- Learner published-grade visibility.
- Backup coverage of Academic Management tables.
- Learner / Lecturer privilege denial for administrative operations.
- Controlled grade reopening.
- Enrollment and grade state persistence after server restart.

## Baseline protection

- Original V21 opening asset remains byte-identical to the Preview Kit checkpoint.
- Original `css/app.css`, `css/visual-polish-01.css`, and `js/course-data.js` remain byte-identical.
- Seven RPS PDFs remain included.
- Seven courses, 19 SKS, and 99 RPS meeting rows remain source-backed.

## Browser acceptance

Automated Chromium navigation was blocked by the environment's administrator policy (`net::ERR_BLOCKED_BY_ADMINISTRATOR`). Therefore the package does not claim automated browser acceptance. Owner should open the local preview at `http://127.0.0.1:8891/index.html`, test each role, and review the new pages visually.

## v0.3 migration compatibility

A separate compatibility check used the prior v0.3.0 backend to create a real v0.3 SQLite database and portable JSON backup, then opened the same database with v0.4.0. The v0.4 server upgraded it additively, retained the seven courses and seven legacy enrollments, and materialized the Semester III academic-term record. A v0.3 portable backup was also restored into a fresh v0.4 database successfully.
