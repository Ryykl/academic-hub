# Academic Hub LMS Architecture — v0.5.0

## Runtime topology

```text
Learner Portal ───────────┐
Lecturer Portal ──────────┼── same-origin REST / JSON + HttpOnly session + CSRF
Administrator Portal ────┘                         │
                                                   ▼
                                     Python 3.10+ local API server
                                                   │
                              ┌────────────────────┼─────────────────────┐
                              ▼                    ▼                     ▼
                         SQLite DB            Private file store     Audit events
                              │                    │
                              ▼                    ▼
                  LMS domain tables       data/uploads/lms/<uuid>.<ext>
```

- Default local origin: `http://127.0.0.1:8892`
- Database: `data/academic_hub.sqlite3`
- File storage: `data/uploads/lms/`
- API requests are same-origin; CORS is not opened.
- The server binds only to loopback.
- The LMS module is additive. v0.4 Academic Management and original Java Web Lab remain intact.

## Domain services

1. **Course access service** — checks the authenticated role, legacy enrollment, term-specific academic enrollment, and lecturer course assignment.
2. **Content delivery service** — stores materials, attachment metadata, draft/published status, and authenticated downloads.
3. **Assignment service** — stores tasks, deadlines, late policy, learner submissions, grading, and feedback.
4. **Assessment service** — maintains reusable questions, quizzes, quiz-question mapping, attempts, answers, objective scoring, and manual review.
5. **Discussion service** — maintains course threads, posts, pinning, and lock state.
6. **Notification service** — generates per-user in-app notifications from LMS events.
7. **Resource library service** — exposes published course materials and learner-specific bookmarks.
8. **File service** — validates allowlisted file extensions/MIME, checks selected file signatures, uses generated storage names, and enforces download access.

## Course access rules

- Administrator can inspect LMS content across all existing courses.
- Lecturer access requires an explicit row in `teaching_assignments` or an assigned `course_offerings.lecturer_id`.
- Learner access requires an active legacy `enrollments` row or active term-specific `academic_enrollments` row.
- Learners receive published materials, assignments, and quizzes only.
- Learners never receive question answer keys in the overview or attempt API.
- Submission attachments use `visibility='submission'`: only the uploader, an assigned Lecturer for that course, and Administrator can download them.
- Course materials and assignment attachments use `visibility='course'` and are visible to authorized course members.

## Timed quiz lifecycle

1. Lecturer creates questions in the course Question Bank.
2. Lecturer creates a quiz and selects questions. The quiz starts as draft unless explicitly published.
3. Publishing creates in-app notifications for enrolled learners and assigned lecturers.
4. Learner starts an attempt. The server checks enrollment, availability window, deadline, and remaining attempts.
5. The server stores `started_at`, `attempt_no`, and `max_score`.
6. The browser displays a countdown; the server independently validates the elapsed duration when the attempt is submitted or resumed.
7. Single-choice and true/false answers are auto-graded. Short answers remain `needs_review`.
8. Lecturer grades each short answer. When all answers have awarded points, the attempt becomes `graded` and the learner is notified.

No browser lockdown, webcam proctoring, or plagiarism detection is implied.

## Assignment lifecycle

1. Lecturer creates a draft or published assignment with optional deadline and attachment.
2. Publishing notifies active enrolled learners.
3. Learner submits text and/or a private file attachment.
4. Lecturer reviews submission and records score plus feedback.
5. Learner receives a notification and can view the returned score.

LMS assignment scores are separate from the v0.4 official Gradebook and published KHS. They are not automatically transferred to official academic components.

## Notifications

Notifications are generated for material publication, assignment publication, quiz publication, learner submission, quiz submission, assignment grading, quiz grading, discussion creation, and discussion replies. Delivery is in-app only; email, SMS, and web-push are not configured.

## Backup and migration

- The existing administrator JSON backup now includes LMS tables and base64 file contents.
- The embedded file payload is capped at 25 MB total; larger file collections should use a full folder backup.
- The database migration is additive: LMS tables are created if absent; existing v0.4 tables are not rebuilt.
- A complete manual backup includes both SQLite database and `data/uploads/lms/`.
- Restore writes generated file storage names and validates file size and SHA-256 before importing file bytes.

## Non-goals in v0.5

- Production internet deployment or multi-device campus access.
- Campus SSO, email delivery, push notifications, malware scanning, anti-cheating surveillance, or AI grading.
- Automatic conversion of LMS task/quiz scores into official v0.4 KHS / transcript calculations.
- Direct messages, reactions, discussion attachments, peer assessment, plagiarism integrations, or institutional library catalog integration.
