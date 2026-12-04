# UI Copy Audit — Academic Hub v0.9.5

## Audit purpose

This audit distinguishes literal placeholders from decorative editorial copy, sample values, accurate empty states, and incomplete learning content. It is not a blanket instruction to remove all English text. Product labels and established technical terms may remain English if they are used consistently.

## Executive summary

A search of the main user-facing source found no classic `Lorem ipsum` filler. The most noticeable copy issue is instead a large amount of generic English editorial text on the Learner and Lecturer dashboards. There are also several sample/default values and a few statements that described data persistence or access control inaccurately.

v0.9.5 fixes the clear duplication and factual inaccuracies. The larger editorial copy is documented below and intentionally left unchanged pending a visual/copy direction decision.

---

## A. Corrected in v0.9.5

| Location | Previous text / issue | Action |
|---|---|---|
| `js/role-portal.js`, create-user success alert | `Akun berhasil dibuat. Akun berhasil dibuat.` | Removed the duplicated sentence. |
| `js/role-portal.js`, Administrator dashboard | `Perubahan data pada preview ini disimpan di browser lokal.` | Clarified that changes are stored in the local SQLite database through the application server. |
| `js/role-portal.js`, Learning History | Said that history was recorded only in the current browser. | Changed to say that history is recorded on the user's account. |
| `js/role-portal.js`, Learner Analytics | Described all activity as browser-only and not synced. | Clarified that the summary is application activity and is not connected to the campus academic system. |
| `js/role-portal.js`, Roles & Permissions | Suggested the role checks existed only in the preview UI and not in the local backend. | Clarified that the local backend checks protected endpoints; the matrix is a summary, not a configurable permission editor. |
| `js/academic-hub.js`, Materials | Said personal links were stored only in the browser. | Clarified that links are account notes and source files remain at their original locations. |
| `js/academic-hub.js`, personal task/grade labels | `tersimpan lokal` | Changed to `tersimpan pada akun`. |
| `js/academic-hub.js`, course workspace and headings | Internal implementation phrasing such as `engine asli`, mixed technical labels, and informal `lo` in formal sections. | Replaced with learner-facing actions and consistent `Anda` wording.
| `index.html` and `js/app.js` | Progress notice implied browser-only storage. | Changed to the accurate device-storage statement. |
| `js/academic-hub.js`, dashboard | Hard-coded `Semester III`, `Sistem Informasi`, and seven-course wording. | Semester/program now come from application data; fixed seven-course wording removed. |
| `js/role-portal.js`, editorial hero visual | Hard-coded year `2026`. | Uses the current year. |
| `js/role-portal.js`, hero fallbacks | English fallback text such as `Your learning space`, `No active course yet`, and `No upcoming item`. | Replaced with Indonesian fallback text. |
| `js/role-portal.js`, AI visual card | `Local AI learning companion` implied the local model was always available. | Clarified that AI Tutor requires Ollama to be active. |
| `js/role-portal.js`, restricted access empty state | `Role restriction active` | Localized to `Pembatasan akses aktif`. |
| `js/role-portal.js`, login hero | Claimed course, semester, assessment, and academic activity were already connected in one platform. | Reworded to describe one application with three role portals without overstating cross-module integration. |
| `js/role-portal.js`, Administrator dashboard | Generic English headline and shortcut labels. | Replaced the most visible generic headline and shortcut actions with Indonesian labels.
| `intelligence.html` | `Program Study Analytics` | Corrected to `Analitik Program Studi`. |
| `js/role-portal.js`, dashboard visual | English progress labels, generic `COURSE`/`ACADEMIC` fallbacks, and fixed year. | Localized the progress labels/fallbacks and made the year dynamic. |
| `js/academic-hub.js`, materials page | `Tujuh RPS semester III` was fixed to the seed semester. | Changed to the neutral `Dokumen RPS sumber` heading.
| `index.html` navigation preferences | English utility labels in an otherwise Indonesian interface. | Localized the visible labels. |

## B. Decorative editorial copy — candidates for simplification

These are not literal dummy placeholders. They are branding/motivational phrases. They do not add much operational information and appear repeatedly, so they are the strongest candidates if the goal is a cleaner, less wordy interface.

### Learner dashboard — `js/role-portal.js`, approximately lines 752–790

| Current text | Assessment | Suggested direction |
|---|---|---|
| `Make room for what's next.` | Generic hero slogan. | Replace with `Ringkasan kegiatan belajar` or remove the slogan. |
| `A clearer view of your courses, learning rhythm, and academic progress...` | Broad marketing description; much of the same information appears in the cards below. | `Lihat mata kuliah, agenda RPS, progres, dan aktivitas terbaru.` |
| `LEARN WITH INTENTION / BUILD YOUR RHYTHM / MAKE PROGRESS VISIBLE / STAY CURIOUS` | Decorative ticker; repeated twice and does not explain a feature. | Remove, or replace with concise module labels. |
| `Your semester, in perspective.` | Editorial section title. | `Ringkasan semester`. |
| `A simple overview of the things that matter. Less noise, more clarity on what comes next.` | Filler explanation of the dashboard itself. | Remove or reduce to one short sentence. |
| `One semester. Many ways forward.` | Generic slogan. | `Mata kuliah Anda`. |
| `Pick up where you left off, explore a subject...` | Repeats the actions already available on each course card. | `Pilih mata kuliah untuk melanjutkan pembelajaran.` |
| `Progress isn't a race. It's a rhythm.` | Motivational copy unrelated to a specific control. | Remove or keep as brand voice only if desired. |
| `A little structure. A lot more clarity.` | Generic slogan. | `Agenda dan fokus belajar`. |
| `Make one thing move.` | Vague action prompt. | `Fokus hari ini`. |
| `Learning has many dimensions.` / `From your classroom.` | Editorial transitions, not functional labels. | Replace with `Jelajahi fitur` and `Aktivitas terbaru`. |

### Lecturer dashboard — `js/role-portal.js`, approximately lines 901–935

| Current text | Assessment | Suggested direction |
|---|---|---|
| `Make room for what's next.` | Same generic hero slogan as Learner. | `Ringkasan aktivitas pengajaran`. |
| `A clearer view of your courses, classroom activity, and teaching progress...` | Broad marketing description. | `Pantau kelas, materi terbit, submission, dan penilaian.` |
| `GUIDE WITH INTENTION / MAKE LEARNING VISIBLE / SUPPORT EVERY STEP / GROW TOGETHER` | Decorative ticker, duplicated. | Remove or replace with module labels. |
| `Your teaching, in perspective.` | Editorial section title. | `Ringkasan pengajaran`. |
| `Courses you guide.` | Decorative title. | `Mata kuliah yang diampu`. |
| `Good teaching. Clear momentum.` | Motivational slogan. | Remove. |
| `Make one thing move.` | Vague prompt. | `Perlu ditinjau`. |
| `A little structure. A lot more clarity.` | Repeated generic slogan. | `Agenda pengajaran`. |
| `Teaching has many dimensions.` | Generic transition. | `Aktivitas pengajaran`. |

### Login and Academic Intelligence pages

- `Shared academic workspace`, `WORKSPACE PREVIEW`, `Evidence-led academic insight`, `Local-first academic workspace`, and `System control center` are branding/marketing labels, not placeholder data.
- `Satu ruang akademik. Tiga portal kerja.` is a concise positioning statement and can remain if the product wants a branded login page.
- `Academic Intelligence` contains real analytics, outcome mapping, deterministic reasoning, and an Ollama-dependent AI Tutor. Its technical headings are meaningful, but the mix of Indonesian and English should eventually follow one language policy.

A separate tone issue remains in parts of the product: the interface alternates between formal `Anda`, conversational `lo`, and English product labels. v0.9.5 corrects the most obvious `lo` wording in the Academic Hub course and agenda headings, but a complete language glossary should be a separate approved copy pass.

## C. Sample/default content that should be clearly marked

These values are not lorem ipsum, but they can be mistaken for real records if a user creates data without noticing that they are examples.

1. **Academic Intelligence — Functional Dependency Lab** (`intelligence.html`): prefilled sample attributes (`NIM`, `Nama_Mahasiswa`, `Kode_MK`, etc.) and sample dependencies. Recommendation: label them as `Contoh relasi` and provide an explicit `Muat contoh` action, or start with empty fields.
2. **Academic Management — Create Academic Term** (`js/academic-management.js`): prefilled `Semester IV · Sistem Informasi`, `2026/2027`, `IV`, and `Sistem Informasi`. Recommendation: use placeholders or a clearly marked template rather than silently pre-populating a real form.
3. **Academic Management — Course Offering** (`js/academic-management.js`): default section `A`. Recommendation: mark as an example or leave blank.
4. **Demo accounts** (`Mahasiswa Demo`, `Dosen Demo`, and `admin@academichub.local`): these are intentional demonstration accounts, not accidental dummy copy. Keep them clearly labeled as demo accounts.

## D. Data-like visual placeholders (not text, but worth knowing)

- `js/role-portal.js` uses fixed bar heights `[34,58,43,83,66,100,74]` in the hero visual.
- Learner and Lecturer course cards use fixed bar heights `[28,55,75,45,95]`.

These bars are decorative and are not calculated from learning activity. If they resemble actual analytics, they should either be removed, made visibly ornamental, or replaced with data-derived values. They are not real progress metrics.

- The `First Steps` achievement in `js/role-portal.js` is currently marked earned unconditionally (`true`). This is a placeholder rule, not an activity-derived achievement. It should be tied to a real first-visit/learning event or clearly labeled as an introductory badge.

## E. Incomplete learning content — do not call it dummy text

`js/course-data.js` contains 21 Java Web Lab chapters. The source currently has:

- 2 chapters with complete lesson steps;
- 12 lesson steps total;
- 19 chapters marked as outlines/`Kerangka`.

The chapter titles and outlines are course structure, not random dummy text. They should remain clearly labeled as outlines until actual lesson content is authored. Do not silently mark those chapters as fully available.

## F. Empty states and form examples that should remain

These are useful interface guidance, not dummy filler:

- `Belum ada materi yang dipublikasikan`;
- `Belum ada tugas aktif`;
- `Belum ada agenda bertanggal`;
- `Belum ada mata kuliah ditugaskan`;
- input examples such as `Contoh: UTS Jaringan Komputer`, `R.201`, or `https://...`.

They explain what is missing or what the user should enter. Removing them would make the interface less clear.

## Recommended next copy decision

The biggest improvement would come from a focused copy pass on the Learner and Lecturer dashboards: retain the existing layout and data cards, remove repeated motivational paragraphs/tickers, and use concise Indonesian labels that describe the action or information in each section. No course/RPS source text should be rewritten as part of that UI-copy pass.
