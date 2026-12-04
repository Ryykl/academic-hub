# Role and Permission Matrix — v0.4.0

| Capability | Learner | Lecturer | Administrator |
|---|---:|---:|---:|
| Read open course offerings | Own portal | Assigned offerings | All |
| Submit / cancel own pending KRS | Yes | No | No |
| Approve / reject KRS | No | No | Yes |
| Create academic term | No | No | Yes |
| Create / publish offering | No | No | Yes |
| Manage rooms and class schedules | No | No | Yes |
| Read own approved timetable | Yes | Own teaching schedule | All schedules |
| Create assessment components | No | Assigned offering | No |
| Enter scores and feedback | No | Enrolled learners in assigned offering | No |
| Publish final grades | No | Assigned offering | No |
| Reopen published grade for correction | No | No | Yes |
| Read own KHS / transcript | Yes | No | Administrative overview |
| Assign Dosen Wali | No | No | Yes |
| Read assigned advisees | No | Only assigned advisees | All assignments |
| Configure grade scale | No | No | Yes |

## Server-side enforcement

The API validates the session, account status, role, course assignment, offering ownership, learner enrollment, and target record ownership. Client-side navigation is only a usability layer. Learner responses contain only the authenticated Learner's KRS, approved enrollments, published grades, timetable, and advisor link. Lecturer responses are limited to assigned offerings plus explicitly assigned advisees. Administrator-only policy changes are blocked from Learner and Lecturer sessions.

## Dosen Wali

Dosen Wali is an additional responsibility assigned to a Lecturer account through `advisor_assignments`; it is not a fourth authentication role. A Lecturer sees only the Learners assigned to that Lecturer for the specified term.
