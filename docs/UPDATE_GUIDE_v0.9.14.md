# Update Guide — Academic Hub v0.9.14

1. Stop the currently running Academic Hub server.
2. Back up the existing `data` directory (especially the SQLite database).
3. Extract the v0.9.14 ZIP into a short path such as `C:\AH\Academic_Hub_v0.9.14` to avoid Windows path-length errors.
4. Copy the old `data` directory into the new release folder. Do not overwrite it with the sample database.
5. Keep the same browser profile/origin (`127.0.0.1:8903`) so local progress remains available.
6. Run `OPEN_PREVIEW_WINDOWS.bat`.
7. Open `http://127.0.0.1:8903/index.html` and press `Ctrl + F5`.
8. Open Java Web Lab and check the sidebar scroll, then open My Learning and Curriculum Mapping.
9. Open Academic Intelligence, select Java Web Programming, and optionally select a module.

## Database changes

The backend adds a nullable `module_id` column to `ai_conversations` when absent. This is an additive migration; existing conversations and learner data are preserved. Bundled RPS/PPT/Learning Steps knowledge is indexed into the existing local SQLite knowledge tables on server startup. The first start after updating may take a little longer while 21 PPT files and 21 module sources are indexed; unchanged sources are skipped after their content hash is checked. No external service or cloud API is required. The updated tutor policy is sent by the backend on each chat request; the existing `academic-tutor` Ollama model does not need to be recreated.

## Expected agenda display

- 3 SKS: 21 agenda slots.
- 2 SKS: 14 agenda slots.
- Java Web: 21 slots, with the two missing source topics (7 and 14) visibly marked as not mapped and the duplicate number 10 preserved.

## AI usage

- Choose Java Web Programming to ground answers in its RPS, PPTs, and Learning Steps.
- Choose a module to narrow retrieval to the mapped module sources while keeping the RPS available.
- Start a new conversation when changing module focus.
- Verify generated code in its intended runtime (PHP CLI/XAMPP, browser, or NetBeans/Tomcat).
