# Navigation Hover Polish — v0.8.7

## Findings
The navigation labels were rendered as child `span` elements. `css/editorial-motion.css` contained a broad `.academic-nav-link span { width:18px; }` rule intended for icons. Because `.nav-link-label` did not explicitly reset `width`, the text span inherited the icon width and was ellipsized to strings such as `M…` and `K…`.

## Changes
- Explicitly set `.nav-link-label` to `width:auto`, `flex:1 1 auto`, and left-aligned inherited text styling.
- Kept `.nav-link-icon` at a fixed 18px width.
- Added subtle horizontal hover motion, icon lift/scale, active indicator transition, and matching hover feedback for group controls, recent items, special navigation, and Java Web Lab chapters.
- Added `js/navigation-hover-tooltips.js`, which creates one floating tooltip attached to `document.body`. It is shown for compact-mode navigation items and icon-only controls after 65ms, with keyboard focus support. This avoids clipping by the sidebar's scroll container.
- Replaced native `title` attributes on navigation controls with `data-nav-tooltip` plus accessible labels.
- The new transitions remain governed by `js/motion-controller.js` and `css/motion-control.css`; no second motion preference or controller was introduced.

## Scope protection
No route IDs, role permissions, learning content, database schema, academic data, Java Web Lab progress keys, themes, or Motion Controller settings were changed.

## Manual validation still required
Check label visibility at 100% browser zoom and at the 781–1100px breakpoint; test compact-mode tooltips with mouse and keyboard; verify four themes and Follow Device/Force Motion.

## Automated verification
- Navigation hover polish: 17/17 checks.
- Navigation UX regression: 22/22 checks.
- Role portal: 91/91 checks.
- Navigation preferences: 11 assertions.
- Motion Controller: 26 assertions.
- Backend integration: 44/44 checks.
- Academic Management: 34 checks.
- LMS: 34/34 checks.
- Hybrid AI: 8 tests.
- AI API: 9 checks.
- Guest login shell: 11/11 checks.
- Package verification: all checks passed.

Automated checks do not replace the final visual check in the user's Edge browser.
