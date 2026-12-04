# LMS Security & Limitations — v0.5.0

## Controls implemented

- Existing PBKDF2 password hashing, HttpOnly session cookies, SameSite=Strict, CSRF checks, login throttling, and loopback-only binding are retained.
- LMS writes use authenticated same-origin API requests.
- Course membership and lecturer assignment are rechecked on the server.
- Learner submissions and quiz attempts are scoped to the authenticated learner.
- Quiz answer keys are not included in learner overview or attempt responses.
- Submission attachments use a separate visibility policy; other learners cannot download them.
- Uploads are allowlisted by extension and MIME type; selected file signatures are checked.
- Server-generated storage names prevent path traversal through user-supplied filenames.
- Uploaded files are stored below a private data directory and served only through an authenticated download endpoint.
- Database tables use foreign keys and indexes; quiz attempts, answers, and bookmarks have uniqueness constraints.
- LMS actions create audit events; selected course events create in-app notifications.
- JSON backup includes LMS file bytes and validates size plus SHA-256 during restore.

## Limitations and residual risks

- Local-only development/personal-use server; no HTTPS, public internet exposure, multi-device campus deployment, or production application server.
- No malware scanning or content-disarm pipeline. Upload only trusted files.
- File upload limit is 4 MB per file; supported formats are PDF, DOCX, PPTX, XLSX, TXT, CSV, PNG, JPG/JPEG, and WEBP.
- Quiz timing is server-validated, but no browser lockdown, webcam proctoring, or anti-cheating surveillance exists.
- Objective items are auto-graded; short answers are manually graded by Lecturer. No AI grading.
- Notifications are in-app only; no email, SMS, or web push.
- Discussion forum has no direct messaging, reactions, or attachment support.
- LMS assignment/quiz scores do not automatically populate official v0.4 Gradebook/KHS records.
- Portable JSON backup embeds at most 25 MB of raw LMS file payload. Use a full folder backup for larger file collections.
- Formal penetration testing, dependency review, institutional privacy/retention policy, and production acceptance are still required before any real institutional deployment.
