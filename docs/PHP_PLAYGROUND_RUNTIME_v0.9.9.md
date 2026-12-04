# Local PHP Playground — Academic Hub v0.9.9

## Confirmed local configuration

- XAMPP PHP CLI: `C:\xampp\php\php.exe`
- PHP version confirmed by the owner: 8.2.12 (CLI, ZTS, Visual C++ 2019 x64)
- Existing `php.ini`: `C:\xampp\php\php.ini`
- Academic Hub API: `127.0.0.1:8903`

The Windows launcher sets `ACADEMIC_HUB_PHP_EXECUTABLE` when the standard XAMPP path exists. The backend can also use that environment variable directly or discover `php` from PATH.

## Execution modes

### PHP Console

Chapters 03, 04, 06, and 07 use PHP CLI to execute a single PHP script and show its output, warnings, or syntax errors.

### PHP Web request simulator

Chapter 05 executes a PHP script with simulated `$_GET`, `$_POST`, `$_REQUEST`, and selected `$_SERVER` values. The learner can change GET/POST and request fields in the lesson UI. The result is rendered in a sandboxed iframe with scripts, forms, network requests, and external resources blocked.

This is a request simulator for teaching form processing. It is not Apache, does not accept real browser HTTP form submissions, and does not support multi-file PHP projects or database connections.

## Runtime controls

- Runs only on the local Academic Hub backend, which binds to `127.0.0.1`.
- Requires an authenticated Learner session and valid CSRF token.
- PHP is launched with `-n`, so the owner's `php.ini` and additional extensions are not loaded. This keeps the Playground independent from machine-wide PHP settings.
- Each execution uses a fresh temporary directory and deletes it after completion.
- `open_basedir` restricts PHP file access to that temporary directory.
- Process creation, shell access, network sockets, cURL, FTP, environment inspection, PHP configuration changes, session startup, and selected source-inspection functions are disabled.
- Memory limit: 32 MB.
- PHP execution limit: 2 seconds; backend process timeout: 3 seconds.
- Captured output limit: 64 KB.
- Code limit: 20 KB; request fields: 16 maximum, 500 characters each.
- Maximum two concurrent PHP processes and six runs per user in a rolling ten-second window.
- Output preview uses an iframe sandbox without script or same-origin permissions and a restrictive Content Security Policy.

## Security boundary and limitations

These are PHP-level and process-level safeguards for a local educational tool. They are not a hardened operating-system sandbox and must not be treated as safe for arbitrary hostile code. The app must remain loopback-only and should not be exposed to a LAN or public internet. Do not run code from unknown sources. For a multi-user or production environment, move PHP execution to a separate container/VM or dedicated sandbox service with OS-level resource and filesystem isolation.

The current runner is intended for the introductory PHP topics in Chapters 03–07. It does not enable database extensions, file uploads, Composer packages, arbitrary network calls, or multi-file projects. Future database lessons will require a separate, deliberately designed sandbox capability.

## Regression checks

Run:

```bat
python tests\verify-php-playground.py
```

The test suite checks PHP output, GET/POST simulation, syntax errors, `open_basedir`, disabled process functions, time limits, output limits, route wiring, and course-data integration.
