# Arah desain Academic Hub

Mahasiswa perlu mengetahui pekerjaan terdekat dan dapat melanjutkan belajar dari perangkat lain. Dosen perlu menemukan pekerjaan yang menunggu penilaian. Administrator perlu melihat semester, kelas, dan status publikasi saat mengambil keputusan.

## Identitas yang sudah dimiliki proyek

Gunakan referensi editorial di `docs/reference/Academic_Hub_Editorial_Motion_Prototype_v11_1.html`, token tema di `css/editorial-motion.css`, serta komponen yang dipakai di halaman terkait. Tema Light, Ember Night, Midnight Mint, dan Deep Forest memakai aksen masing-masing. Token teks, latar, garis, dan aksen menentukan pasangan warna pada tiap komponen.

## Arah untuk layar kerja berikutnya

| Keputusan | Penerapan |
|---|---|
| Fokus | Pada dasbor mahasiswa, tampilkan tugas terdekat beserta mata kuliah, tenggat, dan tindakan. Pada antrean dosen, tampilkan pengumpulan yang siap diperiksa. |
| Tipografi | Gunakan keluarga huruf dan fallback yang sudah dipakai proyek. Judul menetapkan tugas pengguna. Teks sumber, status penyimpanan, dan pesan kesalahan harus dapat dibaca di ponsel. |
| Warna | Gunakan aksen untuk tindakan utama atau pilihan aktif. Setiap status juga memiliki label teks. Uji pasangan teks dan latar pada keempat tema. |
| Tata letak | Pada layar sempit, dahulukan nama pekerjaan, tenggat, lalu tindakan. Riwayat dan rincian sumber dapat dibuka saat diperlukan. |
| Gerak | Untuk layar transaksi baru, gunakan umpan balik singkat pada perubahan status. Rujuk pengontrol gerak yang sudah ada. Pembuka Java Web memiliki koreografi dan pilihan lewati sendiri. |
| Bahasa | Tulis tindakan yang dilakukan, misalnya “Buka tugas”, “Simpan nilai”, atau “Coba simpan lagi”. Tampilkan “Belum dinilai” dan angka nol sebagai dua keadaan berbeda. |

Untuk layar transaksi baru, gunakan ENERGY 1, RHYTHM 2, dan MOTION 1 sebagai arah awal. Satu prioritas visual memandu tindakan, jeda antarbagian memisahkan pekerjaan dari riwayat, dan perubahan gerak mengikuti tindakan pengguna.

Periksa layar pada lebar 360, 390, 768, dan 1280 piksel, dengan keyboard, teks yang diperbesar, serta keadaan memuat, kosong, data tersedia, dan gagal. Catat kombinasi yang benar-benar diuji.

## Lebar layar dan urutan tampilan

| Lebar viewport | Pemakaian |
|---|---|
| Sampai 420 px | Kontrol ringkas pada ponsel sempit |
| Sampai 640 px | Formulir, daftar, dan panel untuk layar ponsel |
| Sampai 780 px | Navigasi laci. Sidebar desktop berlaku mulai 781 px. |
| Sampai 1120 px | Tata letak rapat pada laptop dan tablet lebar |

Gunakan `@container` untuk komponen yang menyesuaikan diri dengan ruangnya, seperti panel simulasi dan dasbor ketika sidebar terbuka. Aturan tinggi layar tetap memakai `@media` saat navigasi perlu menyesuaikan tinggi viewport.

Token `--z-*` berada di `css/app.css`. Dari bawah ke atas, urutan globalnya adalah header, latar laci, sidebar, menu, indikator progres, pembuka, notifikasi, tindakan cepat, panel navigasi ringkas, dan tooltip. Dialog native memakai top layer browser.

Letakkan gaya tampilan di lapisan `components`. Lapisan `state` menentukan prioritas keadaan seperti elemen tersembunyi dan navigasi aktif. Pengaturan reduced motion berada di `css/motion-control.css`.
