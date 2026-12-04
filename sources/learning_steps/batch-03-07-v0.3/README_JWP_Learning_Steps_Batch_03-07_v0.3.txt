JWP LEARNING STEPS BATCH 03–07 — v0.3
Tanggal: 27 November 2026
Baseline aplikasi: Academic Hub v0.9.7

ISI PAKET
1. JWP_Learning_Blueprint_21_Modul_v0.3_LEARNING_STEPS_BATCH_03-07.xlsx
   Workbook utama yang mempertahankan blueprint/audit v0.2 dan menambahkan:
   - Ringkasan Batch 03–07
   - Learning Steps M03-07
   - Blocks Detail M03-07
   - Code Samples M03-07
   - Knowledge Check M03-07
   - Traceability M03-07
   - Integration Readiness

2. JWP_Learning_Steps_Batch_03-07_v0.3.json
   Data konten terstruktur untuk 5 modul, 52 Learning Steps, komponen, blok materi,
   referensi sumber, snippet, dan soal knowledge check.

3. JWP_Course_Data_Fragment_M03-07_v0.3.js
   Fragmen JavaScript yang dapat digunakan sebagai bahan integrasi ke js/course-data.js.
   Jangan append sebagai chapter duplikat; gunakan untuk mengganti record chapter 3–7
   setelah review dan penyesuaian renderer.

4. README ini.

KOMPONEN PEMBELAJARAN
1. Orientasi dan konteks
2. Learning Objectives
3. Materi Dosen
4. Pelengkap RPS
5. Demonstrasi
6. Guided Practice
7. Independent Practice
8. Knowledge Check
9. Summary & Completion

ATURAN SUMBER
- PPT dosen dipertahankan sebagai sumber.
- Materi yang tidak memenuhi RPS diberi Pelengkap RPS.
- Sumber ganda/beririsan dipertahankan, tetapi pengajaran tidak diulang tanpa alasan.
- Kode yang tidak lengkap atau keliru ditandai. Rekonstruksi/koreksi dipisahkan dari kode sumber.
- Nomor slide sumber dicatat di workbook.

CATATAN AUDIT PENTING
- PPT Pertemuan 5 slide 1–9 = BAB V Form dan HTTP.
- PPT Pertemuan 5 slide 10–16 = BAB VI Percabangan PHP; dipetakan ke Modul 6.
- PPT Pertemuan 6 slide 1–10 = Percabangan JavaScript; juga dipetakan ke Modul 6.
- RPS memetakan materi perulangan ke pertemuan 8, walau file PPT bernama Pertemuan 7.
- Contoh luas lingkaran pada PPT 03 menggunakan $r tanpa deklarasi yang terlihat. $r=10 hanya rekonstruksi berdasarkan hasil visual.
- Tabel perbandingan PPT 04 menuliskan 6==6 sebagai False; hasil yang benar True.
- Penjelasan POST pada PPT 05 slide 4 yang menyatakan data tampil di URL adalah keliru; GET yang menampilkan parameter pada URL, sedangkan POST mengirim melalui request body.
- Pada PPT 04, potongan kode aritmatika memperlihatkan tambah, kurang, dan bagi; perkalian ada di tabel operator tetapi tidak pada potongan kode tersebut.

STATUS INTEGRASI
- Paket ini adalah paket authoring/konten, bukan release aplikasi Academic Hub.
- Learning Engine baseline mendukung block: p, h, list, callout, cards, code, quiz.
- Paket ini memakai block type "snippet" untuk menampilkan kode PHP/HTML secara read-only.
  Renderer baseline belum mengenal "snippet"; tambahkan renderer display-only sebelum konten ini
  dimasukkan ke aplikasi. Jangan memakai block type "code" untuk PHP karena runner saat ini
  menjalankan dokumen HTML/JavaScript melalui iframe, bukan PHP.
- Modul 6 memiliki satu demonstrasi HTML + JavaScript pada block type "code"; ini sesuai runner
  browser yang ada.
- PHP runtime terisolasi belum tersedia. Modul 3, 4, 5, 6 (bagian PHP), dan 7 memerlukan
  isolated PHP runtime sebelum tombol Run PHP dapat diaktifkan.
- Tidak ada klaim bahwa PHP sudah dapat dieksekusi di Academic Hub.

VALIDASI PAKET
- JSON berhasil dibaca ulang.
- 5 modul / 52 Learning Steps.
- Semua modul mencakup sembilan komponen pembelajaran.
- 20 soal knowledge check dengan indeks jawaban valid.
- 24 snippet PHP lolos php -l (syntax check).
- Demonstrasi JavaScript lolos node --check.
- Validasi sintaks bukan pengganti uji integrasi browser/runtime.

SARAN LANGKAH BERIKUTNYA
1. Review editorial konten dan catatan sumber.
2. Tambahkan renderer block "snippet" yang aman dan read-only.
3. Integrasikan konten Modul 3–7 ke course-data.js tanpa mengubah modul 1–2.
4. Bangun isolated PHP runtime yang nyata.
5. Jalankan regression test Learning Engine, progress, navigation, editor, dan preview.
6. Baru terbitkan release aplikasi berikutnya.
