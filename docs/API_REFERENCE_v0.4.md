# Academic Management REST API — v0.4.0

All endpoints are same-origin under `/api/academic`. Authenticated write requests require the v0.3 HttpOnly session and `X-CSRF-Token`. Server-side authorization is mandatory.

## Read

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/api/academic/overview` | Authenticated | Returns role-filtered academic terms, offerings, KRS, rooms, schedules, advisor links, grade scales, gradebook data, and published grades. |

## Administrator writes

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/academic/terms` | Create academic term. |
| PUT | `/api/academic/terms/{termId}` | Update term status, KRS open/closed, max SKS, or date metadata. |
| POST | `/api/academic/offerings` | Create a course offering / section. |
| PUT | `/api/academic/offerings/{offeringId}` | Update Lecturer, section, capacity, or offering status. |
| POST | `/api/academic/rooms` | Create room. |
| PUT | `/api/academic/rooms/{roomId}` | Update room metadata/status. |
| POST | `/api/academic/schedules` | Create class schedule; validates room and Lecturer conflict. |
| DELETE | `/api/academic/schedules/{scheduleId}` | Delete schedule. |
| POST | `/api/academic/registrations/{requestId}/decision` | Approve or reject KRS request. |
| POST | `/api/academic/advisors` | Assign Lecturer as Dosen Wali for a Learner and term. |
| DELETE | `/api/academic/advisors/{assignmentId}` | Remove advisor assignment. |
| POST | `/api/academic/grade-scales` | Add institution-configured grade scale row. |
| DELETE | `/api/academic/grade-scales/{scaleId}` | Delete grade scale row. |
| POST | `/api/academic/final-grades/{finalGradeId}/reopen` | Reopen a published grade for controlled correction. |

## Learner writes

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/academic/registrations` | Submit KRS request for an open offering. |
| POST | `/api/academic/registrations/{requestId}/cancel` | Cancel own pending request. |

## Lecturer writes

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/academic/grade-components` | Create assessment component for an assigned offering. |
| POST | `/api/academic/grade-entries` | Create/update score and feedback for an enrolled Learner. |
| POST | `/api/academic/finalize-grades` | Calculate and publish final grades when component weights total 100% and required entries/grade scale exist. |
| DELETE | `/api/academic/grade-components/{componentId}` | Delete an unpublished component in an assigned offering. |

## Validation and error behavior

- `400`: invalid input, policy gap, or academic validation failure.
- `403`: unauthenticated or role/data-scope violation.
- `409`: database uniqueness or relational conflict.
- Class schedules validate day/time/date range, room overlap, and Lecturer overlap.
- KRS approval rechecks duplicate course, room/offering capacity, optional max SKS, and learner schedule conflict.
- Grade publication requires exactly 100% total component weight and a grade scale row matching the calculated score.
- The API does not assume prerequisites, max SKS, grade thresholds, or grade points.
