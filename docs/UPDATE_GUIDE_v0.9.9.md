# Update Guide — Academic Hub v0.9.9

## Preserve existing local data

Before updating, stop the currently running Academic Hub server with `Ctrl+C`.

Back up the entire existing `data` folder. It may contain `academic_hub.sqlite3`, its SQLite `-wal` / `-shm` companion files, and uploaded LMS files.

Extract v0.9.9 into a separate folder. While the old server is stopped, copy the entire backed-up `data` folder into the new release folder, replacing the package seed `data` folder. Do not keep the ZIP seed database in place of the user's working database. Browser-based progress/preferences continue to use the same local origin and existing storage keys.

## Start Academic Hub

Run `OPEN_PREVIEW_WINDOWS.bat`. The launcher checks the standard XAMPP PHP path:

`C:\xampp\php\php.exe`

If found, it sets `ACADEMIC_HUB_PHP_EXECUTABLE` for the server process and prints the CLI version. No Windows PATH change is required.

Open:

`http://127.0.0.1:8903/index.html`

## Try PHP Playground

- Chapter 03: PHP variables and calculations.
- Chapter 04: arithmetic operators.
- Chapter 05: form request simulator; switch between GET and POST.
- Chapter 06: PHP conditional / scholarship example. The existing JavaScript travel exercise remains separate.
- Chapter 07: loops.

The Playground uses PHP CLI with `-n`, which deliberately ignores the local `php.ini`. It applies its own runtime limits. Chapter 05 simulates request superglobals; it does not start Apache.

## If PHP is not detected

Check that this file exists:

`C:\xampp\php\php.exe`

Then run in CMD:

```bat
"C:\xampp\php\php.exe" -v
```

If XAMPP is installed in another folder, set `ACADEMIC_HUB_PHP_EXECUTABLE` in the Windows launcher to the full path of `php.exe`.
