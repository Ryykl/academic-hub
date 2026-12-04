# Release QA Report — Academic Hub v0.9.10

**Release:** 27 November 2026  
**Baseline:** Academic Hub v0.9.9 · Local PHP Playground  
**Feature:** Inline PHP Playground in Learning Steps  
**Preview origin:** `http://127.0.0.1:8903`

## 1. Release scope

- Added an editable PHP Playground immediately below selected PHP teaching snippets in Chapter 03, Chapter 04, and Chapter 07.
- Kept each original snippet, source status, slide reference, and editorial note visible and unchanged. The editor receives a separate editable copy of the source code.
- Kept Chapter 06's existing PHP beasiswa Playground immediately after its PHP if/else demonstration snippet.
- Kept Chapter 05's GET/POST request simulator in its Form/HTTP demonstration step after the GET and POST source examples.
- Added a connected snippet/editor card style and hid the GET/POST request panel for inline examples that do not need request fields.
- No backend API change, database migration, or destructive data operation.

## 2. Placement matrix

| Chapter | Learning Step | Playground placement |
|---|---|---|
| 03 — Pengenalan PHP | Demonstrasi variabel, konstanta, komentar, dan perhitungan | Inline, directly below the combined calculation snippet |
| 04 — Operator | Demonstrasi operasi aritmatika dan penggabungan string | Inline, directly below the arithmetic snippet |
| 05 — Form dan HTTP Server | Demonstrasi form GET, form POST, dan halaman proses | Existing Web request simulator remains in the same demonstration step |
| 06 — Percabangan | Demonstrasi PHP beasiswa dan JavaScript tiket | PHP Playground immediately follows the PHP if/else snippet |
| 07 — Struktur Dasar Perulangan | Demonstrasi empat bentuk perulangan | Inline, directly below the `for` snippet |

## 3. Automated verification

| Test group | Result |
|---|---:|
| JavaScript regression suites | 18/18 passed |
| Python regression suites | 10/10 passed |
| Learning Steps integration assertions | 45 passed |
| Inline PHP Playground UI assertions | 16 passed |
| PHP runtime checks | 26 passed |
| PHP API authentication/integration checks | 9 passed |
| LMS workflows | 34 passed |
| Build manifest | 189/189 hashes verified |

The suites also cover role portals, navigation, motion, progress preservation, Academic Management, LMS, backend APIs, security controls, source attribution, and package integrity.

## 4. Runtime qualification

The automated PHP execution tests ran in the build environment with PHP 8.4.24 on Linux. The owner separately confirmed the target Windows computer has XAMPP PHP 8.2.12 at `C:\xampp\php\php.exe`.

The source and Playground code use PHP 8-compatible syntax and core CLI functionality. However, the v0.9.10 package has not yet been executed on the owner's physical Windows installation. Windows/XAMPP acceptance remains pending.

## 5. Preserved behavior

- All 21 chapter identities and navigation order.
- Chapters 01–02 content and Chapters 08–21 outline content.
- 64 available Learning Steps.
- Existing `javaWebLabV2_meta_v1` learning progress key.
- Existing PHP runner, authenticated API, CSRF protection, and execution limits.
- Existing HTML/JavaScript iframe runner.
- SQLite schema and package data; no database migration.
- Academic Hub, Academic Management, LMS, Academic Intelligence, and navigation modules.
- Preview origin and port `127.0.0.1:8903`.

## 6. Security and limitations

Inline editors use the existing local PHP runner. PHP Web preview mode renders output inside a sandboxed iframe with scripts, forms, network access, and external resources blocked. The runner retains its PHP-level restrictions, temporary workspace, time/memory/output limits, rate limit, and loopback-only backend.

These safeguards are for local educational use and are not a hardened OS-level sandbox. Do not expose the local server to a LAN or public internet and do not run unknown code.

Chapter 05 remains a GET/POST request simulator through PHP CLI; it is not a full Apache server or multi-file PHP project.

## 7. Windows acceptance procedure

1. Stop the previous server with `Ctrl+C`.
2. Back up the complete `data` directory, including SQLite `-wal` / `-shm` files and uploads.
3. Extract v0.9.10 into a separate folder and copy the backed-up `data` directory into the new release.
4. Run `OPEN_PREVIEW_WINDOWS.bat`; it should detect `C:\xampp\php\php.exe` and print PHP 8.2.12.
5. Open Chapter 03's demonstration step and confirm the editable editor appears immediately below the original snippet.
6. Change `$jumlah = 5;` to `$jumlah = 3;`, run it, and confirm the output updates.
7. Check Chapters 04–07 and verify the existing JavaScript exercise still runs.

## 8. Release decision

**Automated regression and package checks: PASS.**  
**Windows/XAMPP visual and runtime acceptance: PENDING owner test.**
