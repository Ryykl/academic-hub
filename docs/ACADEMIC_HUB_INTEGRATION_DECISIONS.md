# Academic Hub Integration — Decision Record v0.1

## Owner decision
Academic Hub is an evolution of Java Web Lab, not a separate replacement application.

## Baseline
- Base: `JavaWebLab_Stage04_Preview_Kit_v0.3.zip`.
- Work is performed in a separate integrated working copy.
- Original V1 remains immutable.

## Protected experience
- Intellectual Minimalism visual system and typography.
- V21 opening asset and its approved sequence, including B01's 2,500 ms inversion interval.
- Original lesson engine: 21 chapters, 12 available learning steps, curriculum index, reading/concept blocks, HTML editor, explicit Run, live preview, Knowledge Check, progress, and last-active resume.
- Original `css/app.css`, `css/visual-polish-01.css`, `js/course-data.js`, and `assets/opening-v21.html` remain byte-identical to the Preview Kit v0.3 baseline.

## Added academic scope
- Semester III, Sistem Informasi: seven RPS-based courses, total 19 SKS.
- Dashboard, Course Catalog, Curriculum Mapping, Meeting Planner, Learning Materials, Assignment Manager, Assessment Manager, Academic Calendar, Grade Tracker, and Learning Analytics.
- Java Web Programming continues to use the original interactive lesson engine. Other courses use their RPS-derived curriculum and meeting data; no lesson content is fabricated.

## Data boundaries
- RPS wording and data are retained. Missing dates, deadlines, course codes, and assessment weights are not invented.
- The CPMK/CPL inconsistency in Java Web Programming is flagged for confirmation.
- Local checklists, tasks, grade notes, resources, and calendar events use browser localStorage only.

## Implementation boundary
- `index.html` and `js/app.js` receive additive routing/navigation changes.
- `css/academic-hub.css`, `js/academic-data.js`, and `js/academic-hub.js` are new extension files.
- The V21 source asset is not modified.
