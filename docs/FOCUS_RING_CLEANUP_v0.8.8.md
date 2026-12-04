# Focus Ring Cleanup — v0.8.8

## User-visible issue

The login hero headline displayed a large teal rectangular outline after the first-opening cinematic. This was not a hover effect. It was a programmatic focus indicator applied to a non-interactive heading.

## Root cause

`js/app.js` calls `focusDestination()` after the first-opening handoff. The function focuses the first `h1` inside `#mainContent`. On the Guest route, that element is the decorative login hero headline. `css/app.css` contained a dedicated `#mainContent h1:focus` rule that applied a dark outline and teal outer ring.

## Changes

1. `focusDestination()` now skips Guest login state, checking both `document.documentElement.dataset.portalRole` and `body.guest-login-active`.
2. The Guest state is checked again inside `requestAnimationFrame` so a queued focus action cannot run after a role-state change.
3. The visual outline and shadow are removed from programmatically focused `#mainContent h1` headings. Headings remain available as programmatic reading-position targets.
4. The existing `:focus-visible` styles for interactive controls remain intact, preserving keyboard navigation feedback.
5. Cache-busting versions and launch labels are updated to v0.8.8. The preview port remains 8897.

## Scope protection

No changes were made to database schema, authentication, role permissions, navigation routes, theme settings, Motion Controller policy, Java Web Lab progress, or upload storage.

## Verification

- `tests/verify-focus-ring-cleanup.js`: 5/5
- Existing navigation, role, integration, motion, backend, LMS, academic management, AI, and package tests are run for the release.

## Upgrade

Stop the v0.8.7 server, extract v0.8.8 into a new folder, copy the existing SQLite database and `data/uploads/` if preserving data, then launch `OPEN_PREVIEW_WINDOWS.bat`. The preview remains `http://127.0.0.1:8897/index.html`.
