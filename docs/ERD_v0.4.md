# Academic Management ERD — v0.4.0

```mermaid
erDiagram
  ACADEMIC_TERMS ||--o{ COURSE_OFFERINGS : contains
  COURSES ||--o{ COURSE_OFFERINGS : offered_as
  USERS ||--o{ COURSE_OFFERINGS : teaches
  COURSE_OFFERINGS ||--o{ CLASS_SCHEDULES : scheduled_by
  ROOMS ||--o{ CLASS_SCHEDULES : hosts
  USERS ||--o{ REGISTRATION_REQUESTS : requests
  COURSE_OFFERINGS ||--o{ REGISTRATION_REQUESTS : requested_for
  USERS ||--o{ ACADEMIC_ENROLLMENTS : enrolls
  ACADEMIC_TERMS ||--o{ ACADEMIC_ENROLLMENTS : term
  COURSE_OFFERINGS ||--o{ ACADEMIC_ENROLLMENTS : approved_into
  COURSES ||--o{ ACADEMIC_ENROLLMENTS : course
  ACADEMIC_TERMS ||--o{ GRADE_SCALES : defines
  COURSE_OFFERINGS ||--o{ GRADE_COMPONENTS : assesses
  GRADE_COMPONENTS ||--o{ GRADE_ENTRIES : receives
  USERS ||--o{ GRADE_ENTRIES : learner
  COURSE_OFFERINGS ||--o{ FINAL_GRADES : publishes
  USERS ||--o{ FINAL_GRADES : receives
  ACADEMIC_TERMS ||--o{ ADVISOR_ASSIGNMENTS : period
  USERS ||--o{ ADVISOR_ASSIGNMENTS : advisor
  USERS ||--o{ ADVISOR_ASSIGNMENTS : advisee
```

## Tables

- `academic_terms`: year, term, semester label, program, status, KRS window, optional max SKS, date range.
- `course_offerings`: course section in a term, Lecturer, optional class capacity, publication status.
- `rooms`: room identity, optional room capacity, location, room type, status.
- `class_schedules`: weekday, time, room, optional date range, offering relationship.
- `registration_requests`: Learner KRS request and Administrator decision.
- `academic_enrollments`: approved term-specific enrollment. Separate from legacy v0.3 `enrollments`.
- `grade_scales`: institution-configured numeric ranges, letter grade, grade point, pass flag.
- `grade_components`: Lecturer-defined assessment components and weights.
- `grade_entries`: learner score and feedback for each component.
- `final_grades`: calculated and published final result per learner and offering.
- `advisor_assignments`: Lecturer-as-advisor relationship to a Learner for a term.
