# Learning Steps Integration — Batch 03–07 · Academic Hub v0.9.8

## Scope and source

This release integrates `JWP_Learning_Steps_Batch_03-07_v0.3.json` into the existing `js/course-data.js` data object. The five records are mapped by chapter ID and replace the previous outline records for Chapters 03–07; no duplicate chapters are appended.

## Integrated chapters

| Chapter | Title | Steps | Source mapping |
|---|---|---:|---|
| 03 | Pengenalan PHP | 12 | PPT Pertemuan 3; RPS pertemuan 3 |
| 04 | Operator dalam Pemrograman Web | 10 | PPT Pertemuan 4; RPS pertemuan 4 |
| 05 | Form dan HTTP Server | 10 | PPT Pertemuan 5 slides 1–9; RPS pertemuan 5 |
| 06 | Percabangan | 10 | PPT Pertemuan 5 slides 10–16 (PHP) + PPT Pertemuan 6 slides 1–10 (JavaScript); RPS pertemuan 6 |
| 07 | Struktur Dasar Perulangan | 10 | PPT Pertemuan 7; RPS pertemuan 8 |

The original PPT files for Pertemuan 3–7 are retained under `sources/ppt/java-web/`. The authoring workbook, JSON, README, and original JS fragment are retained under `sources/learning_steps/batch-03-07-v0.3/`. The integrated records retain `component`, `sourceSlides`, `playground`, `rps`, and `sourceFiles` metadata. The lesson view displays the component, source, and practice/runtime notes. Source code snippets retain their `sourceStatus`, `sourceRef`, and notes.

## Renderer changes

- Added `renderSnippetBlock()` to `js/app.js`.
- `snippet` blocks render as escaped, read-only source code. Dynamic code is passed through the existing `safe()` HTML-escaping helper; notes use the existing restricted `richText()` serializer.
- A snippet marked `execution: display-only` receives an explicit note. PHP blocks requiring `isolated-php-runtime` state that the runtime is not available.
- Existing `code` blocks continue to use `renderCodeBlock()` and the existing sandboxed HTML/JavaScript `iframe.srcdoc` runner. The Chapter 06 Travel Bintang Abadi JavaScript demonstration remains runnable.
- No PHP code is sent to `iframe.srcdoc`, and no Run PHP button is presented.

## Progress and navigation

The existing engine calculates `availableSteps` from each chapter's `steps` array. Chapters 03–07 therefore become available automatically. The chapter IDs and step-key convention (`chapterId:stepIndex`) are unchanged. Existing completion records for Chapters 01–02 remain valid; no progress key migration or database change is introduced.

The total available steps after integration are 64: 6 + 6 + 12 + 10 + 10 + 10 + 10. Chapters 08–21 remain outlines and are not counted as available steps.

The quiz completion hint now reflects the number of quiz questions in the active step. New chapter knowledge checks contain four questions; Chapters 01–02 retain the previous two-question wording.

## Explicitly out of scope

- PHP execution runtime, PHP server provisioning, and multi-file PHP project execution.
- Changes to Chapters 01–02 content.
- Development of Chapters 08–21.
- Database schema changes or changes to Academic Hub navigation architecture.

## Manual acceptance still required

Automated tests validate data shape, escaping, renderer integration, progress key logic, and existing regression suites. A user should still open the preview in a desktop browser and visually inspect a representative snippet, quiz, Chapter 06 runnable JavaScript exercise, and progress navigation.
