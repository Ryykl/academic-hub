# Release QA Report — Academic Hub v0.9.4

**Release:** Workspace Sidebar Ownership & Toggle State Fix  
**Base:** v0.9.3 Learner Workspace Responsive & Resume Fix  
**Preview port:** 8903  
**Database:** Restored byte-identical to v0.9.3 package baseline; no migration.

## Automated verification

| Suite | Result |
|---|---:|
| Workspace Sidebar Ownership | 14/14 |
| Role Portal | 91/91 |
| LMS Workflow | 34/34 |
| Academic Management | 34/34 |
| Motion Controller | 26/26 |
| Navigation UX | 22/22 |
| Sidebar Accordion | 15/15 |
| Navigation Hover | 17/17 |
| Curriculum Index Theme | 14/14 |
| Learner Workspace | 13/13 |
| Focus Ring Cleanup | 5/5 |
| JWL Workspace Hotfix | 14/14 |
| Navigation Preferences | 11 assertions |
| Backend Integration | 44/44 |

All JavaScript regression scripts and Python verification scripts passed in the build environment. The package verification checks local references, JavaScript syntax, CSS parsing, protected source assets, RPS data totals, launcher configuration, and SHA-256 manifest.

## Runtime checks

- Local HTTP server returned the application entry page successfully.
- The environment's Chromium browser navigation was blocked with `ERR_BLOCKED_BY_ADMINISTRATOR`, so a full browser-based visual acceptance test could not be completed here.
- Manual Edge acceptance on the user's device remains required for repeated compact/expanded toggles and route transitions.

## Manual acceptance target

The JWL sidebar must remain branded `Java Web Lab` in expanded mode and `JWL` in compact mode. Repeated toggles must not change the active workspace, rewrite the Academic Hub header state, or switch to Academic Hub navigation preferences. Returning to Academic Hub must restore its independent saved mode.

## Build boundary

No destructive database operation, database migration, content update, learning-progress reset, or permission change was introduced.
