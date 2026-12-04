# Release QA Report — Academic Hub v0.9.16

## Scope

- Global Floating Action Dock on the main portal and Academic Intelligence workspace.
- Compact floating AI Tutor using the existing authenticated local AI API.
- Global Preferences panel for theme and motion settings.
- Removal of Motion · Force and theme controls from the top header.
- Preservation of v0.9.15 AI Knowledge Engine and data.

## Automated checks

- Floating-tools UI regression test: 17/17 assertions pass via `node tests/verify-floating-tools.js`.
- Browser interaction simulation passed at 1440×950 and 390×844 for menu expansion, AI panel, mock grounded answer/source display, theme selection, and motion preference; no JavaScript errors were reported. The simulation uses a mocked API and does not certify live Ollama answer quality.
- JavaScript syntax checks: run `node --check js/floating-tools.js` and `node --check js/editorial-motion.js`.
- Existing release tests: run `python tests/verify-package.py`, `node tests/verify-integration.js`, and `python tests/verify-living-dashboard.py`.

## Manual verification still required

- Open the app in the same browser profile and confirm the dock appears after login.
- Test hover, click, keyboard focus, Escape, and mobile/touch behavior.
- Send a grounded Java Web question through the floating AI and verify answer citations/source details.
- Confirm the selected theme and motion preference persist after refresh and remain consistent across both pages.
- Confirm the dock is hidden when logged out and does not bypass course permissions.

## Compatibility

No backend route, model, database schema, source data, or course permission rule is changed. The v0.9.15 Knowledge Engine remains intact.
