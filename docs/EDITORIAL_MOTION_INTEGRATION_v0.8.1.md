# Editorial Motion Integration — Academic Hub v0.8.1

## Reference and scope

The approved visual reference for this release is `Academic_Hub_Editorial_Motion_Prototype_v11_1.html`. The prototype is treated as a visual and interaction reference, not as a source of academic content or application data. An unchanged copy is archived at `docs/reference/Academic_Hub_Editorial_Motion_Prototype_v11_1.html`.

The production base remains `Academic_Hub_Hybrid_v0.8.0`. The integration is additive and frontend-only.

## Visual system mapped into the Hybrid application

| Prototype v11.1 element | Academic Hub implementation |
|---|---|
| Sticky glass header | Sticky translucent application header with Academic Hub identity |
| Overview / My courses / Planner / Progress | Role-aware horizontal navigation for Learner, Lecturer, and Administrator |
| Header theme switcher | Light, Ember Night, Midnight Mint, and Deep Forest themes |
| Motion preferences | Global Full, Auto, and Reduced control, persisted in localStorage |
| Top scroll progress | Fixed 3 px progress line |
| Editorial hero | Learner / Lecturer hero using actual user name, role, course, and semester context |
| Floating academic cards | Data-driven course progress, study load / learner count, and next-up information |
| Ticker | Learning / teaching rhythm ticker |
| Open metric strip | Role-scoped semester / teaching metrics |
| Asymmetric course cards | Existing enrolled / assigned course data, with current progress and existing course navigation |
| Dark feature band | AI Tutor entry for Learner; Quick Teaching Actions for Lecturer |
| Planner panels | Existing RPS / calendar / assignment / assessment agenda records |
| Responsive layout | Desktop horizontal navigation, tablet compact navigation, mobile drawer and single-column cards |

## Data integrity

- No prototype placeholder values such as illustrative progress percentages, sample course names, or demonstration dates are copied into the application.
- Learner metrics remain derived from the authenticated learner's visible enrollment and progress records.
- Lecturer metrics remain derived from assigned courses, active enrollments, published items, and submissions in the lecturer's authorized scope.
- Agenda dates remain sourced from recorded calendar events, published assignment deadlines, published assessment dates, or existing RPS week labels.
- Learner Class Pulse continues to use shared published resources and the current learner's own submission activity only.
- The role-aware sidebar drawer retains the complete navigation for modules not represented in the short horizontal header.

## Files changed

- `index.html` — editorial header, top progress line, global motion menu, theme controls, and stylesheet / script registration.
- `css/editorial-motion.css` — new visual layer, theme tokens, responsive layout, and editorial component styling.
- `js/editorial-motion.js` — theme persistence, motion menu synchronization, and scroll progress.
- `js/role-portal.js` — role-aware horizontal navigation and data-driven floating hero cards for Learner / Lecturer.
- `js/app.js` — navigation drawer is available consistently on desktop and mobile; active header route state is role-aware.
- `README.md`, `CHANGELOG.md`, `VERSION.txt`, verification tests, and this integration record.

## Preserved

- SQLite database schema, API routes, server authentication, role permissions, CSRF controls, and backend implementation.
- Academic Management, LMS, notifications, assessments, gradebook, AI Tutor, local Ollama / RAG, and deterministic reasoning workflows.
- Seven RPS-backed courses, 19 SKS, and 99 meeting rows.
- Original Java Web Lab lesson engine and the V21 opening sequence.
- Protected baseline files remain byte-identical to the original Preview Kit checkpoint.

## Interaction notes

- The menu button opens the role navigation and Java Web Lab index as an overlay drawer on desktop and mobile.
- Header navigation is generated per authenticated role. The full drawer remains the access point for all other modules.
- Theme selection is stored under `academicHub.editorialTheme.v1`.
- Motion selection continues to use the existing `academicHub.motionMode.v1` preference and respects the OS reduced-motion preference in Auto mode.
