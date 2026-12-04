# Release QA Report — Academic Hub v0.9.9

**Release:** 27 November 2026  
**Baseline:** Academic Hub v0.9.8 · Learning Steps Integration Batch 03–07  
**Feature:** Local PHP Playground  
**Preview origin:** `http://127.0.0.1:8903`

## 1. Release scope

- Added local PHP CLI discovery through `ACADEMIC_HUB_PHP_EXECUTABLE`, with the confirmed XAMPP default path `C:\xampp\php\php.exe`.
- Added authenticated runtime status and execution routes. The execution route requires a Learner session and CSRF token.
- Added editable PHP Console playgrounds in Chapters 03, 04, 06, and 07.
- Added a Chapter 05 GET/POST request simulator that populates PHP request superglobals and renders the resulting HTML in a sandboxed preview.
- Kept original source snippets read-only and retained the existing HTML/JavaScript iframe runner.
- No database schema migration or destructive data operation was added.

## 2. Runtime configuration

Owner-confirmed Windows configuration:

| Setting | Value |
|---|---|
| PHP executable | `C:\xampp\php\php.exe` |
| PHP version | 8.2.12 |
| PHP mode | CLI, ZTS, 64-bit |
| Existing configuration file | `C:\xampp\php\php.ini` |
| Academic Hub port | 8903 |

The PHP Playground intentionally launches PHP with `-n`, so it does **not** load the machine's `php.ini` or optional extensions. Runtime limits are passed explicitly for each execution. The introductory Chapters 03–07 exercises use PHP core functionality and do not require additional extensions.

## 3. Automated verification

| Test group | Result |
|---|---:|
| Python regression scripts | 10/10 passed |
| JavaScript regression suites | 18/18 passed |
| PHP runtime checks | 19/19 passed |
| PHP Playground UI checks | 13/13 passed |
| PHP API authentication/integration checks | 9/9 passed |
| Package build manifest | 186/186 hashes verified |

The PHP Playground tests cover:

- PHP CLI discovery and version reporting.
- Console output.
- Simulated GET and POST superglobals.
- PHP syntax error reporting.
- Disabled process functions and `open_basedir` file-read restriction.
- Execution-time and output-size limits.
- Playground presence in all five Chapters 03–07.
- Backend route, frontend API, and Learning Engine wiring.

The authenticated API suite verified unauthenticated rejection, CSRF enforcement, Learner access, Lecturer-role rejection, PHP runtime status, Console execution, and POST request simulation through the Academic Hub backend.

## 4. Test environment qualification

The PHP execution tests in the build environment ran with PHP 8.4.24 on Linux. The owner separately confirmed that the target Windows computer has XAMPP PHP 8.2.12 at `C:\xampp\php\php.exe`, but the packaged release has not yet been executed on that physical Windows computer. Windows acceptance remains pending.

The implementation uses PHP 8-compatible syntax and standard CLI options, but final confirmation must be completed on the owner's XAMPP installation.

## 5. Security controls and limits

- Backend remains bound to loopback (`127.0.0.1`).
- PHP execution requires an authenticated Learner session and valid CSRF token.
- Each run receives a fresh temporary directory, deleted after execution.
- PHP is started with `-n` and explicit runtime settings.
- `open_basedir` restricts PHP file access to the per-run directory.
- Process creation, shell, network, environment inspection, PHP configuration changes, session startup, and selected process-control functions are disabled.
- Memory limit: 32 MB; PHP execution limit: 2 seconds; backend process timeout: 3 seconds.
- Output is capped at 64 KB; source code is capped at 20 KB.
- Maximum two concurrent runs and six runs per user in a rolling ten-second window.
- PHP Web output is rendered in a sandboxed iframe with scripts, forms, network access, and external resources blocked.

These are safeguards for a local educational runner, not a hardened OS-level sandbox. Do not expose the Academic Hub server to a LAN or public internet, and do not execute unknown or hostile code. A future multi-user deployment requires an OS/container-level sandbox service.

## 6. Known functional limitations

- Chapter 05 Web mode simulates `$_GET`, `$_POST`, `$_REQUEST`, and selected `$_SERVER` values through PHP CLI. It is not an Apache server and does not process real browser form submissions.
- Multi-file PHP projects, file uploads, Composer packages, database connections, and optional PHP extensions are not enabled.
- The existing `php.ini` is detected by the user's `--ini` command but intentionally bypassed by the Playground (`-n`).
- Visual browser acceptance on the target Windows computer is still required.

## 7. Windows acceptance procedure

1. Stop the currently running Academic Hub server with `Ctrl+C`.
2. Back up the entire existing `data` directory, including the SQLite database, any `-wal` / `-shm` companion files, and uploads.
3. Extract v0.9.9 into a separate folder. To preserve the current local account, database, and uploaded files, copy the entire backed-up `data` directory into the new release while the server is stopped, replacing the package seed directory. Do not replace the user's data with the package seed database.
4. Run `OPEN_PREVIEW_WINDOWS.bat`. It should detect `C:\xampp\php\php.exe` and print the PHP CLI version.
5. Open Java Web Lab as a Learner and visit Chapters 03–07.
6. Run one Console example in Chapter 03 or 04.
7. In Chapter 05, run the request simulator once with GET and once with POST; confirm the displayed method and submitted values change accordingly.
8. Confirm the existing JavaScript travel exercise in Chapter 06 still runs.

If the runtime badge says PHP is unavailable, verify that `C:\xampp\php\php.exe` exists and that the launcher window prints PHP 8.2.12.

## 8. Release decision

**Automated QA: PASS.**  
**Windows/XAMPP visual and runtime acceptance: PENDING owner test.**
