# Security & Data Boundaries v0.2

## Current prototype

- Login is a local demo-account simulation.
- Demo credentials are included for exploration and must not be reused elsewhere.
- Passwords and role state are stored in browser `localStorage`.
- Role-specific routes and page rendering are filtered in JavaScript.
- Shared academic data is stored in the same browser profile.
- There is no server-side authentication, database, SSO, cloud sync, or API authorization.

## Consequences

- Clearing browser storage resets the local prototype state.
- Another browser profile/device will not see the same changes.
- A user with developer tools can inspect and modify local state.
- Client-side guards do not protect sensitive data.
- Do not use real student personal information, real passwords, official grades, or official attendance.

## Production release requirements

1. Server-side password hashing (Argon2id or appropriately configured bcrypt/PBKDF2).
2. Secure session cookies, expiration, rotation, logout invalidation, and CSRF protection.
3. Server-side RBAC and object-level authorization for every read/write endpoint.
4. Database constraints for enrollments, course assignments, grades, submissions, and attendance.
5. Audit trail with actor, timestamp, action, entity, and before/after references.
6. File upload validation, storage isolation, malware scanning, and access-controlled download URLs.
7. Backup/restore, retention, monitoring, rate limiting, and secure deployment configuration.
8. Privacy review and institutional approval before real student data is used.
