# Update Guide — Academic Hub v0.9.10

## 1. Stop the current server

In the terminal running Academic Hub v0.9.9, press `Ctrl+C`. Keep the server stopped while copying the data directory.

## 2. Back up existing data

Copy the entire current `data` directory to a safe backup location. It may contain:

- `academic_hub.sqlite3`
- SQLite `-wal` and `-shm` companion files
- uploaded LMS files under `data/uploads`

Do not delete or replace this backup.

## 3. Extract v0.9.10 separately

Extract `Academic_Hub_v0.9.10_INLINE_PHP_PLAYGROUND.zip` into a new folder. Do not extract over the running v0.9.9 folder.

Copy the complete backed-up `data` directory into the new v0.9.10 folder, replacing the package's seed `data` directory. This preserves the local account records, LMS data, and uploads. No database migration is required.

Browser-based Java Web Lab progress and navigation preferences continue to use the same origin and existing storage keys.

## 4. Start the new release

Run:

`OPEN_PREVIEW_WINDOWS.bat`

The launcher should detect:

`C:\xampp\php\php.exe`

It should print PHP 8.2.12 and start the Academic Hub backend on port 8903.

Open:

`http://127.0.0.1:8903/index.html`

If the old page is still cached, press `Ctrl+F5` once.

## 5. Check the inline Playground

1. Enter Java Web Lab as a Learner.
2. Open Chapter 03 — Pengenalan PHP.
3. Open the Learning Step **Demonstrasi: variabel, konstanta, komentar, dan perhitungan**.
4. The original source snippet remains visible. Directly beneath it, the PHP Playground editor should appear.
5. Change `$jumlah = 5;` to `$jumlah = 3;`, then press **Jalankan PHP**. The preview should show the updated total.
6. Check the inline editors in Chapter 04 and Chapter 07.
7. In Chapter 05, test the existing GET/POST request simulator.
8. In Chapter 06, confirm the PHP Playground is immediately after the PHP if/else example and that the JavaScript travel exercise still runs.

## 6. Runtime note

The Playground uses the local PHP CLI with `-n` and controlled runtime flags. It intentionally does not load the machine's `php.ini`. Chapter 05 remains a GET/POST request simulator, not a full Apache server or multi-file PHP project.

If PHP is reported unavailable, check that `C:\xampp\php\php.exe` exists and run:

```bat
"C:\xampp\php\php.exe" -v
```
