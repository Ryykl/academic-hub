# REST API Reference — v0.3.0

Base URL: `http://127.0.0.1:8890`

All request/response bodies use JSON unless otherwise stated. Authenticated write requests require the session cookie and `X-CSRF-Token` header returned by `/api/bootstrap` or `/api/auth/login`. Requests are same-origin; external origins are rejected.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/api/health` | Public | API health and database status |
| GET | `/api/bootstrap` | Public / session | Return role-filtered state, user, CSRF token, Java Web progress, and Learner checklist |
| POST | `/api/auth/login` | Public | Authenticate and create session |
| POST | `/api/auth/logout` | Authenticated | Delete current session |
| POST | `/api/auth/change-password` | Authenticated | Verify current password and set a new password |
| PUT | `/api/state` | Authenticated | Synchronize role-authorized academic records |
| PUT | `/api/learning-progress` | Learner | Persist Java Web Lab progress |
| PUT | `/api/learner-space` | Learner | Persist private academic checklist and personal workspace |
| POST | `/api/audit` | Authenticated | Write server-attributed audit event |
| POST | `/api/admin/users` | Administrator | Create user with server-side password hashing |
| PATCH | `/api/admin/users/{id}` | Administrator | Update user role/status |
| DELETE | `/api/admin/users/{id}` | Administrator | Delete user and cascade related records |
| GET | `/api/admin/backup` | Administrator | Export portable JSON backup (no password hashes) |
| POST | `/api/admin/import` | Administrator | Import v0.2 legacy or v0.3 JSON backup |
| POST | `/api/admin/reset-demo` | Administrator | Reset academic demo data while retaining user accounts |

## Login example

Request:

```json
{
  "email": "learner@academichub.local",
  "password": "learner123"
}
```

Response contains `authenticated`, `user`, `state`, `csrf`, `learningProgress`, and `learnerSpace`. The session token is set as an HttpOnly cookie; it is not returned in JSON.

## State synchronization example

The frontend sends a role-filtered `state` object to `PUT /api/state`. The backend determines the caller from the session, compares the submitted records against that session's snapshot, validates changed records, and persists only the collections permitted for that role. Client-supplied `users` and `audit` fields are ignored.

## Error semantics

| HTTP | Meaning |
|---|---|
| 400 | Invalid payload or validation failure |
| 401 | Session missing/expired (where applicable) |
| 403 | Role, ownership, course assignment, origin, or CSRF check failed |
| 404 | Unknown endpoint or protected database path |
| 409 | Conflicting concurrent edit or relational uniqueness conflict |
| 500 | Unexpected server error |

## Deliberate exclusions

There is no public account-registration endpoint, password-reset endpoint, campus SSO endpoint, arbitrary file-upload endpoint, or public cross-origin API in this milestone.
