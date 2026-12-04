# Release QA Report — Academic Hub v0.9.6

## Scope

- Learner dashboard copy cleanup.
- Lecturer dashboard copy cleanup.
- Role-aware labels in the shared editorial hero visual.
- Regression assertions for preserved dashboard routes and actions.

No CSS, layout structure, color token, animation, navigation, sidebar controller, database schema, course/RPS source, or learning-progress storage changes were introduced. Preview port remains 8903.

## Automated verification

- Full automated suite: 23/23 test scripts passed.
- Recorded passing assertions/checks: 564.
- Dashboard copy cleanup regression test: 18/18 PASS.
- Role Portal test: 91/91 PASS.
- Existing UI copy audit: 12/12 PASS.
- Navigation, sidebar, motion, LMS, Academic Management, and backend regression suites: PASS.
- SQLite integrity check: PASS.
- Database preservation: bundled SQLite database, WAL, and SHM files are byte-identical to v0.9.5.
- Build manifest: 164/164 files verified.
- ZIP CRC: PASS.

## Manual browser acceptance still required

The build environment does not provide an interactive Microsoft Edge session. Confirm in the user's browser that the revised copy fits the existing layout at the usual laptop width, with no clipping or wrapping regressions. Also confirm that all existing dashboard actions still navigate to their original routes.
