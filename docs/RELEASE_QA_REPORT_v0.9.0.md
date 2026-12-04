# Release QA Report — Academic Hub v0.9.0

**Baseline:** v0.8.9 Sidebar Accordion Navigation  
**Release scope:** Consolidation & Stabilization  
**Database migration:** None  
**Preview port:** 8899

## Automated test results

| Suite | Result |
|---|---:|
| Focus Ring Cleanup | 5/5 |
| Integration static checks | PASS |
| Motion Controller | 26/26 |
| Navigation Hover Polish | 17/17 |
| Navigation Preferences | 11/11 |
| Navigation UX | 22/22 |
| Release Consolidation | 12/12 |
| Role Portal | 91/91 |
| Sidebar Accordion | 15/15 |
| Academic Management | 34/34 |
| AI API | 9/9 |
| Backend Integration | 44/44 |
| Guest Login Shell | 11/11 |
| Hybrid AI | 8/8 |
| Living Dashboard + Motion | PASS — 0 failures |
| LMS Workflow | 34/34 |
| Package Verification | All checks passed |

All `tests/verify-*.js` and `tests/verify-*.py` scripts completed successfully.

## Data integrity and preservation

- Bundled SQLite database: `PRAGMA integrity_check` = `ok`.
- No schema migration was added in v0.9.0.
- No database tables or records were deleted, renamed, rebuilt, or bulk-migrated.
- The original V21 opening asset, `css/visual-polish-01.css`, and `js/course-data.js` remain byte-identical to the protected baseline.
- Seven RPS PDFs, seven course records, 19 SKS, and 99 RPS meeting rows remain included.
- LMS upload storage and existing backup/restore workflows are unchanged.

## Manual/browser acceptance status

Automated browser navigation against the local test server was attempted, but the managed Chromium runtime returned `ERR_BLOCKED_BY_ADMINISTRATOR` when opening the local preview URL. Therefore this report does **not** claim visual browser acceptance.

Owner-side Microsoft Edge checks remain required:

1. Login as Learner, Lecturer, and Administrator.
2. Confirm LMS links appear within the existing role accordion and no second LMS navigation section appears.
3. Confirm the active accordion group follows the selected LMS route.
4. Test LMS material, assignment, quiz, discussion, resource library, and administrator overview pages.
5. Confirm Pinned Navigation, Recently Visited, Compact mode, and the Java Web Lab return path.
6. Confirm four themes and Force Motion / Follow Device.

## Release conclusion

The v0.9.0 package passes its automated static, backend, LMS, Academic Management, navigation, motion, and package checks. It is a conservative local submission candidate. It is not a full data-model unification and is not a production campus deployment.
