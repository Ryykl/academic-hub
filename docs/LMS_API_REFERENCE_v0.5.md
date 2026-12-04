# LMS REST API Reference — v0.5.0

All endpoints are same-origin under `/api/lms`. Authenticated write requests require the existing v0.3+ HttpOnly session cookie and `X-CSRF-Token`. Every endpoint enforces role, course, ownership, and enrollment access on the server.

## Read

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/api/lms/overview` | Authenticated | Role-filtered courses, content, submissions, questions, quizzes, discussions, files, attempts, bookmarks, and notifications. Learner payload omits answer keys. |
| GET | `/api/lms/attempts/{attemptId}` | Attempt owner / quiz Lecturer / Admin | Resume own in-progress attempt; Learner response contains question prompt and options only. |
| GET | `/api/lms/files/{fileId}` | Authenticated with course/file permission | Download file as attachment; files are not statically exposed. |

## File upload

| Method | Endpoint | Access | Body fields |
|---|---|---|---|
| POST | `/api/lms/files` | Authenticated course member | `courseId`, `filename`, `mimeType`, `dataBase64`, optional `visibility` (`course`, `private`, `submission`). |

Allowed extensions: PDF, DOCX, PPTX, XLSX, TXT, CSV, PNG, JPG/JPEG, WEBP. Maximum raw file size is 4 MB.

## Lecturer / Administrator content writes

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/lms/materials` | Create material with optional `fileId` or HTTPS `externalUrl`; status `draft` or `published`. |
| PUT | `/api/lms/materials/{materialId}` | Update material metadata or publish/draft status. |
| DELETE | `/api/lms/materials/{materialId}` | Delete own/authorized material. |
| POST | `/api/lms/assignments` | Create task with title, instructions, optional deadline, max score, optional attachment, late policy, and status. |
| PUT | `/api/lms/assignments/{assignmentId}` | Publish, close, or return task to draft. |
| DELETE | `/api/lms/assignments/{assignmentId}` | Delete authorized assignment (submissions cascade). |
| POST | `/api/lms/questions` | Create question: `single_choice`, `true_false`, or `short_answer`. |
| DELETE | `/api/lms/questions/{questionId}` | Delete question if it is not referenced by a quiz. |
| POST | `/api/lms/quizzes` | Create quiz from `questionIds`, duration, availability, deadline, attempts, shuffle flag, and status. |
| PUT | `/api/lms/quizzes/{quizId}` | Publish, close, or return quiz to draft. |
| DELETE | `/api/lms/quizzes/{quizId}` | Delete quiz and its attempts. |
| PUT | `/api/lms/discussions/{discussionId}` | Lecturer moderation: `isLocked` and/or `isPinned`. |
| DELETE | `/api/lms/discussions/{discussionId}` | Delete own discussion (Admin may delete any). |

Lecturers may only manage courses to which they are explicitly assigned. Administrator has oversight access.

## Learner writes

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/lms/submissions` | Submit text and/or `fileId` for a published assignment. One current submission per learner and assignment; resubmission allowed until graded. |
| POST | `/api/lms/quizzes/{quizId}/attempts` | Start a timed attempt if the learner is enrolled and the quiz is available. |
| POST | `/api/lms/attempts/{attemptId}/submit` | Submit answer map keyed by question ID. Objective items auto-grade; short answers await Lecturer review. |
| POST | `/api/lms/materials/{materialId}/bookmark` | Save a published material to the Learner Resource Library. |
| DELETE | `/api/lms/materials/{materialId}/bookmark` | Remove a personal bookmark. |
| POST | `/api/lms/discussions` | Create a course discussion thread (Learner or Lecturer with course access). |
| POST | `/api/lms/discussions/{discussionId}/posts` | Reply to an unlocked course discussion. |
| POST | `/api/lms/notifications/{notificationId}/read` | Mark own notification as read. |
| POST | `/api/lms/notifications/read-all` | Mark all own notifications as read. |

## Lecturer grading writes

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/lms/submissions/{submissionId}/grade` | Grade a learner submission with score and feedback. |
| POST | `/api/lms/attempts/{attemptId}/grade` | Grade one short-answer quiz answer. When all manual answers are graded, the attempt becomes `graded`. |

## Error behavior

- `400`: invalid request, invalid file, missing content, deadline/attempt policy violation.
- `403`: unauthenticated/unauthorized role, course, owner, or file access.
- `409`: conflicting relational state or uniqueness/foreign-key conflict.
- `500`: unexpected server error. Request bodies are not written to terminal logs.

## Important integration boundary

LMS assignment and quiz scores are not automatically written into the v0.4 `grade_entries` or `final_grades` tables. Official academic grade publication remains a separate Academic Management workflow until an explicit institutional grade-component mapping is configured in a later release.
