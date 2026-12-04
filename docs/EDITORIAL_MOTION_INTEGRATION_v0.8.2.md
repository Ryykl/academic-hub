# Editorial Motion v0.8.2 — Implementation Record

## Reference

`docs/reference/Academic_Hub_Editorial_Motion_Prototype_v11_1.html` is the approved visual and interaction reference. The reference is used for layout, typography, motion, and visual hierarchy only. Academic content and metrics remain sourced from authenticated application data.

## Live dashboard composition

Learner and Lecturer dashboards now use the full editorial sequence:
1. Hero with a two-column editorial headline and role-aware floating academic cards.
2. Animated learning / teaching ticker.
3. Four-column open metric strip.
4. Asymmetric course-card grid.
5. Dark feature band with real module actions.
6. Two-panel planner and focus section.
7. Perspective gallery linking to real application modules.
8. Role-specific activity panel to preserve existing information.

## Motion behavior (hotfix2)

- The motion selector has exactly two choices: **Force Motion** and **Follow Device**.
- Force Motion is the default and overrides the operating-system/browser reduced-motion preference for Academic Hub animations.
- Follow Device follows `prefers-reduced-motion`; when the device requests reduced motion, animation is disabled and reveal content is shown immediately.
- `js/motion-controller.js` is the single source of truth for the saved preference, effective state, device preference changes, legacy migration, and cross-tab synchronization. It is loaded before stylesheets.
- `js/editorial-motion.js`, `js/living-dashboard.js`, and `js/app.js` consume the same controller. They do not keep separate motion settings.
- `css/motion-control.css` is the only live CSS policy layer that disables motion. Other live stylesheets do not contain independent `prefers-reduced-motion` rules.
- Existing preferences migrate once: Full → Force Motion, Auto → Follow Device, and the removed Reduced option → Force Motion.
- Java Web Lab uses a motion-aware copy of the opening asset; the original protected V21 asset remains unchanged.

## Shared application visual system

The Academic Intelligence page now shares the same font stack, color tokens, sticky header, theme switcher, motion preferences, and responsive rules. Its tab, form, report, and AI Tutor workflows remain unchanged.

## Files changed

- `index.html`, `intelligence.html`, `backend_server.py` (preview port only)
- `css/app.css` (legacy motion override removed), `css/living-dashboard.css`, `css/editorial-motion.css`, `css/editorial-motion-v0.8.2.css`, `css/intelligence-editorial.css`, `css/motion-control.css`
- `js/role-portal.js`, `js/living-dashboard.js`, `js/editorial-motion.js`, `js/motion-controller.js`, `js/app.js`
- `assets/opening-v21-motion.html` (motion-aware copy; original V21 asset preserved)
- `tests/verify-motion-controller.js`, updated motion/package verification tests
- `VERSION.txt`, `README.md`, `CHANGELOG.md`, and motion-control documentation

## Preserved

No backend endpoint, database schema, authentication flow, role permission, RPS source, LMS workflow, Academic Management, AI Tutor, or deterministic reasoning is modified. The original Java Web Lab V21 asset remains byte-identical; a separate motion-aware copy is used by the updated launcher flow.

## Motion control verification

The dedicated controller test is `tests/verify-motion-controller.js`; it verifies Force override, Follow Device behavior, live OS preference changes, legacy migration, invalid-mode rejection, and cross-tab synchronization. The CSS/HTML integration checks are included in `tests/verify-living-dashboard.py`.
