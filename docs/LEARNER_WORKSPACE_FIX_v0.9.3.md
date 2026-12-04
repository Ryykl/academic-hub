# Learner Workspace Responsive & Resume Fix — v0.9.3

## Evidence reviewed

The user-provided 21.8-second Edge recording shows the authenticated Learner workspace with an expanded sidebar. The top navigation (`Overview`, `My courses`, `Planner`) collides visually with the semester pill and session controls. The issue is visible before and after opening the Java Web Programming course.

The recording also shows that the “Lanjutkan belajar” action opens the curriculum index when no saved lesson destination exists. The current `continueLearning()` implementation deliberately falls back to `showIndex()` when `hasUsableLastActive` is false. That is confusing for a first-time learner because the course page action says “Lanjutkan belajar” but does not begin a lesson.

In the same recording, the curriculum chapter hover is rendered with the theme-aware dark/orange treatment; the previous light hover block is not visible in the supplied recording.

## Root causes

1. Header responsiveness used viewport media queries, while the fixed-width expanded sidebar reduces `.workspace` width. The browser viewport remains above the breakpoint, so the three-column header does not compact even though the workspace itself is too narrow.
2. A first-time learner has no valid persisted `lastActive` destination. `continueLearning()` therefore routes to the curriculum index instead of the first available lesson.
3. The role sidebar navigation can place its active item below the visible fold because it has its own scroll container and does not reveal the active route after a page change.

## Changes

- Added `css/learner-workspace-responsive.css` with container queries on `.workspace` width. At constrained widths, the top navigation is hidden because the full role navigation remains available in the sidebar; the header changes to a two-column identity/actions layout. At smaller widths, semester and user metadata are compacted.
- Added a guarded scroll adjustment to `syncShell()` so the active navigation link is visible within `.academic-nav`, without scrolling the document or altering navigation preferences.
- Updated `continueLearning()` to resume the valid saved lesson when available; otherwise it starts the first unfinished available lesson. If all available steps are complete or none exist, it returns to the curriculum index.
- Updated the index footer label and availability for first-time learners (`Mulai belajar`) and the sidebar action label (`Mulai Java Web`).

## Preservation

No chapter text, lesson content, RPS data, completed-step list, database schema, LMS data, assignment data, or grade data is modified. No migration is introduced.
