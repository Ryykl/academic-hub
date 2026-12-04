window.STAT2_COURSE_DATA = [
  {
    "id": 22,
    "group": "Statistik II",
    "title": "Konsep Statistika Deskriptif",
    "description": "Organisasi, sajikan, dan ringkas data memakai klasifikasi data, ukuran pemusatan (mean, median, modus), serta ukuran penyebaran (rentang, varians, standar deviasi).",
    "sourceFiles": [
      "stat2/Statistik II_P1.pptx"
    ],
    "steps": [
      {
        "title": "Langkah 1: Definisi dan tujuan statistika deskriptif",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Statistika deskriptif adalah metode untuk mengorganisasi, meringkas, dan menyajikan karakteristik utama kumpulan data secara kuantitatif. Tujuannya ada tiga: mengidentifikasi pola dan tren dalam data, menyampaikan informasi secara jelas dan ringkas, serta mendukung pengambilan keputusan awal berbasis data."
          }
        ],
        "id": "m22-s01",
        "sourceSlides": "PPT Statistik II pertemuan 1"
      },
      {
        "title": "Langkah 2: Pengumpulan dan klasifikasi data",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Tahap awal statistika adalah mengumpulkan data yang akurat dan relevan melalui survei (mengambil data dari sampel), observasi (mencatat kejadian nyata), atau eksperimen (menguji perlakuan dan hipotesis). Data kemudian diklasifikasikan menjadi data kualitatif (bersifat deskriptif/kategori) dan data kuantitatif (bersifat numerik) agar pemilihan analisis tepat."
          }
        ],
        "id": "m22-s02",
        "sourceSlides": "PPT Statistik II pertemuan 1"
      },
      {
        "title": "Langkah 3: Penyajian data visual dan tabular",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Data dapat disajikan dalam bentuk tabel, grafik batang (membandingkan kategori), grafik lingkaran (proporsi bagian terhadap keseluruhan), dan histogram (distribusi frekuensi data numerik kontinu). Pemilihan bentuk penyajian selalu mengikuti jenis data dan pesan yang ingin ditampilkan."
          }
        ],
        "id": "m22-s03",
        "sourceSlides": "PPT Statistik II pertemuan 1"
      },
      {
        "title": "Langkah 4: Ukuran pemusatan dan penyebaran data",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Ukuran pemusatan menggambarkan nilai tipikal dataset: rata-rata (mean), median (nilai tengah setelah data diurutkan), dan modus (nilai yang paling sering muncul). Ukuran penyebaran menggambarkan variabilitas data: rentang (selisih nilai maksimum dan minimum), varians (rata-rata kuadrat selisih dari mean), serta standar deviasi (akar kuadrat varians)."
          }
        ],
        "id": "m22-s04",
        "sourceSlides": "PPT Statistik II pertemuan 1"
      },
      {
        "title": "Langkah 5: Penerapan nyata dan batas cakupan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Statistika deskriptif rutin dipakai untuk analisis tren penjualan, survei kepuasan pelanggan, dan profil demografi populasi. Ingat batas cakupannya: statistika deskriptif hanya meringkas data yang diamati dan belum menarik kesimpulan generalisasi ke populasi lebih luas (yang menjadi tugas statistika inferensi)."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Pemusatan: Mean, Median, Modus | Penyebaran: Rentang = Max - Min, SD = sqrt(Varians)"
          }
        ],
        "id": "m22-s05",
        "sourceSlides": "PPT Statistik II pertemuan 1"
      },
      {
        "title": "Cek konsep",
        "type": "CHECKPOINT",
        "duration": "2 min",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih satu jawaban paling tepat untuk tiap pertanyaan cek konsep berikut."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Ukuran pemusatan mana yang paling tepat untuk menemukan nilai tengah setelah seluruh data numerik diurutkan dari terkecil hingga terbesar?",
                "options": [
                  "Varians",
                  "Median",
                  "Modus",
                  "Rentang"
                ],
                "answer": 1,
                "explanation": "Median adalah nilai tengah pada kumpulan data yang telah diurutkan, sehingga lebih tahan terhadap nilai ekstrem."
              },
              {
                "question": "Hubungan matematis antara standar deviasi dan varians adalah?",
                "options": [
                  "Varians selalu lebih kecil dari nol",
                  "Keduanya selalu sama dengan nilai modus",
                  "Standar deviasi adalah akar kuadrat dari varians",
                  "Standar deviasi adalah dua kali nilai rentang"
                ],
                "answer": 2,
                "explanation": "Standar deviasi merupakan akar kuadrat dari varians sehingga satuannya kembali sama dengan data asli."
              },
              {
                "question": "Bentuk penyajian data mana yang paling sesuai untuk memperlihatkan distribusi frekuensi data numerik kontinu dalam interval kelas?",
                "options": [
                  "Daftar teks tanpa angka",
                  "Diagram alir kode",
                  "Peta jaringan IP",
                  "Histogram"
                ],
                "answer": 3,
                "explanation": "Histogram menampilkan sebaran frekuensi data numerik kontinu berdasarkan interval kelas yang saling berdempetan."
              }
            ]
          }
        ],
        "id": "m22-s06",
        "sourceSlides": "PPT Statistik II pertemuan 1"
      }
    ]
  },
  {
    "id": 23,
    "group": "Statistik II",
    "title": "Konsep Statistika Inferensi",
    "description": "Terapkan konsep populasi, sampel representatif, distribusi sampling, estimasi parameter, interval kepercayaan, dan uji hipotesis (Galat Tipe I dan II).",
    "sourceFiles": [
      "stat2/Statistik II_P2.pptx"
    ],
    "steps": [
      {
        "title": "Langkah 1: Definisi, tujuan, populasi, dan sampel",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Statistika inferensi adalah metode untuk menarik kesimpulan dan menggeneralisasi temuan dari sampel ke populasi secara keseluruhan. Populasi adalah keseluruhan kelompok target penelitian, sedangkan sampel adalah sebagian kecil populasi yang wajib bersifat representatif agar hasil inferensi valid."
          }
        ],
        "id": "m23-s01",
        "sourceSlides": "PPT Statistik II pertemuan 2"
      },
      {
        "title": "Langkah 2: Distribusi sampling, Teori Limit Pusat, dan Standar Error",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Distribusi sampling adalah sebaran statistik (seperti rata-rata) yang dihitung dari banyak pengambilan sampel. Teori Limit Pusat (Central Limit Theorem) menyatakan bahwa distribusi sampling rata-rata cenderung mendekati normal seiring ukuran sampel membesar, bahkan bila populasi awalnya tidak normal. Standar error mengukur variabilitas distribusi sampling tersebut."
          }
        ],
        "id": "m23-s02",
        "sourceSlides": "PPT Statistik II pertemuan 2"
      },
      {
        "title": "Langkah 3: Estimasi parameter dan Interval Kepercayaan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Estimasi titik memberi satu angka dugaan parameter populasi (misalnya rata-rata sampel), sedangkan estimasi interval memberi rentang nilai dengan tingkat kepercayaan tertentu (umumnya 95% atau 99%). Estimator yang baik bersifat tidak bias dan efisien. Lebar interval kepercayaan dipengaruhi ukuran sampel, variabilitas data, dan tingkat kepercayaan."
          }
        ],
        "id": "m23-s03",
        "sourceSlides": "PPT Statistik II pertemuan 2"
      },
      {
        "title": "Langkah 4: Uji hipotesis, Kesalahan Tipe I, Tipe II, dan Kekuatan Uji",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Uji hipotesis membandingkan Hipotesis Nol (H0, biasanya menyatakan tidak ada efek atau perbedaan) dengan Hipotesis Alternatif (H1) pada taraf signifikansi alpha (umumnya 5%). Kesalahan Tipe I (alpha) terjadi saat menolak H0 yang sebenarnya benar (false positive). Kesalahan Tipe II (beta) terjadi saat gagal menolak H0 yang salah (false negative), sedangkan kekuatan uji (power = 1 - beta) adalah peluang mendeteksi efek yang benar-benar ada."
          }
        ],
        "id": "m23-s04",
        "sourceSlides": "PPT Statistik II pertemuan 2"
      },
      {
        "title": "Langkah 5: Penerapan dalam penelitian",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Statistika inferensi menjadi fondasi berbagai bidang: medis (menguji efektivitas obat atau terapi baru), ekonomi (memprediksi pertumbuhan dan analisis pasar), serta survei (mengukur opini publik atau preferensi konsumen dari sampel). Selalu periksa asumsi dan keterbatasan sampel sebelum menggeneralisasi hasil."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Tipe I = tolak H0 benar (peluang alpha) | Tipe II = gagal tolak H0 salah (peluang beta) | Power = 1 - beta"
          }
        ],
        "id": "m23-s05",
        "sourceSlides": "PPT Statistik II pertemuan 2"
      },
      {
        "title": "Cek konsep",
        "type": "CHECKPOINT",
        "duration": "2 min",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih satu jawaban paling tepat untuk tiap pertanyaan cek konsep berikut."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Kesalahan menolak Hipotesis Nol (H0) padahal H0 sebenarnya benar (false positive) disebut?",
                "options": [
                  "Estimasi titik tidak bias",
                  "Kesalahan Tipe I dengan peluang alpha",
                  "Kesalahan Tipe II dengan peluang beta",
                  "Kekuatan uji (1 - beta)"
                ],
                "answer": 1,
                "explanation": "Kesalahan Tipe I (alpha) adalah false positive, yaitu menyimpulkan ada efek padahal H0 benar."
              },
              {
                "question": "Apa pernyataan utama dari Teori Limit Pusat (Central Limit Theorem)?",
                "options": [
                  "Ukuran sampel kecil selalu menghasilkan interval kepercayaan paling sempit",
                  "Standar error selalu bernilai nol",
                  "Distribusi sampling rata-rata cenderung mendekati distribusi normal saat ukuran sampel cukup besar, meski populasi asal tidak normal",
                  "Semua data mentah di dunia pasti berbentuk garis lurus"
                ],
                "answer": 2,
                "explanation": "Teori Limit Pusat menjelaskan mengapa banyak uji parametrik berbasis rata-rata tetap dapat bekerja baik pada sampel cukup besar."
              },
              {
                "question": "Bagaimana perbandingan antara estimasi titik dan estimasi interval (interval kepercayaan)?",
                "options": [
                  "Estimasi titik selalu lebih akurat tanpa galat",
                  "Estimasi interval tidak dipengaruhi ukuran sampel",
                  "Keduanya hanya dipakai untuk data kualitatif",
                  "Estimasi titik memberi satu nilai dugaan tunggal, sedangkan estimasi interval memberi rentang nilai dengan tingkat kepercayaan tertentu"
                ],
                "answer": 3,
                "explanation": "Interval kepercayaan menambahkan informasi ketidakpastian dugaan melalui rentang nilai (misalnya 95%)."
              }
            ]
          }
        ],
        "id": "m23-s06",
        "sourceSlides": "PPT Statistik II pertemuan 2"
      }
    ]
  },
  {
    "id": 24,
    "group": "Statistik II",
    "title": "Korelasi Product Moment Pearson",
    "description": "Hitung koefisien Pearson dari pasangan data kuantitatif, lalu jelaskan arah hubungan linier dan batas kesimpulannya.",
    "sourceFiles": [
      "stat2/Statistik II_P3.pptx"
    ],
    "steps": [
      {
        "title": "Baca pola sebelum menghitung",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Setiap peserta menyumbang satu pasangan jam latihan dan skor kuis. Gambar diagram pencar dengan jam latihan di sumbu horizontal. Periksa apakah hubungan tampak linier dan apakah ada titik ekstrem yang dapat mengubah koefisien."
          }
        ],
        "id": "m24-s01",
        "sourceSlides": "PPT Statistik II pertemuan 3"
      },
      {
        "title": "Hitung koefisien",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Kurangi masing-masing nilai X dan Y dengan rata-ratanya. Jumlahkan hasil kali kedua selisih untuk pembilang. Bagi dengan akar hasil kali jumlah kuadrat selisih X dan jumlah kuadrat selisih Y. Di spreadsheet, gunakan CORREL(B2:B9,C2:C9), atau pemisah argumen sesuai pengaturan lokal."
          }
        ],
        "id": "m24-s02",
        "sourceSlides": "PPT Statistik II pertemuan 3"
      },
      {
        "title": "Tafsirkan hasil",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Nilai r berada antara −1 dan +1 bila kedua variabel memiliki variasi. Tanda r menunjukkan arah, sedangkan |r| menunjukkan kekuatan hubungan linier. Nilai mendekati nol berarti hubungan linier lemah dan masih dapat menyisakan pola nonlinier. Hubungan pada sampel latihan saja belum cukup untuk menyimpulkan sebab-akibat."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "r = Σ[(x − x̄)(y − ȳ)] / √(Σ(x − x̄)² × Σ(y − ȳ)²)"
          },
          {
            "type": "h",
            "text": "Data latihan"
          },
          {
            "type": "list",
            "items": [
              "A: jam_latihan 1, skor_kuis 54",
              "B: jam_latihan 2, skor_kuis 62",
              "C: jam_latihan 3, skor_kuis 57",
              "D: jam_latihan 4, skor_kuis 70",
              "E: jam_latihan 5, skor_kuis 65",
              "F: jam_latihan 6, skor_kuis 75",
              "G: jam_latihan 7, skor_kuis 76",
              "H: jam_latihan 8, skor_kuis 81"
            ]
          },
          {
            "type": "p",
            "text": "Berkas data: statistik-ii-pearson-sintetis.csv"
          }
        ],
        "id": "m24-s03",
        "sourceSlides": "PPT Statistik II pertemuan 3"
      },
      {
        "title": "Latihan interpretasi",
        "type": "CHECKPOINT",
        "duration": "2 min",
        "blocks": [
          {
            "type": "p",
            "text": "Hitung r dengan tiga angka desimal. Pilih interpretasi hubungan pada data ini dan kesimpulan yang didukung oleh latihan."
          },
          {
            "type": "callout",
            "title": "Pilihan interpretasi",
            "text": "Hubungan linier positif yang kuat pada data ini (positive); Hubungan linier negatif yang kuat pada data ini (negative); Hubungan linier mendekati nol pada data ini (none)"
          },
          {
            "type": "callout",
            "title": "Pilihan kesimpulan",
            "text": "Data menunjukkan asosiasi pada sampel latihan (association); Jam latihan terbukti menyebabkan kenaikan skor (causal); Pola berlaku pada setiap kelompok mahasiswa (universal)"
          }
        ],
        "id": "m24-s04",
        "sourceSlides": "PPT Statistik II pertemuan 3"
      }
    ]
  },
  {
    "id": 25,
    "group": "Statistik II",
    "title": "Analisis Korelasi Rank Spearman",
    "description": "Hitung dan tafsirkan korelasi Rank Spearman (rho) untuk data ordinal atau data non-normal yang berhubungan secara monotonik.",
    "sourceFiles": [
      "stat2/Statistik II_P4.pptx"
    ],
    "steps": [
      {
        "title": "Langkah 1: Konsep inti dan kegunaan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Korelasi Rank Spearman mengukur kekuatan dan arah hubungan monotonik antara dua variabel. Metode ini berguna ketika data berskala ordinal atau tidak memenuhi asumsi normalitas yang disyaratkan korelasi Pearson."
          }
        ],
        "id": "m25-s01",
        "sourceSlides": "PPT Statistik II pertemuan 4"
      },
      {
        "title": "Langkah 2: Asumsi yang perlu diperiksa",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pastikan tiga hal sebelum menghitung: variabel berskala ordinal atau dapat diubah menjadi peringkat (rank), hubungan antarvariabel bersifat monotonik (cenderung naik atau turun searah meski tidak harus garis lurus), dan tiap pasangan observasi saling independen."
          }
        ],
        "id": "m25-s02",
        "sourceSlides": "PPT Statistik II pertemuan 4"
      },
      {
        "title": "Langkah 3: Prosedur perhitungan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Urutkan dan beri peringkat pada masing-masing variabel, hitung selisih peringkat (d) untuk setiap pasangan data, kuadratkan tiap selisih (d^2), lalu hitung koefisien rho dengan rumus Spearman."
          }
        ],
        "id": "m25-s03",
        "sourceSlides": "PPT Statistik II pertemuan 4"
      },
      {
        "title": "Langkah 4: Interpretasi, signifikansi, dan contoh penerapan",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Nilai rho berada di rentang -1 sampai +1: mendekati +1 berarti hubungan positif kuat, mendekati -1 berarti hubungan negatif kuat, dan mendekati 0 berarti lemah atau tidak ada korelasi. Uji signifikansi dilakukan dengan membandingkan nilai p terhadap alpha (misalnya 0,05). Contoh penerapannya meliputi hubungan peringkat kepuasan pelanggan dengan jumlah pembelian, serta peringkat kinerja karyawan dengan lama bekerja."
          }
        ],
        "id": "m25-s04",
        "sourceSlides": "PPT Statistik II pertemuan 4"
      },
      {
        "title": "Langkah 5: Kelebihan dan keterbatasan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Keunggulan Spearman adalah tidak memerlukan asumsi distribusi normal dan lebih tahan terhadap outlier. Keterbatasannya, daya uji Spearman lebih rendah dibanding Pearson jika data sebenarnya memenuhi syarat parametrik."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "rho = 1 - (6 * sum(d^2)) / (n * (n^2 - 1)) | Rentang: -1 <= rho <= +1 | Signifikan jika p < alpha"
          }
        ],
        "id": "m25-s05",
        "sourceSlides": "PPT Statistik II pertemuan 4"
      },
      {
        "title": "Cek konsep",
        "type": "CHECKPOINT",
        "duration": "2 min",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih satu jawaban paling tepat untuk tiap pertanyaan cek konsep berikut."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Kapan korelasi Rank Spearman lebih tepat dipilih dibanding korelasi Pearson?",
                "options": [
                  "Saat semua data bernilai konstan",
                  "Saat data berskala ordinal atau tidak memenuhi asumsi normalitas",
                  "Saat variabel hanya berjumlah satu",
                  "Saat ingin membandingkan rata-rata empat kelompok sekaligus"
                ],
                "answer": 1,
                "explanation": "Spearman adalah metode non-parametrik berbasis peringkat untuk data ordinal atau data yang tidak berdistribusi normal."
              },
              {
                "question": "Urutan prosedur perhitungan korelasi Rank Spearman yang benar adalah?",
                "options": [
                  "Ubah data menjadi logaritma -> jalankan uji Levene -> hitung F",
                  "Urutkan data -> hapus nilai terkecil dan terbesar -> hitung modus",
                  "Beri peringkat tiap data -> hitung selisih rank (d) -> kuadratkan selisih (d^2) -> hitung koefisien",
                  "Hitung varians -> bagi dengan mean -> tarik akar kuadrat"
                ],
                "answer": 2,
                "explanation": "Prosedur Spearman bekerja pada peringkat data dan jumlah kuadrat selisih peringkat (sum d^2)."
              },
              {
                "question": "Apa arti nilai koefisien Spearman mendekati -1 dengan p-value < 0,05?",
                "options": [
                  "Tidak ada hubungan antara kedua variabel",
                  "Data pasti berdistribusi normal sempurna",
                  "Hubungan bersifat positif kuat",
                  "Terdapat hubungan monotonik negatif yang kuat dan signifikan secara statistik"
                ],
                "answer": 3,
                "explanation": "Nilai mendekati -1 menandakan hubungan negatif kuat dan p < 0,05 menunjukkan hubungan signifikan."
              }
            ]
          }
        ],
        "id": "m25-s06",
        "sourceSlides": "PPT Statistik II pertemuan 4"
      }
    ]
  },
  {
    "id": 26,
    "group": "Statistik II",
    "title": "Analisis Korelasi Point Serial",
    "description": "Hitung dan tafsirkan koefisien korelasi antara dua variabel berurutan (X dan Y), periksa asumsinya, serta pahami konteks serial waktu maupun point-biserial.",
    "sourceFiles": [
      "stat2/Statistik II_P5.pptx"
    ],
    "steps": [
      {
        "title": "Langkah 1: Pengertian dan variabel yang terlibat",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pada modul dosen Pertemuan 5, korelasi point serial dibahas sebagai teknik untuk mengukur hubungan antara dua variabel yang diukur pada titik waktu berurutan, misalnya nilai ujian semester sebelumnya (variabel X / prediktor) dengan nilai ujian semester sekarang (variabel Y / respon)."
          }
        ],
        "id": "m26-s01",
        "sourceSlides": "PPT Statistik II pertemuan 5"
      },
      {
        "title": "Langkah 2: Asumsi analisis",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Sebelum menghitung dan menafsirkan koefisien, periksa tiga asumsi dasar pada modul: data berdistribusi normal, observasi pasangan memenuhi syarat analisis yang ditetapkan, dan hubungan antara variabel X dan Y bersifat linier."
          }
        ],
        "id": "m26-s02",
        "sourceSlides": "PPT Statistik II pertemuan 5"
      },
      {
        "title": "Langkah 3: Rumus dan langkah perhitungan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Langkah analisis terdiri dari empat tahap: kumpulkan data pasangan X dan Y, hitung mean dan standar deviasi untuk X dan Y, hitung koefisien korelasi dengan rumus rho = Cov(X, Y) / (SD(X) * SD(Y)), lalu interpretasikan hasilnya."
          }
        ],
        "id": "m26-s03",
        "sourceSlides": "PPT Statistik II pertemuan 5"
      },
      {
        "title": "Langkah 4: Interpretasi nilai dan contoh penerapan",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Koefisien berkisar antara -1 sampai +1: nilai positif tinggi menunjukkan hubungan searah yang kuat, nilai negatif mendekati -1 menunjukkan hubungan berlawanan arah yang kuat, dan nilai mendekati 0 menunjukkan tidak ada hubungan linier. Contoh kasus pada modul menganalisis hubungan penjualan es krim dan suhu udara selama beberapa hari atau minggu."
          }
        ],
        "id": "m26-s04",
        "sourceSlides": "PPT Statistik II pertemuan 5"
      },
      {
        "title": "Langkah 5: Kelebihan, keterbatasan, dan catatan istilah",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Metode ini mudah dihitung dan dipahami untuk melihat keterkaitan linier dua variabel berurutan, tetapi terbatas pada hubungan linier dan rentan salah tafsir bila asumsi dilanggar. Catatan tambahan untuk ujian: di literatur statistika lain, istilah 'point-biserial' juga merujuk khusus pada korelasi antara satu variabel biner (0/1) dan satu variabel kontinu, sedangkan korelasi antar titik waktu berurutan lazim disebut korelasi serial (autokorelasi)."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "rho = Cov(X, Y) / (SD(X) * SD(Y)) | Rentang: -1 <= rho <= +1"
          }
        ],
        "id": "m26-s05",
        "sourceSlides": "PPT Statistik II pertemuan 5"
      },
      {
        "title": "Cek konsep",
        "type": "CHECKPOINT",
        "duration": "2 min",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih satu jawaban paling tepat untuk tiap pertanyaan cek konsep berikut."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Dalam pembahasan modul Pertemuan 5, apa peran variabel X dan variabel Y pada analisis dua titik waktu berurutan?",
                "options": [
                  "X selalu berupa data kategorikal tanpa angka",
                  "X adalah variabel prediktor pada waktu sebelumnya, sedangkan Y adalah variabel respon pada waktu sekarang",
                  "X dan Y keduanya adalah nilai konstan",
                  "Y diukur lebih dulu daripada X"
                ],
                "answer": 1,
                "explanation": "Modul mendefinisikan X sebagai variabel pada titik waktu sebelumnya (prediktor) dan Y pada titik waktu sekarang (respon)."
              },
              {
                "question": "Rumus koefisien korelasi yang digunakan pada modul Pertemuan 5 adalah?",
                "options": [
                  "rho = Varians(X) / Varians(Y)",
                  "rho = Max(X) - Min(Y)",
                  "rho = Cov(X, Y) / (SD(X) * SD(Y))",
                  "rho = Mean(X) + Mean(Y)"
                ],
                "answer": 2,
                "explanation": "Kovariansi antara X dan Y dibagi hasil kali standar deviasi X dan standar deviasi Y menghasilkan koefisien pada rentang -1 hingga +1."
              },
              {
                "question": "Apa keterbatasan utama teknik korelasi ini yang dicatat pada modul?",
                "options": [
                  "Tidak dapat menghasilkan nilai negatif",
                  "Hanya berlaku untuk tiga variabel sekaligus",
                  "Tidak bisa dipakai pada data suhu dan penjualan",
                  "Hanya mengukur hubungan linier dan rentan meleset bila asumsi data tidak terpenuhi"
                ],
                "answer": 3,
                "explanation": "Koefisien berbasis kovariansi hanya menangkap pola linier dan sensitif terhadap pelanggaran asumsi normalitas atau outlier."
              }
            ]
          }
        ],
        "id": "m26-s06",
        "sourceSlides": "PPT Statistik II pertemuan 5"
      }
    ]
  },
  {
    "id": 27,
    "group": "Statistik II",
    "title": "Analisis Ragam (ANOVA)",
    "description": "Terapkan ANOVA untuk membandingkan rata-rata lebih dari dua kelompok, bedakan ANOVA satu arah/dua arah/MANOVA, dan lakukan uji post-hoc.",
    "sourceFiles": [
      "stat2/Statistik II_P6.pptx"
    ],
    "steps": [
      {
        "title": "Langkah 1: Definisi dan tujuan ANOVA",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "ANOVA (Analysis of Variance) membandingkan rata-rata dua kelompok atau lebih untuk melihat apakah ada perbedaan yang signifikan. ANOVA bekerja dengan memecah variasi total data menjadi variasi antar kelompok dan variasi dalam kelompok."
          }
        ],
        "id": "m27-s01",
        "sourceSlides": "PPT Statistik II pertemuan 6"
      },
      {
        "title": "Langkah 2: Asumsi prasyarat ANOVA",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Tiga asumsi utama wajib diperiksa: data tiap kelompok berdistribusi normal, varians antar kelompok homogen, dan observasi saling independen. Pelanggaran asumsi dapat membuat hasil uji F tidak akurat."
          }
        ],
        "id": "m27-s02",
        "sourceSlides": "PPT Statistik II pertemuan 6"
      },
      {
        "title": "Langkah 3: Jenis ANOVA dan langkah pengujian",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih ANOVA Satu Arah (One-Way) untuk satu faktor independen (misalnya jenis pupuk terhadap hasil panen padi), ANOVA Dua Arah (Two-Way) untuk dua faktor independen beserta interaksinya (misalnya jenis pupuk dan dosis air), atau MANOVA bila ada beberapa variabel dependen. Alur ujinya: rumuskan H0 dan H1, hitung statistik F, tentukan nilai p dari distribusi F, lalu tolak H0 jika p < alpha."
          }
        ],
        "id": "m27-s03",
        "sourceSlides": "PPT Statistik II pertemuan 6"
      },
      {
        "title": "Langkah 4: Interpretasi dan uji Post-Hoc",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Hasil ANOVA yang signifikan (p < alpha) hanya memberi tahu bahwa minimal ada satu pasangan kelompok yang rata-ratanya berbeda, bukan kelompok mana yang berbeda. Lanjutkan dengan uji post-hoc seperti Tukey, Bonferroni, atau Scheffe untuk menemukan pasangan kelompok yang berbeda signifikan."
          }
        ],
        "id": "m27-s04",
        "sourceSlides": "PPT Statistik II pertemuan 6"
      },
      {
        "title": "Langkah 5: Kelebihan dan keterbatasan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "ANOVA menghemat pengujian dibanding banyak uji-t berulang karena dapat membandingkan lebih dari dua kelompok sekaligus. Keterbatasannya, ANOVA memiliki asumsi ketat, sensitif terhadap outlier, dan tidak langsung menunjukkan arah perbedaan tanpa uji lanjutan."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "F = Varians Antar Kelompok (MSB) / Varians Dalam Kelompok (MSW) | Jika p < alpha -> lanjut uji Post-Hoc (Tukey/Bonferroni/Scheffe)"
          }
        ],
        "id": "m27-s05",
        "sourceSlides": "PPT Statistik II pertemuan 6"
      },
      {
        "title": "Cek konsep",
        "type": "CHECKPOINT",
        "duration": "2 min",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih satu jawaban paling tepat untuk tiap pertanyaan cek konsep berikut."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Mengapa uji Post-Hoc (seperti Tukey atau Bonferroni) diperlukan setelah hasil ANOVA dinyatakan signifikan?",
                "options": [
                  "Untuk menghitung koefisien korelasi Pearson",
                  "Untuk mengetahui pasangan kelompok mana yang rata-ratanya berbeda signifikan",
                  "Untuk menguji normalitas data sebelum ANOVA",
                  "Untuk menggabungkan semua kelompok menjadi satu"
                ],
                "answer": 1,
                "explanation": "ANOVA hanya menguji apakah ada perbedaan secara keseluruhan; uji post-hoc mengidentifikasi pasangan kelompok spesifik yang berbeda."
              },
              {
                "question": "Peneliti ingin menguji pengaruh jenis pupuk dan dosis air (beserta interaksinya) terhadap hasil panen padi. Jenis ANOVA mana yang paling tepat?",
                "options": [
                  "Uji Korelasi Rank Spearman",
                  "Regresi Linier Sederhana",
                  "ANOVA Satu Arah (One-Way ANOVA)",
                  "ANOVA Dua Arah (Two-Way ANOVA)"
                ],
                "answer": 3,
                "explanation": "ANOVA Dua Arah digunakan ketika terdapat dua faktor independen dan kita ingin menganalisis efek utama maupun interaksinya."
              },
              {
                "question": "Tiga asumsi utama yang harus dipenuhi sebelum menjalankan ANOVA klasik adalah?",
                "options": [
                  "Data harus berskala nominal saja",
                  "Jumlah kelompok maksimal dua",
                  "Semua kelompok harus memiliki rata-rata sama",
                  "Normalitas, homogenitas varians, dan independensi observasi"
                ],
                "answer": 3,
                "explanation": "ANOVA klasik mensyaratkan distribusi normal per kelompok, kesamaan varians (homogenitas), dan independensi data."
              }
            ]
          }
        ],
        "id": "m27-s06",
        "sourceSlides": "PPT Statistik II pertemuan 6"
      }
    ]
  },
  {
    "id": 28,
    "group": "Statistik II",
    "title": "Regresi Linier Sederhana",
    "description": "Susun persamaan regresi linier sederhana Y = a + bX, tafsirkan intersep dan kemiringan, serta evaluasi signifikansi model (Uji F, Uji t) dan R^2.",
    "sourceFiles": [
      "stat2/Statistik II_P7.pptx"
    ],
    "steps": [
      {
        "title": "Langkah 1: Definisi dan tujuan model",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Regresi linier sederhana memodelkan hubungan garis lurus antara satu variabel independen (X) dan satu variabel dependen (Y). Tujuannya menemukan garis lurus terbaik untuk memprediksi nilai Y berdasarkan X, misalnya memprediksi harga rumah dari luas tanah, penjualan dari anggaran iklan, atau hasil panen dari curah hujan."
          }
        ],
        "id": "m28-s01",
        "sourceSlides": "PPT Statistik II pertemuan 7"
      },
      {
        "title": "Langkah 2: Empat asumsi utama",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Sebelum menafsirkan model, periksa empat asumsi: hubungan antara X dan Y bersifat linier, residual saling independen, varians residual konstan di semua tingkat X (homoskedastisitas), dan residual berdistribusi normal."
          }
        ],
        "id": "m28-s02",
        "sourceSlides": "PPT Statistik II pertemuan 7"
      },
      {
        "title": "Langkah 3: Menyusun persamaan dan menafsirkan koefisien",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Setelah data dikumpulkan, hitung kemiringan (b) dan intersep (a) lalu tulis persamaan Y = a + bX. Intersep (a) menyatakan nilai prediksi Y saat X = 0, sedangkan kemiringan (b) menyatakan rata-rata perubahan Y untuk setiap kenaikan satu unit X."
          }
        ],
        "id": "m28-s03",
        "sourceSlides": "PPT Statistik II pertemuan 7"
      },
      {
        "title": "Langkah 4: Uji signifikansi model, koefisien, dan R^2",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Gunakan Uji F untuk menilai apakah model secara keseluruhan signifikan (tolak H0 jika p < 0,05) dan Uji t untuk menguji apakah koefisien kemiringan b berbeda signifikan dari nol (H0: b = 0). Koefisien determinasi (R^2) berada antara 0 dan 1 untuk mengukur proporsi varians Y yang dijelaskan oleh X (nilai 1 berarti 100% varians terjelaskan)."
          }
        ],
        "id": "m28-s04",
        "sourceSlides": "PPT Statistik II pertemuan 7"
      },
      {
        "title": "Langkah 5: Keterbatasan dan perluasan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Regresi linier sederhana terbatas pada satu variabel independen dan mengasumsikan hubungan lurus. Jika fenomena dipengaruhi lebih dari satu prediktor, perluas model ke Regresi Ganda."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Y = a + bX | H0 (Uji t): b = 0 | Tolak H0 jika p < 0,05 | 0 <= R^2 <= 1"
          }
        ],
        "id": "m28-s05",
        "sourceSlides": "PPT Statistik II pertemuan 7"
      },
      {
        "title": "Cek konsep",
        "type": "CHECKPOINT",
        "duration": "2 min",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih satu jawaban paling tepat untuk tiap pertanyaan cek konsep berikut."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Pada persamaan regresi linier sederhana Y = 50 + 4X (X = anggaran iklan, Y = penjualan), apa makna angka 4 (kemiringan b)?",
                "options": [
                  "Nilai p-value uji t adalah 0,04",
                  "Setiap kenaikan 1 satuan anggaran iklan diperkirakan menaikkan rata-rata penjualan sebesar 4 satuan",
                  "Penjualan selalu bernilai 4 saat anggaran iklan nol",
                  "Model menjelaskan 4% varians penjualan"
                ],
                "answer": 1,
                "explanation": "Kemiringan (b) menunjukkan perubahan rata-rata variabel dependen untuk setiap kenaikan satu unit variabel independen."
              },
              {
                "question": "Apa arti nilai koefisien determinasi R^2 = 0,75 pada model regresi linier sederhana?",
                "options": [
                  "75% data tidak berdistribusi normal",
                  "Model tidak signifikan karena R^2 < 1",
                  "75% variasi pada variabel dependen dapat dijelaskan oleh variabel independen dalam model",
                  "Kemiringan garis regresi bernilai 0,75"
                ],
                "answer": 2,
                "explanation": "R^2 mengukur proporsi varians variabel dependen yang berhasil dijelaskan oleh variabel independen."
              },
              {
                "question": "Kapan model perlu diperluas dari regresi linier sederhana menjadi regresi berganda?",
                "options": [
                  "Ketika variabel dependen tidak memiliki nilai",
                  "Ketika sampel berjumlah kurang dari tiga",
                  "Ketika semua nilai X identik",
                  "Ketika variabel dependen dipengaruhi oleh dua atau lebih variabel independen"
                ],
                "answer": 3,
                "explanation": "Regresi linier sederhana hanya menampung satu prediktor; beberapa prediktor memerlukan regresi berganda."
              }
            ]
          }
        ],
        "id": "m28-s06",
        "sourceSlides": "PPT Statistik II pertemuan 7"
      }
    ]
  },
  {
    "id": 29,
    "group": "Statistik II",
    "title": "Korelasi Ganda",
    "description": "Analisis kekuatan hubungan simultan antara satu variabel dependen dengan dua atau lebih variabel independen, periksa asumsi multikolinearitas, dan tafsirkan R serta R^2.",
    "sourceFiles": [
      "stat2/Statistik II_P8.pptx"
    ],
    "steps": [
      {
        "title": "Langkah 1: Pengertian dan tujuan korelasi ganda",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Korelasi ganda mengukur kekuatan hubungan simultan antara satu variabel dependen (Y) dengan dua atau lebih variabel independen (X1, X2, ...). Tujuannya menilai seberapa erat gabungan prediktor berhubungan dengan Y sebagai dasar prediksi dan pengambilan keputusan."
          }
        ],
        "id": "m29-s01",
        "sourceSlides": "PPT Statistik II pertemuan 8"
      },
      {
        "title": "Langkah 2: Asumsi yang harus dipenuhi",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Periksa empat syarat utama: data mengikuti distribusi normal, tidak ada hubungan linier sempurna antar variabel independen, tidak ada multikolinearitas tinggi antar prediktor, dan data bebas dari outlier ekstrem yang menarik koefisien."
          }
        ],
        "id": "m29-s02",
        "sourceSlides": "PPT Statistik II pertemuan 8"
      },
      {
        "title": "Langkah 3: Metode perhitungan dan hubungan dengan regresi",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Korelasi ganda dihitung memakai rumus korelasi ganda (R) yang berkaitan langsung dengan metode kuadrat terkecil (OLS) pada analisis regresi berganda. Kuadratnya (R^2) menunjukkan proporsi variasi Y yang dijelaskan bersama oleh seluruh prediktor."
          }
        ],
        "id": "m29-s03",
        "sourceSlides": "PPT Statistik II pertemuan 8"
      },
      {
        "title": "Langkah 4: Membaca kekuatan hubungan dan contoh kasus",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Secara umum, nilai R mendekati 0 berarti hubungan lemah, sekitar 0,3 sampai 0,7 tergolong sedang, dan mendekati 1 tergolong kuat. Contoh kasus pada modul mencakup bisnis (penjualan terhadap biaya iklan dan kualitas produk), pendidikan (nilai ujian terhadap jam belajar dan motivasi), serta kesehatan (tekanan darah terhadap usia dan kolesterol)."
          }
        ],
        "id": "m29-s04",
        "sourceSlides": "PPT Statistik II pertemuan 8"
      },
      {
        "title": "Langkah 5: Catatan kritis tentang rentang nilai R",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Meski slide pengantar mencantumkan ilustrasi -1 untuk arah negatif seperti pada korelasi sederhana, secara matematis koefisien korelasi ganda R selalu bernilai non-negatif antara 0 dan 1 (0 <= R <= 1). Arah pengaruh positif atau negatif dari masing-masing variabel bebas dilihat pada koefisien korelasi parsial atau koefisien regresi b1, b2."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "R_y.12 = sqrt((r_y1^2 + r_y2^2 - 2 * r_y1 * r_y2 * r_12) / (1 - r_12^2)) | 0 <= R <= 1"
          }
        ],
        "id": "m29-s05",
        "sourceSlides": "PPT Statistik II pertemuan 8"
      },
      {
        "title": "Cek konsep",
        "type": "CHECKPOINT",
        "duration": "2 min",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih satu jawaban paling tepat untuk tiap pertanyaan cek konsep berikut."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Jika korelasi ganda R antara (jam belajar, motivasi) dan nilai ujian adalah 0,70, berapa persen variasi nilai ujian yang dijelaskan bersama?",
                "options": [
                  "14%",
                  "70%",
                  "49%",
                  "30%"
                ],
                "answer": 2,
                "explanation": "Koefisien determinasi R^2 = 0,70^2 = 0,49, berarti 49% variasi Y dijelaskan secara simultan oleh kedua prediktor."
              },
              {
                "question": "Mengapa multikolinearitas tinggi antar variabel independen menjadi masalah dalam analisis korelasi dan regresi ganda?",
                "options": [
                  "Ukuran sampel berubah menjadi nol",
                  "Rumus rata-rata tidak dapat dihitung",
                  "Prediktor saling tumpang tindih kuat sehingga kontribusi masing-masing sulit dipisahkan secara stabil",
                  "Variabel dependen otomatis menjadi bernilai negatif"
                ],
                "answer": 2,
                "explanation": "Multikolinearitas membuat estimasi pengaruh individu tiap variabel bebas menjadi tidak stabil."
              },
              {
                "question": "Di mana kita melihat arah hubungan positif atau negatif masing-masing prediktor karena koefisien korelasi ganda R selalu berada di rentang 0 sampai 1?",
                "options": [
                  "Pada nilai derajat bebas sampel",
                  "Pada jumlah baris tabel data",
                  "Pada nomor halaman RPS",
                  "Pada tanda koefisien korelasi parsial atau koefisien regresi (b1, b2) tiap prediktor"
                ],
                "answer": 3,
                "explanation": "R hanya mengukur keeratan gabungan (0 sampai 1), sedangkan tanda +/- tiap prediktor terlihat pada koefisien parsial atau regresi."
              }
            ]
          }
        ],
        "id": "m29-s06",
        "sourceSlides": "PPT Statistik II pertemuan 8"
      }
    ]
  },
  {
    "id": 30,
    "group": "Statistik II",
    "title": "Regresi Ganda",
    "description": "Susun model regresi berganda memakai OLS, uji signifikansi simultan (Uji F) dan parsial (Uji t), serta evaluasi asumsi dan keterbatasannya.",
    "sourceFiles": [
      "stat2/Statistik II_P9.pptx"
    ],
    "steps": [
      {
        "title": "Langkah 1: Konsep dasar regresi ganda",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Regresi ganda menganalisis hubungan antara satu variabel dependen (yang diprediksi) dengan dua atau lebih variabel independen (prediktor). Model ini dipakai untuk mencari persamaan linier terbaik, memprediksi nilai Y, dan mengukur pengaruh masing-masing variabel bebas."
          }
        ],
        "id": "m30-s01",
        "sourceSlides": "PPT Statistik II pertemuan 9"
      },
      {
        "title": "Langkah 2: Empat asumsi klasik regresi ganda",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Model regresi ganda menuntut empat asumsi utama: linieritas hubungan antarvariabel, normalitas residual, homoskedastisitas (varians residual seragam di semua nilai prediktor), dan tidak adanya kolinearitas sempurna (multikolinearitas berat) antar prediktor."
          }
        ],
        "id": "m30-s02",
        "sourceSlides": "PPT Statistik II pertemuan 9"
      },
      {
        "title": "Langkah 3: Estimasi koefisien (OLS) dan pengujian signifikansi",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Metode Kuadrat Terkecil (Ordinary Least Squares / OLS) mencari koefisien regresi yang meminimalkan jumlah kuadrat residual. Kelayakan model diperiksa lewat dua uji: Uji F untuk menguji signifikansi model secara keseluruhan (simultan), dan Uji t untuk menguji signifikansi koefisien masing-masing variabel independen secara parsial."
          }
        ],
        "id": "m30-s03",
        "sourceSlides": "PPT Statistik II pertemuan 9"
      },
      {
        "title": "Langkah 4: Interpretasi hasil dan penerapan nyata",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Tiap koefisien b_i menyatakan perkiraan perubahan Y untuk kenaikan 1 satuan X_i dengan prediktor lain dianggap tetap. Penerapan nyatanya luas: bisnis (prediksi penjualan dan analisis pasar), ekonometri (pertumbuhan ekonomi dan inflasi), kedokteran (faktor risiko penyakit), dan psikologi (variabel psikis terhadap perilaku)."
          }
        ],
        "id": "m30-s04",
        "sourceSlides": "PPT Statistik II pertemuan 9"
      },
      {
        "title": "Langkah 5: Kelebihan, keterbatasan, dan praktik perangkat lunak",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Regresi ganda unggul untuk memodelkan fenomena kompleks secara menyeluruh, tetapi sensitif terhadap pelanggaran asumsi, ukuran sampel yang terlalu kecil, dan masalah kolinearitas. Gunakan perangkat lunak statistik (seperti SPSS, R, atau Python) untuk menghitung estimasi dan pemeriksaan diagnostik secara akurat."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Y_hat = a + b1*X1 + b2*X2 + ... + bk*Xk | Estimasi: OLS | Uji simultan: F, Uji parsial: t"
          }
        ],
        "id": "m30-s05",
        "sourceSlides": "PPT Statistik II pertemuan 9"
      },
      {
        "title": "Cek konsep",
        "type": "CHECKPOINT",
        "duration": "2 min",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih satu jawaban paling tepat untuk tiap pertanyaan cek konsep berikut."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Apa tujuan metode Kuadrat Terkecil (OLS) saat mengestimasi koefisien regresi ganda?",
                "options": [
                  "Mengubah model regresi menjadi uji validitas",
                  "Mencari persamaan regresi yang meminimalkan jumlah kuadrat residual",
                  "Menyamakan seluruh nilai variabel independen menjadi nol",
                  "Menghapus semua data yang berada di atas rata-rata"
                ],
                "answer": 1,
                "explanation": "OLS menentukan intersep dan koefisien kemiringan dengan meminimalkan total kuadrat selisih antara nilai aktual dan prediksi."
              },
              {
                "question": "Apa perbedaan peran Uji F dan Uji t dalam pengujian signifikansi model regresi ganda?",
                "options": [
                  "Uji t menggantikan pemeriksaan normalitas residual",
                  "Keduanya menghasilkan keputusan yang selalu identik untuk semua variabel",
                  "Uji F menilai signifikansi model secara keseluruhan, sedangkan Uji t menilai signifikansi tiap koefisien variabel independen secara parsial",
                  "Uji F hanya menguji konstanta a, sedangkan Uji t menguji jumlah sampel"
                ],
                "answer": 2,
                "explanation": "Uji F memeriksa kecocokan simultan seluruh prediktor; Uji t memeriksa kontribusi masing-masing prediktor."
              },
              {
                "question": "Pada model Y = 10 + 3,2X1 - 0,8X2, bagaimana menafsirkan koefisien b1 = 3,2?",
                "options": [
                  "Nilai Y selalu 3,2 untuk semua observasi",
                  "X1 dan X2 pasti berkorelasi sempurna",
                  "Model pasti tidak memiliki residual",
                  "Setiap kenaikan 1 satuan X1 diperkirakan menaikkan Y sebesar 3,2 satuan dengan X2 dianggap tetap"
                ],
                "answer": 3,
                "explanation": "Koefisien regresi parsial mengukur perubahan rata-rata Y per satu satuan X1 dengan menahan prediktor lain konstan."
              }
            ]
          }
        ],
        "id": "m30-s06",
        "sourceSlides": "PPT Statistik II pertemuan 9"
      }
    ]
  },
  {
    "id": 31,
    "group": "Statistik II",
    "title": "Korelasi Parsial",
    "description": "Hitung dan tafsirkan korelasi parsial untuk melihat hubungan murni antara dua variabel setelah mengontrol variabel pengganggu.",
    "sourceFiles": [
      "stat2/Statistik II_P10.pptx"
    ],
    "steps": [
      {
        "title": "Langkah 1: Pengertian dan tujuan korelasi parsial",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Korelasi parsial mengukur hubungan antara dua variabel setelah mengontrol (menghilangkan) pengaruh variabel ketiga. Tujuannya menyingkirkan efek variabel pengganggu agar kita dapat mengidentifikasi, memvalidasi, dan menjelaskan hubungan sebenarnya secara lebih akurat."
          }
        ],
        "id": "m31-s01",
        "sourceSlides": "PPT Statistik II pertemuan 10"
      },
      {
        "title": "Langkah 2: Asumsi korelasi parsial",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Korelasi parsial parametrik membutuhkan tiga asumsi dasar: hubungan antarvariabel bersifat linier, data berdistribusi normal, dan varians galat bersifat konstan (homoskedastisitas)."
          }
        ],
        "id": "m31-s02",
        "sourceSlides": "PPT Statistik II pertemuan 10"
      },
      {
        "title": "Langkah 3: Alur langkah analisis",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Ikuti empat tahap berurutan: kumpulkan data lengkap untuk variabel utama dan variabel kontrol, hitung korelasi antar pasangan variabel, terapkan kontrol terhadap variabel ketiga memakai rumus korelasi parsial, lalu interpretasikan hasilnya."
          }
        ],
        "id": "m31-s03",
        "sourceSlides": "PPT Statistik II pertemuan 10"
      },
      {
        "title": "Langkah 4: Interpretasi dan contoh kasus",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Periksa dua hal sekaligus: apakah hasilnya signifikan secara statistik (p < alpha) dan bagaimana arah hubungannya (positif atau negatif). Contoh pada modul: meneliti hubungan motivasi dan kinerja karyawan dengan mengontrol pengalaman kerja sehingga pengaruh motivasi terhadap kinerja tampak lebih jernih. Bidang penerapannya mencakup ekonomi, psikologi, dan sosiologi."
          }
        ],
        "id": "m31-s04",
        "sourceSlides": "PPT Statistik II pertemuan 10"
      },
      {
        "title": "Langkah 5: Kelebihan dan kekurangan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Korelasi parsial mengurangi bias dari variabel ketiga dan memberi gambaran hubungan yang lebih tajam daripada korelasi sederhana. Kekurangannya, metode ini bergantung pada asumsi yang cukup ketat dan interpretasinya makin kompleks ketika jumlah variabel kontrol bertambah."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "r_y1.2 = (r_y1 - r_y2 * r_12) / sqrt((1 - r_y2^2) * (1 - r_12^2)) | Rentang: -1 <= r_y1.2 <= +1"
          }
        ],
        "id": "m31-s05",
        "sourceSlides": "PPT Statistik II pertemuan 10"
      },
      {
        "title": "Cek konsep",
        "type": "CHECKPOINT",
        "duration": "2 min",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih satu jawaban paling tepat untuk tiap pertanyaan cek konsep berikut."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Dalam contoh kasus penelitian hubungan motivasi dan kinerja karyawan, apa peran variabel pengalaman kerja pada korelasi parsial?",
                "options": [
                  "Sebagai konstanta intersep regresi",
                  "Sebagai variabel kontrol yang pengaruhnya dikendalikan agar hubungan murni motivasi dan kinerja terlihat jelas",
                  "Sebagai variabel yang dihapus datanya sebelum survei",
                  "Sebagai nilai p-value uji hipotesis"
                ],
                "answer": 1,
                "explanation": "Pengalaman kerja dikendalikan agar tidak mencampuri penilaian hubungan antara motivasi dan kinerja."
              },
              {
                "question": "Jika korelasi awal r_y1 = 0,72 tetapi setelah mengontrol X2 nilai r_y1.2 turun menjadi 0,06 (tidak signifikan), apa indikasinya?",
                "options": [
                  "Perhitungan korelasi parsial tidak boleh kurang dari 0,5",
                  "Variabel kontrol X2 tidak berhubungan dengan variabel lain",
                  "Hubungan awal antara X1 dan Y sebagian besar dipengaruhi atau dijelaskan oleh variabel kontrol X2",
                  "X1 pasti menjadi penyebab tunggal Y"
                ],
                "answer": 2,
                "explanation": "Penurunan tajam saat X2 dikendalikan menunjukkan korelasi awal banyak dipicu oleh keberadaan X2."
              },
              {
                "question": "Tiga asumsi utama yang mendasari korelasi parsial parametrik adalah?",
                "options": [
                  "Data nominal, sampel di bawah lima, dan tanpa variabel kontrol",
                  "Varians heterogen dan distribusi acak",
                  "Hanya memerlukan skala kategori",
                  "Linearitas, normalitas data, dan homoskedastisitas"
                ],
                "answer": 3,
                "explanation": "Korelasi parsial parametrik mengasumsikan hubungan linier, distribusi normal, dan varians error konstan."
              }
            ]
          }
        ],
        "id": "m31-s06",
        "sourceSlides": "PPT Statistik II pertemuan 10"
      }
    ]
  },
  {
    "id": 32,
    "group": "Statistik II",
    "title": "Uji Normalitas",
    "description": "Pilih dan tafsirkan uji normalitas Kolmogorov-Smirnov dan Shapiro-Wilk untuk menentukan kesiapan data bagi analisis parametrik atau perlunya transformasi.",
    "sourceFiles": [
      "stat2/Statistik II_P11.pptx"
    ],
    "steps": [
      {
        "title": "Langkah 1: Konsep dan tujuan uji normalitas",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Uji normalitas memeriksa apakah data mengikuti pola distribusi normal (kurva lonceng). Tujuannya ada tiga: memastikan syarat uji parametrik (seperti regresi dan ANOVA) terpenuhi, menentukan apakah perlu transformasi data, dan memilih uji statistik yang tepat."
          }
        ],
        "id": "m32-s01",
        "sourceSlides": "PPT Statistik II pertemuan 11"
      },
      {
        "title": "Langkah 2: Asumsi sebelum menguji",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Data yang diuji harus berupa data kontinu (berkelanjutan), bukan data kategorikal murni. Ukuran sampel juga perlu cukup memadai agar hasil uji stabil dan akurat."
          }
        ],
        "id": "m32-s02",
        "sourceSlides": "PPT Statistik II pertemuan 11"
      },
      {
        "title": "Langkah 3: Membandingkan Kolmogorov-Smirnov dan Shapiro-Wilk",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Uji Kolmogorov-Smirnov menghitung jarak maksimum (statistik D) antara distribusi kumulatif empiris sampel dengan distribusi normal teoritis. Uji Shapiro-Wilk mengukur kedekatan distribusi sampel dengan distribusi normal memakai statistik W (rentang 0 sampai 1, mendekati 1 berarti makin dekat ke normal sempurna) dan sangat kuat untuk sampel kecil hingga menengah."
          }
        ],
        "id": "m32-s03",
        "sourceSlides": "PPT Statistik II pertemuan 11"
      },
      {
        "title": "Langkah 4: Aturan keputusan dan contoh penerapan",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Dengan taraf signifikansi umum alpha = 0,05: jika nilai p > 0,05, gagal tolak H0 sehingga data dianggap normal; jika nilai p < 0,05, tolak H0 sehingga data tidak normal. Contoh pada modul: menguji normalitas data tekanan darah pasien sebelum dan sesudah pengobatan obat baru."
          }
        ],
        "id": "m32-s04",
        "sourceSlides": "PPT Statistik II pertemuan 11"
      },
      {
        "title": "Langkah 5: Tindak lanjut bila data tidak normal",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Jika p < 0,05, jangan langsung memaksakan uji parametrik. Periksa outlier, pertimbangkan transformasi data (misalnya transformasi logaritma seperti dicontohkan pada kasus tekanan darah), atau gunakan uji non-parametrik yang sesuai."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "H0: Data berdistribusi normal | p > 0,05 -> gagal tolak H0 (normal) | p < 0,05 -> tolak H0 (tidak normal)"
          }
        ],
        "id": "m32-s05",
        "sourceSlides": "PPT Statistik II pertemuan 11"
      },
      {
        "title": "Cek konsep",
        "type": "CHECKPOINT",
        "duration": "2 min",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih satu jawaban paling tepat untuk tiap pertanyaan cek konsep berikut."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Pada uji Shapiro-Wilk dengan alpha = 0,05 diperoleh W = 0,97 dan p = 0,31. Bagaimana keputusannya?",
                "options": [
                  "Nilai W harus lebih besar dari 1 agar normal",
                  "Gagal tolak H0; data memenuhi asumsi distribusi normal",
                  "Tolak H0; data pasti tidak normal",
                  "Data wajib diubah menjadi kategorikal"
                ],
                "answer": 1,
                "explanation": "Karena p = 0,31 > 0,05, tidak ada cukup bukti menolak H0 sehingga data konsisten dengan distribusi normal."
              },
              {
                "question": "Apa perbedaan cara kerja utama antara statistik D pada Kolmogorov-Smirnov dan statistik W pada Shapiro-Wilk?",
                "options": [
                  "Kolmogorov-Smirnov tidak menghasilkan nilai p",
                  "Keduanya menghitung rata-rata aritmetika saja",
                  "Kolmogorov-Smirnov mengukur jarak maksimum antar distribusi kumulatif (D), sedangkan Shapiro-Wilk mengukur kedekatan distribusi sampel terhadap normal (W antara 0 dan 1)",
                  "Shapiro-Wilk hanya untuk data nominal"
                ],
                "answer": 2,
                "explanation": "K-S berbasis jarak maksimum fungsi distribusi kumulatif (D), sedangkan Shapiro-Wilk berbasis statistik W (0 hingga 1)."
              },
              {
                "question": "Sesuai contoh kasus tekanan darah pada modul, apa salah satu langkah yang dapat dilakukan jika data terbukti tidak normal?",
                "options": [
                  "Menghapus separuh pasien secara acak",
                  "Mengubah taraf signifikansi menjadi 0,90",
                  "Tetap memaksakan hasil tanpa pengecekan ulang",
                  "Melakukan transformasi data (misalnya logaritma) atau beralih ke uji non-parametrik"
                ],
                "answer": 3,
                "explanation": "Transformasi logaritma dapat membantu menormalkan distribusi miring, atau peneliti dapat memakai metode non-parametrik."
              }
            ]
          }
        ],
        "id": "m32-s06",
        "sourceSlides": "PPT Statistik II pertemuan 11"
      }
    ]
  },
  {
    "id": 33,
    "group": "Statistik II",
    "title": "Uji Linieritas",
    "description": "Evaluasi kelurusan hubungan antara variabel bebas dan terikat melalui uji grafik, regresi, dan analisis residual serta pahami pembacaan p-value secara tepat.",
    "sourceFiles": [
      "stat2/Statistik II_P12.pptx"
    ],
    "steps": [
      {
        "title": "Langkah 1: Pengertian dan tujuan uji linieritas",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Uji linieritas memeriksa apakah hubungan antara variabel bebas dan variabel terikat membentuk pola garis lurus. Tujuannya ada tiga: memvalidasi kelayakan model regresi, mendukung pengambilan keputusan berbasis model yang sah, dan menjaga keakuratan prediksi."
          }
        ],
        "id": "m33-s01",
        "sourceSlides": "PPT Statistik II pertemuan 12"
      },
      {
        "title": "Langkah 2: Asumsi terkait uji linieritas",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pengujian linieritas dalam konteks regresi linier berjalan berdampingan dengan tiga asumsi: pola hubungan dasar berbentuk linier, distribusi galat normal di sekitar garis regresi, dan varians error konstan di sepanjang nilai variabel (homoskedastisitas)."
          }
        ],
        "id": "m33-s02",
        "sourceSlides": "PPT Statistik II pertemuan 12"
      },
      {
        "title": "Langkah 3: Tiga metode dan langkah pelaksanaan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Tiga metode yang dibahas pada modul adalah Uji Grafik (scatter plot untuk melihat pola secara visual), Uji Regresi (mengukur kekuatan hubungan linier), dan Uji Residual (mendeteksi pola lengkungan non-linier yang tersisa). Urutannya: kumpulkan data relevan, buat grafik awal, lalu jalankan analisis regresi dan pemeriksaan residual."
          }
        ],
        "id": "m33-s03",
        "sourceSlides": "PPT Statistik II pertemuan 12"
      },
      {
        "title": "Langkah 4: Interpretasi hasil (p-value, R-squared, pola residual)",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Evaluasi tiga indikator bersama: (1) p-value: bedakan baris Linearity (p < 0,05 berarti ada komponen linier signifikan) dan baris Deviation from Linearity (p > 0,05 berarti penyimpangan dari garis lurus tidak signifikan sehingga linieritas terpenuhi); (2) R-squared yang tinggi menandakan garis cocok dengan data; (3) plot residual yang tersebar acak tanpa pola lengkungan menandakan linieritas terjaga."
          }
        ],
        "id": "m33-s04",
        "sourceSlides": "PPT Statistik II pertemuan 12"
      },
      {
        "title": "Langkah 5: Keunggulan dan keterbatasan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Uji linieritas sederhana, efisien, dan memberi wawasan cepat tentang struktur data. Namun hasilnya tetap memiliki keterbatasan terkait ketergantungan asumsi, sensitivitas terhadap titik ekstrem, dan kehati-hatian dalam menafsirkan angka tanpa melihat grafik."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Cek 3 indikator: Sig. Deviation from Linearity > 0,05 (dan Linearity < 0,05) + R^2 memadai + Residual acak tanpa pola"
          }
        ],
        "id": "m33-s05",
        "sourceSlides": "PPT Statistik II pertemuan 12"
      },
      {
        "title": "Cek konsep",
        "type": "CHECKPOINT",
        "duration": "2 min",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih satu jawaban paling tepat untuk tiap pertanyaan cek konsep berikut."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Pada output ANOVA uji linieritas di perangkat lunak statistik, kondisi mana yang menunjukkan hubungan tidak menyimpang secara signifikan dari garis lurus?",
                "options": [
                  "R-squared bernilai negatif",
                  "Sig. Deviation from Linearity > 0,05",
                  "Sig. Deviation from Linearity < 0,001",
                  "Plot residual membentuk huruf U yang tajam"
                ],
                "answer": 1,
                "explanation": "Sig. Deviation from Linearity > 0,05 berarti penyimpangan dari bentuk linier tidak signifikan sehingga asumsi linieritas terpenuhi."
              },
              {
                "question": "Apa tanda pada grafik residual (uji residual) yang menunjukkan bahwa asumsi linieritas terjaga dengan baik?",
                "options": [
                  "Semua titik residual berada di atas angka 100",
                  "Grafik hanya memiliki dua titik",
                  "Titik residual tersebar acak di sekitar nol tanpa membentuk pola lengkungan tertentu",
                  "Titik residual membentuk kurva parabola rapi"
                ],
                "answer": 2,
                "explanation": "Tidak adanya pola sistematis pada residual menandakan model garis lurus sudah menangkap struktur hubungan data."
              },
              {
                "question": "Mengapa uji grafik (scatter plot) dianjurkan dilakukan sebelum atau bersama analisis regresi?",
                "options": [
                  "Grafik menggantikan kebutuhan mengumpulkan data",
                  "Regresi tidak bisa dihitung jika grafik belum dicetak",
                  "Grafik otomatis memperbaiki data yang salah",
                  "Visualisasi awal langsung memperlihatkan pola lengkungan atau outlier yang bisa luput dari satu angka p-value"
                ],
                "answer": 3,
                "explanation": "Scatter plot memberi verifikasi visual cepat apakah pola data benar-benar lurus atau melengkung."
              }
            ]
          }
        ],
        "id": "m33-s06",
        "sourceSlides": "PPT Statistik II pertemuan 12"
      }
    ]
  },
  {
    "id": 34,
    "group": "Statistik II",
    "title": "Uji Homogenitas",
    "description": "Pilih dan jalankan uji homogenitas varians (Levene, Bartlett, atau Fligner-Killeen) sesuai karakteristik data serta tafsirkan implikasinya bagi ANOVA.",
    "sourceFiles": [
      "stat2/Statistik II_P13.pptx"
    ],
    "steps": [
      {
        "title": "Langkah 1: Definisi dan tujuan uji homogenitas",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Uji homogenitas menilai apakah dua kelompok atau lebih memiliki varians yang sama. Tujuannya memastikan data memenuhi syarat analisis varians (ANOVA) dan mencegah kesimpulan yang menyesatkan akibat varians antarkelompok yang jauh berbeda."
          }
        ],
        "id": "m34-s01",
        "sourceSlides": "PPT Statistik II pertemuan 13"
      },
      {
        "title": "Langkah 2: Asumsi uji homogenitas",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Perhatikan tiga syarat dasar: data tiap kelompok harus saling independen, variabel dependen diukur pada skala interval atau rasio, dan data dalam tiap kelompok idealnya berdistribusi normal (terutama krusial bila memakai uji Bartlett)."
          }
        ],
        "id": "m34-s02",
        "sourceSlides": "PPT Statistik II pertemuan 13"
      },
      {
        "title": "Langkah 3: Memilih antara Levene, Bartlett, dan Fligner-Killeen",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Modul membahas tiga uji utama: (1) Uji Levene paling umum dipakai karena tidak terlalu sensitif terhadap normalitas; caranya hitung selisih absolut tiap data dari median kelompok lalu jalankan ANOVA pada nilai selisih itu. (2) Uji Bartlett sangat kuat jika data normal, tetapi sensitif terhadap pelanggaran normalitas; statistik ujinya dibandingkan dengan distribusi chi-kuadrat. (3) Uji Fligner-Killeen adalah alternatif non-parametrik berbasis ranking observasi dan distribusi chi-kuadrat yang tahan terhadap outlier."
          }
        ],
        "id": "m34-s03",
        "sourceSlides": "PPT Statistik II pertemuan 13"
      },
      {
        "title": "Langkah 4: Interpretasi hasil dan aplikasi penelitian",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Jika p < 0,05, varians antarkelompok dinyatakan tidak homogen; jika p >= 0,05, varians dianggap homogen. Dalam penelitian, uji ini rutin dipakai pada eksperimen (validasi perbandingan kelompok perlakuan), survei (perbedaan antar kelompok demografis), dan pengujian obat (memastikan kelompok kontrol dan perlakuan setara)."
          }
        ],
        "id": "m34-s04",
        "sourceSlides": "PPT Statistik II pertemuan 13"
      },
      {
        "title": "Langkah 5: Tindak lanjut saat varians tidak homogen",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Bila hasil uji menunjukkan p < 0,05 (heterogen), lakukan transformasi data atau gunakan uji yang tidak mengasumsikan kesamaan varians seperti Welch t-test, Welch ANOVA, atau uji non-parametrik."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "H0: Varians semua kelompok sama | p < 0,05 -> tidak homogen | Pilih: Levene (umum), Bartlett (normal), Fligner-Killeen (outlier)"
          }
        ],
        "id": "m34-s05",
        "sourceSlides": "PPT Statistik II pertemuan 13"
      },
      {
        "title": "Cek konsep",
        "type": "CHECKPOINT",
        "duration": "2 min",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih satu jawaban paling tepat untuk tiap pertanyaan cek konsep berikut."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Uji homogenitas mana yang merupakan pilihan non-parametrik dan paling tahan terhadap outlier?",
                "options": [
                  "Korelasi Pearson",
                  "Uji Fligner-Killeen",
                  "Uji Bartlett",
                  "Regresi Linier Sederhana"
                ],
                "answer": 1,
                "explanation": "Fligner-Killeen berbasis ranking observasi dan distribusi chi-kuadrat sehingga lebih kebal terhadap outlier dan ketidaknormalan."
              },
              {
                "question": "Mengapa Uji Bartlett sebaiknya tidak dipakai jika data jelas melanggar asumsi normalitas?",
                "options": [
                  "Uji Bartlett tidak memakai varians kelompok",
                  "Uji Bartlett selalu menghasilkan p = 1",
                  "Uji Bartlett sangat sensitif terhadap ketidaknormalan sehingga bisa memberi hasil tidak homogen palsu",
                  "Uji Bartlett hanya untuk dua pengamatan saja"
                ],
                "answer": 2,
                "explanation": "Bartlett sangat kuat saat data normal, tetapi rentan menghasilkan simpulan keliru ketika distribusi menyimpang dari normal."
              },
              {
                "question": "Jika hasil uji Levene menunjukkan p = 0,02 (alpha = 0,05), apa arti dan langkah lanjutannya?",
                "options": [
                  "Varians homogen sempurna sehingga semua rata-rata pasti sama",
                  "Data pasti berskala nominal",
                  "Pengujian langsung dihentikan tanpa alternatif",
                  "Varians antarkelompok tidak homogen; pertimbangkan transformasi data, Welch ANOVA, atau uji non-parametrik"
                ],
                "answer": 3,
                "explanation": "Nilai p < 0,05 menandakan pelanggaran homogenitas sehingga perlu transformasi atau metode yang tahan heterogenitas."
              }
            ]
          }
        ],
        "id": "m34-s06",
        "sourceSlides": "PPT Statistik II pertemuan 13"
      }
    ]
  },
  {
    "id": 35,
    "group": "Statistik II",
    "title": "Uji Validitas",
    "description": "Bedakan validitas konten, kriteria, dan konstruk serta terapkan lima langkah pengujian validitas dan teknik analisis statistiknya.",
    "sourceFiles": [
      "stat2/Statistik II_P14.pptx"
    ],
    "steps": [
      {
        "title": "Langkah 1: Pengenalan dan tujuan uji validitas",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Validitas menunjukkan sejauh mana instrumen benar-benar mengukur konsep atau konstruk yang ingin diukur (misalnya tes IQ harus mengukur logika, bukan sekadar daya ingat). Tujuannya meminimalkan kesalahan interpretasi, meningkatkan kepercayaan dan kemampuan generalisasi hasil, serta memastikan instrumen selaras dengan tujuan penelitian. Catatan koreksi dari slide 2: validitas erat kaitannya dengan reliabilitas agar hasil penelitian akurat sekaligus konsisten."
          }
        ],
        "id": "m35-s01",
        "sourceSlides": "PPT Statistik II pertemuan 14"
      },
      {
        "title": "Langkah 2: Tiga jenis utama uji validitas",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Modul membagi validitas menjadi tiga kelompok besar: (1) Validitas Konten, menilai keterwakilan butir terhadap domain konsep lewat penilaian skor panel ahli; (2) Validitas Kriteria, mengukur korelasi skor instrumen dengan kriteria eksternal, baik Validitas Prediktif (kinerja masa depan) maupun Validitas Konkuren (kriteria pada waktu bersamaan); (3) Validitas Konstruk, terdiri dari Validitas Konvergen (berkorelasi tinggi dengan instrumen konstruk sama) dan Validitas Diskriminan (tidak berkorelasi tinggi dengan konstruk berbeda)."
          }
        ],
        "id": "m35-s02",
        "sourceSlides": "PPT Statistik II pertemuan 14"
      },
      {
        "title": "Langkah 3: Lima langkah pelaksanaan uji validitas",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Ikuti alur lima tahap: (1) definisikan konstruk atau variabel yang hendak diukur, (2) kembangkan instrumen yang relevan, (3) kumpulkan data dari sampel yang representatif, (4) analisis data dengan teknik statistik yang sesuai, dan (5) interpretasikan hasil untuk menetapkan status validitas instrumen."
          }
        ],
        "id": "m35-s03",
        "sourceSlides": "PPT Statistik II pertemuan 14"
      },
      {
        "title": "Langkah 4: Teknik analisis dan interpretasi hasil",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Tiga pendekatan statistik utama yang dipakai adalah Analisis Korelasi (memeriksa hubungan skor instrumen atau butir dengan skor total/kriteria eksternal, misalnya r hitung > r tabel), Analisis Faktor (memeriksa struktur faktor dan muatan tiap item), dan Analisis Regresi (menguji kemampuan skor instrumen memprediksi skor kriteria)."
          }
        ],
        "id": "m35-s04",
        "sourceSlides": "PPT Statistik II pertemuan 14"
      },
      {
        "title": "Langkah 5: Tindak lanjut keputusan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Jika instrumen dan butirnya dinyatakan valid, instrumen siap dipakai pada pengumpulan data penelitian utama. Jika ada butir yang tidak valid, peneliti harus merevisi redaksi butir atau menggantinya lalu menguji ulang sebelum penelitian dijalankan."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "3 Pilar Validitas: Konten (Panel Ahli) | Kriteria (Prediktif & Konkuren) | Konstruk (Konvergen & Diskriminan)"
          }
        ],
        "id": "m35-s05",
        "sourceSlides": "PPT Statistik II pertemuan 14"
      },
      {
        "title": "Cek konsep",
        "type": "CHECKPOINT",
        "duration": "2 min",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih satu jawaban paling tepat untuk tiap pertanyaan cek konsep berikut."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Sebuah tes seleksi kerja diuji dengan melihat seberapa kuat skornya memprediksi performa kerja karyawan enam bulan kemudian. Jenis validitas apa yang sedang diuji?",
                "options": [
                  "Uji Homogenitas Levene",
                  "Validitas Kriteria Prediktif",
                  "Validitas Konten",
                  "Validitas Diskriminan"
                ],
                "answer": 1,
                "explanation": "Validitas Prediktif (bagian dari Validitas Kriteria) menilai kemampuan skor instrumen memprediksi kinerja di masa depan."
              },
              {
                "question": "Apa perbedaan antara Validitas Konvergen dan Validitas Diskriminan dalam Validitas Konstruk?",
                "options": [
                  "Diskriminan berarti semua butir kuesioner harus dibuang",
                  "Keduanya hanya dipakai pada uji normalitas",
                  "Konvergen menilai korelasi kuat dengan instrumen konstruk sama, sedangkan Diskriminan menilai tidak adanya korelasi tinggi dengan konstruk berbeda",
                  "Konvergen hanya memakai panel ahli tanpa data empiris"
                ],
                "answer": 2,
                "explanation": "Validitas konstruk membutuhkan bukti bahwa instrumen menyatu dengan ukuran konstruk sejenis (konvergen) dan terpisah dari konstruk lain (diskriminan)."
              },
              {
                "question": "Metode umum yang digunakan untuk mengevaluasi Validitas Konten pada tahap penyusunan instrumen adalah?",
                "options": [
                  "Mengubah semua jawaban responden menjadi peringkat acak",
                  "Menghitung selisih absolut dari median kelompok",
                  "Menjalankan uji Bartlett",
                  "Penilaian relevansi dan keterwakilan tiap item oleh panel ahli di bidang terkait"
                ],
                "answer": 3,
                "explanation": "Validitas konten bertumpu pada evaluasi panel pakar untuk memastikan item mencakup domain konsep secara menyeluruh."
              }
            ]
          }
        ],
        "id": "m35-s06",
        "sourceSlides": "PPT Statistik II pertemuan 14"
      }
    ]
  }
];
