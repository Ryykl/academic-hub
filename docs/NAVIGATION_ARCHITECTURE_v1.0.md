# Academic Hub — Navigation Architecture v1.0

**Status:** Design approved; implemented in v0.8.3
**Baseline:** v0.8.2 Motion Control Hotfix 2
**Scope:** Role-based navigation, user personalization, workspace separation, responsive sidebar.

## 1. Architecture

Academic Hub uses four navigation layers:

1. **System Navigation** — fixed route groups determined by the authenticated role.
2. **Personal Navigation** — user-scoped Pinned, Recently Visited, expanded groups, and sidebar display mode.
3. **Special Navigation** — Academic Intelligence for authenticated Learner, Lecturer, and Administrator roles; Java Web Lab entry for Learner.
4. **Dedicated Workspace** — Java Web Lab uses its own chapter navigation while remaining part of the Academic Hub application.

Personalization never grants permissions. Existing role route checks and backend authorization remain authoritative.

## 2. Role groups

### Learner

- OVERVIEW: Ringkasan Semester.
- LEARNING: My Learning, Katalog Mata Kuliah, Materi Pembelajaran, Pemetaan Kurikulum.
- PLANNING & SCHEDULE: Rencana Pertemuan, Kalender Akademik.
- ACTIVITIES: Tugas & Proyek, Penilaian.
- ACADEMIC PROGRESS: Rekap Nilai, Kehadiran, Analitik Belajar, Achievement Center.
- PERSONAL: Personal Library, Learning History, Account Security.
- Special: Academic Intelligence, Java Web Lab.

### Lecturer

- OVERVIEW: Teaching Dashboard.
- TEACHING MANAGEMENT: My Teaching Courses, Student Management.
- COURSE DEVELOPMENT: Curriculum & CPMK, Meeting Planner, Learning Materials.
- CLASS MANAGEMENT: Assignment Manager, Assessment Builder, Attendance Management, Announcements.
- EVALUATION & INSIGHTS: Grade Management, Student Analytics.
- PERSONAL: Account Security.
- Special: Academic Intelligence.

### Administrator

- OVERVIEW: Administration Dashboard.
- USERS & ACCESS: User Management, Roles & Permissions.
- ACADEMIC MANAGEMENT: Course Management, Semester Management, Enrollment Management, Lecturer Assignments.
- SYSTEM GOVERNANCE: Audit Trail, System Settings & Backup.
- PERSONAL: Account Security.
- Special: Academic Intelligence.

## 3. Personalization rules

### Pinned Navigation

- Maximum five route shortcuts.
- A pinned page remains in its original group; Pinned is an additional shortcut.
- Drag-and-drop changes order.
- Up/down controls provide keyboard-accessible reordering.
- Unpinning never removes the original route.

### Recently Visited

- Academic Hub and Java Web Lab use separate lists.
- Academic Hub stores up to five visited routes; Java Web Lab stores up to five opened chapters.
- Duplicate entries are moved to the top instead of repeated.
- Academic navigation history is separate from the existing Learner Learning History.

### Groups and sidebar

- Academic navigation groups expand/collapse independently.
- The group containing the current route is expanded when that route is rendered.
- Java Web Lab chapter groups use the source `group` values in `js/course-data.js`.
- Desktop uses a persistent Expanded or Compact sidebar; screens at 780px and below use a drawer.

## 4. Storage

`js/navigation-preferences.js` owns navigation preference storage. Keys use:

- `ah.nav.v1:{userId}:{role}:academic`
- `ah.nav.v1:{userId}:{role}:jwl`

Only navigation presentation preferences are stored. No database migration is required. Existing Java Web Lab progress remains in `javaWebLabV2_meta_v1`; navigation reset does not remove learning progress, account data, themes, or Motion Control settings.

Local storage is browser/device scoped and is not synchronized across devices in this release.

## 5. Java Web Lab workspace

Java Web Lab is entered through Learner Special Navigation. Its workspace uses a Hybrid Header: Academic Hub identity and Java Web Lab breadcrumb, shared theme and Motion Control controls, profile controls, and a dedicated return action.

The Java Web Lab sidebar retains its existing progress summary, chapter search, chapter list, Continue Learning, and Replay Opening. Recently Opened Chapters is separate from Academic Hub Recently Visited.

Chapter groups are sourced from the course data:

- 01 · Web foundations (5 chapters)
- 02 · Programming logic (11 chapters)
- 03 · Web interaction (3 chapters)
- 04 · Java web application (2 chapters)

The 21 chapter records, 12 currently available learning steps, original lesson engine, editor, explicit Run behavior, Live Preview, Knowledge Check, opening experience, and progress key remain unchanged.

## 6. Motion, themes, and security

- All navigation transitions consume the existing centralized Motion Controller.
- No additional motion preference owner is introduced.
- The existing four themes remain unchanged.
- Sidebar focus indicators and semantic expanded states are retained.
- Compact mode keeps accessible tooltips and keyboard controls.
- Local storage is never treated as authorization; route and backend permission checks remain authoritative.

## 7. Known limitations

- Preferences are stored per browser/device; cross-device synchronization is not included.
- Role-based top navigation links are retained from the baseline pending a separate Global Header decision.
- Java Web Lab remains within the same application and shares the existing route/learning engine; only the workspace navigation context is separated.


## v0.8.4 Navigation UX Fix Addendum

The implementation adds a direct Expanded / Compact control beside the sidebar brand mark, hides native sidebar scrollbar tracks while preserving scrolling, prevents horizontal overflow, and hides the entire sidebar on the Guest login gateway. The display-mode selector is removed from Navigation Preferences; the secondary reset action remains. See `NAVIGATION_UX_FIX_REPORT_v0.8.4.md` for verification and preservation details.
