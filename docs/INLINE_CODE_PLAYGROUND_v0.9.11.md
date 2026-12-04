# Inline Code Playground — Academic Hub v0.9.11

## Purpose

Every supported code snippet in the currently active Java Web Programming lessons (Chapters 03–07) now has an editable Playground directly below its read-only source card. Learners do not need to navigate to a separate practice step to try the example they are reading.

## Coverage

| Chapter | Source snippets | Inline Playground | Runtime |
|---|---:|---|---|
| 03 — Pengenalan PHP | 6 PHP | All 6 | Local PHP CLI |
| 04 — Operator dalam Pemrograman Web | 3 PHP | All 3 | Local PHP CLI |
| 05 — Form dan HTTP Server | 2 HTML + 2 PHP | All 4 | Browser preview + PHP Web request simulation |
| 06 — Percabangan | 3 PHP | All 3 | Local PHP CLI |
| 07 — Struktur Dasar Perulangan | 10 PHP | All 10 | Local PHP CLI |
| **Total** | **24 PHP + 2 HTML** | **26/26** | **Language-matched** |

The four existing `code` blocks (three HTML exercises in Chapter 02 and the Travel Bintang Abadi HTML/JavaScript exercise in Chapter 06) retain their existing browser Playground. Separate `php-playground` blocks used for guided practice remain in place.

## Rendering policy

- `snippet` remains the read-only source reference, including its caption, language, source status, slide reference, and editorial note.
- PHP snippets automatically receive a PHP Playground immediately after the source card. The editor starts from a copy of `block.code`; it never changes the source snippet.
- PHP mode is inferred from the example. Plain output uses Console mode; HTML output such as `<br>` uses Web preview mode.
- Snippets that read `$_GET` or `$_POST` automatically expose the referenced input fields and select the matching request method by default. The request simulator remains a CLI simulation, not an Apache server or multi-file web project.
- HTML, CSS, and JavaScript snippets use the sandboxed browser Playground. CSS is wrapped with a small sample page; JavaScript console output is captured in the result panel.
- HTML forms are previewed in a sandbox. Form submission is intercepted locally and displays the submitted method, target, and values. To test server-side processing, use the paired PHP processor snippet's GET/POST Playground.
- Unknown languages remain source references until a matching runtime is available; the renderer must not pretend that an unsupported language can execute.

## Controls

Browser-based inline editors provide Run, Reset, and Copy. PHP editors retain Run PHP, Reset, and Copy. Source snippets are not editable. Drafts are kept in the current Learning Engine session; permanent draft persistence is not introduced by this release.

## Security boundary

- Browser previews run in an iframe sandbox without same-origin access.
- The preview document applies a restrictive Content Security Policy and blocks network connections, external frames, and form navigation. Form submits are intercepted locally.
- PHP execution continues through the authenticated local backend and the existing constrained `php -n` runtime. Time, memory, output, filesystem, process/network functions, rate, and concurrency limits remain in effect.
- PHP Web mode populates `$_GET`, `$_POST`, and `$_SERVER['REQUEST_METHOD']` for a single CLI execution. It does not start Apache.

## Preserved

- Original source snippet content and attributions.
- Chapters 01–02 and Chapters 08–21 content; 21 chapter identities and 64 currently available Learning Steps.
- Existing standalone PHP practice blocks and the JavaScript Travel Bintang Abadi exercise.
- Learning progress key `javaWebLabV2_meta_v1`, SQLite schema/data, and local preview port 8903.
- No database migration or destructive data operation.

## Verification

- `tests/verify-inline-code-coverage.js`: enumerates all 26 snippets, checks placement and language dispatch, and verifies GET/POST inference and preview document construction.
- `tests/verify-learning-steps-integration.js`: checks all 21 chapters, active Learning Steps, source references, and progress preservation.
- `tests/verify-php-playground-ui.js`: checks PHP Console/Web UI and sandbox behavior.
- All 24 PHP source snippets were syntax-linted and executed in the Linux QA environment (PHP 8.4.24); Windows/XAMPP PHP 8.2.12 acceptance still needs to be confirmed on the owner's computer.
