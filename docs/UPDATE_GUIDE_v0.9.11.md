# Update Guide — Academic Hub v0.9.11

## Important: keep the previous release and data backup

1. Stop the currently running Academic Hub server with `Ctrl + C` in its terminal.
2. Make a complete backup of the existing `data` directory. It contains the local SQLite database and uploads. Do not delete it.
3. Extract `Academic_Hub_v0.9.11_INLINE_CODE_PLAYGROUNDS.zip` into a new folder. Do not extract over v0.9.10.
4. Copy the backed-up `data` directory into the new v0.9.11 folder, replacing the package's seed `data` directory. This preserves existing local accounts, records, and uploads.
5. On Windows, run `OPEN_PREVIEW_WINDOWS.bat`. The launcher checks `C:\xampp\php\php.exe` and reports the detected CLI version.
6. Open `http://127.0.0.1:8903/index.html`, sign in as the learner, open Java Web Lab, and inspect Chapters 03–07.

## What to verify

- Open a PHP source snippet in Chapter 03. Its editable PHP Playground must appear immediately below the source card.
- Change a value and press **Jalankan PHP**. The output should appear in the same Learning Step.
- Open Chapter 05. Each HTML form snippet must have a browser preview editor, and each PHP processor snippet must have a PHP Web Playground with its GET/POST input field.
- Open Chapter 06 and test both PHP and the JavaScript Travel Bintang Abadi exercise.
- Open Chapter 07 and verify that `for`, `while`, `do-while`, and `foreach` snippets each have their own inline editor.
- Confirm that the read-only source code remains visible and unchanged after editing or resetting a Playground.
- Confirm that the progress sidebar, completed steps, and other portals still work.

## Runtime notes

- PHP snippets run through the local PHP CLI detected by the launcher. The runtime uses `php -n` and controlled execution flags; it does not load the global `php.ini`.
- Chapter 05's form preview simulates the browser-side submission locally. The paired PHP processor Playground separately simulates the GET/POST superglobals. This is not a full Apache/PHP web server.
- HTML/CSS/JavaScript previews run in a sandboxed browser iframe.
- No database migration is required. Keep the old folder until the new release has been checked.

## Troubleshooting

- If PHP shows unavailable, confirm that `C:\xampp\php\php.exe` exists and run `"C:\xampp\php\php.exe" -v` in CMD.
- If the browser still shows old renderer code, close the old server and perform a hard refresh (`Ctrl + F5`). The app uses v0.9.11 cache-busting keys.
- If the local progress looks reset, stop and restore the backed-up `data` directory into the v0.9.11 folder before using the new release.
