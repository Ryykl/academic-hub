# Academic Hub v0.5.0 — Verification Report

**Build date:** 25 November 2026  
**Scope:** Additive Advanced LMS release on top of v0.4.0 Academic Management and protected Java Web Lab assets.

## Automated verification results

| Test suite | Result |
|---|---:|
| Original Java Web integration static checks | 22/22 PASS |
| Multi-role portal checks | 55/55 PASS |
| v0.3 backend regression checks | 44/44 PASS |
| v0.4 Academic Management regression checks | 34/34 PASS |
| v0.5 LMS end-to-end workflow checks | 34/34 PASS |
| Package/static/source-preservation checks | 92/92 PASS |

## LMS workflow coverage

- Backend starts on an isolated SQLite database and reports v0.5.0 health.
- Guest cannot read LMS overview.
- Lecturer publishes material and assignment for an assigned course.
- File upload enforces allowlisted PDF format and attaches the file to material.
- Question Bank stores single-choice and short-answer questions.
- Lecturer publishes a quiz from the Question Bank.
- Learner receives published material and assignments, without answer keys.
- Learner starts and resumes an active timed quiz attempt.
- Objective quiz questions are auto-graded; short answers enter `needs_review`.
- Learner submits an assignment with a private submission attachment.
- Another Learner cannot download the private submission attachment.
- Lecturer without an active course assignment receives no course content.
- Lecturer grades assignment submission and short-answer quiz answer.
- Discussion thread, reply, lock, and learner reply denial are verified.
- Learner receives activity notifications and can access graded results.
- Learner cannot create Lecturer-managed material.
- Administrator overview and LMS backup include records and file bytes.
- Portable LMS backup restores into a clean v0.5 database, including file bytes.
- LMS data persists after backend restart.
- SQLite `PRAGMA integrity_check` returns `ok`.

## v0.4 to v0.5 database migration

A separate migration smoke test used the original v0.4.0 package to initialize a v0.4 SQLite database, then opened the same database using the v0.5.0 server. Existing Administrator authentication remained valid; the Academic Management overview still exposed all seven courses; the new LMS overview exposed the seven enrolled/assigned courses with an empty initial content set. Result: **PASS**. Migration is additive; existing v0.4 tables and records are not destructively rebuilt.

## Baseline preservation

- Original V21 opening asset: byte-identical.
- Original `css/app.css`: byte-identical.
- Original `css/visual-polish-01.css`: byte-identical.
- Original `js/course-data.js`: byte-identical.
- Seven supplied RPS PDFs remain included.
- Seven RPS courses, 19 SKS, and 99 meeting rows remain intact.

## Browser acceptance

Static, API, database, and workflow tests passed. Automated Chromium browser navigation is not claimed in this release because the available automated browser runtime has previously returned an administrator navigation block. Owner-side visual acceptance in Microsoft Edge remains required for each role, particularly file selection/download, quiz timer, mobile layout, and discussion navigation.

## Release boundary

This is a local single-machine development/personal-use build. It is not a production campus deployment. File malware scanning, HTTPS, institutional SSO, email/push notifications, proctoring, and automatic transfer of LMS marks into official KHS are not included.
