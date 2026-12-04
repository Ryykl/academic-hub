# Release QA Report — Academic Hub v0.9.5

## Scope

- Shared sidebar state controller.
- Academic Hub / Java Web Lab workspace preference isolation.
- Obvious duplicate and misleading UI copy corrections.
- UI copy audit documentation.

No database schema migration, destructive table operation, course-content change, or progress reset was introduced. The preview remains on port 8903 so localStorage preferences and device-scoped progress remain on the same browser origin as v0.9.4.

## Automated verification

**22/22 test suites passed.** The package manifest verified 161/161 files. The release test groups include:

- JavaScript syntax checks.
- Workspace sidebar ownership and repeated toggle simulation.
- Navigation preferences and accordion regression checks.
- Role portal, LMS, Academic Management, and backend integration checks.
- UI copy cleanup assertions.
- Python backend syntax and API tests.
- HTML/CSS local-reference and CSS parsing checks.
- SHA-256 manifest and ZIP CRC checks.

## Data preservation

The bundled `academic_hub.sqlite3`, `academic_hub.sqlite3-wal`, and `academic_hub.sqlite3-shm` files were byte-compared with the v0.9.4 archive and are unchanged. No migration or destructive database operation was introduced.

## Browser acceptance still required

The build environment does not provide an interactive Microsoft Edge session. The following must still be verified on the target laptop:

1. Login as Learner.
2. Open Java Web Lab.
3. Toggle compact/expanded repeatedly at least six times.
4. Confirm JWL identity remains JWL in both modes.
5. Return to Academic Hub and confirm its saved mode is independent.
6. Re-enter Java Web Lab and confirm its saved mode is restored.
7. Refresh the page in each workspace and confirm the correct mode/label/tooltip/glyph.
8. Repeat once at the browser width normally used for the application.

## Release caveat

Automated DOM-controller simulation is not a substitute for visual acceptance in the user's Edge browser. Do not describe the sidebar bug as fully resolved until this manual sequence passes.
