# Release QA Report — Academic Hub v0.9.13

## Release scope

- Learner dashboard curriculum count is now derived from the active Java Web curriculum (`JWL_COURSE_DATA`), not from the number of lecturer-published LMS materials.
- Lecturer-published materials remain a separate count.
- Modules 09–21 now use variable-length Adaptive Learning Paths.
- Stable step IDs and legacy progress mapping protect existing completion state after step insertion.
- Backend learning-progress JSON accepts both legacy numeric keys and stable step IDs.
- Modules 01–08 are preserved exactly from the v0.9.12 course-data baseline.

## Curriculum verification

| Area | Result |
|---|---:|
| Active modules | 21/21 |
| Modules 01–08 baseline preservation | PASS |
| Active Learning Steps | 227 |
| Source snippets | 68 |
| PHP source snippets preserved | 24 |
| Multi-file workspaces | 43 |
| Original Java Web PPT sources | 21/21 |
| RPS page-text extraction | 95/95 pages |

### Adaptive path counts

| Module | Steps |
|---|---:|
| 09 CSS | 11 |
| 10 Responsive Design | 11 |
| 11 JavaScript & Browser | 10 |
| 12 Variables & Data Types | 10 |
| 13 Input Objects | 11 |
| 14 Advanced Objects | 11 |
| 15 Array, Date, Math | 13 |
| 16 String, Document, Window | 12 |
| 17 JavaScript Events | 12 |
| 18 Submit Events | 12 |
| 19 Marquee & Frame | 9 |
| 20 Java Web & MVC | 16 |
| 21 Servlet & CRUD | 16 |

## Automated test results

| Test group | Result |
|---|---:|
| JavaScript regression suites | 22/22 PASS |
| Backend integration | 47/47 PASS |
| Academic Management | 34/34 PASS |
| LMS workflow | 34/34 PASS |
| Living Dashboard & Motion | PASS, 0 failures |
| PHP Playground runtime | PASS |
| PHP Playground API | PASS |
| Python source compilation | 18/18 PASS |
| Stable progress ID persistence | PASS |
| Legacy progress restoration | PASS |

## Progress preservation

- Modules 01–08 retain their original numeric step keys because their order/content is unchanged.
- Modules 09–21 use stable step IDs and retain `legacyIndex` on all original steps.
- Old completion keys, last-active pointers, and chapter-last-step pointers are mapped through `legacyIndex`.
- The backend stores stable IDs in the existing learning-progress JSON payload.
- No SQLite schema migration is included.

## Package checks

| Check | Result |
|---|---:|
| Pre-archive package verification | PASS — all checks passed |
| Build manifest SHA-256 | 240/240 PASS |
| HTML local references | 30/30 PASS |
| AI workspace local references | 11/11 PASS |
| Original Preview Kit CRC | PASS |
| Modules 01–02 preservation check | PASS |
| CSS parsing checks | PASS |

The final release ZIP receives a separate CRC/integrity check after assembly.

## Not covered by automated QA

- Visual acceptance in the user's Windows browser.
- Direct testing against the user's local XAMPP PHP 8.2.12 instance.
- Java/JSP compilation and deployment on the user's NetBeans/Tomcat installation.

Java/JSP/Servlet workspaces remain external-source workspaces; the application does not claim to execute Java in the browser.
