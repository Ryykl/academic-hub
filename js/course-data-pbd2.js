window.PBD2_COURSE_DATA = [
  {
    "id": 408,
    "courseId": "PBD2",
    "group": "Perancangan Basis Data 2",
    "title": "ALTER TABLE dan SELECT",
    "description": "Ubah struktur tabel yang sudah ada dengan ALTER TABLE lalu verifikasi isi kolom hasilnya menggunakan kueri SELECT.",
    "steps": [
      {
        "title": "Mengubah struktur tabel tanpa menghapus data",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Perintah ALTER TABLE dipakai untuk menambah kolom (ADD), mengubah tipe data atau batasan kolom (MODIFY/ALTER COLUMN), mengganti nama kolom, atau menghapus kolom (DROP COLUMN) pada tabel yang sudah terisi data."
          }
        ],
        "id": "m408-s01"
      },
      {
        "title": "Memeriksa hasil perubahan dengan SELECT",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Setelah struktur diubah, jalankan kueri SELECT dengan daftar kolom eksplisit dan LIMIT kecil untuk memeriksa apakah baris lama mendapat nilai default atau NULL sesuai rancangan."
          }
        ],
        "id": "m408-s02"
      },
      {
        "title": "Risiko perubahan skema pada data aktif",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Menambahkan batasan NOT NULL pada tabel yang sudah berisi baris memerlukan nilai DEFAULT agar perintah tidak gagal. Memperpendek panjang tipe VARCHAR juga berisiko memotong data lama."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "ALTER TABLE mahasiswa ADD COLUMN status VARCHAR(20) NOT NULL DEFAULT 'aktif'; SELECT id, status FROM mahasiswa;"
          }
        ],
        "id": "m408-s03"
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
                "question": "Mengapa penambahan kolom NOT NULL pada tabel yang sudah memiliki baris sebaiknya disertai klausa DEFAULT?",
                "options": [
                  "Untuk menghapus indeks lama",
                  "Agar baris lama otomatis terisi nilai bawaan dan perintah ALTER tidak ditolak",
                  "Agar tabel otomatis memiliki primary key baru",
                  "Karena SELECT tidak bisa membaca nilai NULL"
                ],
                "answer": 1,
                "explanation": "Tanpa nilai DEFAULT, DBMS tidak punya nilai sah untuk mengisi kolom NOT NULL pada baris yang sudah ada."
              },
              {
                "question": "Klausa ALTER TABLE mana yang digunakan untuk menghapus sebuah kolom dari tabel?",
                "options": [
                  "DROP COLUMN",
                  "TRUNCATE COLUMN",
                  "DELETE COLUMN",
                  "REMOVE FIELD"
                ],
                "answer": 0,
                "explanation": "DROP COLUMN adalah sintaks standar DDL untuk menghapus definisi kolom beserta nilainya."
              },
              {
                "question": "Mengapa memilih nama kolom secara eksplisit pada SELECT lebih baik daripada memakai SELECT *?",
                "options": [
                  "SELECT * tidak bisa digabung dengan WHERE",
                  "SELECT dengan nama kolom tidak pernah memakai indeks",
                  "SELECT * selalu menghapus baris duplikat",
                  "Lebih jelas, hemat jaringan, dan tidak rusak saat urutan atau jumlah kolom tabel berubah"
                ],
                "answer": 3,
                "explanation": "Menyebut kolom eksplisit menjaga kontrak data aplikasi tetap stabil meski struktur tabel berkembang."
              }
            ]
          }
        ],
        "id": "m408-s04"
      }
    ]
  },
  {
    "id": 409,
    "courseId": "PBD2",
    "group": "Perancangan Basis Data 2",
    "title": "SELECT",
    "description": "Susun kueri SELECT menggunakan WHERE, ORDER BY, DISTINCT, GROUP BY, dan HAVING secara tepat.",
    "steps": [
      {
        "title": "Urutan eksekusi logis kueri SELECT",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Meskipun kita menulis SELECT di baris pertama, DBMS memprosesnya dengan urutan logis: FROM, WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY, lalu LIMIT. Memahami urutan ini menjelaskan mengapa alias kolom di SELECT tidak bisa dipakai di WHERE."
          }
        ],
        "id": "m409-s01"
      },
      {
        "title": "Perbedaan WHERE dan HAVING",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "WHERE menyaring baris mentah sebelum pengelompokan (GROUP BY). HAVING menyaring hasil kelompok setelah fungsi agregasi seperti COUNT, SUM, atau AVG dihitung."
          }
        ],
        "id": "m409-s02"
      },
      {
        "title": "Menghindari ambiguitas agregasi",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Saat memakai GROUP BY, setiap kolom non-agregat pada daftar SELECT harus tercantum dalam klausa GROUP BY agar hasil pengelompokan deterministik dan sah di mode SQL ketat."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "SELECT prodi, COUNT(*) AS total FROM mahasiswa WHERE status='aktif' GROUP BY prodi HAVING COUNT(*) >= 10 ORDER BY total DESC;"
          }
        ],
        "id": "m409-s03"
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
                "question": "Klausa mana yang dipakai untuk menyaring hasil kelompok berdasarkan nilai fungsi agregasi seperti COUNT(*) > 5?",
                "options": [
                  "ORDER BY",
                  "WHERE",
                  "HAVING",
                  "DISTINCT"
                ],
                "answer": 2,
                "explanation": "HAVING dievaluasi setelah GROUP BY sehingga dapat menyaring berdasarkan hasil fungsi agregasi."
              },
              {
                "question": "Dalam urutan eksekusi logis SQL, klausa mana yang dijalankan lebih dulu antara WHERE dan GROUP BY?",
                "options": [
                  "ORDER BY lebih dulu daripada keduanya",
                  "LIMIT lebih dulu daripada FROM",
                  "WHERE lebih dulu daripada GROUP BY",
                  "GROUP BY lebih dulu daripada WHERE"
                ],
                "answer": 2,
                "explanation": "WHERE menyaring baris individu terlebih dahulu sebelum baris yang lolos dikelompokkan oleh GROUP BY."
              },
              {
                "question": "Fungsi kata kunci DISTINCT pada SELECT adalah?",
                "options": [
                  "Menghilangkan baris hasil yang duplikat",
                  "Mengubah nilai NULL menjadi nol",
                  "Menghitung rata-rata kolom",
                  "Mengurutkan baris dari terbesar ke terkecil"
                ],
                "answer": 0,
                "explanation": "DISTINCT menyaring keluaran kueri agar hanya menampilkan kombinasi nilai yang unik."
              }
            ]
          }
        ],
        "id": "m409-s04"
      }
    ]
  },
  {
    "id": 410,
    "courseId": "PBD2",
    "group": "Perancangan Basis Data 2",
    "title": "Data Manipulation Language",
    "description": "Terapkan operasi DML (INSERT, UPDATE, DELETE) secara aman dengan filter WHERE dan transaksi.",
    "steps": [
      {
        "title": "Tiga operasi utama DML pengubah data",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "INSERT menambahkan baris baru, UPDATE mengubah nilai kolom pada baris yang ada, dan DELETE menghapus baris tertentu. Ketiganya bekerja pada isi data, berbeda dengan DDL yang mengubah struktur tabel."
          }
        ],
        "id": "m410-s01"
      },
      {
        "title": "Pengaman wajib untuk UPDATE dan DELETE",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Menjalankan UPDATE atau DELETE tanpa klausa WHERE akan mengubah atau menghapus seluruh isi tabel. Biasakan menguji kondisi WHERE terlebih dulu memakai SELECT sebelum menjalankan perintah modifikasi."
          }
        ],
        "id": "m410-s02"
      },
      {
        "title": "Transaksi untuk menjaga konsistensi",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Saat beberapa perintah DML harus sukses bersamaan (misalnya transfer saldo atau pencatatan KRS), bungkus dalam transaksi (BEGIN, COMMIT, ROLLBACK). Jika satu langkah gagal, ROLLBACK mengembalikan data ke kondisi awal."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "BEGIN; UPDATE nilai SET skor = 85 WHERE id = 42; COMMIT; (atau ROLLBACK jika gagal)"
          }
        ],
        "id": "m410-s03"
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
                "question": "Apa akibat menjalankan perintah DELETE FROM mahasiswa; tanpa klausa WHERE?",
                "options": [
                  "Perintah tidak melakukan apa pun",
                  "Hanya baris pertama yang terhapus",
                  "Seluruh baris di tabel mahasiswa terhapus",
                  "Struktur tabel ikut terhapus seperti DROP TABLE"
                ],
                "answer": 2,
                "explanation": "Tanpa WHERE, DELETE berlaku pada semua baris tabel, sementara definisi tabelnya tetap ada."
              },
              {
                "question": "Manakah yang termasuk kelompok perintah DML?",
                "options": [
                  "GRANT, REVOKE",
                  "COMMIT, SAVEPOINT",
                  "CREATE, ALTER, DROP",
                  "INSERT, UPDATE, DELETE, SELECT"
                ],
                "answer": 3,
                "explanation": "DML mencakup perintah manipulasi isi baris data: INSERT, UPDATE, DELETE, dan SELECT."
              },
              {
                "question": "Perintah transaksi apa yang membatalkan seluruh perubahan DML sejak BEGIN karena terjadi galat di tengah proses?",
                "options": [
                  "ROLLBACK",
                  "TRUNCATE",
                  "MERGE",
                  "COMMIT"
                ],
                "answer": 0,
                "explanation": "ROLLBACK mengembalikan basis data ke keadaan sebelum transaksi dimulai."
              }
            ]
          }
        ],
        "id": "m410-s04"
      }
    ]
  },
  {
    "id": 411,
    "courseId": "PBD2",
    "group": "Perancangan Basis Data 2",
    "title": "Kombinasi CREATE, INSERT, dan SELECT",
    "description": "Gabungkan pembuatan tabel, penyalinan data dengan INSERT INTO ... SELECT, dan pemeriksaan integritas relasional.",
    "steps": [
      {
        "title": "Menyalin data antartabel dengan INSERT ... SELECT",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "SQL memungkinkan kita mengisi tabel baru atau tabel arsip langsung dari hasil kueri tabel lain menggunakan INSERT INTO tabel_tujuan (kolom...) SELECT ... FROM tabel_asal WHERE ...."
          }
        ],
        "id": "m411-s01"
      },
      {
        "title": "Kesesuaian tipe data dan urutan kolom",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Jumlah dan tipe data kolom pada daftar INSERT harus selaras dengan kolom yang dihasilkan SELECT. Menuliskan nama kolom secara eksplisit mencegah kesalahan pemetaan ketika struktur kedua tabel berbeda."
          }
        ],
        "id": "m411-s02"
      },
      {
        "title": "Menjaga batasan kunci saat mengisi data",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Saat mengisi tabel anak yang memiliki foreign key, pastikan nilai kunci induknya sudah ada di tabel induk. Jika melanggar integritas referensial atau unique constraint, seluruh pernyataan INSERT akan ditolak."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "INSERT INTO arsip_nilai (nim, kode_mk, nilai) SELECT nim, kode_mk, nilai FROM nilai WHERE semester = '2025-2';"
          }
        ],
        "id": "m411-s03"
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
                "question": "Kapan pola INSERT INTO tabel_a (...) SELECT ... FROM tabel_b paling bermanfaat?",
                "options": [
                  "Saat membuat indeks baru",
                  "Saat memindahkan atau mengarsipkan banyak baris yang memenuhi syarat dari satu tabel ke tabel lain",
                  "Saat ingin mengganti nama database",
                  "Saat menghapus foreign key"
                ],
                "answer": 1,
                "explanation": "INSERT ... SELECT menyalin kumpulan baris dalam satu pernyataan SQL tanpa perlu memasukkan baris satu per satu."
              },
              {
                "question": "Apa syarat utama agar perintah INSERT INTO ... SELECT berjalan tanpa galat pemetaan?",
                "options": [
                  "Tabel tujuan tidak boleh memiliki primary key",
                  "Tabel asal harus kosong",
                  "Nama kedua tabel harus sama",
                  "Jumlah dan tipe data kolom tujuan cocok dengan kolom hasil SELECT"
                ],
                "answer": 3,
                "explanation": "DBMS mencocokkan posisi dan kompatibilitas tipe data antara daftar kolom tujuan dan keluaran SELECT."
              },
              {
                "question": "Mengapa INSERT ke tabel anak bisa gagal karena foreign key constraint?",
                "options": [
                  "Tabel induk memiliki terlalu banyak baris",
                  "Kolom tidak memakai huruf kapital",
                  "Kueri tidak memakai ORDER BY",
                  "Nilai kunci rujukan yang dimasukkan belum terdaftar di tabel induk"
                ],
                "answer": 3,
                "explanation": "Integritas referensial mewajibkan setiap nilai foreign key merujuk pada kunci yang sah di tabel induk."
              }
            ]
          }
        ],
        "id": "m411-s04"
      }
    ]
  },
  {
    "id": 412,
    "courseId": "PBD2",
    "group": "Perancangan Basis Data 2",
    "title": "JOIN Beberapa Tabel",
    "description": "Gabungkan data lintas tabel relasional dengan INNER JOIN, LEFT JOIN, dan RIGHT JOIN secara akurat.",
    "steps": [
      {
        "title": "Menghubungkan tabel lewat kunci relasi",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Basis data yang ternormalisasi memecah entitas ke beberapa tabel, misalnya mahasiswa, krs, dan matakuliah. Klausa JOIN menggabungkan kembali baris-baris terkait berdasarkan kecocokan primary key dan foreign key pada kondisi ON."
          }
        ],
        "id": "m412-s01"
      },
      {
        "title": "INNER JOIN vs LEFT JOIN",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "INNER JOIN hanya mengembalikan baris yang punya pasangan cocok di kedua tabel. LEFT JOIN mempertahankan semua baris dari tabel kiri dan mengisi kolom tabel kanan dengan NULL bila tidak ada pasangan cocok."
          }
        ],
        "id": "m412-s02"
      },
      {
        "title": "Waspadai Cartesian Product",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Menggabungkan tabel tanpa kondisi ON yang tepat akan menghasilkan perkalian silang semua baris (Cartesian Product). Gunakan alias tabel singkat (misalnya m, k, mk) agar kueri multi-tabel tetap ringkas dan tidak ambigu."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "SELECT m.nama, mk.judul FROM mahasiswa m JOIN krs k ON k.nim = m.nim JOIN matakuliah mk ON mk.kode = k.kode_mk;"
          }
        ],
        "id": "m412-s03"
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
                "question": "Jenis JOIN mana yang dipakai jika kita ingin menampilkan semua mahasiswa, termasuk yang belum mengambil mata kuliah di tabel KRS?",
                "options": [
                  "SELF JOIN tanpa ON",
                  "INNER JOIN",
                  "LEFT JOIN dari tabel mahasiswa ke KRS",
                  "CROSS JOIN"
                ],
                "answer": 2,
                "explanation": "LEFT JOIN mempertahankan semua baris mahasiswa dan mengisi kolom KRS dengan NULL bagi yang belum punya pasangan."
              },
              {
                "question": "Apa yang terjadi jika kita menggabungkan dua tabel masing-masing 100 baris tanpa kondisi ON?",
                "options": [
                  "Menghasilkan 0 baris",
                  "DBMS otomatis mencari primary key",
                  "Menghasilkan 100 baris",
                  "Menghasilkan 10.000 baris kombinasi silang (Cartesian Product)"
                ],
                "answer": 3,
                "explanation": "Tanpa syarat pencocokan, setiap baris tabel pertama dipasangkan dengan seluruh baris tabel kedua."
              },
              {
                "question": "Mengapa kolom yang namanya sama di dua tabel wajib diberi prefiks alias tabel saat melakukan JOIN?",
                "options": [
                  "Agar kueri otomatis menjadi LEFT JOIN",
                  "Supaya nilai NULL hilang",
                  "Karena SQL melarang nama kolom id",
                  "Untuk menghindari galat ambiguous column name"
                ],
                "answer": 3,
                "explanation": "Prefiks alias (seperti m.id dan k.id) memberi tahu DBMS kolom milik tabel mana yang dimaksud."
              }
            ]
          }
        ],
        "id": "m412-s04"
      }
    ]
  },
  {
    "id": 413,
    "courseId": "PBD2",
    "group": "Perancangan Basis Data 2",
    "title": "SELECT dan JOIN Beberapa Tabel Lanjutan",
    "description": "Kombinasikan JOIN multi-tabel dengan agregasi GROUP BY, filter WHERE, dan pencarian baris tanpa pasangan.",
    "steps": [
      {
        "title": "Menggabungkan JOIN dengan agregasi",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Untuk menghitung total SKS per mahasiswa atau jumlah peserta per mata kuliah, gabungkan tabel terkait lebih dulu dengan JOIN lalu kelompokkan hasilnya dengan GROUP BY. Perhatikan bahwa LEFT JOIN + COUNT(kolom_kanan) menghitung pasangan nyata, sedangkan COUNT(*) menghitung baris NULL juga."
          }
        ],
        "id": "m413-s01"
      },
      {
        "title": "Mencari data yang tidak berpasangan (anti-join)",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pola LEFT JOIN diikuti WHERE tabel_kanan.id IS NULL berguna untuk menemukan entitas yang belum punya relasi, misalnya mata kuliah yang belum punya pendaftar atau mahasiswa yang belum mengumpulkan tugas."
          }
        ],
        "id": "m413-s02"
      },
      {
        "title": "Menghindari penggandaan angka agregasi",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Menggabungkan satu tabel induk ke dua tabel anak sekaligus dalam satu JOIN dapat menggandakan baris sehingga SUM menjadi berlipat. Lakukan agregasi di subquery atau CTE terpisah sebelum digabungkan."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "SELECT mk.kode, COUNT(k.nim) AS peserta FROM matakuliah mk LEFT JOIN krs k ON k.kode_mk = mk.kode GROUP BY mk.kode;"
          }
        ],
        "id": "m413-s03"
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
                "question": "Pada kueri LEFT JOIN dari tabel matakuliah ke krs, mengapa COUNT(k.nim) lebih tepat daripada COUNT(*) untuk menghitung jumlah peserta?",
                "options": [
                  "COUNT(*) selalu menghasilkan galat sintaks",
                  "COUNT(k.nim) mengabaikan NULL sehingga matkul tanpa peserta bernilai 0, bukan 1",
                  "COUNT(*) tidak boleh dipakai bersama GROUP BY",
                  "COUNT(k.nim) otomatis mengurutkan hasil"
                ],
                "answer": 1,
                "explanation": "Baris hasil LEFT JOIN yang tidak punya pasangan tetap memiliki 1 baris dengan k.nim bernilai NULL; COUNT(kolom) tidak menghitung NULL."
              },
              {
                "question": "Pola kueri mana yang tepat untuk mencari mata kuliah yang belum diambil mahasiswa mana pun?",
                "options": [
                  "CROSS JOIN lalu LIMIT 1",
                  "SELECT DISTINCT kode_mk FROM krs",
                  "INNER JOIN lalu WHERE k.nim IS NOT NULL",
                  "LEFT JOIN dari matakuliah ke krs lalu WHERE k.nim IS NULL"
                ],
                "answer": 3,
                "explanation": "LEFT JOIN diikuti pengecekan IS NULL pada kunci tabel kanan menyaring baris yang tidak memiliki pasangan."
              },
              {
                "question": "Bagaimana cara mencegah nilai SUM berlipat ganda saat menggabungkan satu tabel induk ke dua tabel anak independen?",
                "options": [
                  "Ganti semua INNER JOIN menjadi CROSS JOIN",
                  "Hapus klausa GROUP BY",
                  "Tambahkan ORDER BY DESC",
                  "Hitung agregasi masing-masing tabel anak di subquery atau CTE sebelum digabungkan"
                ],
                "answer": 3,
                "explanation": "Mengagregasi tiap tabel anak lebih dulu menjaga relasi menjadi satu-ke-satu saat digabung ke tabel induk."
              }
            ]
          }
        ],
        "id": "m413-s04"
      }
    ]
  },
  {
    "id": 414,
    "courseId": "PBD2",
    "group": "Perancangan Basis Data 2",
    "title": "Optimisasi Kueri SELECT",
    "description": "Analisis rencana eksekusi kueri (EXPLAIN) dan terapkan indeks serta penulisan predikat yang efisien.",
    "steps": [
      {
        "title": "Membaca rencana eksekusi dengan EXPLAIN",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Sebelum mengoptimalkan kueri lambat, jalankan EXPLAIN (atau EXPLAIN QUERY PLAN di SQLite). Periksa apakah DBMS melakukan full table scan pada tabel besar atau sudah memanfaatkan indeks (index lookup/range scan)."
          }
        ],
        "id": "m414-s01"
      },
      {
        "title": "Indeks yang tepat dan predikat sargable",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Buat indeks pada kolom yang sering muncul di klausa WHERE, JOIN ON, dan ORDER BY. Hindari membungkus kolom terindeks di dalam fungsi seperti WHERE YEAR(tanggal) = 2026; gunakan rentang tanggal langsung agar indeks tetap terpakai."
          }
        ],
        "id": "m414-s02"
      },
      {
        "title": "Batasi data yang dibaca",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Ambil hanya kolom yang dibutuhkan, gunakan LIMIT untuk paginasi, dan hindari indeks berlebihan pada tabel yang sangat sering menerima INSERT/UPDATE karena setiap penulisan harus memperbarui semua indeks."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "EXPLAIN SELECT id, nama FROM mahasiswa WHERE tanggal_daftar >= '2026-01-01' AND tanggal_daftar < '2027-01-01';"
          }
        ],
        "id": "m414-s03"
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
                "question": "Mengapa menulis WHERE YEAR(tanggal) = 2026 sering membuat indeks pada kolom tanggal tidak terpakai?",
                "options": [
                  "Fungsi YEAR otomatis menghapus indeks",
                  "Membungkus kolom dengan fungsi memaksa DBMS menghitung fungsi untuk setiap baris (full scan)",
                  "Indeks tidak mendukung tipe data tanggal",
                  "SQL melarang angka 2026 di klausa WHERE"
                ],
                "answer": 1,
                "explanation": "Predikat rentang langsung (>= dan <) memungkinkan DBMS memakai B-Tree index tanpa mengevaluasi fungsi per baris."
              },
              {
                "question": "Alat standar SQL untuk memeriksa apakah kueri memakai indeks atau melakukan full table scan adalah?",
                "options": [
                  "SHOW GRANTS",
                  "ALTER INDEX",
                  "DESCRIBE TABLE",
                  "EXPLAIN / EXPLAIN QUERY PLAN"
                ],
                "answer": 3,
                "explanation": "EXPLAIN menampilkan rencana eksekusi yang dipilih optimizer DBMS."
              },
              {
                "question": "Apa dampak negatif membuat indeks di hampir setiap kolom pada tabel transaksi yang padat penulisan?",
                "options": [
                  "Kueri SELECT tidak bisa dijalankan lagi",
                  "Primary key otomatis berubah",
                  "Transaksi tidak bisa di-rollback",
                  "Operasi INSERT, UPDATE, dan DELETE melambat serta pemakaian ruang disk meningkat"
                ],
                "answer": 3,
                "explanation": "Setiap perubahan baris memaksa DBMS memperbarui seluruh struktur indeks terkait."
              }
            ]
          }
        ],
        "id": "m414-s04"
      }
    ]
  }
];
