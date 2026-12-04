# Server-Side Role Permission Matrix — v0.3.0

| Resource / Action | Learner | Lecturer | Administrator |
|---|---|---|---|
| Read public course catalog and semester metadata | Yes | Yes | Yes |
| Read own enrollment | Yes | — | Yes |
| Read assigned-course enrollments | — | Yes | Yes |
| Create/update own submission | Yes | No | No |
| Read own grades and attendance | Yes | — | Yes |
| Read submissions/grades/attendance in assigned courses | No | Yes | Yes |
| Read published materials for enrolled courses | Yes | — | Yes |
| Create/update/publish course materials | No | Assigned courses | No |
| Create/update/publish assignments and assessments | No | Assigned courses | No |
| Grade enrolled Learners | No | Assigned courses | No |
| Record attendance | No | Assigned courses | No |
| Create course announcements/events | No | Assigned courses or global announcement/event | No |
| Manage personal notes/bookmarks/history | Own data | Not in v0.3 | Not in standard admin workspace |
| Manage users and account status | No | No | Yes |
| Change user role | No | No | Yes, with last-admin/self-protection |
| Enroll Learners | No | No | Yes |
| Assign courses to Lecturers | No | No | Yes |
| Add course / edit course metadata | No | No | Yes |
| Change semester metadata | No | No | Yes |
| View server audit trail | No | No | Yes |
| Export/import backup | No | No | Yes |
| Reset demo academic data | No | No | Yes |

## Enforcement notes

- This matrix describes backend authorization, not only hidden frontend navigation.
- The authenticated account is derived from the server session cookie; user IDs supplied by the browser are not treated as identity proof.
- Learner writes must match the authenticated Learner ID and an active enrollment.
- Lecturer writes must match a current course assignment and enrolled Learner where applicable.
- Administrator user, enrollment, course, and semester operations are separately validated by the API.
- Audit records are server-generated. Client-supplied audit arrays are never accepted as authoritative.
