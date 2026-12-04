# Academic Hub — Entity Relationship Overview v0.3.0

```mermaid
erDiagram
    USERS ||--o{ SESSIONS : authenticates
    USERS ||--o{ ENROLLMENTS : joins
    COURSES ||--o{ ENROLLMENTS : contains
    USERS ||--o{ TEACHING_ASSIGNMENTS : teaches
    COURSES ||--o{ TEACHING_ASSIGNMENTS : assigned_to
    USERS ||--o{ ACADEMIC_RECORDS : owns_or_authors
    COURSES ||--o{ ACADEMIC_RECORDS : scopes
    USERS ||--o{ AUDIT_EVENTS : performs
    USERS ||--o| LEARNING_PROGRESS : tracks
    USERS ||--o| LEARNER_SPACES : personalizes

    USERS {
      text id PK
      text email UK
      text role
      text status
      text password_hash
    }
    COURSES {
      text id PK
      text code
      text name
      integer sks
      integer is_extra
      text payload_json
    }
    SESSIONS {
      text token_hash PK
      text user_id FK
      text csrf_token
      text expires_at
      text snapshot_json
    }
    ENROLLMENTS {
      text id PK
      text user_id FK
      text course_id FK
      text status
    }
    TEACHING_ASSIGNMENTS {
      text id PK
      text lecturer_id FK
      text course_id FK
    }
    ACADEMIC_RECORDS {
      text entity_type PK
      text id PK
      text user_id FK
      text course_id FK
      text author_id FK
      text payload_json
    }
    AUDIT_EVENTS {
      text id PK
      text actor_id FK
      text action
      text entity
      text at
    }
    LEARNING_PROGRESS {
      text user_id PK_FK
      text payload_json
      text updated_at
    }
    LEARNER_SPACES {
      text user_id PK_FK
      text payload_json
      text updated_at
    }
```

`ACADEMIC_RECORDS` is a typed record store: `entity_type` distinguishes material, assignment, assessment, submission, grade, attendance, announcement, calendar event, note, bookmark, and history records. User/course/author references remain indexed and foreign-key protected. This keeps the current frontend state model compatible while establishing a relational identity and authorization core. High-volume entities can be split into dedicated tables in a later database-normalization milestone.
