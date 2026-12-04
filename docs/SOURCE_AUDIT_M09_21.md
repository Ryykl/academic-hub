# Audit Sumber dan Alignment — Modul 09–21

## Dasar penyusunan
- RPS: `sources/rps/RPS JAVA WEB.pdf` (16 halaman).
- Seluruh 21 PPT: `sources/ppt/java-web/`.
- Penempatan materi mengikuti topik aktual, rumusan RPS, dan keputusan untuk mempertahankan PPT yang tidak cocok sebagai bahan tambahan.

## Temuan yang ditangani
1. Modul 09 dan 10 sama-sama terkait RPS pertemuan 10; materi CSS dasar dan responsive dipisahkan menjadi dua chapter agar urutan belajar jelas.
2. PPT Pertemuan 11 berisi pengantar JavaScript, variabel, operator, dan fungsi. Kontennya dibagi ke Modul 11 dan 12 sesuai topik RPS.
3. RPS pertemuan 11 menyebut browser (navigator); properti navigator diberi label pelengkap RPS karena listing navigator tidak ditemukan secara eksplisit pada PPT Pertemuan 11.
4. RPS pertemuan 13 menyebut text, radio, textarea, dan select. PPT yang tersedia hanya memberi dukungan parsial; contoh radio/textarea disusun sebagai pelengkap RPS.
5. RPS pertemuan 15 menggunakan istilah “object data”. Istilah tersebut tidak diubah diam-diam menjadi Date. Date diajarkan sebagai pengayaan karena PPT Pertemuan 12/18 membahas objek Date.
6. PPT Pertemuan 15 menyebut event onSubmit pada daftar event, tetapi tidak menyediakan contoh submit-to-table yang lengkap. Modul 18 menyediakan rekonstruksi client-side dan menjelaskan bahwa data tidak tersimpan permanen.
7. PPT Pertemuan 19 menggunakan marquee dan frameset/frame. Contoh lama dipertahankan; alternatif CSS animation dan layout panel ditambahkan sebagai pelengkap modern.
8. PPT Pertemuan 20 dan 14 memuat Java Web, MVC, Spring, Tomcat, serta JSP. PPT Pertemuan 14 dipetakan sebagai bahan JSP tambahan Modul 20.
9. PPT Pertemuan 21 berisi definisi Servlet, lifecycle, arsitektur, HttpServletRequest, dan HttpServletResponse. Listing CRUD lengkap tidak ditemukan; Modul 21 menambahkan contoh CRUD in-memory dengan label rekonstruksi.
10. File `pertemuan 17 - java web fix.pptx` berisi CSS, bukan event. Materi tidak dibuang; dipetakan sebagai bahan CSS tambahan Modul 09.

## Runtime Playground
- HTML/CSS/JavaScript: Multi-File Playground dengan iframe sandbox, preview lokal, dan draf lokal.
- PHP pada Modul 03–07: runtime PHP CLI lokal tetap dipertahankan dari v0.9.11.
- Java/JSP/Servlet pada Modul 20–21: editor source-only, tab file, autosave lokal, dan salin file aktif. Eksekusi harus dilakukan di NetBeans/JDK/Tomcat; browser tidak mengeksekusi Java/JSP.
- Contoh Java menggunakan namespace `javax.servlet` untuk kompatibilitas Java EE/Tomcat 8–9. Tomcat 10+ memerlukan penyesuaian ke `jakarta.servlet`.

## Status rekonstruksi
Kode yang disusun ulang atau ditambahkan untuk melengkapi RPS diberi status “Rekonstruksi”, “Pelengkap RPS”, atau catatan eksplisit. Tidak ada klaim bahwa kode rekonstruksi berasal dari PPT.


## Adaptive Learning Path — v0.9.13

Jumlah langkah tidak lagi disamaratakan. Penambahan langkah mengikuti jumlah konsep, dependensi teknis, dan kebutuhan praktik yang benar-benar muncul pada RPS/PPT. Sembilan komponen pembelajaran tetap dipertahankan; komponen Materi Dosen dan Pelengkap RPS dapat memiliki beberapa langkah pendalaman.

| Modul | Level | Learning Steps | Alasan utama |
|---|---|---:|---|
| 09 CSS dan Dasar Styling | Dasar–Menengah | 11 | Pemasangan stylesheet, selector, satuan, properti, pseudo-class, dan box model dipisahkan. |
| 10 Responsive Design | Menengah | 11 | Struktur halaman, viewport, breakpoint, dan media query dipelajari bertahap. |
| 11 JavaScript dan Browser Navigator | Dasar | 10 | Penulisan script, file eksternal, browser, serta fungsi dari PPT 11. |
| 12 JavaScript: Tipe Data dan Variabel | Dasar | 10 | Variabel, tipe data, dan kelompok operator dipisahkan. |
| 13 JavaScript: Objek Input Data | Menengah | 11 | Text/radio dan textarea/select dipisahkan karena cara pembacaan nilai berbeda. |
| 14 JavaScript: Objek Lanjutan | Menengah | 11 | Checkbox dan istilah “object data” pada RPS dipelajari tanpa menyamakan istilah tersebut dengan Date. |
| 15 JavaScript: Array, Date, dan Math | Menengah–Lanjutan | 13 | Array, indeks/iterasi, Date, dan Math dipisahkan menjadi pendalaman khusus. |
| 16 JavaScript: String, Document, dan Window | Menengah–Lanjutan | 12 | String, manipulasi Document, dan Window memiliki property/method yang berbeda. |
| 17 Event dalam JavaScript | Menengah | 12 | Click, focus/blur/change, load/unload, dan mouse event dipisahkan. |
| 18 Event Submit dan Pengiriman Data | Menengah–Lanjutan | 12 | Alur submit, pembacaan/validasi, dan penyajian data dipisahkan. |
| 19 Marquee dan Frame | Dasar–Menengah | 9 | Materi lebih terfokus; teknik lama dan alternatif modern tetap dibedakan. |
| 20 Java Web, MVC, Spring, dan Tomcat | Lanjutan | 16 | Web component/container, struktur aplikasi, MVC, framework/Spring, environment, WAR, dan web.xml dipisahkan. |
| 21 CRUD pada Java Web | Lanjutan | 16 | Servlet API, lifecycle, context/config, dua arsitektur, request, response, dan CRUD dipisahkan. |

### Progress compatibility

- Setiap langkah Modul 09–21 memiliki `id` stabil yang tidak bergantung pada posisi array.
- Langkah lama Modul 09–21 memiliki `legacyIndex` untuk memetakan data progres v0.9.12 yang masih memakai key `chapterId:stepIndex`.
- Modul 01–08 dipertahankan tanpa perubahan urutan maupun identitas langkah, sehingga tetap memakai key indeks lama.
- Saat aplikasi membaca progres lama, key numerik dipetakan ke ID langkah lama yang sama sebelum indeks berubah.
- `lastActive` dan `chapterLastStep` lama juga dipetakan melalui `legacyIndex`.
- Setelah migrasi dibaca, progres berikutnya disimpan memakai `stepId` stabil.
- Tidak ada perubahan skema SQLite pada release ini.

### Runtime and source boundaries

- Snippet HTML/CSS/JavaScript baru memperoleh editor inline tepat di bawah sumbernya.
- Kode Java/JSP/Servlet disediakan dalam Multi-File Source Workspace dan harus disalin/dijalankan melalui NetBeans/JDK/Tomcat.
- Contoh submit, radio, textarea, checkbox, lifecycle, request, response, dan web.xml yang tidak tersedia sebagai listing lengkap pada PPT diberi label rekonstruksi/pelengkap.
