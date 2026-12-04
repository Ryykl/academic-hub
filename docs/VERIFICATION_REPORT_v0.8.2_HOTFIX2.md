# Academic Hub v0.8.2-hotfix2 — Motion Control Verification

**Release:** 27 November 2026  
**Scope:** Centralize motion preferences, remove the Reduced option, and ensure Force Motion is not suppressed by operating-system/browser reduced-motion CSS.

## 1. Motion architecture verified

- `js/motion-controller.js` is the only owner of motion preference state.
- The controller loads synchronously in the document head before stylesheets on both `index.html` and `intelligence.html`.
- The only user-facing choices are **Force Motion** and **Follow Device**.
- Force Motion is the default and remains enabled even when `prefers-reduced-motion: reduce` is reported by the device.
- Follow Device is the only mode that reads the device preference and reacts to live changes.
- The current preference is stored under `academicHub.motionControl.v2` and synchronized across tabs.
- Legacy values migrate once: Full → Force Motion, Auto → Follow Device, Reduced → Force Motion.
- `editorial-motion.js`, `living-dashboard.js`, and `app.js` consume the same controller; none owns a separate preference or storage key.
- `css/motion-control.css` is the only live stylesheet that disables motion. The previous independent media-query suppression rules were removed from live stylesheets.
- Java Web Lab uses `assets/opening-v21-motion.html` for the animated opening. The original `assets/opening-v21.html` remains byte-identical to the protected source.

## 2. Automated verification

| Suite | Result |
|---|---:|
| Motion controller behavioral assertions | 26/26 PASS |
| Dashboard + motion integration checks | 40/40 PASS |
| Integration static checks | 25/25 PASS |
| Role portal renderer / route checks | 59/59 PASS |
| Backend / authentication / SQLite | 44/44 PASS |
| Academic Management | 34/34 PASS |
| LMS workflows | 34/34 PASS |
| Hybrid AI / deterministic reasoning | 8/8 PASS |
| AI API integration | 9/9 PASS |
| Package integrity / source preservation | PASS |
| JavaScript syntax checks | PASS |
| CSS parsing | 11/11 PASS |

## 3. Runtime server smoke test

The application was started using its new default port **8896** with a temporary test database. The following resources returned HTTP 200:

- `/index.html`
- `/js/motion-controller.js`
- `/css/motion-control.css`
- `/assets/opening-v21-motion.html`

The `/api/health` endpoint reported `ok: true` and SQLite as the active database. The temporary server and database were stopped/kept outside the release package.

## 4. Preservation and scope

- Original V21 opening asset, original Preview Kit visual polish stylesheet, and course data remain byte-identical to the protected checkpoint.
- The only intentional change to the inherited `css/app.css` is removal of the old global reduced-motion override and renaming the static opening fallback classes.
- No database schema, authentication, role permission, LMS workflow, Academic Management logic, AI Tutor backend, RAG corpus, or deterministic reasoning code was changed.
- The supplied Ollama `Modelfile` is included at `ai/Modelfile` for reproducible local model setup.

## 5. Remaining verification

A full interactive browser visual run could not be completed in the build container because the headless Chromium process did not finish. The controller behavior, CSS policy, script ordering, static integration, and local HTTP serving were tested automatically. A final visual check on the target Windows laptop is still recommended, especially with Windows reduced-motion enabled while Force Motion is selected.
