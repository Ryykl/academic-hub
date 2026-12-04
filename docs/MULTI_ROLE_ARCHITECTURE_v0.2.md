# Academic Hub — Multi-Role Architecture v0.2

## Product decision
Academic Hub is an evolution of Java Web Lab. The Java Web learning experience remains embedded as the specialized learning environment for Java Web Programming; the semester-level platform adds shared academic services and role-specific portals.

## Portal boundaries

### Learner
Owns personal learning activity: enrolled course access, lesson progress, submissions, personal notes/bookmarks, and the learner's own grade/attendance views.

### Lecturer
Owns teaching activity for assigned courses: curriculum review, meeting planning, material publication, assignment/assessment authoring, attendance, grading, and announcements.

### Administrator
Owns platform configuration: users, role assignment, course catalog, semester configuration, learner enrollment, lecturer-course assignment, backup/restore, and audit review.

## Shared domain model

- User
- Role
- Course
- Semester
- Enrollment
- LecturerCourseAssignment
- RPSMeeting
- LearningMaterial
- Assignment
- Assessment
- Submission
- Grade
- AttendanceRecord
- Announcement
- AcademicEvent
- PersonalNote
- Bookmark
- LearningHistory
- AuditEvent

## Route architecture

The original Java Web application router remains authoritative for lesson, chapter index, opening cinematic, and editor behavior. The Academic Hub extension owns semester routes. `role-portal.js` wraps the Academic Hub renderer and selects role-specific pages while retaining the existing learner academic renderer where appropriate.

Role-specific navigation is generated from a role-to-route map. Main-content route guards prevent a role from opening routes that are not included in its allowed route set. Lecturer routes additionally filter course access by lecturer-course assignments. Learner content is filtered by active enrollment and publication status.

## Shared workflow

`Administrator → Enrollment / Lecturer assignment → Lecturer authoring → Published course content → Learner activity / submission → Lecturer grading → Learner grade view`.

## State in this preview

The current implementation stores demo state in browser `localStorage` under:

- `jwlAcademicRoleState_v1`
- `jwlAcademicRoleSession_v1`
- Existing Java Web progress key `javaWebLabV2_meta_v1`
- Existing academic checklist key `jwlAcademicHub_state_v1`

The three role portals share one local state object. Content visibility is filtered by role, enrollment, course assignment, and publication status in the client.

## Production target architecture

A production implementation should use a server API and relational database. Every API operation must enforce the caller's role, ownership, enrollment, and course assignment server-side. Client-side route guards are usability controls only and must never be treated as authorization.
