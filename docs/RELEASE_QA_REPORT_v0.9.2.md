# Release QA — Academic Hub v0.9.2

## Scope

Curriculum Index theme compatibility only. This is a CSS-only corrective release based on v0.9.1.

## Root cause confirmed from source

`css/visual-polish-01.css` declared `.index-chapter:hover { background: #f0f4ef; }`. The chapter text inherited `--ed-ink`, which is near-white in Ember, Mint, and Forest themes. This produced the pale hovered row with near-white text visible in the supplied screenshot. Fixed light-theme colors also remained on index description/status/separator elements.

## Automated checks

- Curriculum index theme compatibility regression test.
- Existing JWL workspace hotfix regression test.
- Existing navigation, role, LMS, Academic Management, backend, AI, and motion tests.
- Package reference checks, CSS parsing, Python syntax, SQLite integrity, ZIP CRC, and SHA-256 manifest verification.

## Theme contrast spot-check (computed from release tokens)

The hovered chapter uses `--ed-surface-2` with `--ed-ink`. The secondary text uses an 80% `--ed-muted` / 20% `--ed-ink` sRGB blend (`--index-muted`). Approximate WCAG contrast ratios for normal text are:

| Theme | Chapter text on hover surface | Secondary text on hover surface |
|---|---:|---:|
| Light | 15.20:1 | 4.87:1 |
| Ember | 13.15:1 | 7.17:1 |
| Mint | 12.15:1 | 7.03:1 |
| Forest | 11.75:1 | 7.17:1 |

These are token-based calculations, not a screenshot measurement from the user's Edge session.

## Regression results

All 19 release test scripts completed successfully. Key assertion totals include:

| Area | Result |
|---|---:|
| Curriculum Index theme compatibility | 14/14 |
| JWL workspace hotfix | 14/14 |
| Role portal | 91/91 |
| Navigation preferences | 11/11 |
| Navigation UX | 22/22 |
| Navigation hover | 17/17 |
| Motion Controller | 26/26 |
| Backend integration | 44/44 |
| Academic Management | 34/34 |
| LMS | 34/34 |
| Hybrid AI | 8/8 |
| AI API | 9/9 |
| Build manifest | 148/148 SHA-256 entries |
| Package checks | PASS |

The bundled SQLite database SHA-256 was compared with v0.9.1 and is byte-identical. No schema or record migration was performed.

## Manual acceptance still required

The release must be opened in the user's Edge browser to confirm the appearance in Light, Ember, Mint, and Forest, plus pointer hover and keyboard focus. Automated checks cannot certify the user's exact browser rendering.

## Limitations

No chapter content was added. The 19 outline-only chapters remain outlines. The release does not make the Java Web Lab lesson collection a fully populated 21-chapter course.
