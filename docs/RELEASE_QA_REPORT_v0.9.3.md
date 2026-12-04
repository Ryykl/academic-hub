# Release QA Report — Academic Hub v0.9.3

**Release:** Learner Workspace Responsive & Continue Learning Fix  
**Date:** 27 November 2026  
**Base:** v0.9.2 Curriculum Index Theme Compatibility Fix  
**Preview port:** 8902

## User evidence reviewed

Reviewed the supplied 21.8-second Microsoft Edge recording. The recording shows: (1) the authenticated Learner workspace with the expanded sidebar, where the top navigation items collide with the semester and session controls; (2) the same overlap on the Java Web Programming course page; (3) clicking “Lanjutkan belajar” on a first-time session opens the curriculum index rather than a lesson; and (4) the curriculum chapter hover appears in the theme-aware accent treatment in this recording, so the prior pale/white hover symptom is not reproduced in this clip.

## Root causes addressed

- The header used viewport-based breakpoints. The expanded fixed-width sidebar reduced the actual `.workspace` width, but the full browser viewport remained above the media-query breakpoint. The header therefore retained a three-column layout in insufficient space.
- `continueLearning()` routed to the curriculum index whenever no valid saved `lastActive` destination existed. This is confusing for a first-time learner because the course-page CTA is labelled “Lanjutkan belajar”.
- The active role-navigation link could be below the visible fold of the sidebar's independent scroll container after a route change.

## Implementation

- Added workspace-width container queries in `css/learner-workspace-responsive.css`. At constrained workspace widths, the redundant top navigation is hidden while the complete role navigation remains available in the sidebar. The brand/actions layout becomes two columns and controls compact at narrower widths.
- Added active-link reveal logic inside `syncShell()`, scrolling only the sidebar navigation container and not the document. A synchronous fallback keeps the role-portal test harness compatible when `requestAnimationFrame` is not available.
- Updated first-time continuation to start the first unfinished available lesson. Valid saved destinations continue to resume as before. Fully completed or empty learning paths return to the curriculum index.
- Updated first-time labels: the sidebar action says “Mulai Java Web”; the index footer says “Mulai belajar”. Learners with saved progress retain “Lanjutkan” labels.

## Automated verification

- 12 JavaScript test scripts passed.
- 8 Python test scripts passed.
- 13/13 dedicated Learner Workspace regression assertions passed, including dynamic tests for first-time start, first unfinished step, saved-progress resume, and fully completed state.
- Role Portal: 91/91.
- Backend Integration: 44/44.
- LMS: 34/34.
- Academic Management: 34/34.
- Motion Controller: 26/26.
- Navigation UX: 22/22.
- Navigation Hover: 17/17.
- Sidebar Accordion: 15/15.
- Curriculum Index Theme: 14/14.
- ZIP CRC, SHA-256 manifest, package local references, JavaScript syntax, and CSS parsing are checked by the package verifier.

## Smoke checks and limitations

- Local API health endpoint returned HTTP 200 and `ok: true`.
- Local `index.html` returned HTTP 200.
- Automated browser navigation against the local preview was blocked by the build environment's administrator policy (`ERR_BLOCKED_BY_ADMINISTRATOR`). Therefore, no claim is made that the Microsoft Edge visual acceptance test has been completed in the user's environment.

## Preservation

- No database schema migration.
- No lesson or chapter content edits.
- No changes to RPS source data, completed-step records, LMS records, assignments, grades, or uploads.
- The database schema and logical SQL dump are identical to the v0.9.2 baseline; the SQLite file bytes differ after server initialization, but table counts and dumped records match. Users should still copy their own active database and uploads when installing over their existing workspace.
