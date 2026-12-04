# Backend Implementation Record — v0.3.0

## Scope delivered

The v0.3.0 implementation replaces the v0.2 browser-local role state with a local Python REST API and SQLite database while retaining the original multi-role frontend and Java Web learning experience.

## Files added

- `backend_server.py` — local-only HTTP/API server, authentication, session handling, RBAC, validation, database access, backup/restore.
- `js/backend-client.js` — frontend API client, authenticated bootstrap, CSRF header, Java Web progress and learner-space hydration.
- `data/academic-data.seed.json` — source-backed seven-course seed data for SQLite initialization.
- `data/java-web-course.seed.json` — source-backed Java Web chapter/step seed reference.
- `docs/BACKEND_DATABASE_ARCHITECTURE_v0.3.md`
- `docs/API_REFERENCE_v0.3.md`
- `docs/SECURITY_AND_LIMITATIONS_v0.3.md`
- `docs/MIGRATION_FROM_v0.2.md`
- `tests/verify-backend.py`

## Files modified

- `start_preview.py` and Windows launcher now start the backend server.
- `index.html` loads the backend client before academic modules.
- `js/role-portal.js` now authenticates and persists through the API; user administration uses protected endpoints.
- `js/academic-hub.js` hydrates and persists Learner personal checklist to SQLite.
- `js/app.js` hydrates and persists Java Web Lab progress to SQLite while preserving the original lesson/chapter behavior.
- `README.md`, `VERSION.txt`, and `CHANGELOG.md` document v0.3.0.

## Protected baseline

The following remain byte-identical to the original Preview Kit v0.3 baseline:

- `assets/opening-v21.html`
- `css/app.css`
- `css/visual-polish-01.css`
- `js/course-data.js`

The original Preview Kit ZIP remains included under `checkpoints/original-preview-kit-v0.3/`.

## Known exclusions

No production HTTPS deployment, campus SSO, MFA, password reset, managed file upload, malware scanning, central PostgreSQL deployment, or independent security audit is included in this milestone.
