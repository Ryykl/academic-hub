# Evaluasi AI Tutor Java Web Programming

| Kelompok | Kasus | Pemeriksaan otomatis |
|---|---:|---|
| Konsep | 21 | Konteks modul dan rujukan Learning Steps yang diharapkan. |
| Kode | 21 | Contoh tersimpan, lingkungan eksekusi, label sumber, dan rujukan langkah belajar. Jika contoh tepat ditemukan, metadata sumbernya juga diperiksa. |
| Sumber | 21 | Learning Steps dan PPT dosen sebagai jenis bukti berbeda. Setiap berkas yang dipetakan harus memiliki tepat satu rujukan langsung yang dapat dibuka. |
| Konflik atau bukti kurang | 15 | Delapan pertanyaan tanpa dukungan, enam pertanyaan yang perlu ditinjau terhadap sumber, serta anomali pemetaan agenda RPS. |

Daftar pertanyaan dan bukti yang diharapkan tersedia di [spesifikasi 78 kasus](../sources/ai_knowledge/jwp_reasoning_benchmark_78.json). Setiap laporan JSON mencatat hasil, pemeriksaan, dan sumber per kasus.

## Hasil P2.2

[Laporan pemeriksaan bukti P2.2](evaluation/p2.2-jwp-evidence.json)

| Pengukuran | Hasil |
|---|---:|
| Pemeriksaan 78 kasus | 78/78 |
| Kontrol pencarian, fallback, dan tautan sumber | 5/5 |
| Contoh kode tepat dalam sumber langsung | 21/21 |
| Seluruh berkas terpetakan muncul sebagai sumber langsung | 21/21 |
| Jawaban Ollama aktual | 0/78 |

Uji API juga membuka rujukan Modul 09, 12, 13, 18, dan 21 pada rentang slide atau halaman yang dicantumkan. Uji percakapan mencakup perpindahan dari Modul 09 ke Modul 12 dalam satu sesi. Layanan Ollama belum dapat dijangkau selama pengujian.

## Hasil P2.1

[Laporan pemeriksaan bukti](evaluation/p2-jwp-evidence.json) · [Laporan pemeriksaan live](evaluation/p2-jwp-live.json)

| Pengukuran | Hasil |
|---|---:|
| Konsep | 21/21 |
| Kode | 21/21 |
| Sumber | 21/21 |
| Konflik atau bukti kurang | 15/15 |
| Kontrol pencarian, fallback, dan tautan sumber | 5/5 |
| Contoh kode tepat dalam sumber langsung | 21/21 |
| Semua berkas terpetakan dalam sumber langsung | 16/21 |
| Jawaban Ollama aktual | 0/78 |

Pada lima kasus sumber (`source-09`, `source-12`, `source-13`, `source-18`, `source-21`), masing-masing satu berkas tambahan tercatat di metadata modul. Percobaan live di lingkungan uji tertahan karena layanan Ollama lokal tidak dapat dijangkau, sehingga seluruh 78 kasus dilewati. Penilaian kualitas jawaban aktual masih terbuka.

## Jalankan evaluasi

Di folder Academic Hub, jalankan mode yang sesuai dengan kondisi server lokal.

```powershell
python tools/run_jwp_live_benchmark.py --mode evidence --all
python tools/run_jwp_live_benchmark.py --mode live --limit 6
python tools/run_jwp_live_benchmark.py --mode live --all
```

- **`evidence`** memeriksa 78 pertanyaan terhadap indeks nyata dengan satu penanda jawaban deterministik untuk memeriksa sitasi. Lima kontrol tambahan memeriksa pencarian tanpa inferensi, fallback ketika Ollama mati, serta tautan ke halaman RPS, slide PPT, dan langkah belajar.
- **`live`** memeriksa status layanan serta ketersediaan model `academic-tutor`, kemudian menyimpan jawaban model yang benar-benar dihasilkan. Jika layanan atau model belum siap, laporan berstatus `blocked` dan kasus tercatat `skipped`. Mode ini menandai jawaban yang masih perlu ditinjau.
- Hasil ditulis ke `reports/` di bawah folder proyek. Gunakan `--output` untuk menyimpan JSON di lokasi lain. Kode keluar `0` berarti pemeriksaan otomatis selesai, `1` berarti ada temuan, dan `2` berarti jalur live tertahan pada pemeriksaan awal.

## Penilaian jawaban model

1. Gunakan pertanyaan dan panduan peninjauan dari JSON. Buka sumber yang benar-benar dirujuk. Periksa kecocokan klaim dengan halaman, slide, atau langkah belajar.
2. Untuk kasus kode, periksa kecocokan runtime dan dependensi. Catat apakah jawaban mengatribusikan contoh yang direkonstruksi sebagai materi dosen atau mengklaim eksekusi dari hasil lint.
3. Untuk kasus konflik atau kekurangan bukti, periksa apakah jawaban menunjukkan bagian yang perlu dikonfirmasi. Contohnya agenda RPS 7 dan 14 yang belum memiliki topik terverifikasi, serta dua entri pada pertemuan 10.
4. Catat keputusan peninjau per kasus dan alasannya. Kualitas akademik dinilai dari jawaban aktual dan bukti yang mendukungnya. Pemeriksaan indeks sitasi menilai apakah penanda mengarah ke referensi yang tersedia.
