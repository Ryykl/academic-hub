# Academic Hub — Centralized Motion Control (v0.8.2-hotfix2)

## Goal
Provide exactly two user-facing settings and eliminate competing motion-policy owners.

## User settings
- **Force Motion** (default): `data-motion-effective="on"` regardless of the operating-system/browser reduced-motion preference.
- **Follow Device**: consults `prefers-reduced-motion`; the controller sets the effective state to `on` or `off`.

## Single source of truth
- `js/motion-controller.js` owns the saved mode, legacy migration, effective state, media-query subscription, storage synchronization, and `academic-hub:motionchange` event.
- The controller is loaded synchronously in the document head before stylesheets to set the effective state before CSS animation rules are evaluated.
- `js/editorial-motion.js`, `js/living-dashboard.js`, and `js/app.js` consume `window.AH_MOTION`; none reads/writes the motion preference independently.
- `css/motion-control.css` is the only live stylesheet that disables animation when `data-motion-effective="off"`. Other live stylesheets do not query `prefers-reduced-motion`.

## Persistence and migration
Storage key: `academicHub.motionControl.v2`. Legacy `academicHub.motionMode.v1` values migrate once: `full` → `force`, `auto` → `device`, and `reduced` → `force` because the Reduced choice no longer exists. The legacy key is removed after migration.

## Cross-page behavior
The same controller is loaded by `index.html` and `intelligence.html`. The dashboard motion module, smooth-scroll behavior, and Java Web Lab opening sequence consume the same effective state. The Java Web Lab opening animation uses a motion-aware copy of the protected V21 asset; the original asset remains unchanged.

## Preview server
The default local preview port is 8896 so an already-running hotfix1 server on port 8895 cannot serve stale frontend files. This is a port configuration change only; no API route or database schema changes.

## Verification scope
Automated tests cover controller state, default behavior, Force override while the OS requests reduced motion, Follow Device behavior, live OS preference changes, legacy migration, cross-tab updates, and static checks for duplicate motion policies. Full visual browser verification is still recommended on the target Windows laptop.
