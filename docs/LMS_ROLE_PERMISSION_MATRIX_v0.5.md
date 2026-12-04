# LMS Role & Permission Matrix — v0.5.0

| Capability | Learner | Lecturer | Administrator |
|---|---:|---:|---:|
| Read own enrolled course classroom | Yes | Assigned courses | All courses |
| Read published course materials | Enrolled courses | Assigned courses | All |
| Create / edit / publish materials | No | Own assigned courses | All |
| Upload course files | Enrolled / assigned courses | Assigned courses | All |
| Read course-level files | Enrolled courses | Assigned courses | All |
| Read private submission attachment | Own submission only | Assigned course submissions | All |
| Create / publish assignments | No | Own assigned courses | All |
| Submit own assignment | Yes | No | No |
| Read submissions | Own only | Assigned courses | All |
| Grade submission / feedback | No | Own assigned course tasks | All |
| Create / manage question bank | No | Own assigned courses | All |
| Read answer keys | No | Own questions / quizzes | All |
| Create / publish quiz | No | Own assigned courses | All |
| Start / resume / submit quiz attempt | Own attempt | No | No |
| Auto-grade objective items | Server | Read results | Read results |
| Manually grade short answers | No | Own quiz attempts | All |
| Start discussion / reply | Enrolled courses | Assigned courses | All |
| Pin / lock discussion | No | Assigned courses | All |
| Read own notifications | Yes | Yes | Yes |
| Read LMS overview across all courses | No | No | Yes |
| Delete unreferenced repository files | No | No | Yes |

## Server-side enforcement

The browser menu is only a usability layer. Every LMS API call validates the authenticated session and relevant role/course relationship. Learner content is restricted to active legacy or term-specific enrollment. Lecturer content is restricted to explicit teaching assignments or assigned course offerings. Submission file downloads are limited to the uploader, assigned Lecturer, and Administrator. Learner API payloads omit question answer keys.
