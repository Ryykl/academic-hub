# Release QA Report — Academic Hub v0.9.8

## Scope

- Integration of JWP Learning Steps Batch 03–07 into the existing Java Web Lab.
- Read-only rendering of PHP/HTML source snippets with source and runtime notes.
- Preservation of the 21-chapter curriculum identity, Chapters 01–02, Chapters 08–21 outlines, progress keys, and the existing HTML/JavaScript runner.
- No database migration or backend schema change.

## Automated verification

**Automated suite: 25/25 PASS**

- 17 JavaScript regression suites: 17/17 PASS.
- 8 Python regression suites: 8/8 PASS.
- New Learning Steps integration suite: 39/39 assertions PASS.
- Package pre-archive checks: PASS.
- Build manifest SHA-256: 179/179 files verified.
- Release ZIP CRC and packaged manifest verification: PASS; all 179 manifest files verified against archive bytes.
- JavaScript and Python syntax checks: PASS.
- Original Preview Kit Chapters 01–02 content: structurally identical to the baseline.
- SQLite database, shared-memory, and WAL files: byte-identical to v0.9.7 baseline.
- Original PPT Pertemuan 3–7, authoring workbook, JSON, README, and fragment: included in the release.

## Integrated content checks

- 21 chapters retained.
- 7 chapters available: Chapters 01–07.
- 14 chapters remain outlines: Chapters 08–21.
- 52 new Learning Steps integrated: 12 + 10 + 10 + 10 + 10.
- 64 total available Learning Steps, including the original 12 steps in Chapters 01–02.
- All five new chapters contain all nine learning components.
- 26 source snippets are rendered as escaped, read-only examples.
- Five knowledge checks contain four questions each; all answer indices are valid.
- Chapter 06 retains its runnable HTML/JavaScript exercise through the existing sandboxed iframe runner.

## Functional boundary

PHP code examples are rendered as escaped, read-only snippets. PHP execution is not enabled. The existing iframe runner continues to execute only HTML/JavaScript content. No PHP code is sent to `iframe.srcdoc`, and no Run PHP button is presented.

## Preservation

- SQLite database files are copied unchanged from v0.9.7.
- RPS PDFs and extracted RPS text remain unchanged.
- Original Preview Kit assets and original Chapter 01–02 content are preserved.
- Chapter IDs 01–21 and group/navigation ordering are retained.
- Existing learning-progress storage key and chapter-step identity remain unchanged.
- Preview port remains 8903 to preserve the existing browser origin.

## Manual browser acceptance

A visual browser acceptance run was not completed in this build environment: Chromium blocked navigation to the local preview with `ERR_BLOCKED_BY_ADMINISTRATOR`. The local HTTP server returned the updated HTML and assets successfully, and automated/static regression tests passed. After extracting the release, open the preview and inspect Chapters 03–07, a read-only PHP snippet, all four-question knowledge checks, the Chapter 06 JavaScript exercise, progress completion, and navigation between Chapters 02/03 and 07/08.
