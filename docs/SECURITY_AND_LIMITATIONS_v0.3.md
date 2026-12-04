# Security & Limitations — v0.3.0

## Implemented safeguards

- Server binds to `127.0.0.1` only.
- API has no permissive CORS configuration.
- Same-origin checks are applied to write requests.
- Session tokens are random and only their SHA-256 hashes are stored in SQLite.
- Session cookie is HttpOnly and SameSite=Strict; eight-hour expiry.
- Authenticated writes require a CSRF token.
- Passwords are stored as PBKDF2-HMAC-SHA256 hashes with 310,000 iterations and random salts.
- Password comparisons use constant-time comparison.
- Login throttling applies after six failed attempts for an email.
- Role, enrollment, ownership, and Lecturer course assignment are checked server-side.
- SQLite foreign keys are enabled.
- API responses are marked no-store.
- Security headers include nosniff, frame restriction, and a restrictive permissions policy.
- The private `data/` folder and database file extensions are blocked from static file serving.
- SQL values are parameterized.
- Server-side audit events are attributed to the authenticated user.
- JSON backups exclude password hashes.

## Important limitations

This is a local development/personal-use milestone, not a production campus information system.

- HTTP is used on loopback. Do not expose the server to a LAN or the public internet.
- There is no HTTPS termination, reverse proxy, production WSGI/ASGI deployment, central secrets management, or external monitoring.
- SQLite is appropriate for this local build; a multi-user campus deployment should use PostgreSQL or another managed relational database and a hardened deployment architecture.
- There is self-service password change, but no administrator password reset, campus SSO, MFA, email verification, or automated account recovery.
- The default demo passwords are public test credentials and must never be used for real users.
- No managed file upload, malware scanning, file-type inspection, or object storage is implemented. Learning materials currently use URL references.
- Portable JSON backups exclude password hashes. Restored accounts missing from the target database receive a temporary password shown once during import.
- The frontend retains small browser caches for rendering and Java Web lesson state; the backend database is authoritative for authenticated Learner progress and academic activity. Never treat localStorage as an authorization boundary.
- Full browser acceptance still needs to be performed on the owner's Windows computer.

## Before any production use

1. Move to PostgreSQL or an appropriately managed relational database.
2. Deploy behind HTTPS with secure cookies and trusted-origin configuration.
3. Use a hardened application server and process manager.
4. Add MFA/SSO and password-reset lifecycle.
5. Add explicit account lifecycle, privacy, retention, and data-export policies.
6. Add file upload validation, malware scanning, and managed storage.
7. Add automated migrations, scheduled backups, restore drills, monitoring, and incident response.
8. Perform independent security review and accessibility review.
9. Validate all RPS/CPMK/CPL mappings with the academic owner before using grade or learning-outcome analytics officially.
