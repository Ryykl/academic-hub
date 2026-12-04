# Living Academic Experience — Dashboard Design v0.8.0

## Product intent

Academic Hub is presented as a working academic space rather than a marketing landing page. Motion is used as feedback and spatial orientation, not as decoration without a task.

## Learner dashboard composition

1. **Contextual hero** — greeting, semester context, date, quick route to My Learning, and AI Tutor. An orbital visual establishes the visual identity.
2. **Semester metrics** — active courses, SKS, RPS agenda count, and progress. Values are derived from current enrolled courses and existing learner progress stores.
3. **Learning Constellation** — one interactive node per enrolled course. Selecting a node opens the existing course workspace. Progress labels use the existing per-course checklist / Java Web Lab progress.
4. **Up Next** — dated calendar events, published assignment deadlines, and published assessment dates. If no dated records exist, the UI falls back to the next uncompleted RPS meeting with its RPS week label; it does not invent a calendar date.
5. **Continue Learning** — the first three enrolled course cards, with progress and a direct route to each course.
6. **Class Pulse** — announcements and published course resources, plus the current learner's own submission activity. Private submissions from other learners are not exposed.
7. **AI Tutor entry** — direct route to the existing local Academic Intelligence workspace.

## Lecturer dashboard composition

1. **Teaching hero** — contextual greeting and routes to teaching courses / Academic Intelligence.
2. **Teaching metrics** — assigned courses, unique active learners, published assignments + assessments, and submissions without a grade.
3. **Teaching Constellation** — assigned courses as interactive nodes with active learner counts.
4. **Grading Queue** — submissions with no matching grade, with a direct route to Grade Management.
5. **Teaching Calendar** — recorded calendar events, assignment deadlines, and assessment dates within assigned course scope.
6. **Class Pulse** — recent submissions, announcements, and published materials for assigned courses.
7. **Quick Teaching Actions** — materials, assignments, assessments, and class analytics.

## Motion system

- Ambient: orbital hero rings, halo breathing, floating sparks, constellation paths and nodes.
- Interaction: hover feedback, course-card tilt on fine pointers, node navigation, agenda transitions.
- Information: count-up metrics, progress fills, staggered reveal.
- Motion control uses two choices: Force Motion (default) and Follow Device. The centralized `js/motion-controller.js` owns the preference; dashboard motion only consumes its effective state. Force Motion overrides the OS preference, while Follow Device respects `prefers-reduced-motion`.
- Motion uses CSS, inline SVG, and small JavaScript handlers. No WebGL, video background, or animation framework is required.

## Responsive rules

- Desktop: two-column hero, 4-column metrics, asymmetric 2-column dashboard grids, 3-column course cards.
- Tablet: 2-column metrics; primary dashboard grids collapse to one column as needed.
- Mobile: compact hero, 2-column metrics, constellation becomes a 2-column node grid, course cards become one column, and actions remain touch-sized.

## Data boundaries

The dashboard consumes existing `visibleToLearner`, `assignedCourses`, and server-filtered bootstrap state. No backend route, database schema, permission rule, or data record is added. Learner Class Pulse does not show classmates' private submissions or imply live presence.
