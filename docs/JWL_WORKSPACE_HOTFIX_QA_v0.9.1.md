# QA Report — Academic Hub v0.9.1

## Targeted checks

| Check | Expected result |
|---|---|
| JWL header | Two-column layout; no overlapping duplicate labels/actions |
| Sidebar heading | Label and chapter count remain separated |
| Search | One visible field border; input remains transparent inside wrapper |
| Recently Opened | Clear vertical separation from search and chapter list |
| Empty search | Message and clear action remain visible in scrollable list |
| Lesson callout | Title remains dark and legible on the light callout surface in every theme |
| Learning engine | Chapter content and completion logic unchanged |

Automated results are recorded by `tests/verify-jwl-workspace-hotfix.js` and the retained application test suite. Visual acceptance must still be confirmed in Microsoft Edge at the target device scale and zoom.

## Automated suite execution

All 18 test scripts in `tests/` completed successfully in the release workspace. Key suite totals:

| Suite | Result |
|---|---:|
| JWL Workspace Hotfix | 14/14 |
| Backend Integration | 44/44 |
| Role Portal | 91/91 |
| Academic Management | 34/34 |
| LMS | 34/34 |
| Motion Controller | 26/26 |
| Navigation UX | 22/22 |
| Navigation Hover | 17/17 |
| Sidebar Accordion | 15/15 |
| AI API | 9/9 |
| Hybrid AI | 8/8 |
| Guest Login Shell | 11/11 |
| Navigation Preferences | 11 assertions |
| Focus Ring Cleanup | 5/5 |
| Release Consolidation | 12/12 |
| Package Verification | All checks passed |

The HTTP server returned `200 OK` for `index.html` and the new hotfix stylesheet on port 8900. A headless Chromium navigation attempt was blocked by the environment's administrator policy, so this report does not claim browser-rendered visual acceptance. The user should still confirm the updated workspace in Microsoft Edge.
