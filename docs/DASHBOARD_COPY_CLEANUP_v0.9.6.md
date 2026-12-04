# Dashboard Copy Cleanup — v0.9.6

## Scope

This change is limited to visible copy inside `renderWelcome` (Learner dashboard), `renderLecturerDashboard` (Lecturer dashboard), and the shared `renderEditorialHeroVisual` labels in `js/role-portal.js`.

## Learner dashboard changes

- Hero: `Make room for what's next` replaced by `Ringkasan belajar Anda`.
- Hero description now states that the dashboard shows courses, RPS agenda, progress, and recent learning activity.
- Hero actions, summary metrics, course actions, planner, focus panel, feature links, gallery cards, and activity heading use concise Indonesian copy.
- The ticker remains in place and retains its animation, but its repeated slogans are replaced by factual labels: Mata Kuliah, Agenda RPS, Progres Belajar, and Aktivitas.
- The empty state for course enrollment is retained and clarified.

## Lecturer dashboard changes

- Hero: generic motivational headline replaced by `Ringkasan pengajaran Anda`.
- Hero description now identifies assigned courses, class activity, published materials, and grading work.
- Summary metrics, course cards, quick links, planner, grading queue, gallery, and activity section use concise Indonesian copy.
- Ticker remains in place and now names Mata Kuliah, Mahasiswa, Materi, and Penilaian.
- Submission-related labels are rendered as `pengumpulan` in visible dashboard copy.

## Shared hero visual

The visual component now accepts role-specific `progressLabel`, `detailLabel`, `metricLabel`, and `nextLabel` values. Learner sees study load and learning progress; Lecturer sees active learners and reviewed submissions. This prevents the Lecturer dashboard from inheriting learner-only wording.

## Preserved

- No CSS files or visual design tokens changed.
- No dashboard sections, layout containers, animation classes, route IDs, `data-rp-*` actions, or click handlers removed.
- No data calculations or role-scoping logic changed.
- No changes to sidebar controller, Academic Hub/Java Web Lab workspace preferences, RPS PDFs/JSON, Java Web Lab course content, database, or learning progress.
- Preview port remains 8903.

## Known scope boundary

This release does not perform a complete application-wide translation. It focuses on the Learner and Lecturer dashboard copy that was identified in the v0.9.5 UI copy audit. Other modules may still contain English labels or technical terms and should be reviewed separately only when requested.
