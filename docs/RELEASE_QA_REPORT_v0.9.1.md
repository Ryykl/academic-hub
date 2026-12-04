# Release QA Report — Academic Hub v0.9.1

**Release:** Java Web Lab Workspace Hotfix  
**Preview port:** 8900  
**Base:** v0.9.0 Stabilization Release

## Result

All 18 automated test scripts in `tests/` completed with exit code 0. The targeted Java Web Lab hotfix regression suite passed 14/14 checks. Existing backend integration, role portal, LMS, Academic Management, navigation, and Motion Controller suites also passed. The full package verifier completed with `All package checks passed.`

The package verifier confirms local HTML asset references, JavaScript syntax, CSS parsing, RPS data counts, protected course-data source integrity, and package structure. The release does not add a database migration or destructive table operation.

## Targeted changes

- JWL header grid and duplicate header controls.
- Curriculum heading alignment.
- Single chapter search field and focus treatment.
- Recently Opened spacing and empty-search recovery.
- Lesson callout title contrast.

## Runtime smoke checks

The preview server served the updated `index.html` and `css/jwl-workspace-hotfix.css` with HTTP 200 on port 8900. Headless Chromium navigation was blocked by the environment administrator policy, so a rendered browser screenshot was not captured. Manual acceptance in the user's Microsoft Edge remains required.

## Data safety

No database schema migration, data rewrite, course content edit, or learning-progress storage change was introduced. Preserve the active database and `data/uploads/` when installing over a newer local dataset.
