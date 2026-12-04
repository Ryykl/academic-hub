# Update Guide — Academic Hub v0.9.12

## Before updating
1. Stop the currently running Academic Hub server (`Ctrl + C` in its terminal).
2. Back up the entire existing `data` folder. It contains local accounts, learning progress, and application records.
3. Keep the old release folder until the new one has been verified.

## Install
1. Extract `Academic_Hub_v0.9.12_FULL_21_MODULES_RESTORED_M03_07.zip` into a **new folder**.
2. Copy the backed-up `data` folder into the new v0.9.12 folder, replacing its seed `data` folder.
3. Run `OPEN_PREVIEW_WINDOWS.bat`.
4. Open `http://127.0.0.1:8903/index.html`.
5. Perform a hard refresh with `Ctrl + F5`.

## What to verify
- Module 03: source PHP snippets and editable PHP Playground appear beneath supported examples.
- Module 07: PHP loop examples and Knowledge Check remain available.
- Module 08: `index.html` and `program.js` tabs appear in the Multi-File Playground.
- Modules 09–19: HTML/CSS/JavaScript examples can be edited and previewed in multi-file workspaces.
- Modules 20–21: Java/JSP files can be edited and copied from the source workspace. They must be placed into the mapped folders of a NetBeans Web Application and run through a compatible JDK/Tomcat; they do not run inside the browser.
- PHP CLI continues to detect `C:\xampp\php\php.exe` on the user's computer.

## Java/JSP compatibility
The sample projects use `javax.servlet` and target Java EE/Tomcat 8–9. Tomcat 10+ uses `jakarta.servlet`; update imports and descriptor namespace before running. The versions listed in old PPTs (JDK 1.6/7 and NetBeans 7.x) are historical references, not instructions to install obsolete software.

## If something looks missing
- Confirm that the server was stopped before starting the new folder.
- Confirm that the browser URL still uses port 8903.
- Confirm that the old `data` folder was copied into the new release folder.
- Check that the opened folder is v0.9.12, not the old release.
- Do not delete the old folder until progress and local records are confirmed.
