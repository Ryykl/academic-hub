# Update Guide — Academic Hub v0.9.13

## Before updating

1. Stop the currently running Academic Hub server (`Ctrl + C` in its terminal).
2. Make a full copy of the old release folder.
3. Back up the entire `data` directory, including `academic_hub.sqlite3` and any related files.

## Install

1. Extract `Academic_Hub_v0.9.13_CURRICULUM_INTELLIGENCE_ADAPTIVE_PATHS.zip` into a new folder.
2. Copy the old release's `data` directory into the new v0.9.13 folder, replacing the sample data directory.
3. Do not clear browser local storage or site data. The Learning Engine migrates old numeric progress keys automatically.
4. Run `OPEN_PREVIEW_WINDOWS.bat` on Windows.
5. Open `http://127.0.0.1:8903/index.html`.
6. Hard-refresh with `Ctrl + F5`.

## What should change

- My Learning should show **21 Modul Kurikulum** for an enrolled Java Web Programming course.
- The note under that metric separately reports the count of lecturer-published additional materials. It can correctly be 0.
- The Java Web course card should show **21 modul kurikulum**, not **0 materi baru**.
- Opening a module detail should show level, number of Learning Steps, and estimated learning time.
- Modules 09–21 should have variable path lengths (9–16 steps), rather than a fixed nine steps.
- Modules 03–08 should retain their existing lesson content and PHP/JavaScript practice features.

## Progress preservation

Modules 09–21 use stable `chapterId:stepId` keys in v0.9.13; original steps carry `legacyIndex` so existing v0.9.12 numeric keys still resolve to the same lesson after inserted deep dives. Modules 01–08 keep their original index-based keys because those chapters were not reordered. Last-active and chapter-last-step pointers are also migrated. The backend accepts both stable and legacy keys. The database schema is unchanged.

Keep the old release and data backup until you have confirmed that:
- the dashboard counts are correct;
- previously completed steps still appear completed;
- the active step resumes at the same original lesson;
- PHP and Multi-File Playground work.

## Runtime notes

- PHP uses the existing local PHP CLI runtime.
- HTML/CSS/JavaScript run in the browser sandbox.
- Java/JSP/Servlet files are edited in the external source workspace and must be run through NetBeans/JDK/Tomcat.
