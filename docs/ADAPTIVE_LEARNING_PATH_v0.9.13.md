# Adaptive Learning Path — Academic Hub v0.9.13

## Design principle

Learning Path length follows concept breadth, prerequisite dependencies, abstraction level, and practice requirements. Nine core components remain required, but Materi Dosen and Pelengkap RPS can be divided into multiple focused steps. The number of steps is not a target by itself.

## Path profile

Modules 09–21 store the adaptive path profile; Modules 01–08 remain on their previous baseline and keep their original level labels/content. For profiled modules, the data stores:
- `level`: learner-facing difficulty label.
- `complexityScore`: relative scale from 1 (introductory) to 4 (advanced).
- `pathRationale`: short explanation for the path length and depth.
- `estimatedMinutes`: sum of the durations authored for the module.
- `learningPathMode`: `adaptive-structured`.
- Each step has a stable `id`; original steps also retain `legacyIndex`.

## Module matrix

| Module | Level | Complexity | Steps | Estimated time |
|---|---|---:|---:|---:|
| 01 Konsep Dasar Web | Baseline retained | — | 6 | — |
| 02 Pengenalan HTML | Baseline retained | — | 6 | — |
| 03 Pengenalan PHP | Baseline retained | — | 12 | — |
| 04 Operator | Baseline retained | — | 10 | — |
| 05 Form dan HTTP Server | Baseline retained | — | 10 | — |
| 06 Percabangan | Baseline retained | — | 10 | — |
| 07 Struktur Dasar Perulangan | Baseline retained | — | 10 | — |
| 08 JavaScript Dasar dan Pembuatan File | Baseline retained | — | 9 | — |
| 09 CSS dan Dasar Styling | Dasar–Menengah | 2 | 11 | 62 min |
| 10 Responsive Design | Menengah | 2 | 11 | 65 min |
| 11 JavaScript dan Browser Navigator | Dasar | 1 | 10 | 53 min |
| 12 JavaScript: Tipe Data dan Variabel | Dasar | 1 | 10 | 55 min |
| 13 JavaScript: Objek Input Data | Menengah | 2 | 11 | 59 min |
| 14 JavaScript: Objek Lanjutan | Menengah | 2 | 11 | 58 min |
| 15 JavaScript: Array, Date, dan Math | Menengah–Lanjutan | 3 | 13 | 74 min |
| 16 JavaScript: String, Document, dan Window | Menengah–Lanjutan | 3 | 12 | 66 min |
| 17 Event dalam JavaScript | Menengah | 2 | 12 | 64 min |
| 18 Event Submit dan Pengiriman Data | Menengah–Lanjutan | 3 | 12 | 64 min |
| 19 Marquee dan Frame | Dasar–Menengah | 2 | 9 | 48 min |
| 20 Java Web, MVC, Spring, dan Tomcat | Lanjutan | 4 | 16 | 93 min |
| 21 CRUD pada Java Web | Lanjutan | 4 | 16 | 95 min |

## What was expanded in Modules 09–21

- Module 09 separates selector/declaration and box model.
- Module 10 separates viewport/structure from breakpoints/media queries.
- Module 11 adds a focused step for functions, arguments, and return values from PPT 11.
- Module 12 separates operator groups from variable/type concepts.
- Module 13 separates text/radio from textarea/select.
- Module 14 separates checkbox handling from the ambiguous RPS phrase “object data”; Date is not silently treated as its definition.
- Module 15 separates Array declaration/index, traversal, Date methods, and Math methods.
- Module 16 separates String, Document, and Window.
- Module 17 separates click, focus/blur/change, and load/hover event groups.
- Module 18 separates submit flow, input validation, and table output.
- Module 19 retains nine steps because the source scope is narrower; legacy marquee/frame and modern alternatives are kept distinct.
- Module 20 separates web components/container, web application structure, MVC roles/flow, framework/Spring, development environment, and WAR/web.xml.
- Module 21 separates Servlet API, lifecycle, ServletContext/ServletConfig, page-centric and servlet-centric architecture, HttpServletRequest, and HttpServletResponse.

## Dashboard semantics

- Curriculum module count comes from `window.JWL_COURSE_DATA.length`.
- Lecturer-uploaded materials remain counted from published LMS `state.materials`.
- These are different content sources and are displayed separately.

## Progress migration

Modules 09–21 use stable `chapterId:stepId` keys. Original steps in those modules carry `legacyIndex`, allowing old v0.9.12 numeric completion keys, last-active pointers, and chapter-last-step pointers to map to the same lessons after inserted deep dives. Modules 01–08 retain their original numeric keys because their order/content is unchanged. The backend accepts both legacy numeric and stable step-ID keys.

## Source and runtime boundaries

All new source-derived concepts cite the RPS/PPT slide ranges in `sourceSlides`. Reconstructed code and additions are marked in `sourceStatus`/`note`. Java/JSP/Servlet source workspaces remain external-runtime workspaces for NetBeans/JDK/Tomcat; they are not represented as browser-executable code.
