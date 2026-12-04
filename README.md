# Academic Hub — Curriculum Intelligence & Adaptive Learning Path · v0.9.16

**Release:** 28 November 2026  
**Preview port:** 8903 (unchanged)  
**Pembaruan proyek:** P0-01–06, P1-07–23, P2-24–32, rujukan P2.2, jawaban Ollama P2.3, dan tampilan P2.4.

## Pembaruan tampilan dan navigasi

- Halaman masuk langsung menampilkan formulir dan pilihan akun demo. Gunakan **Tampilkan** untuk memeriksa kata sandi sebelum masuk.
- Gunakan **Cari** atau tekan **Ctrl+K** (**Cmd+K** di Mac) untuk membuka halaman dan mata kuliah sesuai akun. Tombol panah memilih hasil, **Enter** membuka pilihan, dan **Esc** menutup pencarian.
- Pembuka sinematik V21 tampil saat pertama membuka portal di satu tab. Gunakan **Lewati pembuka** untuk langsung masuk atau **Putar ulang pembuka** di navigasi Java Web Lab untuk memainkannya lagi. Pilihan **Ikuti perangkat** mengikuti pengaturan gerakan perangkat.
- Di dasbor mahasiswa, pilih **Perlu dikerjakan** atau **Riwayat** pada panel **Minggu ini**. **Buka Java Web Lab** membuka langkah belajar dari progres akun.

Ember Night menjadi tema awal sejak halaman masuk. Tema ini memakai latar hitam dengan aksen oranye. Pilihan tema dari Pengaturan tersimpan di browser. Peluncur Windows dan macOS/Linux memakai alamat lokal `http://127.0.0.1:8903/index.html`.

Pengujian memakai tiga akun demo dan basis data sementara. Uji Chrome mencakup lebar 360, 390, 768, dan 1280 piksel, empat tema, validasi masuk, pintasan keyboard, filter tugas, rute kelas, dan pemutaran ulang pembuka. Pencarian sumber AI Tutor berjalan pada uji saat Ollama tidak aktif.

## P2.4 · Halaman masuk dan ruang belajar

Jalankan peluncur, lalu pilih **Mahasiswa** di bagian akun demo. Dasbor menampilkan **Minggu ini**, ringkasan semester, daftar mata kuliah, dan agenda. Untuk membuka materi terindeks, pilih **AI Tutor** dari menu cepat dan gunakan **Cari sumber**. Pencarian sumber dapat dipakai saat Ollama belum tersedia.

## P2 · Tutor, Knowledge Check, dan materi per pertemuan

| Fitur | Cara mencoba |
|---|---|
| AI Tutor | Buka satu langkah di Java Web Lab, lalu pilih AI Tutor pada menu cepat. Tutor memuat mata kuliah, modul, dan langkah aktif. Anda dapat memilih konteks lain. Gunakan **Buka sumber** untuk memeriksa halaman, slide, atau langkah belajar yang dirujuk. |
| Pencarian saat Ollama mati | Ajukan pertanyaan atau pilih pencarian sumber. Tutor menampilkan bahan yang terindeks dan status model. Informasi yang perlu diperiksa pada RPS Java Web ditandai di hasil pencarian. |
| Knowledge Check | Jawab soal di langkah yang memuat Knowledge Check. Jawaban, hasil, dan umpan balik tersimpan di akun mahasiswa. Jawaban salah dapat menunjuk langkah belajar yang relevan. |
| Statistik II | Pilih **Materi per Pertemuan → Statistik II → Pertemuan 3**. Baca pengantar korelasi Pearson, unduh CSV sintetis, lalu kirim koefisien dan pilih interpretasinya. Latihan ini bersifat tambahan dan tidak masuk KHS. |
| Materi mata kuliah lain | Halaman per pertemuan menunjukkan cakupan RPS dan bahan yang tersedia. Dosen dapat mengaitkan materi LMS yang sudah diterbitkan dengan pertemuan dalam mata kuliah yang diampu. |

Untuk melihat rujukan satu modul, pilih **Java Web Programming** pada Tutor, tulis `Sebutkan sumber yang dipetakan untuk Modul 12`, lalu pilih **Cari sumber**. Hasilnya memuat satu tautan per berkas yang dipetakan, termasuk halaman 9 RPS dan PPT dosen, serta tautan Learning Steps. Nama modul dalam pertanyaan berlaku untuk pencarian tersebut. Anda bisa menanyakan modul lain dalam percakapan dengan cakupan seluruh mata kuliah.

Untuk menguji P2, jalankan `python tests/verify-p2-workflow.py`. Evaluasi tutor menggunakan `python tools/run_jwp_live_benchmark.py --mode evidence --all` untuk menguji pengambilan sumber, cakupan, dan metadata rujukan. Penilaian mutu jawaban menggunakan mode `live` dengan Ollama dan tinjauan manusia. Hasil dan perintah lengkap tersedia di [laporan evaluasi Tutor Java Web](docs/JWP_REASONING_BENCHMARK_v0.9.15.md).

Untuk mencatat waktu jawaban aktual di komputer pengguna, mulai dari `python -u tools/run_jwp_live_benchmark.py --mode live --limit 1`. Mode ini menampilkan kasus yang sedang dijalankan dan menyimpan hasilnya ke `reports/`.

Pembaruan database berjalan saat server dimulai. Cadangkan folder `data/` dari P1 sebelum menyalinnya ke folder baru. Progres P0, LMS, nilai, dan KRS tetap menggunakan data yang sudah ada.

## P1 · Tugas, penilaian, dan KRS

| Peran | Alur yang bisa dicoba |
|---|---|
| Mahasiswa | Buka **Minggu ini** untuk tugas dan tenggat. Pilih tugas untuk mengirim jawaban atau merespons permintaan revisi. Buka kalender untuk jadwal kelas, kuis, tugas, dan agenda. KHS menampilkan rincian komponen serta umpan balik setelah nilai terbit. |
| Dosen | Publikasikan tugas atau kuis dari LMS ke kelas yang ditetapkan. Buka antrean pengumpulan untuk menilai atau meminta revisi. Dari **Gradebook**, pilih semester, kelas, sumber LMS, dan komponen. Periksa pratinjau sebelum mengonfirmasi transfer dan periksa kesiapan sebelum publikasi. |
| Administrator | Periksa kesiapan semester, penawaran kelas, jadwal, kuota, batas SKS, dan skala nilai. Tinjau KRS serta buka koreksi nilai yang sudah terbit dengan alasan tercatat. |

Jadwal dan tenggat ditampilkan dalam WIB. Kalender awal mencakup 28 hari dan bisa difilter. Waktu LMS baru disimpan dalam UTC. Tanggal lama tanpa waktu diperlakukan sebagai akhir hari WIB untuk tenggat, sedangkan agenda bertanggal tampil sebagai agenda sepanjang hari.

Transfer memerlukan peserta KRS di kelas tujuan. Untuk kuis dengan beberapa percobaan, sistem memilih persentase tertinggi dari percobaan yang sudah dinilai. Materi LMS lama yang berlaku untuk seluruh mata kuliah bisa ditransfer jika semester asal dapat ditentukan dengan jelas.

Uji alur lintas peran menggunakan `python tests/verify-p1-workflow.py` pada salinan database. Uji P0 dan modul anti-slop tetap tersedia. Langkah instalasi dan pembaruan data ada di bawah.

## Pembaruan sinkronisasi progres Java Web

Paket ini menerapkan P0-01 sampai P0-06 dari [analisis pengembangan](anti-slop/audit-001-2026-12-02.md). Java Web Lab menyimpan tanda selesai per langkah serta posisi baca secara terpisah. Perubahan yang tertunda tersimpan per akun di browser. Saat perubahan pada langkah yang sama berbenturan, pengguna memilih status akun atau menerapkan perubahan dari perangkatnya.

Untuk mencoba, ekstrak ZIP ke folder terpisah dan jalankan peluncur sesuai sistem operasi. Untuk memakai data sendiri, hentikan Academic Hub, buat cadangan folder `data/` lama, lalu salin isi folder tersebut ke paket baru. Pertahankan profil browser dan alamat yang sama untuk membawa antrean lokal yang dibuat oleh versi P0.

Sinkronisasi memerlukan satu server Academic Hub bersama. Peluncur bawaan menjalankan server pada `127.0.0.1`. Saat server tidak terjangkau, tab yang sudah terbuka dapat menyimpan perubahan lokal. Jika tab ditutup, antrean dilanjutkan setelah pengguna masuk lagi ke akun yang sama.

Progres v0.9.16 yang tercatat di SQLite dibaca melalui pemetaan indeks lama atau ID langkah. Cache browser lama yang tidak menyimpan pemilik tidak dimasukkan ke akun secara otomatis. Saat membuka paket baru, muat ulang setiap tab yang masih menampilkan versi sebelumnya.

Jalankan `python tests/verify-learning-progress-api.py` untuk uji dua sesi dan SQLite, serta `node tests/verify-learning-progress-client.js` untuk uji antrean browser. [AGENTS.md](AGENTS.md) dan [DESIGN.md](DESIGN.md) memuat panduan proyek.

Verifikasi paket pengembangan memerlukan Python, Node.js, dan paket Python `tinycss2`. Manifes memuat berkas distribusi statis. Untuk memeriksa database yang sedang digunakan, jalankan `PRAGMA integrity_check` pada salinan SQLite.

## What's new in v0.9.16

- Open a compact, source-aware AI Tutor from the bottom-right floating menu without navigating to the Academic Intelligence page.
- Open global Preferences from the same menu to change the four available themes and the motion preference.
- The top header no longer contains the Motion · Force or theme toggle controls.
- Hover, click, keyboard focus, touch, and Escape-to-close interactions are supported.
- The v0.9.15 Knowledge Engine, source hierarchy, local Ollama inference, SQLite data, and user progress are preserved.
- See `docs/UPDATE_GUIDE_v0.9.16.md` for installation and `docs/RELEASE_QA_REPORT_v0.9.16.md` for verification.

## What's new in v0.9.15

This release builds on v0.9.14 and keeps the 21-module Java Web curriculum, 227 Learning Steps, PHP Playground, Multi-File Playground, RPS agenda work, and existing user data.

### Academic Intelligence knowledge upgrade

The local tutor is supported by a larger, provenance-aware Java Web knowledge base:

| Knowledge asset | Count |
|---|---:|
| Learning Steps modules / steps | 21 / 227 |
| Lecturer PPT files / indexed slide chunks | 21 / 278 |
| PPT picture objects scanned | 82 |
| Slides with usable OCR / OCR records | 29 / 32 |
| Official technical documentation summaries | 24 |
| Concepts / concept relations | 64 / 205 |
| Structured code examples in the supplied JSON and SQLite database | 120 |
| Diagnostic heuristics | 12 |
| Reasoning benchmark cases | 78 |

The three target abilities are:

1. **Conceptual reasoning** — explain concepts, their mechanisms, prerequisites, and relationships.
2. **Code reasoning** — inspect code flow, preserve code provenance, identify runtime/dependencies, and run parse-only checks where supported.
3. **Source reasoning** — distinguish RPS, lecturer PPT, Academic Hub Learning Steps, OCR, official documentation, and additional lecturer material.

### Anti-hallucination controls

- Source hierarchy and provenance metadata are stored separately.
- OCR from slide images is marked unverified and low-trust.
- Official documentation is versioned and labelled as a technical supplement, not lecturer material.
- Query expansion uses the concept graph, while primary query terms receive greater weight.
- Unsupported Java Web questions are refused rather than answered from coincidental keyword matches.
- Citation indices are checked against the retrieved sources.
- PHP, JavaScript, and some Java examples can be checked with parse/lint/compile-only tools. No user code is executed by this checker.

**Important limitation:** citation-index validation does not prove that every sentence is entailed by a source. Retrieval confidence is not a probability of truth. Qwen3 0.6B can still be wrong; live answer quality requires human review.

## Knowledge source hierarchy

1. RPS — course identity, SKS, agenda, CPL/CPMK and assessment that are actually written.
2. Lecturer PPT — primary evidence for lecture content and examples.
3. Academic Hub Learning Steps — pedagogical elaboration, not verbatim lecturer material.
4. Published lecturer material — additional course content subject to access rights.
5. Official technical documentation — supplementary explanation with version and URL.
6. Concept maps, source audits and error catalogue — derived learning aids.
7. OCR — unverified transcription until visually reviewed.

Source conflicts are surfaced, not silently repaired. Java Web module numbers and RPS meeting numbers remain separate identifiers.

## Local AI configuration

- Provider: Ollama on the local computer.
- Model alias: `academic-tutor` (Qwen3 0.6B).
- Context request: 3,072 tokens.
- Output budget: 512 tokens.
- Retrieval: SQLite FTS5 + concept aliases/relations; no vector embedding model.
- No cloud inference fallback.

Open **Academic Intelligence → AI Tutor & Reasoning**. The Knowledge Base status displays corpus counts. See `docs/LOCAL_AI_SETUP_WINDOWS_v0.9.15.md` for local setup.

## Live benchmark

The 78-case benchmark is grouped into 21 conceptual, 21 code, 21 source, and 15 conflict/abstention cases. Automated checks cover corpus integrity and retrieval. Model-answer quality still needs human review.

Smoke test:

```powershell
python tools/run_jwp_live_benchmark.py --limit 6
```

Full benchmark (may take a long time on CPU):

```powershell
python tools/run_jwp_live_benchmark.py --all
```

Reports are written to `reports/`.

## Run

On Windows, run `OPEN_PREVIEW_WINDOWS.bat`. Then open:

```text
http://127.0.0.1:8903/index.html
```

For a short extraction path and to avoid Windows path-length errors, use a folder such as `C:\AH\Academic_Hub_v0.9.16`.

## Update safely

1. Stop the current Academic Hub process.
2. Back up the existing `data` folder.
3. Extract v0.9.16 into a new folder.
4. Copy the previous `data` folder into the new release folder.
5. Keep the same browser profile; do not clear local storage if you want to preserve local learning progress.
6. Run the launcher and hard-refresh with `Ctrl + F5`.

The v0.9.15 database migration is additive. Existing AI conversations and messages are preserved; the new knowledge tables and indexes are created during startup. No manual database reset is required.

## Key documentation

- `docs/JWP_AI_REASONING_v0.9.15.md` — reasoning pipeline, source hierarchy, limits.
- `docs/JWP_AI_SOURCE_INDEX_v0.9.15.md` — knowledge corpus and provenance metadata.
- `docs/AI_KNOWLEDGE_SCHEMA_v0.9.15.md` — database schema and additive migration.
- `docs/JWP_REASONING_BENCHMARK_v0.9.15.md` — 78-case benchmark plan.
- `docs/JWP_CODE_STATIC_VERIFICATION_v0.9.15.md` — code sample parse-only report.
- `docs/JWP_PPT_IMAGE_OCR_REPORT.md` — OCR coverage and limitations.
- `docs/AI_API_REFERENCE_v0.9.15.md` — status/chat response fields.
- `docs/HYBRID_AI_ARCHITECTURE_v0.9.15.md` — system architecture.
- `docs/RELEASE_QA_REPORT_v0.9.15.md` — test scope and limitations.
- `docs/UPDATE_GUIDE_v0.9.15.md` — update steps.

## Known limitations

- No vector semantic search is installed.
- OCR has not been visually verified.
- Citation validation checks source indices, not semantic entailment.
- Syntax checking is not runtime testing.
- Servlet/JSP projects need the correct NetBeans/JDK/Tomcat/Servlet API configuration.
- The live Qwen3 0.6B benchmark must be run on the user's computer before claiming answer-quality pass.

## v0.9.16 — Floating Tools

A global bottom-right dock opens the local AI Tutor and shared Preferences panel from any workspace. Theme and motion settings are managed from Preferences rather than the top header. See `docs/UPDATE_GUIDE_v0.9.16.md`.
