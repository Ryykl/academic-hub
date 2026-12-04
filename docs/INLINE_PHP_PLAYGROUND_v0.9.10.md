# Inline PHP Playground — Academic Hub v0.9.10

## Purpose

The PHP editor is now placed directly below selected teaching snippets inside the same Learning Step. Learners can read the original example, edit a working copy, execute it, and inspect the result without navigating to a separate practice step.

## Placement

| Chapter | Learning Step | Placement |
|---|---|---|
| 03 — Pengenalan PHP | Demonstrasi: variabel, konstanta, komentar, dan perhitungan | Inline editor directly below the combined variable/calculation snippet |
| 04 — Operator dalam Pemrograman Web | Demonstrasi: operasi aritmatika dan penggabungan string | Inline editor directly below the arithmetic snippet |
| 05 — Form dan HTTP Server | Demonstrasi: form GET, form POST, dan halaman proses | Existing GET/POST request simulator remains at the end of the same demonstration step, after both source patterns |
| 06 — Percabangan | Demonstrasi: PHP beasiswa dan JavaScript tiket | Existing PHP Playground is placed immediately after the PHP if/else source snippet and before the JavaScript ticket example |
| 07 — Struktur Dasar Perulangan | Demonstrasi: empat bentuk perulangan | Inline editor directly below the first `for` demonstration |

## Source and editable copy

- The original `snippet` code, source status, slide reference, and editorial note remain unchanged and visible.
- An inline editor is initialized with a copy of the adjacent PHP snippet.
- Editing the Playground never rewrites the source snippet or the packaged course data.
- Other PHP source snippets remain read-only references and continue to direct learners to the relevant practice Playground.
- Inline editors are attached only to PHP snippets marked with an `inlinePlayground` configuration.

## Execution mode

The inline editors use the existing authenticated PHP runner. The selected examples use Web preview mode so output such as `<br>` is rendered as an HTML line break. No GET/POST request controls are shown for these simple examples because they do not need request fields.

The PHP Web preview remains a sandboxed iframe with scripts, forms, network requests, and external resources blocked. PHP execution still uses the existing local CLI runtime and its time, memory, output, filesystem, and rate limits.

## Preserved behavior

- Existing PHP Console and Chapter 05 GET/POST simulator.
- Existing HTML/JavaScript iframe Playground.
- Existing PHP runtime status badge, Run, Reset, Copy, output, and error controls.
- 21 chapter identities and 64 available Learning Steps.
- Learning progress key `javaWebLabV2_meta_v1`.
- Existing SQLite schema and data; no migration.
- Local preview origin and port `127.0.0.1:8903`.

## Verification

The v0.9.10 release adds assertions that:
- Inline editors appear after their associated source snippet.
- The editor is keyed uniquely by chapter, step, and block index.
- The source snippet remains HTML-escaped and visible.
- Inline Web mode does not render an irrelevant GET/POST request panel.
- Chapter 06's PHP Playground is adjacent to its PHP demonstration snippet.
