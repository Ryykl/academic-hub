# Academic Intelligence — Java Web Reasoning & Knowledge Grounding v0.9.15

## 1. Tujuan

Release ini memperkuat tiga kemampuan AI Tutor untuk mata kuliah Java Web Programming (JWP):

1. **Conceptual reasoning** — menjelaskan konsep, tujuan, mekanisme, prasyarat, dan hubungan antarkonsep.
2. **Code reasoning** — membaca contoh kode, menjaga status asal kode, mengenali runtime/dependensi, melakukan pemeriksaan sintaks yang aman, dan membantu diagnosis.
3. **Source reasoning** — membedakan RPS, PPT dosen, Learning Steps Academic Hub, OCR gambar, audit sumber, dokumentasi resmi, dan materi dosen terpublikasi.

Model lokal tetap Qwen3 0.6B. Kualitas jawaban ditingkatkan melalui korpus terstruktur, retrieval, metadata provenance, pemeriksaan deterministik, dan kebijakan abstention. Ini bukan fine-tuning dan bukan jaminan bebas hallucination.

## 2. Korpus JWP yang disiapkan

| Aset | Jumlah | Status |
|---|---:|---|
| Modul Learning Steps | 21 | Pedagogical elaboration Academic Hub |
| Learning Steps | 227 | Dipertahankan dari kurikulum v0.9.13 |
| PPT dosen | 21 file | Teks slide editable, sumber utama kuliah |
| Potongan teks slide PPT | 278 | Hasil ekstraksi slide |
| Objek gambar pada PPT | 82 | Dipindai untuk OCR |
| Slide dengan OCR yang dapat dipakai | 29 | Teks gambar, belum diverifikasi |
| Record OCR | 32 | 34 potongan indeks; trust rendah |
| Dokumentasi teknis resmi | 24 | Ringkasan berparafrase, versi/URL dicatat |
| Concept Dictionary | 64 | Definisi ringkas tersintesis dan berlabel |
| Concept Relationship | 205 | Relasi konsep; relasi pedagogis bukan dependensi teknis |
| Code Knowledge Base | 123 | Contoh/file dari Learning Steps, status sumber dipertahankan |
| Diagnostic heuristics | 12 | Kemungkinan pemeriksaan, bukan akar masalah pasti |
| Reasoning benchmark | 78 | 21 konseptual, 21 kode, 21 sumber, 15 konflik/abstention |
| Audit sumber | 4 dokumen | Catatan gap, pemetaan, dan ketidaksesuaian sumber |

Jumlah indeks pada backend dapat mencakup RPS mata kuliah lain yang dapat diakses. Korpus JWP dipisahkan berdasarkan `course_id=JWP`.

## 3. Hierarki bukti

1. **RPS** — acuan identitas mata kuliah, SKS, agenda, CPL/CPMK, dan penilaian yang benar-benar tertulis.
2. **PPT dosen** — sumber primer untuk isi slide, istilah, dan contoh dosen.
3. **Learning Steps** — penjelasan pedagogis Academic Hub; bukan kutipan verbatim dosen.
4. **Materi dosen terpublikasi** — bahan tambahan sesuai hak akses LMS.
5. **Dokumentasi resmi** — penjelasan teknis tambahan. Versi dan URL wajib dipertahankan; tidak menggantikan isi yang diajarkan.
6. **Peta konsep / audit sumber / katalog diagnosis** — alat bantu sintesis atau catatan editorial, bukan sumber primer.
7. **OCR gambar PPT** — bukti pendukung berkepercayaan rendah. Tidak boleh dikutip sebagai teks dosen verbatim sebelum pemeriksaan visual.

Konflik antar sumber tidak diselesaikan diam-diam. AI harus menyebutkan kedua konteks dan meminta konfirmasi jika perlu.

## 4. Retrieval dan reasoning pipeline

1. Klasifikasi pertanyaan: concept, code, debug, source, compare, atau practice.
2. Normalisasi istilah dan perluasan query melalui alias konsep serta hubungan konsep satu langkah.
3. Pencarian SQLite FTS5 dengan pembobotan kata inti lebih tinggi daripada istilah ekspansi.
4. Pembatasan mata kuliah dan modul berdasarkan metadata sumber.
5. Diversifikasi hasil agar satu dokumen tidak memenuhi seluruh konteks.
6. Pemilihan maksimal delapan bukti dengan batas konteks sekitar 6.900 karakter sebelum dikirim ke model.
7. Pemeriksaan status bukti: `strong`, `partial`, atau `insufficient`.
8. Jika bukti JWP tidak cukup, sistem melakukan abstention dan tidak memanggil model.
9. Jika model menjawab, indeks sitasi `[S#]` diperiksa agar tidak menunjuk nomor sumber yang tidak tersedia.
10. Status `grounded` hanya berarti retrieval kuat dan indeks sitasi valid. Ini **bukan** pembuktian otomatis bahwa setiap kalimat ter-entail oleh sumber.

Tidak ada vector embedding pada release ini. Retrieval memakai SQLite FTS5, pembobotan BM25/IDF sederhana, alias, dan concept graph. Semantic embedding dapat dipertimbangkan kemudian jika perangkat mampu menjalankannya.

## 5. Code reasoning dan batas keamanan

- Contoh kode disimpan dalam tabel terstruktur dengan module, step, language, runtime, source status, file map, verification status, dan content hash.
- Kode PHP diperiksa dengan `php -n -l` (lint saja).
- JavaScript diperiksa dengan `node --check` (parser saja).
- Java dapat diperiksa dengan `javac -proc:none` jika merupakan class lengkap dan tidak memerlukan Servlet API yang belum disediakan.
- Proyek Servlet tidak diklaim lolos kompilasi tanpa classpath Servlet/Tomcat yang cocok.
- CSS memakai `tinycss2` jika tersedia.
- HTML, JSP, dan XML dipertahankan sebagai sumber tetapi tidak dianggap tervalidasi penuh oleh pemeriksaan ini.
- Kode pengguna dan kode hasil AI tidak dieksekusi oleh pemeriksa. Tidak ada klaim bahwa output program sudah diuji.

Hasil verifikasi 120 contoh: 28 `syntax_checked`, 91 `partially_checked`, 1 `not_checked`, dan 0 `needs_review` setelah pemeriksaan build. `partially_checked` berarti sebagian file/format belum memiliki parser atau memerlukan runtime/dependensi eksternal; bukan berarti semua file telah valid.

## 6. Kompatibilitas Java Web

PPT lama menggunakan konteks Java EE dan `javax.servlet`. Referensi Tomcat 9/Servlet 4.0 dipisahkan dari dokumentasi Jakarta Servlet modern. Tomcat 10+ menggunakan namespace `jakarta.servlet`; jangan mengganti import secara membabi buta. AI harus meminta atau mengidentifikasi versi JDK, NetBeans, Tomcat, dan Servlet API sebelum memberi instruksi konfigurasi.

## 7. Abstention dan confidence

- `strong`: retrieval relevan mencapai ambang kuat dan memiliki sumber yang dapat dipertanggungjawabkan.
- `partial`: ada bukti relevan, tetapi cakupan belum lengkap.
- `insufficient`: sumber tidak cukup; untuk JWP, model tidak dipanggil.

Ambang ini adalah ukuran relevansi retrieval, bukan probabilitas kebenaran jawaban. Model 0.6B masih dapat salah saat bukti cukup; mahasiswa tetap perlu memeriksa sumber dan menjalankan kode pada runtime yang sesuai.

## 8. Benchmark

`jwp_reasoning_benchmark_78.json` berisi 78 kasus. Pemeriksaan otomatis menguji migrasi, jumlah korpus, retrieval modul, provenance, code fixture, pemeriksaan sintaks, sitasi, dan abstention. Penilaian kualitas semantik jawaban masih memerlukan review manusia atau live run pada Ollama pengguna.

Jalankan smoke test live:

```powershell
python tools/run_jwp_live_benchmark.py --limit 6
```

Jalankan semua 78 kasus jika waktu komputasi mencukupi:

```powershell
python tools/run_jwp_live_benchmark.py --all
```

Laporan live disimpan ke `reports/`. Hasil live belum dianggap lulus hanya karena model menghasilkan jawaban; jawaban harus ditinjau manusia.

## 9. Batasan yang diketahui

- OCR adalah transkripsi gambar yang belum diverifikasi.
- Semantic vector search belum dipasang.
- Citation checker hanya memvalidasi nomor sitasi, bukan entailment setiap klaim.
- Syntax check bukan runtime test.
- Kualitas generasi Qwen3 0.6B belum dapat dinyatakan lulus sebelum live benchmark dijalankan pada komputer pengguna.
- Dokumentasi resmi bersifat tambahan dan dapat menjelaskan versi lebih baru daripada PPT.
