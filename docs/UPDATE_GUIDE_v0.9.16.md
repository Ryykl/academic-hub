# Update Guide — Academic Hub v0.9.16

1. Stop the currently running Academic Hub server.
2. Back up the existing `data` folder. Do not delete the SQLite database.
3. Extract this release to a short path, for example `C:\AH\Academic_Hub_v0.9.16`.
4. Copy the previous `data` folder into the new release folder, preserving the new application source files.
5. Keep the same browser profile so local learning progress and saved preferences remain available.
6. Run `OPEN_PREVIEW_WINDOWS.bat`.
7. Open `http://127.0.0.1:8903/index.html` and press `Ctrl + F5`.
8. Move the pointer to the bottom-right Floating Action Dock. Select **AI Tutor** to open the compact assistant or **Preferensi** to change theme and motion settings.

The floating AI uses the same authenticated local AI endpoint and Knowledge Engine as the full Academic Intelligence workspace. Course access, module scope, source provenance, evidence status, and conversation ownership are still enforced by the existing backend.

No destructive database migration is introduced. Existing AI conversations, messages, learner progress, theme preferences, and motion preferences are preserved.
