window.PBD2_COURSE_DATA = [
  {
    "id": 401,
    "courseId": "PBD2",
    "group": "Perancangan Basis Data 2",
    "title": "Konsep Dasar Basis Data",
    "description": "Jelaskan pengertian basis data dan DBMS, urutkan hierarki struktur data dari karakter sampai database, kenali MySQL dan MariaDB, serta siapkan XAMPP.",
    "steps": [
      {
        "title": "Definisi basis data",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Basis data adalah kumpulan data terhubung yang disimpan bersama pada suatu media dan diorganisasikan berdasarkan skema atau struktur tertentu. Prinsip utamanya adalah pengaturan data, dengan tujuan kemudahan dan kecepatan pengambilan data."
          }
        ],
        "id": "m401-s01"
      },
      {
        "title": "DBMS",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "DBMS (Database Management System) adalah perangkat lunak untuk penyimpanan dan pengaturan basis data. Contohnya Microsoft Access, MySQL, MariaDB, dan Oracle. Pengguna dan aplikasi tidak membuka file data secara langsung, tetapi meminta DBMS melakukannya."
          }
        ],
        "id": "m401-s02"
      },
      {
        "title": "Hierarki struktur basis data",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Urutannya dari yang terkecil: karakter, field, record, tabel, database. Karakter adalah bagian terkecil (angka, huruf, simbol). Field adalah item data sejenis atau kolom, misalnya field NIM dan Nama. Record adalah kumpulan nilai atribut yang menjelaskan sebuah entity secara lengkap, atau baris. Tabel adalah kumpulan record dan field. Database adalah kumpulan tabel yang berelasi sehingga menghasilkan informasi bernilai guna untuk pengambilan keputusan."
          }
        ],
        "id": "m401-s03"
      },
      {
        "title": "Entitas, atribut, dan primary key",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Entitas menerapkan integritas pada tingkat tabel: tiap instance (record atau baris) harus unik sehingga dapat dibedakan dari yang lain, dan pembeda itu disebut primary key. Setiap entitas punya atribut yang mendeskripsikan karakteristiknya. Contohnya entitas customer beratribut kd_customer, nama_customer, alamat, dan no_telp."
          }
        ],
        "id": "m401-s04"
      },
      {
        "title": "MySQL dan MariaDB",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "MySQL adalah DBMS yang memakai SQL (Structured Query Language) untuk mengelola data, bersifat open source dan multiplatform (Windows, Linux, macOS), cepat, dan mudah dipakai. MariaDB adalah pengembangan open source dari MySQL yang menggantikan MySQL pada XAMPP mulai versi 5.5.3, dengan fungsi yang hampir sama yaitu menyimpan dan mengelola data."
          }
        ],
        "id": "m401-s05"
      },
      {
        "title": "Instalasi XAMPP",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Unduh XAMPP dari situs apachefriends.org dan pasang di Local Disk C:\\ agar jalurnya pendek. Buka XAMPP Control Panel dan pastikan modul MySQL dan Apache berstatus running. Verifikasi dengan membuka http://localhost/xampp/ di browser; bila halaman XAMPP muncul, instalasi berhasil."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Hierarki: Karakter -> Field -> Record -> Tabel -> Database | Field = kolom, Record = baris"
          }
        ],
        "id": "m401-s06"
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
                "question": "Urutan struktur basis data dari bagian terkecil ke terbesar yang benar adalah?",
                "options": [
                  "Database, tabel, record, field, karakter",
                  "Karakter, field, record, tabel, database",
                  "Field, karakter, tabel, record, database",
                  "Record, field, karakter, database, tabel"
                ],
                "answer": 1,
                "explanation": "Karakter membentuk field (kolom), field membentuk record (baris), record dikumpulkan menjadi tabel, dan tabel yang berelasi membentuk database."
              },
              {
                "question": "Apa fungsi primary key pada sebuah tabel?",
                "options": [
                  "Mempercepat koneksi internet",
                  "Menentukan jenis DBMS yang dipakai",
                  "Menyimpan seluruh data dalam satu kolom",
                  "Membuat setiap record unik sehingga dapat dibedakan dari record lain"
                ],
                "answer": 3,
                "explanation": "Primary key menjamin integritas entitas: tidak ada dua baris yang identik pada kolom kuncinya."
              },
              {
                "question": "Bagaimana memastikan instalasi XAMPP berhasil?",
                "options": [
                  "Memastikan MySQL dan Apache running lalu membuka http://localhost/xampp/",
                  "Mengganti nama database menjadi localhost",
                  "Memasang Microsoft Access",
                  "Menghapus folder C:\\xampp"
                ],
                "answer": 0,
                "explanation": "Modul MySQL dan Apache harus berjalan di Control Panel, dan halaman localhost/xampp harus terbuka di browser."
              }
            ]
          }
        ],
        "id": "m401-s07"
      }
    ]
  },
  {
    "id": 402,
    "courseId": "PBD2",
    "group": "Perancangan Basis Data 2",
    "title": "DDL (Data Definition Language)",
    "description": "Bedakan DDL dan DML, jelaskan tiga klausa dasar SQL, dan tulis CREATE DATABASE, CREATE TABLE dengan tipe data dan primary key, serta DROP TABLE.",
    "steps": [
      {
        "title": "Query dan SQL",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Query adalah perintah untuk mengakses data pada sistem basis data. SQL adalah bahasa query baku untuk DBMS dan dijadikan standar sejak 1992. SQL termasuk bahasa tingkat tinggi: pemakai hanya menyebutkan hasil yang diinginkan, sedangkan optimasi pelaksanaan query dilakukan oleh DBMS."
          }
        ],
        "id": "m402-s01"
      },
      {
        "title": "DDL dan DML",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "SQL terbagi dua bagian besar. DDL (Data Definition Language) mendefinisikan struktur basis data, contohnya CREATE DATABASE dan CREATE TABLE. DML (Data Manipulation Language) memanipulasi isi basis data: mengakses, menambah, mengubah, dan menghapus data, contohnya INSERT, UPDATE, dan DELETE."
          }
        ],
        "id": "m402-s02"
      },
      {
        "title": "Tiga klausa dasar SQL",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Struktur dasar SQL terdiri dari SELECT, FROM, dan WHERE. SELECT berkorespondensi dengan operasi projection pada aljabar relasional dan menampilkan daftar atribut hasil query. FROM berkorespondensi dengan cartesian product dan menyebut relasi (tabel) yang diproses. WHERE berkorespondensi dengan selection dan berisi predikat atas atribut relasi pada FROM."
          }
        ],
        "id": "m402-s03"
      },
      {
        "title": "Perintah DDL dan CREATE DATABASE",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Tiga perintah definisi data: CREATE untuk membentuk basis data, tabel, atau index; ALTER untuk mengubah struktur tabel; DROP untuk menghapus basis data, tabel, atau index. Membuat basis data memakai CREATE DATABASE nama_database, misalnya CREATE DATABASE COMPANY."
          }
        ],
        "id": "m402-s04"
      },
      {
        "title": "Tipe data pada CREATE TABLE",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "CREATE TABLE menyebutkan spesifikasi dan batasan tiap atribut. Tipe yang dibahas: char(n) string panjang tetap n karakter (sisa diisi spasi), varchar(n) string panjang fleksibel maksimal n karakter, int atau integer untuk bilangan bulat, smallint untuk bilangan bulat yang lebih kecil, real, double, dan float(n) untuk pecahan floating point, date untuk tanggal (tahun, bulan, hari), dan time untuk waktu (jam, menit, detik)."
          }
        ],
        "id": "m402-s05"
      },
      {
        "title": "Membuat tabel dengan primary key",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Contoh tabel SUPPLIER: CREATE TABLE SUPPLIER (SCODE char(3) NOT NULL, SNAME varchar(20), STATUS int, CITY varchar(15), PRIMARY KEY (SCODE)). NOT NULL mewajibkan kolom terisi. Bila kunci bersifat komposit (gabungan), tulis semua atribut di dalam klausa PRIMARY KEY, misalnya PRIMARY KEY (SCODE, SNAME), dengan kedua kolom NOT NULL."
          }
        ],
        "id": "m402-s06"
      },
      {
        "title": "Menghapus tabel",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Tabel yang sudah dibuat dapat dibatalkan dengan DROP TABLE nama_tabel, misalnya DROP TABLE SUPPLIER. Perintah ini menghapus struktur sekaligus seluruh isinya, jadi dipakai dengan hati-hati."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "DDL: CREATE | ALTER | DROP | DML: SELECT | INSERT | UPDATE | DELETE | Dasar SQL: SELECT (projection), FROM (cartesian product), WHERE (selection)"
          }
        ],
        "id": "m402-s07"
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
                "question": "Perintah mana yang termasuk DDL?",
                "options": [
                  "DELETE",
                  "INSERT",
                  "UPDATE",
                  "CREATE TABLE"
                ],
                "answer": 3,
                "explanation": "CREATE TABLE mendefinisikan struktur. INSERT, UPDATE, dan DELETE adalah DML karena memanipulasi isi data."
              },
              {
                "question": "Klausa SQL yang berkorespondensi dengan operasi selection pada aljabar relasional adalah?",
                "options": [
                  "WHERE",
                  "PRIMARY KEY",
                  "SELECT",
                  "FROM"
                ],
                "answer": 0,
                "explanation": "WHERE berisi predikat yang menyaring baris, setara selection. SELECT setara projection dan FROM setara cartesian product."
              },
              {
                "question": "Bagaimana membuat primary key gabungan dua kolom SCODE dan SNAME?",
                "options": [
                  "PRIMARY KEY SCODE AND SNAME NOT NULL",
                  "Membuat dua tabel terpisah",
                  "Memakai tipe data date",
                  "PRIMARY KEY (SCODE, SNAME)"
                ],
                "answer": 3,
                "explanation": "Pada kunci komposit, semua atribut penyusun ditulis di dalam satu klausa PRIMARY KEY."
              }
            ]
          }
        ],
        "id": "m402-s08"
      }
    ]
  },
  {
    "id": 403,
    "courseId": "PBD2",
    "group": "Perancangan Basis Data 2",
    "title": "DML (Data Manipulation Language)",
    "description": "Gunakan SELECT dengan kondisi, pengurutan, join, fungsi agregat, GROUP BY, dan subquery, serta tulis INSERT, UPDATE, dan DELETE pada tabel anggota, kredit, dan angsuran.",
    "steps": [
      {
        "title": "Empat perintah DML dan data contoh",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "DML terdiri dari SELECT (menampilkan sebagian atau seluruh isi tabel, atau kombinasi beberapa tabel), UPDATE (mengubah atribut), INSERT (menambah baris), dan DELETE (menghapus baris). Materi memakai tiga tabel: ANGGOTA (NOANG, NMANG, ALAMAT, TELEPON), BKREDIT (NOKREDIT, TGKREDIT, JMKREDIT, JKWAKTU, TDLUNAS, NOANG), dan ANGSURAN (NOANGS, TGANGS, JMANGS, ANGSKE, NOKREDIT). NOANG menghubungkan anggota dengan kredit, dan NOKREDIT menghubungkan kredit dengan angsuran."
          }
        ],
        "id": "m403-s01"
      },
      {
        "title": "SELECT dasar: DISTINCT, komputasi, kondisi, urutan",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Bentuk umum: select [distinct] field from tabel [where predikat] [group by field [having predikat]] [order by field]. select noang from bkredit dapat menghasilkan duplikat, maka dipakai select distinct noang from bkredit. select * from anggota menampilkan semua kolom. Komputasi sederhana boleh dilakukan di daftar kolom, misalnya jmkredit / 10000. Kondisi memakai where alamat = 'ciledug', dan pengurutan menurun memakai order by nmang desc (klausa order by ditulis setelah where, tanpa titik koma di antaranya). Pembanding dapat digabung dengan and, or, not, dan between mengambil rentang nilai, misalnya jmangs between 500000 and 1000000."
          }
        ],
        "id": "m403-s02"
      },
      {
        "title": "Join beberapa tabel",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Equijoin mencocokkan kolom kunci dua tabel di where: select anggota.*, bkredit.* from anggota, bkredit where anggota.noang = bkredit.noang. Kondisi majemuk ditambah dengan and, misalnya hanya kredit yang bkredit.tdlunas = 'Lunas'. Join tiga tabel memakai dua kondisi penghubung, contohnya mencari nama anggota dan nomor kredit untuk angsuran T05: c.noangs = 'T05' and c.nokredit = b.nokredit and b.noang = a.noang. Alias tabel (a, b, c) memperpendek penulisan. Pada materi, tiap tuple yang tidak cocok ditentukan oleh join type, dan kecocokan ditentukan oleh join condition."
          }
        ],
        "id": "m403-s03"
      },
      {
        "title": "Fungsi agregat, GROUP BY, dan HAVING",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Fungsi yang dibahas: COUNT (banyak nilai), SUM (jumlah), AVG (rata-rata), MAX (terbesar), dan MIN (terkecil). Contoh: select count(*) from anggota; select count(distinct noang) from bkredit; select sum(jmkredit) from bkredit where noang = 'A1'. Untuk hitungan per kelompok pakai group by, misalnya select nokredit, sum(jmangs) from angsuran group by nokredit. Aturannya, atribut di klausa select yang berada di luar fungsi agregat harus muncul di daftar group by. HAVING menyaring kelompok setelah group by terbentuk (misalnya avg(bkredit.jmkredit) > 1000000), sedangkan WHERE menyaring baris sebelum kelompok dibentuk."
          }
        ],
        "id": "m403-s04"
      },
      {
        "title": "LIKE dan NULL",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "LIKE mencari pola teks: nmang like 'A%' untuk nama yang diawali huruf A, dan nmang like '%n%' untuk nama yang mengandung n. Nilai kosong diuji dengan is null atau is not null. Nilai NULL tidak boleh dicek dengan =, >, >=, <=, atau <>, sehingga where telepon = null tidak benar. Yang benar adalah where telepon is null."
          }
        ],
        "id": "m403-s05"
      },
      {
        "title": "Subquery: IN, NOT IN, EXISTS, SOME, ALL",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Subquery adalah query di dalam query. IN memeriksa keanggotaan: nama anggota yang punya kredit adalah select nmang from anggota where noang in (select noang from bkredit). Subquery dapat bertingkat, dan not in dipakai untuk kebalikannya, misalnya kredit yang belum pernah diangsur. EXISTS (ditulis exists) memeriksa apakah subquery menghasilkan baris, dan NOT EXISTS adalah kebalikannya. Operator pembanding bisa memakai some (cukup satu nilai terpenuhi) dan all (semua nilai terpenuhi), misalnya jmkredit > all (select jmkredit from bkredit where noang = 'A2')."
          }
        ],
        "id": "m403-s06"
      },
      {
        "title": "UPDATE dan DELETE",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "UPDATE: update tabel set field = ekspresi [, field = ekspresi] [where predikat]. Contoh mengisi telepon anggota A6: update anggota set telepon = '021-1111111' where noang = 'A6'. Untuk memberi 'Lunas' pada kredit yang belum lunas: where tdlunas is null. UPDATE dapat memakai subquery di where. DELETE: delete from tabel [where predikat]; menghapus satu record (where noang = 'A5'), beberapa record (where alamat = 'Ciledug'), atau semua record bila where dihilangkan. Selalu cek where sebelum menjalankan UPDATE dan DELETE."
          }
        ],
        "id": "m403-s07"
      },
      {
        "title": "INSERT",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Bentuk umum: insert into tabel [(field, ...)] values (konstanta, ...). Dengan nama field disebut, urutan nilai mengikuti daftar itu: insert into anggota (noang, nmang, alamat) values ('A8', 'Budi', 'Jakarta Barat'). Tanpa daftar field, nilai harus lengkap dan berurutan sesuai kolom tabel. INSERT juga dapat mengambil data dari hasil select: insert into anggota select * from anggota1 where noang not in (select noang from anggota), yang berguna untuk menyalin hanya data yang belum ada."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "select [distinct] ... from ... [where] [group by ... [having]] [order by] | NULL: is null / is not null | where menyaring baris, having menyaring kelompok"
          }
        ],
        "id": "m403-s08"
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
                "question": "Bagaimana cara yang benar menampilkan anggota yang nomor teleponnya kosong?",
                "options": [
                  "select noang from anggota where telepon <> null",
                  "select noang from anggota where telepon = null",
                  "select noang from anggota where telepon is null",
                  "select noang from anggota where telepon = 0"
                ],
                "answer": 2,
                "explanation": "NULL tidak dapat dibandingkan dengan =, <>, atau operator lain. Gunakan is null atau is not null."
              },
              {
                "question": "Apa perbedaan WHERE dan HAVING?",
                "options": [
                  "Keduanya identik dan dapat saling menggantikan",
                  "WHERE hanya untuk angka, HAVING hanya untuk teks",
                  "WHERE menyaring baris sebelum pengelompokan, HAVING menyaring kelompok setelah group by",
                  "HAVING menyaring baris sebelum pengelompokan, WHERE menyaring kelompok"
                ],
                "answer": 2,
                "explanation": "Predikat WHERE diterapkan sebelum group by terbentuk, sedangkan predikat HAVING diterapkan pada kelompok hasil group by, misalnya avg(...) > 1000000."
              },
              {
                "question": "Query select nokredit, sum(jmangs) from angsuran group by nokredit menghasilkan?",
                "options": [
                  "Jumlah angsuran untuk setiap nomor kredit",
                  "Semua baris angsuran tanpa penjumlahan",
                  "Hanya angsuran yang pertama",
                  "Satu angka total seluruh angsuran"
                ],
                "answer": 0,
                "explanation": "group by membentuk satu kelompok per nokredit, dan sum dihitung di tiap kelompok."
              }
            ]
          }
        ],
        "id": "m403-s09"
      }
    ]
  },
  {
    "id": 404,
    "courseId": "PBD2",
    "group": "Perancangan Basis Data 2",
    "title": "Praktik CREATE DATABASE lewat MySQL CLI",
    "description": "Masuk ke MariaDB lewat command line XAMPP, membuat dan memakai database, membuat tabel mahasiswa, lalu menjalankan siklus INSERT, UPDATE, DELETE, dan DROP.",
    "steps": [
      {
        "title": "Masuk ke MySQL lewat command line",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Buka Command Prompt, pindah ke folder bin MySQL milik XAMPP (cd xampp\\mysql\\bin pada drive C:), lalu jalankan mysql.exe -u root -p. Prompt berubah menjadi MariaDB [(none)]>, artinya belum ada database yang dipilih. Setiap perintah SQL diakhiri titik koma."
          }
        ],
        "id": "m404-s01"
      },
      {
        "title": "Membuat dan memilih database",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Tampilkan database yang ada dengan show databases; lalu buat database dengan create database dbmahasiswa; dan tampilkan lagi untuk memastikan dbmahasiswa muncul. Aktifkan dengan use dbmahasiswa; dan prompt akan berubah menjadi MariaDB [dbmahasiswa]>."
          }
        ],
        "id": "m404-s02"
      },
      {
        "title": "Membuat tabel mahasiswa",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "create table mahasiswa (nim integer not null, nama varchar(25) not null, alamat varchar(255) not null, primary key (nim)); Prompt -> muncul untuk baris lanjutan sampai perintah ditutup dengan titik koma. nim menjadi primary key sehingga tidak boleh kembar dan tidak boleh kosong."
          }
        ],
        "id": "m404-s03"
      },
      {
        "title": "Memeriksa struktur dan mengisi data",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "show tables; menampilkan daftar tabel, desc mahasiswa; menampilkan struktur kolom, dan select * from mahasiswa; menampilkan isi (awalnya kosong). Data ditambah dengan insert into mahasiswa (nim, nama, alamat) values (1, 'ahmad', 'serang'); atau tanpa daftar kolom: insert into mahasiswa values (2, 'eka', 'Cilegon'); dengan nilai berurutan sesuai kolom."
          }
        ],
        "id": "m404-s04"
      },
      {
        "title": "Mengubah dan menghapus data",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Ubah data dengan update mahasiswa set nama = 'ica', alamat = 'serang' where nim = 2; Klausa where wajib agar hanya record yang dituju yang berubah. Hapus record dengan delete from mahasiswa where nim = 2; lalu periksa lagi dengan select * from mahasiswa;"
          }
        ],
        "id": "m404-s05"
      },
      {
        "title": "Membersihkan: DROP TABLE dan DROP DATABASE",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "drop table mahasiswa; menghapus tabel beserta isinya, dan show tables; memastikan tabel hilang. drop database dbmahasiswa; menghapus seluruh database, lalu show databases; menunjukkan database sudah tidak ada. Perintah DROP tidak dapat dibatalkan, sehingga di praktik nyata pastikan targetnya benar."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "mysql.exe -u root -p -> show databases -> create database X -> use X -> create table -> insert -> select -> update -> delete -> drop"
          }
        ],
        "id": "m404-s06"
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
                "question": "Perintah apa yang mengaktifkan database dbmahasiswa agar tabel dapat dibuat di dalamnya?",
                "options": [
                  "desc dbmahasiswa;",
                  "show dbmahasiswa;",
                  "use dbmahasiswa;",
                  "open dbmahasiswa;"
                ],
                "answer": 2,
                "explanation": "use nama_database mengaktifkan database, dan prompt berubah dari (none) menjadi nama database."
              },
              {
                "question": "Apa yang terjadi bila UPDATE dijalankan tanpa klausa where?",
                "options": [
                  "Semua record pada tabel ikut berubah",
                  "Hanya record pertama yang berubah",
                  "Tidak ada yang berubah",
                  "Perintah ditolak oleh MariaDB"
                ],
                "answer": 0,
                "explanation": "Tanpa where, kondisi tidak membatasi baris sehingga seluruh baris terkena perubahan. Karena itu where harus selalu dicek."
              },
              {
                "question": "Perintah mana yang menampilkan struktur kolom sebuah tabel?",
                "options": [
                  "select structure mahasiswa;",
                  "show mahasiswa;",
                  "drop mahasiswa;",
                  "desc mahasiswa;"
                ],
                "answer": 3,
                "explanation": "desc (describe) menampilkan nama kolom, tipe, dan kunci. show tables hanya menampilkan daftar tabel."
              }
            ]
          }
        ],
        "id": "m404-s07"
      }
    ]
  },
  {
    "id": 405,
    "courseId": "PBD2",
    "group": "Perancangan Basis Data 2",
    "title": "CREATE DATABASE: Studi Kasus Perpustakaan",
    "description": "Rancang dan buat database dbpustaka dengan tiga tabel (anggota, buku, pinjam), pilih tipe data dan primary key yang sesuai, dan periksa strukturnya.",
    "steps": [
      {
        "title": "Membuat database dbpustaka",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Masuk ke direktori bin MySQL pada XAMPP lalu jalankan mysql -u root -p. Buat database dengan create database dbpustaka; lalu aktifkan dengan use dbpustaka; supaya semua tabel berikutnya dibuat di database ini."
          }
        ],
        "id": "m405-s01"
      },
      {
        "title": "Tabel anggota",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "create table anggota (id_anggota char(10) not null, nama varchar(20), alamat varchar(30), semester integer, usia integer, primary key (id_anggota)); Kode anggota berupa char karena panjangnya tetap, nama dan alamat berupa varchar karena panjangnya bervariasi, dan semester serta usia berupa integer."
          }
        ],
        "id": "m405-s02"
      },
      {
        "title": "Tabel buku",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "create table buku (id_buku char(10) not null, judul varchar(30), pengarang varchar(30), tahun_terbit year, penerbit varchar(30), jenis_buku varchar(20), primary key (id_buku)); Tipe year dipakai untuk tahun terbit, dan id_buku menjadi primary key."
          }
        ],
        "id": "m405-s03"
      },
      {
        "title": "Tabel pinjam",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "create table pinjam (no_pinjam integer not null, id_anggota char(10), id_buku char(10), jumlah integer); Tabel ini mencatat transaksi dan memuat id_anggota serta id_buku yang merujuk ke tabel anggota dan buku. Pada tahap ini no_pinjam belum dijadikan primary key; kunci itu ditambahkan di pertemuan berikutnya dengan ALTER TABLE."
          }
        ],
        "id": "m405-s04"
      },
      {
        "title": "Memeriksa hasil",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "show tables; menampilkan ketiga tabel. desc anggota; desc buku; dan desc pinjam; menampilkan struktur masing-masing, sehingga nama kolom, tipe data, dan kunci dapat dicocokkan dengan rancangan sebelum data diisi."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "create database dbpustaka -> use dbpustaka -> create table anggota, buku, pinjam -> show tables -> desc nama_tabel"
          }
        ],
        "id": "m405-s05"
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
                "question": "Mengapa id_anggota cocok memakai char(10), bukan varchar(255)?",
                "options": [
                  "Karena char otomatis unik",
                  "Karena char tidak dapat berisi huruf",
                  "Karena kode anggota berpanjang tetap dan kecil sehingga char(10) cukup dan efisien",
                  "Karena varchar tidak boleh menjadi primary key"
                ],
                "answer": 2,
                "explanation": "Kode berpanjang tetap cocok dengan char(n). Varchar(255) tidak salah, tetapi berlebihan untuk kode pendek."
              },
              {
                "question": "Tipe data apa yang dipakai pada tabel buku untuk kolom tahun_terbit?",
                "options": [
                  "time",
                  "char(100)",
                  "date",
                  "year"
                ],
                "answer": 3,
                "explanation": "Tipe year khusus menyimpan tahun, sehingga lebih sesuai daripada date yang memuat bulan dan hari."
              },
              {
                "question": "Apa fungsi desc pinjam; setelah membuat tabel?",
                "options": [
                  "Menambahkan baris ke tabel pinjam",
                  "Menampilkan struktur kolom tabel pinjam",
                  "Mengganti nama tabel pinjam",
                  "Menghapus tabel pinjam"
                ],
                "answer": 1,
                "explanation": "desc menampilkan kolom, tipe data, dan kunci, sehingga rancangan dapat diverifikasi."
              }
            ]
          }
        ],
        "id": "m405-s06"
      }
    ]
  },
  {
    "id": 406,
    "courseId": "PBD2",
    "group": "Perancangan Basis Data 2",
    "title": "ALTER TABLE",
    "description": "Ubah struktur tabel dengan ALTER TABLE (tambah, ubah, hapus kolom dan primary key), ganti nama tabel dengan RENAME, lalu isi data dengan INSERT beberapa baris.",
    "steps": [
      {
        "title": "Melanjutkan database dbpustaka",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pertemuan ini memakai tabel dari pertemuan 5. Masuk lagi lewat mysql.exe -u root -p, jalankan show databases; lalu use dbpustaka; supaya perubahan struktur dilakukan pada database yang benar."
          }
        ],
        "id": "m406-s01"
      },
      {
        "title": "Primary key dan kolom baru",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "alter table anggota drop primary key; menghapus primary key. alter table anggota add tgl_daftar date; menambahkan kolom baru bertipe date. alter table buku add status varchar(10); menambah kolom status. alter table pinjam add primary key (no_pinjam); memberikan primary key pada no_pinjam."
          }
        ],
        "id": "m406-s02"
      },
      {
        "title": "Mengganti nama dan mengubah kolom",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "rename table anggota to anggota_perpus; mengganti nama tabel, begitu juga rename table pinjam to transaksi;. alter table anggota_perpus add primary key (id_anggota); mengembalikan primary key di nama tabel yang baru. alter table transaksi change jumlah jml_buku integer; mengubah nama kolom jumlah menjadi jml_buku bertipe integer."
          }
        ],
        "id": "m406-s03"
      },
      {
        "title": "Menghapus kolom",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "alter table buku drop jenis_buku; menghapus kolom jenis_buku. Kolom yang tidak ada akan menimbulkan error, jadi nama kolom harus sama dengan yang tampil di desc. Contoh lain: alter table anggota_perpus drop tgl_daftar; dan alter table buku drop status; mengembalikan struktur seperti semula. Menghapus kolom ikut menghapus datanya."
          }
        ],
        "id": "m406-s04"
      },
      {
        "title": "Mengisi beberapa baris sekaligus",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "INSERT dapat memuat banyak baris dalam satu perintah, dipisahkan koma: insert into anggota_perpus (id_anggota, nama, alamat, semester, usia) values ('A01', 'ahmad', 'jl. serpong raya no 11', 3, 21), ('A02', 'suci', 'jl. cilenggang no 20', 3, 22), ... Urutan nilai harus sama dengan urutan kolom yang disebutkan: pada tabel buku kolomnya id_buku, judul, pengarang, tahun_terbit, penerbit, sehingga nilai kedua adalah judul, bukan pengarang."
          }
        ],
        "id": "m406-s05"
      },
      {
        "title": "Mengisi transaksi dan memeriksa hasil",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "insert into transaksi (no_pinjam, id_anggota, id_buku, jml_buku) values (1, 'A03', 'B04', 2), (2, 'A01', 'B02', 1), (3, 'A04', 'B05', 1); Setelah itu periksa dengan select * from anggota_perpus; select * from buku; dan select * from transaksi; untuk memastikan data masuk dan nama tabel baru dikenali."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "ALTER TABLE t ADD kolom tipe | ALTER TABLE t DROP kolom | ALTER TABLE t CHANGE lama baru tipe | RENAME TABLE lama TO baru | ADD/DROP PRIMARY KEY"
          }
        ],
        "id": "m406-s06"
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
                "question": "Perintah mana yang mengganti nama kolom jumlah menjadi jml_buku pada tabel transaksi?",
                "options": [
                  "update transaksi set jumlah = jml_buku;",
                  "rename table jumlah to jml_buku;",
                  "alter table transaksi change jumlah jml_buku integer;",
                  "alter table transaksi drop jumlah;"
                ],
                "answer": 2,
                "explanation": "CHANGE memakai nama lama, nama baru, dan tipe data. RENAME TABLE hanya mengganti nama tabel."
              },
              {
                "question": "Apa yang terjadi pada data di kolom ketika kolom itu di-drop dengan ALTER TABLE?",
                "options": [
                  "Data tetap ada tetapi tersembunyi",
                  "Kolom diganti dengan NULL",
                  "Data dipindah ke tabel lain",
                  "Data di kolom itu ikut hilang"
                ],
                "answer": 3,
                "explanation": "Menghapus kolom berarti menghapus seluruh nilai yang tersimpan di kolom itu."
              },
              {
                "question": "Pada insert ke tabel buku dengan kolom (id_buku, judul, pengarang, tahun_terbit, penerbit), nilai kedua yang tepat adalah?",
                "options": [
                  "Tahun terbit",
                  "Judul buku",
                  "Nama penerbit",
                  "Nama pengarang"
                ],
                "answer": 1,
                "explanation": "Nilai pada values harus berurutan sesuai daftar kolom, sehingga nilai kedua adalah untuk kolom judul."
              }
            ]
          }
        ],
        "id": "m406-s07"
      }
    ]
  },
  {
    "id": 407,
    "courseId": "PBD2",
    "group": "Perancangan Basis Data 2",
    "title": "Latihan CREATE, INSERT, UPDATE, dan ALTER TABLE: Database Kursus",
    "description": "Menerapkan CREATE, ALTER, INSERT, SELECT, dan UPDATE secara mandiri pada database Kursus yang terdiri dari tabel peserta, instruktur, course, dan sesi.",
    "steps": [
      {
        "title": "Soal: database dan empat tabel",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Buat database bernama Kursus, lalu empat tabel. Peserta: kode_pst char(10) primary key, nama_pst varchar(40), alamat varchar(40), email varchar(40). Instruktur: kode_inst char(10) primary key, nama_inst varchar(40), no_hp varchar(12). Course: kode_cs char(10), nama_cs varchar(40), harga integer, kode_inst char(10). Sesi: kode_pst char(10) primary key, kode_cs char(10), tgl_mulai date, tgl_daftar date, nilai integer."
          }
        ],
        "id": "m407-s01"
      },
      {
        "title": "Langkah 1: membuat struktur",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "create database Kursus; use Kursus; lalu create table untuk keempat tabel dengan tipe sesuai soal. Tabel course sengaja dibuat tanpa primary key, dan primary key pada sesi ada di kode_pst. Struktur yang sudah dibuat diperiksa dengan show tables; dan desc untuk tiap tabel."
          }
        ],
        "id": "m407-s02"
      },
      {
        "title": "Langkah 2: mengubah struktur dengan ALTER TABLE",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Tiga perubahan: tambahkan primary key di kode_cs pada tabel course (alter table course add primary key (kode_cs);), hapus primary key di kode_pst pada tabel sesi (alter table sesi drop primary key;), dan tambahkan kolom status varchar(30) pada tabel sesi (alter table sesi add status varchar(30);). Setelah drop primary key, kolom kode_pst tetap ada, hanya fungsi kuncinya yang hilang."
          }
        ],
        "id": "m407-s03"
      },
      {
        "title": "Langkah 3: mengisi data dan menampilkan",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Isikan 3 record ke setiap tabel dengan insert into. Isi tabel induk dulu (peserta, instruktur, course) agar kode yang dirujuk tabel lain sudah ada, lalu sesi. Karena primary key sesi sudah dihapus, kode_pst di sesi sekarang boleh muncul lebih dari sekali. Tampilkan seluruh data dengan select * from peserta; select * from course; select * from instruktur; dan select * from sesi;"
          }
        ],
        "id": "m407-s04"
      },
      {
        "title": "Langkah 4: UPDATE dan verifikasi",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Ubah satu data pada tabel peserta dan satu data pada tabel sesi, misalnya update peserta set alamat = 'Serang' where kode_pst = 'P01'; dan update sesi set nilai = 85 where kode_pst = 'P01' and kode_cs = 'C01'; Selalu pakai where yang spesifik, lalu jalankan select lagi untuk membuktikan hanya baris yang dituju yang berubah."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Alur latihan: create database -> create table x4 -> alter (add/drop primary key, add kolom) -> insert 3 record per tabel -> select -> update + where -> select"
          }
        ],
        "id": "m407-s05"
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
                "question": "Perintah yang menambahkan primary key pada kolom kode_cs di tabel course adalah?",
                "options": [
                  "drop table course primary key;",
                  "alter table course add primary key (kode_cs);",
                  "create primary key kode_cs on course;",
                  "update course set primary key = kode_cs;"
                ],
                "answer": 1,
                "explanation": "Primary key pada tabel yang sudah ada ditambahkan dengan ALTER TABLE ... ADD PRIMARY KEY (kolom)."
              },
              {
                "question": "Mengapa data tabel induk (peserta, instruktur, course) sebaiknya diisi sebelum tabel sesi?",
                "options": [
                  "Karena urutan insert menentukan tipe data",
                  "Karena MariaDB menolak insert ke tabel pertama",
                  "Karena tabel sesi tidak boleh berisi data",
                  "Karena sesi merujuk kode peserta dan course sehingga kode itu perlu sudah ada"
                ],
                "answer": 3,
                "explanation": "Sesi memuat kode_pst dan kode_cs yang berasal dari tabel lain, jadi tabel yang dirujuk diisi lebih dulu agar data konsisten."
              },
              {
                "question": "Setelah primary key kode_pst pada tabel sesi dihapus, apa dampaknya?",
                "options": [
                  "Kolom tetap ada, tetapi tidak lagi dijamin unik",
                  "Seluruh tabel sesi terhapus",
                  "Tipe data berubah menjadi integer",
                  "Kolom kode_pst ikut terhapus"
                ],
                "answer": 0,
                "explanation": "drop primary key hanya melepas aturan kunci, bukan kolom atau datanya, sehingga nilai kode_pst boleh berulang."
              }
            ]
          }
        ],
        "id": "m407-s06"
      }
    ]
  },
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
