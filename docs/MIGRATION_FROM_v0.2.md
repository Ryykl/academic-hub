# Migration Guide — v0.2 Browser Preview to v0.3 SQLite Backend

The v0.2 application stored its state in the browser's localStorage. Browser storage is isolated by origin/port, so opening v0.3 on port 8890 cannot directly read the v0.2 data previously stored on port 8880.

## Export from v0.2

1. Open the v0.2 project on its existing preview port.
2. Sign in as `admin@academichub.local`.
3. Open **System Settings & Backup**.
4. Select **Unduh backup JSON** and save the file somewhere accessible.

## Import into v0.3

1. Extract and run the v0.3 project.
2. Open `http://127.0.0.1:8890/index.html`.
3. Sign in as Administrator.
4. Open **System Settings & Backup**.
5. Select **Import backup JSON** and choose the v0.2 export.
6. Confirm the import.
7. If the import reports temporary credentials for accounts not already present, save them securely and provide them to the relevant users.

Existing demo accounts in the new database are preserved by email match. Legacy password strings in a v0.2 export are converted to PBKDF2 hashes during import; they are not stored as plaintext in SQLite. New user accounts created in v0.3 require an initial password of at least ten characters.

## What migrates

- User metadata and eligible legacy account credentials.
- Enrollments and Lecturer course assignments.
- Materials, assignments, assessments, submissions, grades, attendance, announcements, and calendar events.
- Personal notes, bookmarks, and learning history.
- Semester settings, course metadata overrides, and additional courses.

Java Web Lab progress and the legacy personal checklist are browser-specific in v0.2 and are not included in the v0.2 role-state JSON export. They should be checked separately before deleting the old project/browser data.

## Safety

Keep the old v0.2 project and its browser data until the imported v0.3 records have been reviewed. Do not delete the old version immediately after import.
