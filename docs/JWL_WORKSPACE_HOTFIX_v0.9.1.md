# Academic Hub v0.9.1 — Java Web Lab Workspace Hotfix

**Release date:** 27 November 2026  
**Base:** Academic Hub v0.9.0 Stabilization Release  
**Preview port:** 8900

## Scope

This is a presentation and workspace-shell hotfix based on the user's recording of the Java Web Lab lesson experience. It does not introduce a new learning feature, database migration, course-data rewrite, or progress-storage change.

## Fixes

- Rebuilds the Java Web Lab masthead as a two-column layout so the hidden academic navigation does not leave an empty grid track.
- Uses a concise `JAVA WEB LAB` workspace subtitle and suppresses the duplicate breadcrumb, duplicate Academic Hub return button, and duplicate header replay action. The Academic Hub brand link still returns to the parent workspace; lesson history Back remains available. Replay remains available from the JWL sidebar.
- Restores the curriculum heading to a flex row so `INDEKS BELAJAR` and the chapter count do not concatenate.
- Restores the chapter search wrapper to a single flex control and removes the nested input border/background/height that created the double-box appearance.
- Adds spacing between search, Recently Opened, and the chapter list; improves the empty-search recovery action.
- Sets callout title ink to a dark color because the callout surface intentionally remains light in dark themes.

## Preserved

- All 21 chapter records and their source-backed content.
- Java Web Lab lesson routing, previous/next navigation, quiz/coding exercise logic, and completion tracking.
- Existing theme and Motion Controller behavior.
- Existing database and uploaded files; no schema migration or data rewrite.

## Verification

- `tests/verify-jwl-workspace-hotfix.js` checks the targeted regression conditions.
- Existing application regression suites are rerun as part of the package build.
- Manual browser acceptance in the user's Edge environment is still required for final visual confirmation.

## Release boundary

This hotfix corrects the observed JWL workspace chrome and lesson callout contrast. It does not claim to complete Course Content Studio or unify the legacy and LMS data models.
