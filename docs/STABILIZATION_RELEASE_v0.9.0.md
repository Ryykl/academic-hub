# Academic Hub v0.9.0 — Stabilization Release Record

**Date:** 27 November 2026  
**Baseline:** v0.8.9 Sidebar Accordion Navigation  
**Preview port:** 8899  
**Database migration:** None

## 1. Release objective

Prepare a conservative submission candidate by consolidating visible workflow entry points and validating existing application flows. This release deliberately does not introduce Course Content Studio or perform destructive schema/data migration.

## 2. Consolidation delivered

### 2.1 One navigation owner

`js/role-portal.js` is now the single visible navigation map for Learner, Lecturer, and Administrator. LMS pages are included in the relevant role groups and use the existing accordion, compact flyout, active-group, pinned, and recently-visited behavior.

`js/lms.js` no longer appends a separate LMS navigation section. It retains its page rendering, forms, API calls, and course-scoped behavior. Lecturer dashboard quick actions and course workspace shortcuts now point to the canonical LMS material and assignment routes.

### 2.2 Primary LMS entry points

- Learner: Virtual Classroom, Resource Library, Tugas & Submission, Online Quiz, Discussion Forum, Notifications.
- Lecturer: Teaching Workspace, File Repository, Assignment & Review, Question Bank, Quiz Builder, Discussion Forum, Notifications.
- Administrator: LMS Overview, File Repository, Notifications.

### 2.3 Legacy route compatibility

Older Academic Hub routes such as `materials`, `assignments`, `lecturer-materials`, and `lecturer-assignments` remain authorized and are retained in the compatibility map. Existing pinned shortcuts to these routes are not silently discarded. They are not repeated in the primary role navigation groups.

This is navigation-level consolidation only. It does not claim that legacy records have been migrated into LMS tables.

## 3. Data boundaries intentionally preserved

| Domain | v0.9.0 decision | Reason |
|---|---|---|
| Legacy material/assignment/assessment records | Preserve | Existing user data may depend on `academic_records` payloads. |
| LMS materials and assignments | Preserve as LMS operational content | Includes file metadata, private attachments, submissions, and notification relationships. |
| Legacy `enrollments` | Preserve | Existing state synchronization and compatibility rely on this model. |
| `academic_enrollments` | Preserve separately | Term/offering-based KRS has different keys and lifecycle. |
| `teaching_assignments` | Preserve | Legacy course access remains supported. |
| `course_offerings.lecturer_id` | Preserve separately | Term-specific offering assignment is a distinct academic workflow. |
| LMS submission and quiz scores | Keep separate | They are not automatically official KHS grades. |
| Academic Management final grades | Preserve | Published final grades have component, scale, and audit dependencies. |

No table is dropped, renamed, rebuilt, or bulk-migrated. No existing records or uploads are deleted.

## 4. Stabilization checks

The v0.8.9 baseline suites are retained and rerun. Additional v0.9.0 checks verify:

- Each role has a single consolidated navigation map.
- LMS pages are present in the appropriate role groups.
- LMS does not append a second sidebar navigation section.
- LMS routes participate in active navigation and recent history.
- Legacy routes remain allowed for compatibility.
- Existing pinned legacy routes remain represented in the pin map.
- No schema migration or database destructive operation is introduced.

See `tests/verify-release-consolidation.js` and `docs/RELEASE_QA_REPORT_v0.9.0.md`.

## 5. Known limitations not hidden by this release

1. Legacy Academic Hub records and LMS records are still stored in separate models. They are not automatically merged or backfilled.
2. Legacy enrollment and term-specific KRS enrollment remain separate; some older dashboard summaries may still reflect the legacy enrollment view.
3. LMS assignment/quiz grades do not automatically populate official Academic Management grade components.
4. The demo database has no populated course offerings, KRS requests, official final grades, or LMS content. These workflows require user-created records or a separately prepared demo dataset.
5. Course Content Studio, rich lesson authoring, interactive learning authoring, and automated grade integration are deferred to v1.0.
6. Browser acceptance in the user's Microsoft Edge installation remains a manual check. Automated tests do not replace visual and interaction testing on the target device.

## 6. Manual acceptance checklist

- [ ] Login as Learner; confirm LMS links appear within the existing accordion groups.
- [ ] Open Virtual Classroom, assignments, quiz, discussion, resource library, and notifications.
- [ ] Login as Lecturer; confirm File Repository, Assignment & Review, Question Bank, Quiz Builder, and Teaching Workspace.
- [ ] Login as Administrator; confirm LMS Overview and File Repository.
- [ ] Confirm no second LMS navigation section appears.
- [ ] Confirm active accordion group follows the current LMS route.
- [ ] Confirm Pinned Navigation and Recently Visited still work.
- [ ] Confirm legacy routes remain available when opened directly or from existing pinned shortcuts.
- [ ] Confirm Java Web Lab progress, four themes, and Force Motion / Follow Device remain intact.
- [ ] Confirm database and uploads are preserved after copying them into the new release folder.

## 7. Release statement

Academic Hub v0.9.0 is a conservative consolidation/stabilization candidate for local demonstration and submission. It is not a completed data-model unification and is not a production-ready campus deployment.
