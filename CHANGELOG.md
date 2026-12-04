# Changelog

## v0.9.16 P2.9 · Progres modul di dasbor dan perbaikan track progres

- `js/app.js` menambah `JWL_APP_API.getModuleProgress(courseId)`: jumlah bab, langkah selesai, total langkah, dan persen untuk satu mata kuliah. Hasilnya `null` bila akun tidak punya akses atau mata kuliah belum punya modul.
- `js/academic-hub.js` memakai progres itu pada kartu mata kuliah dan hero ruang mata kuliah (Statistik II, ADS, JK, OS, PBD2, PBO2). Java Web tetap memakai progres Learning Steps yang sudah ada.
- `js/role-portal.js` menampilkan "Modul belajar: x/y langkah" di beranda mahasiswa dan jumlah langkah modul di Analitik Belajar.
- Tautan langsung `#lesson=` kini menerima ID bab tiga digit, karena bab mata kuliah baru memakai blok ID di atas 99.
- Perbaikan tampilan: track progres pada `.rp-progress-track` dan dua pola serupa di `css/academic-hub.css` memakai `var(--ed-line)` alih-alih warna tetap, sehingga bar di Analitik Belajar tidak lagi tampak penuh pada 0% di tema gelap (ember, mint, forest).
- `tests/verify-stat2-modules.py` menambah `verify_dashboard_progress`.

## v0.9.16 P2.8 · Lima mata kuliah baru di pembaca belajar

- `js/app.js` memuat bab dari enam berkas data tambahan (Statistik II, ADS, JK, OS, PBD2, PBO2) dan hanya menampilkan bab milik mata kuliah yang dapat diakses akun. Pola akses, navigasi sebelumnya/berikutnya per mata kuliah, dan penilaian kuis di layar mengikuti Statistik II dari P2.5. Tautan langsung ke bab mata kuliah tanpa akses ditolak dengan aturan yang sama.
- Perbaikan dari P2.6 dan P2.7: nama grup ADS, PBD2, dan PBO2 sebelumnya tebakan dari singkatan. Kini mengikuti nama di `js/academic-data.js`: "Algoritma dan Struktur Data", "Perancangan Basis Data 2", dan "Pemrograman Berorientasi Obyek 2". Label sumber slide ikut berubah. `js/course-data-ads.js`, `js/course-data-pbd2.js`, dan `js/course-data-pbo2.js` dibuat ulang dengan konverter; JK, OS, dan Statistik II tidak berubah.
- `tests/verify-stat2-modules.py` kini memeriksa bahwa `app.js` memuat keenam global data dan bahwa nama grup tiap berkas data sama dengan nama mata kuliah di katalog dan di konverter (61 pemeriksaan).
- Belum termasuk: `js/academic-hub.js` dan `js/role-portal.js` masih menghitung progres dan ringkasan hanya untuk Java Web, dan pembaca belajar belum diuji di peramban dengan akun demo yang memiliki akses ke mata kuliah baru. Dua temuan UI yang disebut pada sesi sebelumnya belum dirinci dan tidak dikerjakan di sini.

## v0.9.16 P2.7 · Data ADS, JK, OS, PBD2, PBO2 untuk server dan halaman

- Lima berkas data baru dibuat dengan `tools/convert_lessons_to_modules.py --course <KODE> --output js/course-data-<kode>.js`: `js/course-data-ads.js` (8 bab, ID 111-121), `js/course-data-jk.js` (7 bab, ID 211-220), `js/course-data-os.js` (7 bab, ID 311-320), `js/course-data-pbd2.js` (7 bab, ID 408-414), dan `js/course-data-pbo2.js` (7 bab, ID 511-520). Hanya pertemuan yang punya berkas JSON di `sources/course_lessons` yang menjadi bab; pertemuan tanpa berkas tidak muncul.
- `learning_progress.py` membaca kelima berkas itu selain `course-data.js` dan `course-data-stat2.js`, sehingga server menerima dan memvalidasi progres langkah untuk 71 bab (21 Java Web, 14 Statistik II, 36 mata kuliah baru).
- `index.html` memuat kelima berkas data setelah data Statistik II dan sebelum `js/app.js`.
- Belum termasuk: `js/app.js` belum diubah, jadi pembaca belajar belum menampilkan bab lima mata kuliah ini di antarmuka.
- `tests/verify-stat2-modules.py` menambah pemeriksaan data lima mata kuliah baru (blok ID, courseId, ID langkah unik, kesamaan dengan keluaran konverter, akhir baris LF, validasi kunci progres di server, urutan tag script).

## v0.9.16 P2.6 · Konverter modul untuk semua mata kuliah

- `tools/convert_lessons_to_modules.py` memakai daftar `COURSES` (STAT2, ADS, JK, OS, PBD2, PBO2) dan opsi `--course`. Keluaran Statistik II tetap identik byte demi byte; nama global, label sumber slide, grup, dan nama berkas keluaran mengikuti mata kuliah.
- Blok ID bab: Java Web 1-21, STAT2 22-35 (basis 21 dipertahankan), lalu satu blok 100 ID per mata kuliah baru (ADS 101+, JK 201+, OS 301+, PBD2 401+, PBO2 501+) agar penambahan pertemuan tidak menggeser ID mata kuliah lain. Konverter menolak blok yang bertumpang tindih, `meetingNo` di luar kapasitas, dan `courseId` yang tidak cocok.
- `STEP_KEY` di `learning_progress.py` dan `knowledge_check.py` menerima ID bab 1-3 digit (sebelumnya 1-2 digit, maksimum 99). Belum ada data ADS/JK/OS/PBD2/PBO2 yang tersambung ke aplikasi.
- Uji baru di `tests/verify-stat2-modules.py`: registri konverter, tidak ada tumpang tindih ID, dan `STEP_KEY` 3 digit.

## v0.9.16 P2.5 · Modul Statistik II di pembaca belajar

- 14 bab Statistik II (ID 22–35, 82 langkah) tampil di pembaca belajar sebagai grup tersendiri, hanya untuk akun yang memiliki akses ke mata kuliah tersebut. Tautan langsung ke bab Statistik II ditolak bagi akun tanpa akses.
- Progres per langkah dan posisi baca bab Statistik II tersimpan di server. Server membaca `js/course-data-stat2.js` selain `js/course-data.js`.
- Progres, pencapaian, dan ringkasan Java Web hanya menghitung 21 bab Java Web. Navigasi sebelumnya dan berikutnya tidak berpindah antarmata kuliah.
- Kuis Statistik II dinilai di layar dan tidak masuk Knowledge Check tersimpan, yang tetap khusus Java Web. Server menolak percobaan Knowledge Check di luar bab Java Web.
- AI Tutor membuka dari bab Statistik II dengan cakupan mata kuliah Statistik II. Modul dan langkah hanya dikirim untuk Java Web.
- Konverter `tools/convert_lessons_to_modules.py` menambahkan `courseId` pada setiap bab dan selalu menulis akhir baris LF (sebelumnya CRLF bila dijalankan di Windows). Uji baru: `python tests/verify-stat2-modules.py`.

## v0.9.16 P2.4 · Halaman masuk dan ruang belajar

- Halaman masuk menempatkan formulir lebih dulu, menampilkan status saat masuk diproses, dan menyediakan akses akun demo per peran.
- Dasbor mahasiswa menampilkan tugas minggu ini di atas, diikuti daftar mata kuliah, progres, agenda, dan aktivitas. Ringkasan semester menggunakan data mata kuliah dan progres yang sudah tersedia.
- Navigasi memakai teks dan area klik lebih besar. Panel AI Tutor menampilkan **Cari sumber** saat Ollama belum tersedia, dengan penanda ketika permintaan sedang diproses atau gagal.

## v0.9.16 P2.3 · Jawaban langsung Tutor Ollama

- Permintaan ke model bawaan `academic-tutor` mengirim `think: false` melalui API Ollama agar model dapat langsung menghasilkan jawaban akhir.
- Benchmark langsung menampilkan kasus yang sedang diuji. Laporan mencatat jumlah token, alasan berhenti, atau kode kegagalan panggilan model jika jawaban akhir belum tersedia.

## v0.9.16 P2.2 · Rujukan langsung Tutor Java Web

- Permintaan daftar sumber modul Java Web menampilkan satu rujukan langsung per PPT atau RPS yang dipetakan dan satu rujukan Learning Steps. Cuplikan dokumen mengikuti nomor slide atau halaman yang dicantumkan pada modul.
- Nama modul yang diketik pada permintaan daftar sumber berlaku untuk satu pertanyaan. Dalam percakapan dengan cakupan seluruh mata kuliah, pengguna dapat melihat rujukan beberapa modul secara bergantian.
- Benchmark memeriksa kelengkapan dan tautan dokumen untuk 21 kasus sumber. Pembaruan ini tidak memerlukan migrasi SQLite.

## v0.9.16 P2.1 — Tutor dan latihan per pertemuan

- AI Tutor mengikuti konteks langkah aktif dengan pilihan manual, rujukan langsung, dan pencarian sumber lokal saat Ollama mati. Agenda RPS Java Web menampilkan anomali yang sudah teridentifikasi.
- Knowledge Check menyimpan percobaan per akun dan memberi tautan tinjauan saat jawaban salah.
- Materi per Pertemuan menampilkan cakupan RPS dan materi LMS yang dikaitkan dosen. Statistik II pertemuan 3 memuat latihan Pearson dengan CSV sintetis, rubrik, dan umpan balik.
- Migrasi SQLite menambahkan penyimpanan percobaan, tautan materi, dan tinjauan dosen. Cadangan JSON mencakup penyimpanan baru.

## v0.9.16 — Floating Action Dock, AI Tutor Anywhere & Preferences

- Added a global bottom-right Floating Action Dock that reveals quick actions on hover, keyboard focus, or click; touch devices use click interaction.
- Added a compact AI Tutor panel that can be opened from any Academic Hub workspace without navigating to the Academic Intelligence page.
- The floating AI uses the existing authenticated local AI endpoint, course access rules, optional Java Web module focus, conversation IDs, evidence metadata, and source references. It does not add a second inference path or cloud provider.
- Added a global Preferences panel for the four existing themes and the central motion preference (always active / follow device).
- Removed the Motion · Force and theme toggle controls from the top header on both the main portal and Academic Intelligence.
- Kept the central motion controller and existing theme storage keys as the single source of truth; saved preferences remain compatible.
- Added responsive, keyboard-accessible controls, Escape-to-close behavior, and reduced-motion styling.
- Preserved the v0.9.15 Knowledge Engine, AI reasoning rules, course data, SQLite schema/data, and existing user progress.

## v0.9.13 — Curriculum Intelligence & Adaptive Learning Path

- Corrected the Learner My Learning dashboard: Java Web now reports the active curriculum module count from `JWL_COURSE_DATA` instead of showing the published lecturer-material count as the curriculum count.
- Kept lecturer-published materials as a separate metric and made the distinction explicit in dashboard copy.
- Removed the fixed 12-step Java Web progress cap; progress totals now derive from the full active curriculum.
- Added explicit difficulty level, path rationale, and estimated learning time to Modules 09–21; Modules 01–08 retain their previous curriculum content and source-level metadata.
- Expanded Modules 09–21 to variable-length paths (9–16 steps) based on the actual concept scope and practical dependencies in the RPS/PPT.
- Preserved the nine core learning components while allowing multiple concept/deep-dive steps.
- Added stable step IDs and migration logic for legacy numeric completion keys, last-active step, and chapter-last-step metadata.
- Preserved Modules 01–08 exactly from v0.9.12, including step content, order, and source-level metadata.
- Added tests for dashboard curriculum counting, adaptive step counts, stable progress mapping, and existing Learning Engine regression behavior.
- No SQLite schema migration; local port 8903 and existing runtime boundaries remain unchanged.

## v0.9.11 — Inline Code Playground for Every Active Example

- Automatically attach an editable Playground immediately below every supported source snippet in active Chapters 03–07: 24 PHP snippets and 2 HTML form snippets.
- Preserve every original source snippet, caption, source status, slide reference, and editorial note as a read-only reference; each editor starts from an independent copy.
- Infer PHP Console versus PHP Web mode from the snippet. PHP snippets that read `$_GET` or `$_POST` receive request-field controls and the matching default method.
- Give HTML form snippets a sandboxed browser preview that intercepts form submission and displays the local GET/POST payload; paired PHP processor snippets can be executed in the PHP request simulator.
- Make browser Playground language-aware for HTML, CSS, and JavaScript; capture JavaScript console output in the result panel.
- Add Reset and Copy controls to browser-based code editors, and use a stacked inline layout directly beneath each source example.
- Update step-level practice metadata so it no longer claims that PHP runtime is unavailable where the Playground is active.
- Keep the existing standalone guided-practice Playground blocks, HTML/JavaScript exercises, chapter order, progress storage, SQLite data/schema, and local port 8903.
- No database migration or destructive data operation.

## v0.9.10 — Inline PHP Playground in Lessons

- Added editable PHP Playground panels directly below selected PHP demonstration snippets in Chapters 03, 04, and 07; each editor starts with a copy of the adjacent example while the source snippet and attribution remain visible and unchanged.
- Kept Chapter 06's PHP beasiswa Playground immediately after its PHP if/else example in the same demonstration step.
- Kept Chapter 05's GET/POST request simulator within its Form/HTTP demonstration step.
- Added a visually connected snippet/editor card treatment so learners can read, edit, run, and inspect output without navigating to another learning step.
- PHP inline examples use the sandboxed Web preview mode so HTML line breaks such as `<br>` render as intended; no unnecessary GET/POST request panel is shown unless request fields are configured.
- Preserved the PHP runtime backend, execution controls, PHP draft handling, original read-only source code, HTML/JavaScript runner, all 21 chapter identities, 64 available steps, progress storage, SQLite schema/data, and preview port 8903.
- No database migration or destructive data operation.

## v0.9.9 — Local PHP Playground

- Added a local PHP CLI runner that detects `ACADEMIC_HUB_PHP_EXECUTABLE` or the standard XAMPP path `C:\xampp\php\php.exe`.
- Added authenticated PHP runtime status and execution endpoints with CSRF protection; execution is restricted to the Learner Java Web Lab workspace.
- Added PHP Console playgrounds to Chapters 03, 04, 06, and 07, plus a GET/POST request simulator for Chapter 05.
- Kept PHP source snippets read-only; editable exercises are separate PHP Playground blocks.
- Added per-run temporary workspaces, `php -n` isolated configuration, `open_basedir`, disabled process/network/environment functions, memory/time/output limits, rate limiting, and a two-run concurrency cap.
- PHP Web mode simulates GET/POST superglobals through CLI and renders returned HTML in a sandboxed, script-disabled preview. It is not a full Apache/PHP web server.
- Preserved the existing HTML/JavaScript iframe runner, Chapters 01–02, Chapters 08–21, progress keys, SQLite schema/data, and preview port 8903.

## v0.9.8 — Learning Steps Integration · Batch 03–07

- Integrated the authored 52 Learning Steps across Chapters 03–07, replacing only those five outline records.
- Preserved Chapters 01–02, Chapters 08–21, the 21-chapter navigation order, and the existing course/progress engine.
- Added a safe read-only `snippet` block renderer with source status, source reference, and a clear runtime boundary.
- Displayed component labels, source-slide references, and practice notes for the new lesson steps.
- Kept the HTML/JavaScript iframe runner unchanged; the Chapter 06 JavaScript exercise remains executable.
- Made the quiz completion hint count questions dynamically (four per new chapter; original two-question hint remains for Chapters 01–02).
- Preserved SQLite, backend schema, RPS source assets, workspace navigation, and preview port 8903.

## v0.9.7 — Sample Data & Placeholder Cleanup

- Functional Dependency Lab now opens with empty fields; the worked example is loaded only through an explicit action.
- Academic Term creation no longer pre-populates a fabricated Semester IV / 2026/2027 / Sistem Informasi record; examples remain as placeholders.
- Course Offering section no longer defaults silently to section A.
- Learner and Lecturer hero charts now use recorded per-course progress and grading-completion data; fixed sample bar arrays were removed from course artwork.
- First Steps achievement now depends on a recorded Learner workspace visit instead of being permanently unlocked.
- Preserved demo accounts, functional empty states, form guidance placeholders, RPS source content, course outlines, database files, learning progress, navigation, and preview port 8903.

## v0.9.6 — Learner & Lecturer Dashboard Copy Cleanup

- Replaced generic Learner and Lecturer hero slogans with role-specific dashboard titles and concise descriptions.
- Replaced motivational ticker phrases with factual dashboard section labels while preserving the existing ticker element and motion styling.
- Localized dashboard statistics, course actions, planner headings, focus panels, feature links, and activity labels.
- Made the shared hero visual's metric and next-step labels role-aware.
- Preserved dashboard structure, CSS, visual theme, animation classes, route IDs, event hooks, data calculations, sidebar state controller, database, and learning progress.
- Kept preview port 8903 to preserve browser-scoped navigation preferences and local learning progress.

## v0.9.5 — Workspace Sidebar State Controller & UI Copy Cleanup

- Centralized compact/expanded sidebar DOM updates in `AH_NAV_PREFERENCES`.
- Made the active workspace marker authoritative before rendering the destination route.
- Kept Academic Hub and Java Web Lab preferences isolated by workspace and verified repeated toggles.
- Removed duplicate and misleading UI copy, corrected local persistence/security descriptions, and made semester/year labels data-driven.
- Added a UI copy audit report separating true placeholders, decorative editorial copy, sample data, and functional empty states.
- No database migration, table deletion, or learning-progress reset.
- Preview port remains 8903 so browser-scoped navigation preferences and local learning progress stay on the same origin between v0.9.4 and v0.9.5.

## v0.9.4 — Workspace Sidebar Ownership & Toggle State Fix

- Isolated Academic Hub and Java Web Lab navigation preference scopes.
- Added defensive workspace checks to avoid cross-refreshing the shared sidebar.
- Preserved existing LMS, Academic Management, and learning data.

## Previous releases

See the versioned implementation and QA reports under `docs/`.


## v0.9.12 — Full 21-Module Curriculum

- Restored Modules 03–07 from the v0.9.11 source baseline.
- Added full nine-component Learning Steps for Modules 09–21 and integrated Module 08.
- Added Multi-File Playground v1.1 and Java/JSP external source workspace.
- Embedded all 21 Java Web PPT sources and mapped mismatched decks as supplementary content.
- No database schema migration; preserve user data during update.
