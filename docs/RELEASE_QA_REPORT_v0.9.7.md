# Release QA Report — Academic Hub v0.9.7

## Scope

- Functional Dependency Lab sample-data handling.
- Academic Term and Course Offering form defaults.
- Learner and Lecturer data-like dashboard visuals.
- First Steps achievement condition.
- Preservation of existing database, RPS sources, learning progress, and workspace behavior.

## Automated verification

**All 24/24 test scripts passed:** 16 JavaScript regression suites and 8 Python suites, including package verification.

Key results:

- Placeholder cleanup regression: 24/24 PASS.
- Role Portal runtime/template checks: 93/93 PASS.
- Academic Management API checks: 34/34 PASS.
- Backend integration checks: 44/44 PASS.
- LMS integration checks: 34/34 PASS.
- Hybrid AI checks: 8/8 PASS.
- Guest login shell: 11/11 PASS.
- UI copy audit regression: 12/12 PASS.
- Dashboard copy cleanup regression: 18/18 PASS.
- Package validation: all pre-archive checks passed.
- Build manifest: 167/167 file hashes verified.
- Local HTML references: 28/28; Academic Intelligence references: 11/11.
- RPS assets: 7/7 PDFs and 95/95 extracted pages.
- Academic data: 7/7 courses, 19 SKS, and 99 RPS meeting rows.
- SQLite integrity checks: PASS.

## Release archive

- ZIP CRC verification: PASS.
- Archive contents: 168 files.
- Build manifest entries inside the archive: 167/167 verified against the archived file bytes.
- A SHA-256 sidecar accompanies the release ZIP.

## Preservation checks

- The bundled `data/academic_hub.sqlite3`, `-shm`, and `-wal` files remain byte-identical to v0.9.6.
- The RPS PDFs, extracted RPS text, source course data, and original Preview Kit checkpoint remain byte-identical to v0.9.6.
- No schema migration or destructive database operation was introduced.
- Preview port remains `8903`.

## Manual browser acceptance

An interactive Microsoft Edge session is not available in this build environment. After extracting the ZIP, open `http://127.0.0.1:8903/index.html` and visually confirm the Academic Intelligence sample loader, Academic Management form spacing, and the two role-specific hero charts at the usual laptop width. Automated tests do not substitute for this visual acceptance.
