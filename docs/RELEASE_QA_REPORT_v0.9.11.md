# Release QA Report — Academic Hub v0.9.11

## Scope

This release fixes the incomplete inline Playground coverage reported from the v0.9.10 screenshot. The Learning Engine now automatically attaches a language-matched editor directly below every supported source snippet in active Chapters 03–07.

## Coverage result

| Item | Count | Result |
|---|---:|---|
| PHP source snippets | 24 | Inline PHP Playground |
| HTML form snippets | 2 | Inline browser Playground |
| Existing runnable HTML/JavaScript `code` blocks | 4 | Preserved |
| Existing standalone PHP Playground blocks | 5 | Preserved |
| Active Chapters | 7 of 21 | Preserved |
| Available Learning Steps | 64 | Preserved |

## Automated verification

- Inline code coverage test: 125/125 assertions passed.
- Learning Steps integration test: 48/48 assertions passed.
- PHP Playground UI test: 16/16 assertions passed.
- JavaScript regression tests: 19/19 passed.
- Python regression tests: 10/10 passed, including backend, PHP runtime/API, LMS, and package verification.
- Build manifest: 193/193 file hashes verified.
- PHP source snippets: 24/24 passed PHP syntax lint.
- PHP runtime execution: 24/24 snippets executed successfully in the Linux QA environment using PHP 8.4.24.
- Python source compilation and JavaScript syntax checks passed.

## Functional design checks

- Every PHP snippet has an independent editor copy immediately below its source card.
- GET/POST snippets infer the field names and default method for the request simulator.
- HTML form snippets have a sandboxed browser preview and local form-submit simulation.
- CSS and JavaScript browser preview paths are supported by the generic inline renderer for future authored snippets.
- Headless browser smoke tests passed for HTML GET form submission, JavaScript console capture, and CSS style application.
- Reset and Copy controls are available on browser-based editors; PHP editor controls remain intact.
- Source snippets, captions, source references, and editorial notes are preserved.

## Preservation checks

- 21 chapter identities and navigation order remain unchanged.
- Chapters 01–02 remain intact; Chapters 08–21 remain outlines.
- Existing progress storage key, SQLite schema/data, and port 8903 are unchanged.
- No database migration or destructive data operation was added.

## Acceptance boundary

Automated runtime checks were performed with PHP 8.4.24 in the Linux QA environment. The owner's XAMPP PHP 8.2.12 installation has been identified, but this build has not been executed directly on the owner's Windows machine. Windows acceptance remains pending until the owner opens v0.9.11 and runs a sample PHP snippet.

Browser-level visual acceptance is also pending on the owner's device. The preview generation logic, renderer placement, and sandbox configuration passed static/unit checks.
