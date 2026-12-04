# Release QA Report — Academic Hub v0.9.12

**Release:** Full 21-Module Curriculum + Multi-File Playground v1.1  
**Base:** Academic Hub v0.9.11  
**Preview port:** 8903  
**Database migration:** None

## 1. Curriculum integrity

| Item | Result |
|---|---:|
| Chapter identities | 21/21 |
| Modules 01–02 | Preserved |
| Modules 03–07 | Preserved exactly from v0.9.11 |
| Module 08 | 9 Learning Steps |
| Modules 09–21 | 13 × 9 Learning Steps |
| Total active Learning Steps | 190 |
| Source snippets | 47 |
| Original Java Web PPT files embedded | 21 |
| Multi-File practice blocks | 40 |
| Java/JSP external source workspaces | 4 |

Modules 03–07 were restored from the v0.9.11 course data, not rebuilt from the v0.9.7 outline baseline. Their course-data chapter objects compare exactly equal to the v0.9.11 source. All five chapters retain the reviewed PHP snippets, inline Playground, and source metadata.

## 2. Runtime boundaries

- PHP modules 03–07 retain the existing local PHP CLI runner and XAMPP path detection.
- HTML/CSS/JavaScript use the sandboxed browser preview and reusable Multi-File Playground.
- Java/JSP/Servlet in Modules 20–21 use an editable source workspace with autosave and copy-active-file. They are not executed in the browser; run them in NetBeans with a compatible JDK and Tomcat.
- Java examples use `javax.servlet` for Java EE/Tomcat 8–9. Tomcat 10+ requires migration to `jakarta.servlet`.

## 3. Automated checks

| Check | Result |
|---|---|
| JavaScript syntax | 37/37 files passed `node --check` |
| CSS parse | 16/16 stylesheets passed |
| Full curriculum integration | 69/69 assertions passed |
| Inline source/Playground coverage | 129/129 assertions passed |
| Multi-File Playground | All static assertions passed |
| PHP Playground UI | 16/16 assertions passed |
| PHP runtime behavior | Passed: CLI, GET/POST simulation, syntax errors, process restrictions, time/output limits |
| PHP Playground API | Passed: auth, CSRF, learner-role restriction, execution |
| Navigation preferences | 11 assertions passed |
| Role portal checks | 93/93 assertions passed |
| Release consolidation | 12/12 assertions passed |
| JWL workspace hotfix | 14/14 assertions passed |
| Theme compatibility | 14/14 assertions passed |
| Package verification (`verify-package.py`) | Passed |

## 4. Tests not completed in this build environment

The standalone backend, LMS, and Academic Management test servers did not complete their startup checks within the isolated build environment. The PHP Playground API integration test did start the backend and passed. No backend, LMS, Academic Management, or database source files were changed for this curriculum integration.

Visual acceptance in a real Windows browser and execution of Java/JSP examples in the user's NetBeans/Tomcat installation remain local verification steps.

## 5. Data and compatibility

- `data/` files are byte-identical to the v0.9.11 source package.
- No SQLite schema migration or destructive database operation was added.
- Port remains 8903.
- Existing v0.9.11 files are not overwritten; update into a new folder and restore the user's existing `data` folder.

## 6. Source audit

All 21 original PPTs and the Java Web RPS are embedded. Mismatched source files are retained and mapped to relevant modules as supplementary content. See:
- `docs/SOURCE_MAPPING_M01_21.md`
- `docs/SOURCE_AUDIT_M09_21.md`
