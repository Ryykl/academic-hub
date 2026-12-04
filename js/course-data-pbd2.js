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
    "title": "INSERT: Mengisi Data Perpustakaan",
    "description": "Isi tabel anggota_perpus, buku, dan transaksi dengan INSERT INTO ... VALUES, lalu lihat isinya dengan SELECT *.",
    "steps": [
      {
        "title": "Melanjutkan database dbpustaka",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pertemuan ini melanjutkan materi sebelumnya dan memakai database dbpustaka dengan tiga tabel: anggota_perpus, buku, dan transaksi. Sebelum mengisi data, pilih database dengan use dbpustaka; supaya perintah berikutnya bekerja pada database yang benar."
          }
        ],
        "id": "m408-s01"
      },
      {
        "title": "INSERT ke anggota_perpus",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Bentuk perintahnya: insert into nama_tabel (daftar_kolom) values (nilai_baris_1), (nilai_baris_2); Beberapa baris bisa diisi dalam satu perintah dengan memisahkannya pakai koma. Contoh dari slide: insert into anggota_perpus (id_anggota, nama, alamat, semester, usia) values ('A01','ahmad','jl. serpong raya no 11',3,21), ('A02','suci','jl. cilenggang no 20',3,22); dan seterusnya sampai A05. Nilai teks ditulis di antara tanda kutip, angka seperti semester dan usia tanpa kutip."
          }
        ],
        "id": "m408-s02"
      },
      {
        "title": "INSERT ke buku dan transaksi",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Tabel buku diisi lima judul (B01 sampai B05) dengan kolom id_buku, judul, pengarang, tahun_terbit, dan penerbit. Tabel transaksi diisi tiga baris pinjam: (1,'A03','B04',2), (2,'A01','B02',1), dan (3,'A04','B05',1) dengan kolom no_pinjam, id_anggota, id_buku, dan jumlah. Jumlah nilai di setiap baris harus sama dengan jumlah kolom yang disebut, kalau tidak MySQL menolak dengan galat Column count doesn't match value count."
          }
        ],
        "id": "m408-s03"
      },
      {
        "title": "Melihat isi tabel dengan SELECT *",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Setelah mengisi, periksa hasilnya: select * from anggota_perpus; select * from buku; select * from transaksi; Tanda * berarti semua kolom. Kebiasaan yang baik adalah selalu SELECT setelah INSERT untuk memastikan jumlah dan isi barisnya sesuai."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "insert into tabel (kolom1, kolom2) values (nilai1, nilai2), (nilai1, nilai2);  lalu  select * from tabel;"
          }
        ],
        "id": "m408-s04"
      },
      {
        "title": "Latihan SQL 1/2: Isi tabel anggota_perpus",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Isi tabel anggota_perpus",
            "task": "Database dbpustaka dan tabelnya sudah dibuat. Lengkapi INSERT sampai kelima anggota (A01 sampai A05) masuk, lalu tampilkan isinya dengan SELECT.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli.",
            "setup": "create database dbpustaka;\nuse dbpustaka;\ncreate table anggota_perpus (id_anggota char(3) primary key, nama varchar(30), alamat varchar(50), semester int, usia int);\ncreate table buku (id_buku char(3) primary key, judul varchar(40), pengarang varchar(30), tahun_terbit year, penerbit varchar(30));\ncreate table transaksi (no_pinjam int primary key, id_anggota char(3), id_buku char(3), jumlah int);\n",
            "starter": "use dbpustaka;\n\ninsert into anggota_perpus (id_anggota, nama, alamat, semester, usia) values\n('A01','ahmad','jl. serpong raya no 11',3,21);\n-- tambahkan A02 sampai A05 di sini\n\nselect * from anggota_perpus;",
            "solution": "use dbpustaka;\n\ninsert into anggota_perpus (id_anggota, nama, alamat, semester, usia) values\n('A01','ahmad','jl. serpong raya no 11',3,21),\n('A02','suci','jl. cilenggang no 20',3,22),\n('A03','erni','jl. sarijadi no 32',3,20),\n('A04','rere','jl. ahmad yani no 01',3,21),\n('A05','riki','jl. gegerkalong no 167',3,20);\n\nselect * from anggota_perpus;",
            "hint": "Salin pola baris pertama. Pisahkan setiap baris dengan koma, dan akhiri seluruh perintah dengan titik koma.",
            "checks": [
              {
                "type": "rows",
                "table": "anggota_perpus",
                "count": 5,
                "label": "Tabel anggota_perpus berisi 5 baris"
              },
              {
                "type": "query",
                "sql": "select nama from anggota_perpus order by id_anggota",
                "rows": [
                  [
                    "ahmad"
                  ],
                  [
                    "suci"
                  ],
                  [
                    "erni"
                  ],
                  [
                    "rere"
                  ],
                  [
                    "riki"
                  ]
                ],
                "label": "Nama anggota A01 sampai A05 sesuai"
              },
              {
                "type": "output",
                "count": 5,
                "label": "SELECT terakhir menampilkan 5 baris"
              }
            ]
          }
        ],
        "id": "m408-s05"
      },
      {
        "title": "Latihan SQL 2/2: Isi tabel buku dan transaksi",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Isi tabel buku dan transaksi",
            "task": "Anggota sudah terisi. Masukkan lima buku dan tiga transaksi pinjam, lalu tampilkan isi tabel transaksi.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli.",
            "setup": "create database dbpustaka;\nuse dbpustaka;\ncreate table anggota_perpus (id_anggota char(3) primary key, nama varchar(30), alamat varchar(50), semester int, usia int);\ncreate table buku (id_buku char(3) primary key, judul varchar(40), pengarang varchar(30), tahun_terbit year, penerbit varchar(30));\ncreate table transaksi (no_pinjam int primary key, id_anggota char(3), id_buku char(3), jumlah int);\ninsert into anggota_perpus (id_anggota, nama, alamat, semester, usia) values\n('A01','ahmad','jl. serpong raya no 11',3,21),\n('A02','suci','jl. cilenggang no 20',3,22),\n('A03','erni','jl. sarijadi no 32',3,20),\n('A04','rere','jl. ahmad yani no 01',3,21),\n('A05','riki','jl. gegerkalong no 167',3,20);\n",
            "starter": "use dbpustaka;\n\n-- isi tabel buku (B01 sampai B05)\n\n-- isi tabel transaksi (3 baris)\n\n-- tampilkan isi tabel transaksi\n",
            "solution": "use dbpustaka;\n\ninsert into buku (id_buku, judul, pengarang, tahun_terbit, penerbit) values\n('B01','pengantar basis data 1','dewi lestari','2007','abadi jaya'),\n('B02','perancangan basis data 2','dewi lestari','2009','abadi jaya'),\n('B03','statistika 1','JK rowling','2004','wacana ria'),\n('B04','statistika 2','DR. nena','2005','wacana ria'),\n('B05','data mining','andrea','2003','indo karya');\n\ninsert into transaksi (no_pinjam, id_anggota, id_buku, jumlah) values\n(1,'A03','B04',2),\n(2,'A01','B02',1),\n(3,'A04','B05',1);\n\nselect * from transaksi;",
            "hint": "Data buku: B01 pengantar basis data 1 (dewi lestari, 2007, abadi jaya); B02 perancangan basis data 2 (dewi lestari, 2009, abadi jaya); B03 statistika 1 (JK rowling, 2004, wacana ria); B04 statistika 2 (DR. nena, 2005, wacana ria); B05 data mining (andrea, 2003, indo karya).",
            "checks": [
              {
                "type": "rows",
                "table": "buku",
                "count": 5,
                "label": "Tabel buku berisi 5 baris"
              },
              {
                "type": "rows",
                "table": "transaksi",
                "count": 3,
                "label": "Tabel transaksi berisi 3 baris"
              },
              {
                "type": "output",
                "count": 3,
                "columns": [
                  "no_pinjam",
                  "id_anggota",
                  "id_buku",
                  "jumlah"
                ],
                "label": "SELECT menampilkan 3 baris transaksi"
              }
            ]
          }
        ],
        "id": "m408-s06"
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
                "question": "Perintah SQL yang dipakai untuk menambah baris baru ke sebuah tabel adalah...",
                "options": [
                  "select * from ...",
                  "insert into ... values ...",
                  "update ... set ...",
                  "alter table ... add ..."
                ],
                "answer": 1,
                "explanation": "INSERT INTO menambah baris. UPDATE mengubah baris yang ada, ALTER TABLE mengubah struktur, SELECT hanya menampilkan."
              },
              {
                "question": "Manakah cara yang benar mengisi dua baris sekaligus ke tabel transaksi?",
                "options": [
                  "insert transaksi (1,'A03','B04',2) (2,'A01','B02',1);",
                  "insert into transaksi (no_pinjam, id_anggota) values (1,'A03','B04',2);",
                  "insert into transaksi (no_pinjam, id_anggota, id_buku, jumlah) values (1,'A03','B04',2), (2,'A01','B02',1);",
                  "insert into transaksi values (1,'A03','B04',2) and (2,'A01','B02',1);"
                ],
                "answer": 2,
                "explanation": "Beberapa baris dipisah koma dalam satu VALUES. Opsi terakhir salah karena menyebut 2 kolom tetapi memberi 4 nilai."
              },
              {
                "question": "Mengapa 'A01' ditulis dengan tanda kutip, sedangkan 3 pada kolom semester tidak?",
                "options": [
                  "Kutip hanya dipakai untuk kolom primary key",
                  "Angka selalu dibaca sebagai teks sehingga kutip opsional",
                  "Kutip dipakai agar nilai tidak bisa diubah",
                  "Nilai teks (char atau varchar) diapit kutip, angka tidak"
                ],
                "answer": 3,
                "explanation": "Teks harus dikutip, angka ditulis langsung."
              }
            ]
          }
        ],
        "id": "m408-s07"
      }
    ]
  },
  {
    "id": 409,
    "courseId": "PBD2",
    "group": "Perancangan Basis Data 2",
    "title": "SELECT: WHERE, LIKE, ORDER BY, dan GROUP BY",
    "description": "Saring dan urutkan data tabel buku memakai WHERE, LIKE, ORDER BY, pilihan kolom, dan GROUP BY.",
    "steps": [
      {
        "title": "Memilih kolom dan menyaring baris",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "select * from buku where penerbit = 'Abadi Jaya'; menampilkan semua kolom hanya untuk buku terbitan Abadi Jaya. Untuk memilih kolom tertentu, sebut namanya: select judul, pengarang, tahun_terbit from buku; Klausa WHERE menyaring baris sebelum ditampilkan."
          }
        ],
        "id": "m409-s01"
      },
      {
        "title": "Mencari pola dengan LIKE",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "LIKE dipakai untuk pencarian sebagian teks dengan tanda persen sebagai pengganti sembarang karakter. pengarang like 'A%' berarti pengarang berawalan huruf A. judul like '%data%' berarti judul mengandung kata data di posisi mana pun. Operator pembanding biasa juga bisa dipakai, misalnya tahun_terbit < 2005 atau pengarang = 'dewi lestari'."
          }
        ],
        "id": "m409-s02"
      },
      {
        "title": "Mengurutkan dengan ORDER BY",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "select * from buku order by pengarang; mengurutkan naik (A ke Z). Tambahkan desc untuk urutan turun: select judul, pengarang from buku order by pengarang desc; Tanpa ORDER BY, urutan baris tidak dijamin."
          }
        ],
        "id": "m409-s03"
      },
      {
        "title": "GROUP BY mengelompokkan baris",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Slide menulis select * from buku group by penerbit; untuk menunjukkan data penerbit yang sama tidak diulang. Di MySQL modern dengan mode ketat, select * bersama group by sering ditolak karena kolom lain ambigu. Cara yang aman adalah memilih kolom pengelompokan dan fungsi agregat: select penerbit, count(*) as jumlah_buku from buku group by penerbit;"
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "select kolom from tabel where kondisi group by kolom order by kolom [desc];"
          }
        ],
        "id": "m409-s04"
      },
      {
        "title": "Latihan SQL 1/4: Buku terbitan Abadi Jaya",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Buku terbitan Abadi Jaya",
            "task": "Tampilkan hanya kolom judul dan pengarang untuk buku yang penerbitnya Abadi Jaya.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli. Tiga anggota tambahan (gazi, gita, doni) ditambahkan agar kondisi di soal punya hasil.",
            "setup": "create database dbpustaka;\nuse dbpustaka;\ncreate table anggota_perpus (id_anggota char(3) primary key, nama varchar(30), alamat varchar(50), semester int, usia int);\ncreate table buku (id_buku char(3) primary key, judul varchar(40), pengarang varchar(30), tahun_terbit year, penerbit varchar(30));\ncreate table transaksi (no_pinjam int primary key, id_anggota char(3), id_buku char(3), jumlah int);\ninsert into anggota_perpus (id_anggota, nama, alamat, semester, usia) values\n('A01','ahmad','jl. serpong raya no 11',3,21),\n('A02','suci','jl. cilenggang no 20',3,22),\n('A03','erni','jl. sarijadi no 32',3,20),\n('A04','rere','jl. ahmad yani no 01',3,21),\n('A05','riki','jl. gegerkalong no 167',3,20);\ninsert into anggota_perpus values\n('A06','gazi','jl. kebon jeruk no 5',5,22),\n('A07','gita','jl. veteran no 9',5,23),\n('A08','doni','jl. melati no 3',7,24);\ninsert into buku (id_buku, judul, pengarang, tahun_terbit, penerbit) values\n('B01','pengantar basis data 1','dewi lestari','2007','abadi jaya'),\n('B02','perancangan basis data 2','dewi lestari','2009','abadi jaya'),\n('B03','statistika 1','JK rowling','2004','wacana ria'),\n('B04','statistika 2','DR. nena','2005','wacana ria'),\n('B05','data mining','andrea','2003','indo karya');\ninsert into transaksi (no_pinjam, id_anggota, id_buku, jumlah) values\n(1,'A03','B04',2),\n(2,'A01','B02',1),\n(3,'A04','B05',1);\n",
            "starter": "use dbpustaka;\n\nselect * from buku;",
            "solution": "use dbpustaka;\n\nselect judul, pengarang from buku where penerbit = 'Abadi Jaya';",
            "hint": "Ganti tanda * dengan nama kolom, lalu tambahkan where penerbit = '...'.",
            "checks": [
              {
                "type": "output",
                "columns": [
                  "judul",
                  "pengarang"
                ],
                "rows": [
                  [
                    "pengantar basis data 1",
                    "dewi lestari"
                  ],
                  [
                    "perancangan basis data 2",
                    "dewi lestari"
                  ]
                ],
                "ordered": false,
                "label": "Dua buku Abadi Jaya, kolom judul dan pengarang"
              }
            ]
          }
        ],
        "id": "m409-s05"
      },
      {
        "title": "Latihan SQL 2/4: Pengarang berawalan A",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Pengarang berawalan A",
            "task": "Tampilkan judul dan pengarang untuk pengarang yang namanya diawali huruf A.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli. Tiga anggota tambahan (gazi, gita, doni) ditambahkan agar kondisi di soal punya hasil.",
            "setup": "create database dbpustaka;\nuse dbpustaka;\ncreate table anggota_perpus (id_anggota char(3) primary key, nama varchar(30), alamat varchar(50), semester int, usia int);\ncreate table buku (id_buku char(3) primary key, judul varchar(40), pengarang varchar(30), tahun_terbit year, penerbit varchar(30));\ncreate table transaksi (no_pinjam int primary key, id_anggota char(3), id_buku char(3), jumlah int);\ninsert into anggota_perpus (id_anggota, nama, alamat, semester, usia) values\n('A01','ahmad','jl. serpong raya no 11',3,21),\n('A02','suci','jl. cilenggang no 20',3,22),\n('A03','erni','jl. sarijadi no 32',3,20),\n('A04','rere','jl. ahmad yani no 01',3,21),\n('A05','riki','jl. gegerkalong no 167',3,20);\ninsert into anggota_perpus values\n('A06','gazi','jl. kebon jeruk no 5',5,22),\n('A07','gita','jl. veteran no 9',5,23),\n('A08','doni','jl. melati no 3',7,24);\ninsert into buku (id_buku, judul, pengarang, tahun_terbit, penerbit) values\n('B01','pengantar basis data 1','dewi lestari','2007','abadi jaya'),\n('B02','perancangan basis data 2','dewi lestari','2009','abadi jaya'),\n('B03','statistika 1','JK rowling','2004','wacana ria'),\n('B04','statistika 2','DR. nena','2005','wacana ria'),\n('B05','data mining','andrea','2003','indo karya');\ninsert into transaksi (no_pinjam, id_anggota, id_buku, jumlah) values\n(1,'A03','B04',2),\n(2,'A01','B02',1),\n(3,'A04','B05',1);\n",
            "starter": "use dbpustaka;\n\n",
            "solution": "use dbpustaka;\n\nselect judul, pengarang from buku where pengarang like 'A%';",
            "hint": "Pola awalan huruf A ditulis 'A%'. LIKE di sini tidak membedakan huruf besar dan kecil.",
            "checks": [
              {
                "type": "output",
                "columns": [
                  "judul",
                  "pengarang"
                ],
                "rows": [
                  [
                    "data mining",
                    "andrea"
                  ]
                ],
                "label": "Hanya buku karya andrea"
              }
            ]
          }
        ],
        "id": "m409-s06"
      },
      {
        "title": "Latihan SQL 3/4: Judul mengandung kata data, terbaru dulu",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Judul mengandung kata data, terbaru dulu",
            "task": "Tampilkan judul dan tahun_terbit untuk buku yang judulnya mengandung kata data, urutkan dari tahun terbit terbaru.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli. Tiga anggota tambahan (gazi, gita, doni) ditambahkan agar kondisi di soal punya hasil.",
            "setup": "create database dbpustaka;\nuse dbpustaka;\ncreate table anggota_perpus (id_anggota char(3) primary key, nama varchar(30), alamat varchar(50), semester int, usia int);\ncreate table buku (id_buku char(3) primary key, judul varchar(40), pengarang varchar(30), tahun_terbit year, penerbit varchar(30));\ncreate table transaksi (no_pinjam int primary key, id_anggota char(3), id_buku char(3), jumlah int);\ninsert into anggota_perpus (id_anggota, nama, alamat, semester, usia) values\n('A01','ahmad','jl. serpong raya no 11',3,21),\n('A02','suci','jl. cilenggang no 20',3,22),\n('A03','erni','jl. sarijadi no 32',3,20),\n('A04','rere','jl. ahmad yani no 01',3,21),\n('A05','riki','jl. gegerkalong no 167',3,20);\ninsert into anggota_perpus values\n('A06','gazi','jl. kebon jeruk no 5',5,22),\n('A07','gita','jl. veteran no 9',5,23),\n('A08','doni','jl. melati no 3',7,24);\ninsert into buku (id_buku, judul, pengarang, tahun_terbit, penerbit) values\n('B01','pengantar basis data 1','dewi lestari','2007','abadi jaya'),\n('B02','perancangan basis data 2','dewi lestari','2009','abadi jaya'),\n('B03','statistika 1','JK rowling','2004','wacana ria'),\n('B04','statistika 2','DR. nena','2005','wacana ria'),\n('B05','data mining','andrea','2003','indo karya');\ninsert into transaksi (no_pinjam, id_anggota, id_buku, jumlah) values\n(1,'A03','B04',2),\n(2,'A01','B02',1),\n(3,'A04','B05',1);\n",
            "starter": "use dbpustaka;\n\n",
            "solution": "use dbpustaka;\n\nselect judul, tahun_terbit from buku where judul like '%data%' order by tahun_terbit desc;",
            "hint": "Pakai like '%data%' lalu order by tahun_terbit desc.",
            "checks": [
              {
                "type": "output",
                "columns": [
                  "judul",
                  "tahun_terbit"
                ],
                "rows": [
                  [
                    "perancangan basis data 2",
                    "2009"
                  ],
                  [
                    "pengantar basis data 1",
                    "2007"
                  ],
                  [
                    "data mining",
                    "2003"
                  ]
                ],
                "label": "Tiga buku, urut tahun menurun"
              }
            ]
          }
        ],
        "id": "m409-s07"
      },
      {
        "title": "Latihan SQL 4/4: Jumlah buku per penerbit",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Jumlah buku per penerbit",
            "task": "Tampilkan setiap penerbit beserta jumlah bukunya (beri alias jumlah_buku), urut berdasarkan nama penerbit.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli. Tiga anggota tambahan (gazi, gita, doni) ditambahkan agar kondisi di soal punya hasil.",
            "setup": "create database dbpustaka;\nuse dbpustaka;\ncreate table anggota_perpus (id_anggota char(3) primary key, nama varchar(30), alamat varchar(50), semester int, usia int);\ncreate table buku (id_buku char(3) primary key, judul varchar(40), pengarang varchar(30), tahun_terbit year, penerbit varchar(30));\ncreate table transaksi (no_pinjam int primary key, id_anggota char(3), id_buku char(3), jumlah int);\ninsert into anggota_perpus (id_anggota, nama, alamat, semester, usia) values\n('A01','ahmad','jl. serpong raya no 11',3,21),\n('A02','suci','jl. cilenggang no 20',3,22),\n('A03','erni','jl. sarijadi no 32',3,20),\n('A04','rere','jl. ahmad yani no 01',3,21),\n('A05','riki','jl. gegerkalong no 167',3,20);\ninsert into anggota_perpus values\n('A06','gazi','jl. kebon jeruk no 5',5,22),\n('A07','gita','jl. veteran no 9',5,23),\n('A08','doni','jl. melati no 3',7,24);\ninsert into buku (id_buku, judul, pengarang, tahun_terbit, penerbit) values\n('B01','pengantar basis data 1','dewi lestari','2007','abadi jaya'),\n('B02','perancangan basis data 2','dewi lestari','2009','abadi jaya'),\n('B03','statistika 1','JK rowling','2004','wacana ria'),\n('B04','statistika 2','DR. nena','2005','wacana ria'),\n('B05','data mining','andrea','2003','indo karya');\ninsert into transaksi (no_pinjam, id_anggota, id_buku, jumlah) values\n(1,'A03','B04',2),\n(2,'A01','B02',1),\n(3,'A04','B05',1);\n",
            "starter": "use dbpustaka;\n\n",
            "solution": "use dbpustaka;\n\nselect penerbit, count(*) as jumlah_buku from buku group by penerbit order by penerbit;",
            "hint": "count(*) menghitung baris dalam tiap kelompok. Alias dibuat dengan as.",
            "checks": [
              {
                "type": "output",
                "columns": [
                  "penerbit",
                  "jumlah_buku"
                ],
                "rows": [
                  [
                    "abadi jaya",
                    "2"
                  ],
                  [
                    "indo karya",
                    "1"
                  ],
                  [
                    "wacana ria",
                    "2"
                  ]
                ],
                "label": "Tiga penerbit dengan jumlah buku yang benar"
              }
            ]
          }
        ],
        "id": "m409-s08"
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
                "question": "select * from buku where pengarang like 'A%'; menampilkan buku yang...",
                "options": [
                  "judulnya berawalan huruf A",
                  "pengarangnya berawalan huruf A",
                  "pengarangnya berakhiran huruf A",
                  "pengarangnya mengandung huruf A di tengah saja"
                ],
                "answer": 1,
                "explanation": "Persen setelah A berarti apa pun boleh mengikuti, jadi hanya awalan yang dikunci."
              },
              {
                "question": "select * from buku where tahun_terbit < 2005; menampilkan buku yang terbit...",
                "options": [
                  "setelah 2005",
                  "tepat pada 2005",
                  "sebelum 2005 (2005 tidak termasuk)",
                  "pada 2005 atau sebelumnya"
                ],
                "answer": 2,
                "explanation": "Operator < tidak mencakup nilai batas."
              },
              {
                "question": "Bagaimana mengurutkan judul dan pengarang dari pengarang Z ke A?",
                "options": [
                  "select judul, pengarang from buku order by pengarang;",
                  "select judul, pengarang from buku group by pengarang;",
                  "select judul, pengarang from buku where pengarang desc;",
                  "select judul, pengarang from buku order by pengarang desc;"
                ],
                "answer": 3,
                "explanation": "ORDER BY dengan desc mengurutkan turun. Tanpa desc urutannya naik."
              }
            ]
          }
        ],
        "id": "m409-s09"
      }
    ]
  },
  {
    "id": 410,
    "courseId": "PBD2",
    "group": "Perancangan Basis Data 2",
    "title": "SELECT: NOT, BETWEEN, AND, dan LIMIT",
    "description": "Susun kondisi WHERE yang lebih kaya dengan NOT, BETWEEN, AND, dan LIKE pada tabel anggota_perpus, lalu batasi hasil dengan LIMIT.",
    "steps": [
      {
        "title": "Kondisi pada tabel buku",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Contoh dari slide: select judul, pengarang, tahun_terbit from buku where tahun_terbit < 2005 order by tahun_terbit desc; dan select judul, pengarang, tahun_terbit from buku where pengarang = 'Andrea'; Urutan klausanya selalu where dulu, baru order by."
          }
        ],
        "id": "m410-s01"
      },
      {
        "title": "NOT dan BETWEEN",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "where not nama = 'gazi' menampilkan semua anggota kecuali gazi. between a and b mengambil nilai dari a sampai b, kedua batas ikut: select nama, semester, usia from anggota_perpus where usia between 21 and 22; menghasilkan usia 21 dan 22."
          }
        ],
        "id": "m410-s02"
      },
      {
        "title": "Menggabungkan kondisi dengan AND",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "AND mensyaratkan semua kondisi benar: where usia > 21 and semester > 3 hanya meloloskan anggota yang usianya di atas 21 dan semesternya di atas 3. Kondisi alternatif memakai OR, dan NOT membalik sebuah kondisi."
          }
        ],
        "id": "m410-s03"
      },
      {
        "title": "LIKE, ORDER BY, dan LIMIT",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "select nama, alamat from anggota_perpus where nama like 'G%' order by nama; menampilkan nama berawalan G secara urut. limit membatasi jumlah baris: select * from anggota_perpus order by semester desc limit 3; menampilkan tiga baris dengan semester terbesar. LIMIT ditulis paling akhir."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "select ... from tabel where kondisi1 and kondisi2 order by kolom [desc] limit n;"
          }
        ],
        "id": "m410-s04"
      },
      {
        "title": "Latihan SQL 1/4: Buku sebelum 2005, terbaru dulu",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Buku sebelum 2005, terbaru dulu",
            "task": "Tampilkan judul, pengarang, dan tahun_terbit untuk buku yang terbit sebelum 2005, urutkan dari tahun terbaru.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli. Tiga anggota tambahan (gazi, gita, doni) ditambahkan agar kondisi di soal punya hasil.",
            "setup": "create database dbpustaka;\nuse dbpustaka;\ncreate table anggota_perpus (id_anggota char(3) primary key, nama varchar(30), alamat varchar(50), semester int, usia int);\ncreate table buku (id_buku char(3) primary key, judul varchar(40), pengarang varchar(30), tahun_terbit year, penerbit varchar(30));\ncreate table transaksi (no_pinjam int primary key, id_anggota char(3), id_buku char(3), jumlah int);\ninsert into anggota_perpus (id_anggota, nama, alamat, semester, usia) values\n('A01','ahmad','jl. serpong raya no 11',3,21),\n('A02','suci','jl. cilenggang no 20',3,22),\n('A03','erni','jl. sarijadi no 32',3,20),\n('A04','rere','jl. ahmad yani no 01',3,21),\n('A05','riki','jl. gegerkalong no 167',3,20);\ninsert into anggota_perpus values\n('A06','gazi','jl. kebon jeruk no 5',5,22),\n('A07','gita','jl. veteran no 9',5,23),\n('A08','doni','jl. melati no 3',7,24);\ninsert into buku (id_buku, judul, pengarang, tahun_terbit, penerbit) values\n('B01','pengantar basis data 1','dewi lestari','2007','abadi jaya'),\n('B02','perancangan basis data 2','dewi lestari','2009','abadi jaya'),\n('B03','statistika 1','JK rowling','2004','wacana ria'),\n('B04','statistika 2','DR. nena','2005','wacana ria'),\n('B05','data mining','andrea','2003','indo karya');\ninsert into transaksi (no_pinjam, id_anggota, id_buku, jumlah) values\n(1,'A03','B04',2),\n(2,'A01','B02',1),\n(3,'A04','B05',1);\n",
            "starter": "use dbpustaka;\n\n",
            "solution": "use dbpustaka;\n\nselect judul, pengarang, tahun_terbit from buku where tahun_terbit < 2005 order by tahun_terbit desc;",
            "hint": "Kondisi where ditulis sebelum order by.",
            "checks": [
              {
                "type": "output",
                "columns": [
                  "judul",
                  "pengarang",
                  "tahun_terbit"
                ],
                "rows": [
                  [
                    "statistika 1",
                    "JK rowling",
                    "2004"
                  ],
                  [
                    "data mining",
                    "andrea",
                    "2003"
                  ]
                ],
                "label": "Dua buku, tahun menurun"
              }
            ]
          }
        ],
        "id": "m410-s05"
      },
      {
        "title": "Latihan SQL 2/4: Usia antara 21 dan 22",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Usia antara 21 dan 22",
            "task": "Tampilkan nama, semester, dan usia anggota yang usianya antara 21 dan 22, urut berdasarkan nama.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli. Tiga anggota tambahan (gazi, gita, doni) ditambahkan agar kondisi di soal punya hasil.",
            "setup": "create database dbpustaka;\nuse dbpustaka;\ncreate table anggota_perpus (id_anggota char(3) primary key, nama varchar(30), alamat varchar(50), semester int, usia int);\ncreate table buku (id_buku char(3) primary key, judul varchar(40), pengarang varchar(30), tahun_terbit year, penerbit varchar(30));\ncreate table transaksi (no_pinjam int primary key, id_anggota char(3), id_buku char(3), jumlah int);\ninsert into anggota_perpus (id_anggota, nama, alamat, semester, usia) values\n('A01','ahmad','jl. serpong raya no 11',3,21),\n('A02','suci','jl. cilenggang no 20',3,22),\n('A03','erni','jl. sarijadi no 32',3,20),\n('A04','rere','jl. ahmad yani no 01',3,21),\n('A05','riki','jl. gegerkalong no 167',3,20);\ninsert into anggota_perpus values\n('A06','gazi','jl. kebon jeruk no 5',5,22),\n('A07','gita','jl. veteran no 9',5,23),\n('A08','doni','jl. melati no 3',7,24);\ninsert into buku (id_buku, judul, pengarang, tahun_terbit, penerbit) values\n('B01','pengantar basis data 1','dewi lestari','2007','abadi jaya'),\n('B02','perancangan basis data 2','dewi lestari','2009','abadi jaya'),\n('B03','statistika 1','JK rowling','2004','wacana ria'),\n('B04','statistika 2','DR. nena','2005','wacana ria'),\n('B05','data mining','andrea','2003','indo karya');\ninsert into transaksi (no_pinjam, id_anggota, id_buku, jumlah) values\n(1,'A03','B04',2),\n(2,'A01','B02',1),\n(3,'A04','B05',1);\n",
            "starter": "use dbpustaka;\n\n",
            "solution": "use dbpustaka;\n\nselect nama, semester, usia from anggota_perpus where usia between 21 and 22 order by nama;",
            "hint": "between sudah mencakup 21 dan 22.",
            "checks": [
              {
                "type": "output",
                "columns": [
                  "nama",
                  "semester",
                  "usia"
                ],
                "rows": [
                  [
                    "ahmad",
                    "3",
                    "21"
                  ],
                  [
                    "gazi",
                    "5",
                    "22"
                  ],
                  [
                    "rere",
                    "3",
                    "21"
                  ],
                  [
                    "suci",
                    "3",
                    "22"
                  ]
                ],
                "label": "Empat anggota berusia 21 atau 22"
              }
            ]
          }
        ],
        "id": "m410-s06"
      },
      {
        "title": "Latihan SQL 3/4: Usia dan semester sekaligus",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Usia dan semester sekaligus",
            "task": "Tampilkan nama dan semester anggota yang usianya di atas 21 dan semesternya di atas 3. Urutkan semester menurun, lalu nama.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli. Tiga anggota tambahan (gazi, gita, doni) ditambahkan agar kondisi di soal punya hasil.",
            "setup": "create database dbpustaka;\nuse dbpustaka;\ncreate table anggota_perpus (id_anggota char(3) primary key, nama varchar(30), alamat varchar(50), semester int, usia int);\ncreate table buku (id_buku char(3) primary key, judul varchar(40), pengarang varchar(30), tahun_terbit year, penerbit varchar(30));\ncreate table transaksi (no_pinjam int primary key, id_anggota char(3), id_buku char(3), jumlah int);\ninsert into anggota_perpus (id_anggota, nama, alamat, semester, usia) values\n('A01','ahmad','jl. serpong raya no 11',3,21),\n('A02','suci','jl. cilenggang no 20',3,22),\n('A03','erni','jl. sarijadi no 32',3,20),\n('A04','rere','jl. ahmad yani no 01',3,21),\n('A05','riki','jl. gegerkalong no 167',3,20);\ninsert into anggota_perpus values\n('A06','gazi','jl. kebon jeruk no 5',5,22),\n('A07','gita','jl. veteran no 9',5,23),\n('A08','doni','jl. melati no 3',7,24);\ninsert into buku (id_buku, judul, pengarang, tahun_terbit, penerbit) values\n('B01','pengantar basis data 1','dewi lestari','2007','abadi jaya'),\n('B02','perancangan basis data 2','dewi lestari','2009','abadi jaya'),\n('B03','statistika 1','JK rowling','2004','wacana ria'),\n('B04','statistika 2','DR. nena','2005','wacana ria'),\n('B05','data mining','andrea','2003','indo karya');\ninsert into transaksi (no_pinjam, id_anggota, id_buku, jumlah) values\n(1,'A03','B04',2),\n(2,'A01','B02',1),\n(3,'A04','B05',1);\n",
            "starter": "use dbpustaka;\n\n",
            "solution": "use dbpustaka;\n\nselect nama, semester from anggota_perpus where usia > 21 and semester > 3 order by semester desc, nama;",
            "hint": "order by boleh memakai lebih dari satu kolom, dipisah koma.",
            "checks": [
              {
                "type": "output",
                "columns": [
                  "nama",
                  "semester"
                ],
                "rows": [
                  [
                    "doni",
                    "7"
                  ],
                  [
                    "gazi",
                    "5"
                  ],
                  [
                    "gita",
                    "5"
                  ]
                ],
                "label": "Tiga anggota memenuhi kedua syarat"
              }
            ]
          }
        ],
        "id": "m410-s07"
      },
      {
        "title": "Latihan SQL 4/4: Dua anggota tertua",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Dua anggota tertua",
            "task": "Tampilkan nama dan usia dua anggota dengan usia terbesar.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli. Tiga anggota tambahan (gazi, gita, doni) ditambahkan agar kondisi di soal punya hasil.",
            "setup": "create database dbpustaka;\nuse dbpustaka;\ncreate table anggota_perpus (id_anggota char(3) primary key, nama varchar(30), alamat varchar(50), semester int, usia int);\ncreate table buku (id_buku char(3) primary key, judul varchar(40), pengarang varchar(30), tahun_terbit year, penerbit varchar(30));\ncreate table transaksi (no_pinjam int primary key, id_anggota char(3), id_buku char(3), jumlah int);\ninsert into anggota_perpus (id_anggota, nama, alamat, semester, usia) values\n('A01','ahmad','jl. serpong raya no 11',3,21),\n('A02','suci','jl. cilenggang no 20',3,22),\n('A03','erni','jl. sarijadi no 32',3,20),\n('A04','rere','jl. ahmad yani no 01',3,21),\n('A05','riki','jl. gegerkalong no 167',3,20);\ninsert into anggota_perpus values\n('A06','gazi','jl. kebon jeruk no 5',5,22),\n('A07','gita','jl. veteran no 9',5,23),\n('A08','doni','jl. melati no 3',7,24);\ninsert into buku (id_buku, judul, pengarang, tahun_terbit, penerbit) values\n('B01','pengantar basis data 1','dewi lestari','2007','abadi jaya'),\n('B02','perancangan basis data 2','dewi lestari','2009','abadi jaya'),\n('B03','statistika 1','JK rowling','2004','wacana ria'),\n('B04','statistika 2','DR. nena','2005','wacana ria'),\n('B05','data mining','andrea','2003','indo karya');\ninsert into transaksi (no_pinjam, id_anggota, id_buku, jumlah) values\n(1,'A03','B04',2),\n(2,'A01','B02',1),\n(3,'A04','B05',1);\n",
            "starter": "use dbpustaka;\n\n",
            "solution": "use dbpustaka;\n\nselect nama, usia from anggota_perpus order by usia desc limit 2;",
            "hint": "Urutkan menurun dulu, baru batasi dengan limit.",
            "checks": [
              {
                "type": "output",
                "columns": [
                  "nama",
                  "usia"
                ],
                "rows": [
                  [
                    "doni",
                    "24"
                  ],
                  [
                    "gita",
                    "23"
                  ]
                ],
                "label": "doni dan gita"
              }
            ]
          }
        ],
        "id": "m410-s08"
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
                "question": "where usia between 21 and 22 meloloskan usia...",
                "options": [
                  "21 sampai 23",
                  "21 dan 22 (kedua batas ikut)",
                  "hanya 22",
                  "hanya di antara 21 dan 22 tanpa batas"
                ],
                "answer": 1,
                "explanation": "BETWEEN bersifat inklusif."
              },
              {
                "question": "where usia > 21 and semester > 3 meloloskan baris yang...",
                "options": [
                  "tidak memenuhi kondisi apa pun",
                  "hanya memenuhi kondisi usia",
                  "memenuhi kedua kondisi sekaligus",
                  "memenuhi salah satu kondisi"
                ],
                "answer": 2,
                "explanation": "AND mensyaratkan semua kondisi benar. Untuk salah satu saja dipakai OR."
              },
              {
                "question": "select * from anggota_perpus order by semester desc limit 3; menghasilkan...",
                "options": [
                  "tiga baris pertama menurut urutan input",
                  "semua baris diurutkan naik",
                  "tiga kolom pertama",
                  "tiga baris dengan semester terbesar"
                ],
                "answer": 3,
                "explanation": "Urutan desc diterapkan dulu, lalu limit memotong jadi tiga baris teratas."
              }
            ]
          }
        ],
        "id": "m410-s09"
      }
    ]
  },
  {
    "id": 411,
    "courseId": "PBD2",
    "group": "Perancangan Basis Data 2",
    "title": "CREATE, INSERT, dan SELECT: Database Kursus",
    "description": "Bangun database Kursus dari nol (CREATE DATABASE dan CREATE TABLE), isi datanya, lalu jawab soal tampilan data dengan SELECT.",
    "steps": [
      {
        "title": "Alur latihan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Soal pertemuan ini: buat database bernama Kursus, buat beberapa tabel, isi data ke tabel, lalu tampilkan data dengan berbagai kondisi. Alur kerjanya selalu sama: create database, use, create table, insert into, select. Skema tabel di slide berupa gambar; Academic Hub memakai tabel peserta, instruktur, dan course yang sama dengan latihan pertemuan 7."
          }
        ],
        "id": "m411-s01"
      },
      {
        "title": "Membuat database dan tabel",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "create database Kursus; use Kursus; lalu create table untuk tiap tabel. Contoh: create table peserta (kode_pst char(10) primary key, nama_pst varchar(40), alamat varchar(40), email varchar(40)); Primary key memastikan tiap baris unik. Periksa hasilnya dengan show tables; dan desc peserta;"
          }
        ],
        "id": "m411-s02"
      },
      {
        "title": "Soal tampilan data (1)",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Dari slide: tampilkan seluruh isi tabel peserta; tampilkan seluruh isi tabel instruktur dan course; tampilkan isi tabel peserta dengan urutan berdasarkan nama_pst; tampilkan hanya field nama_pst, alamat, dan email dari tabel peserta; tampilkan peserta bernama depan huruf A."
          }
        ],
        "id": "m411-s03"
      },
      {
        "title": "Soal tampilan data (2)",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Dari slide: tampilkan instruktur yang namanya mengandung kata man; tampilkan hanya field nama_cs dan harga lalu urutkan harga dari terbesar; tampilkan semua course kecuali yang bernama Java. Pola yang dipakai: LIKE untuk pola teks, ORDER BY ... DESC untuk urutan turun, dan NOT atau <> untuk mengecualikan."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "create database -> use -> create table -> insert into -> select (where / like / order by)"
          }
        ],
        "id": "m411-s04"
      },
      {
        "title": "Latihan SQL 1/5: Bangun database Kursus",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Bangun database Kursus",
            "task": "Buat tiga tabel (peserta, instruktur, course) di database Kursus yang sudah ada, lalu isi minimal satu baris per tabel menurut kolom yang diminta pemeriksaan. Struktur kolom ada di petunjuk.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli.",
            "setup": "create database Kursus;",
            "starter": "use Kursus;\n\n-- create table peserta ...\n-- create table instruktur ...\n-- create table course ...\n\n-- insert data\n",
            "solution": "use Kursus;\ncreate table peserta (kode_pst char(10) primary key, nama_pst varchar(40), alamat varchar(40), email varchar(40));\ncreate table instruktur (kode_inst char(10) primary key, nama_inst varchar(40), no_hp varchar(12));\ncreate table course (kode_cs char(10) primary key, nama_cs varchar(40), harga integer, kode_inst char(10));\n\ninsert into peserta values\n('P01','Andi Saputra','Serpong','andi@mail.com'),\n('P02','Budi Hartono','Ciputat','budi@mail.com'),\n('P03','Ayu Lestari','Pamulang','ayu@mail.com'),\n('P04','Citra Dewi','Serang','citra@mail.com');\ninsert into instruktur values\n('I01','Herman Wijaya','081234567801'),\n('I02','Sari Lestari','081234567802'),\n('I03','Rahman Hakim','081234567803');\ninsert into course values\n('C01','Java',1500000,'I01'),\n('C02','Python',1200000,'I02'),\n('C03','Basis Data',1000000,'I03'),\n('C04','Web Design',1300000,'I02');\n",
            "hint": "peserta (kode_pst char(10) primary key, nama_pst varchar(40), alamat varchar(40), email varchar(40)); instruktur (kode_inst char(10) primary key, nama_inst varchar(40), no_hp varchar(12)); course (kode_cs char(10) primary key, nama_cs varchar(40), harga integer, kode_inst char(10)). Isi minimal satu baris pada tabel peserta.",
            "checks": [
              {
                "type": "table",
                "name": "peserta",
                "columns": [
                  "kode_pst",
                  "nama_pst",
                  "alamat",
                  "email"
                ],
                "label": "Tabel peserta punya empat kolom"
              },
              {
                "type": "table",
                "name": "instruktur",
                "columns": [
                  "kode_inst",
                  "nama_inst",
                  "no_hp"
                ],
                "label": "Tabel instruktur punya tiga kolom"
              },
              {
                "type": "table",
                "name": "course",
                "columns": [
                  "kode_cs",
                  "nama_cs",
                  "harga",
                  "kode_inst"
                ],
                "label": "Tabel course punya empat kolom"
              },
              {
                "type": "query",
                "sql": "select case when count(*) > 0 then 1 else 0 end from peserta",
                "rows": [
                  [
                    "1"
                  ]
                ],
                "label": "Tabel peserta sudah berisi data"
              }
            ]
          }
        ],
        "id": "m411-s05"
      },
      {
        "title": "Latihan SQL 2/5: Peserta urut nama",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Peserta urut nama",
            "task": "Tampilkan nama_pst, alamat, dan email dari tabel peserta, urutkan berdasarkan nama_pst.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli. Skema dan data Kursus disusun ulang mengikuti latihan pertemuan 7.",
            "setup": "create database Kursus;\nuse Kursus;\ncreate table peserta (kode_pst char(10) primary key, nama_pst varchar(40), alamat varchar(40), email varchar(40));\ncreate table instruktur (kode_inst char(10) primary key, nama_inst varchar(40), no_hp varchar(12));\ncreate table course (kode_cs char(10) primary key, nama_cs varchar(40), harga integer, kode_inst char(10));\ninsert into peserta values\n('P01','Andi Saputra','Serpong','andi@mail.com'),\n('P02','Budi Hartono','Ciputat','budi@mail.com'),\n('P03','Ayu Lestari','Pamulang','ayu@mail.com'),\n('P04','Citra Dewi','Serang','citra@mail.com');\ninsert into instruktur values\n('I01','Herman Wijaya','081234567801'),\n('I02','Sari Lestari','081234567802'),\n('I03','Rahman Hakim','081234567803');\ninsert into course values\n('C01','Java',1500000,'I01'),\n('C02','Python',1200000,'I02'),\n('C03','Basis Data',1000000,'I03'),\n('C04','Web Design',1300000,'I02');\n",
            "starter": "use Kursus;\n\n",
            "solution": "use Kursus;\n\nselect nama_pst, alamat, email from peserta order by nama_pst;",
            "checks": [
              {
                "type": "output",
                "columns": [
                  "nama_pst",
                  "alamat",
                  "email"
                ],
                "rows": [
                  [
                    "Andi Saputra",
                    "Serpong",
                    "andi@mail.com"
                  ],
                  [
                    "Ayu Lestari",
                    "Pamulang",
                    "ayu@mail.com"
                  ],
                  [
                    "Budi Hartono",
                    "Ciputat",
                    "budi@mail.com"
                  ],
                  [
                    "Citra Dewi",
                    "Serang",
                    "citra@mail.com"
                  ]
                ],
                "label": "Empat peserta, urut nama"
              }
            ]
          }
        ],
        "id": "m411-s06"
      },
      {
        "title": "Latihan SQL 3/5: Peserta bernama depan A",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Peserta bernama depan A",
            "task": "Tampilkan nama_pst peserta yang namanya diawali huruf A.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli. Skema dan data Kursus disusun ulang mengikuti latihan pertemuan 7.",
            "setup": "create database Kursus;\nuse Kursus;\ncreate table peserta (kode_pst char(10) primary key, nama_pst varchar(40), alamat varchar(40), email varchar(40));\ncreate table instruktur (kode_inst char(10) primary key, nama_inst varchar(40), no_hp varchar(12));\ncreate table course (kode_cs char(10) primary key, nama_cs varchar(40), harga integer, kode_inst char(10));\ninsert into peserta values\n('P01','Andi Saputra','Serpong','andi@mail.com'),\n('P02','Budi Hartono','Ciputat','budi@mail.com'),\n('P03','Ayu Lestari','Pamulang','ayu@mail.com'),\n('P04','Citra Dewi','Serang','citra@mail.com');\ninsert into instruktur values\n('I01','Herman Wijaya','081234567801'),\n('I02','Sari Lestari','081234567802'),\n('I03','Rahman Hakim','081234567803');\ninsert into course values\n('C01','Java',1500000,'I01'),\n('C02','Python',1200000,'I02'),\n('C03','Basis Data',1000000,'I03'),\n('C04','Web Design',1300000,'I02');\n",
            "starter": "use Kursus;\n\n",
            "solution": "use Kursus;\n\nselect nama_pst from peserta where nama_pst like 'A%';",
            "hint": "Pola LIKE untuk awalan adalah 'A%'.",
            "checks": [
              {
                "type": "output",
                "columns": [
                  "nama_pst"
                ],
                "rows": [
                  [
                    "Andi Saputra"
                  ],
                  [
                    "Ayu Lestari"
                  ]
                ],
                "ordered": false,
                "label": "Dua peserta berawalan A"
              }
            ]
          }
        ],
        "id": "m411-s07"
      },
      {
        "title": "Latihan SQL 4/5: Instruktur dengan kata man",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Instruktur dengan kata man",
            "task": "Tampilkan nama_inst instruktur yang namanya mengandung kata man.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli. Skema dan data Kursus disusun ulang mengikuti latihan pertemuan 7.",
            "setup": "create database Kursus;\nuse Kursus;\ncreate table peserta (kode_pst char(10) primary key, nama_pst varchar(40), alamat varchar(40), email varchar(40));\ncreate table instruktur (kode_inst char(10) primary key, nama_inst varchar(40), no_hp varchar(12));\ncreate table course (kode_cs char(10) primary key, nama_cs varchar(40), harga integer, kode_inst char(10));\ninsert into peserta values\n('P01','Andi Saputra','Serpong','andi@mail.com'),\n('P02','Budi Hartono','Ciputat','budi@mail.com'),\n('P03','Ayu Lestari','Pamulang','ayu@mail.com'),\n('P04','Citra Dewi','Serang','citra@mail.com');\ninsert into instruktur values\n('I01','Herman Wijaya','081234567801'),\n('I02','Sari Lestari','081234567802'),\n('I03','Rahman Hakim','081234567803');\ninsert into course values\n('C01','Java',1500000,'I01'),\n('C02','Python',1200000,'I02'),\n('C03','Basis Data',1000000,'I03'),\n('C04','Web Design',1300000,'I02');\n",
            "starter": "use Kursus;\n\n",
            "solution": "use Kursus;\n\nselect nama_inst from instruktur where nama_inst like '%man%';",
            "hint": "Persen di kedua sisi artinya kata boleh muncul di mana saja.",
            "checks": [
              {
                "type": "output",
                "columns": [
                  "nama_inst"
                ],
                "rows": [
                  [
                    "Herman Wijaya"
                  ],
                  [
                    "Rahman Hakim"
                  ]
                ],
                "ordered": false,
                "label": "Herman dan Rahman"
              }
            ]
          }
        ],
        "id": "m411-s08"
      },
      {
        "title": "Latihan SQL 5/5: Course selain Java, termahal dulu",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Course selain Java, termahal dulu",
            "task": "Tampilkan nama_cs dan harga semua course kecuali Java, urutkan harga dari terbesar.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli. Skema dan data Kursus disusun ulang mengikuti latihan pertemuan 7.",
            "setup": "create database Kursus;\nuse Kursus;\ncreate table peserta (kode_pst char(10) primary key, nama_pst varchar(40), alamat varchar(40), email varchar(40));\ncreate table instruktur (kode_inst char(10) primary key, nama_inst varchar(40), no_hp varchar(12));\ncreate table course (kode_cs char(10) primary key, nama_cs varchar(40), harga integer, kode_inst char(10));\ninsert into peserta values\n('P01','Andi Saputra','Serpong','andi@mail.com'),\n('P02','Budi Hartono','Ciputat','budi@mail.com'),\n('P03','Ayu Lestari','Pamulang','ayu@mail.com'),\n('P04','Citra Dewi','Serang','citra@mail.com');\ninsert into instruktur values\n('I01','Herman Wijaya','081234567801'),\n('I02','Sari Lestari','081234567802'),\n('I03','Rahman Hakim','081234567803');\ninsert into course values\n('C01','Java',1500000,'I01'),\n('C02','Python',1200000,'I02'),\n('C03','Basis Data',1000000,'I03'),\n('C04','Web Design',1300000,'I02');\n",
            "starter": "use Kursus;\n\n",
            "solution": "use Kursus;\n\nselect nama_cs, harga from course where not nama_cs = 'Java' order by harga desc;",
            "hint": "Pakai where not nama_cs = '...' atau nama_cs <> '...'.",
            "checks": [
              {
                "type": "output",
                "columns": [
                  "nama_cs",
                  "harga"
                ],
                "rows": [
                  [
                    "Web Design",
                    "1300000"
                  ],
                  [
                    "Python",
                    "1200000"
                  ],
                  [
                    "Basis Data",
                    "1000000"
                  ]
                ],
                "label": "Tiga course, harga menurun"
              }
            ]
          }
        ],
        "id": "m411-s09"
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
                "question": "Urutan kerja yang benar untuk latihan database baru adalah...",
                "options": [
                  "use, select, insert into, create database",
                  "create database, use, create table, insert into, select",
                  "select, insert into, create table, create database",
                  "create table, create database, select, use"
                ],
                "answer": 1,
                "explanation": "Database harus ada sebelum dipilih, tabel harus ada sebelum diisi, dan data baru bisa ditampilkan."
              },
              {
                "question": "select nama_pst from peserta where nama_pst like 'A%'; mengambil peserta yang...",
                "options": [
                  "namanya mengandung A saja",
                  "kode pesertanya A",
                  "namanya diawali A",
                  "namanya diakhiri A"
                ],
                "answer": 2,
                "explanation": "Persen sesudah A mengizinkan karakter apa pun mengikutinya."
              },
              {
                "question": "Cara menampilkan semua course kecuali Java adalah...",
                "options": [
                  "where nama_cs = 'Java'",
                  "where nama_cs like 'Java'",
                  "order by nama_cs 'Java'",
                  "where not nama_cs = 'Java'"
                ],
                "answer": 3,
                "explanation": "NOT membalik kondisi. nama_cs <> 'Java' juga memberi hasil sama."
              }
            ]
          }
        ],
        "id": "m411-s10"
      }
    ]
  },
  {
    "id": 412,
    "courseId": "PBD2",
    "group": "Perancangan Basis Data 2",
    "title": "INNER JOIN: Dosen, Mata Kuliah, dan Mengajar",
    "description": "Gabungkan tiga tabel dengan INNER JOIN lewat tabel penghubung mengajar, dan gunakan alias kolom serta ORDER BY pada hasil gabungan.",
    "steps": [
      {
        "title": "Tiga tabel dan satu tabel penghubung",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Database db_join_kampus punya tiga tabel: dosen (nip, nm_dosen, thn_masuk, alamat), mt_kuliah (kd_mtkul, nm_mtkul, sks), dan mengajar (id, nip, kd_mtkul). Tabel mengajar tidak menyimpan nama; ia hanya menyimpan pasangan nip dan kd_mtkul sehingga satu dosen bisa mengajar banyak mata kuliah dan satu mata kuliah bisa diajar banyak dosen. Kolom id memakai auto_increment sehingga nomornya terisi otomatis."
          }
        ],
        "id": "m412-s01"
      },
      {
        "title": "Mengisi data",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Slide mengisi lima dosen, lima mata kuliah (Algoritma, PTIK, SIM, Basis Data, Java), dan sepuluh baris mengajar. Untuk tabel mengajar, kolom id sengaja tidak disebut: insert into mengajar (nip, kd_mtkul) values ('01011','101'), ... sehingga id dibuat otomatis. Periksa dengan select * dari ketiga tabel."
          }
        ],
        "id": "m412-s02"
      },
      {
        "title": "Sintaks INNER JOIN",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "INNER JOIN hanya menampilkan baris yang punya pasangan di kedua tabel. Pola tiga tabel dari slide: select * from mengajar inner join dosen on mengajar.nip = dosen.nip inner join mt_kuliah on mengajar.kd_mtkul = mt_kuliah.kd_mtkul where mt_kuliah.nm_mtkul = 'SIM'; Klausa ON menyebut kolom penghubung. Karena nama kolom bisa sama di beberapa tabel, tulis nama kolom lengkap dengan nama tabelnya."
          }
        ],
        "id": "m412-s03"
      },
      {
        "title": "Memilih kolom, alias, dan urutan",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih kolom dari tabel mana pun: select dosen.nm_dosen, dosen.thn_masuk, mt_kuliah.nm_mtkul ... where mt_kuliah.nm_mtkul = 'Basis Data' order by dosen.thn_masuk; Alias memberi nama kolom hasil yang lebih ramah: dosen.nm_dosen as 'Nama Dosen', mt_kuliah.nm_mtkul as 'Mengajar'. Alias hanya mengubah judul kolom di hasil, bukan isi tabel."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "select kolom from tabel_penghubung inner join tabel_a on penghubung.kunci = a.kunci inner join tabel_b on penghubung.kunci2 = b.kunci2 where ... order by ...;"
          }
        ],
        "id": "m412-s04"
      },
      {
        "title": "Latihan SQL 1/5: Bangun db_join_kampus",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Bangun db_join_kampus",
            "task": "Buat tiga tabel dosen, mt_kuliah, dan mengajar di database db_join_kampus yang sudah ada lalu isi datanya. Kolom dan jumlah baris yang diminta ada di petunjuk.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli.",
            "setup": "create database db_join_kampus;",
            "starter": "use db_join_kampus;\n\n-- create table dosen ...\n-- create table mt_kuliah ...\n-- create table mengajar ...\n\n-- insert data\n",
            "solution": "use db_join_kampus;\ncreate table dosen (nip char(5), nm_dosen varchar(35), thn_masuk year, alamat varchar(50), primary key (nip));\ncreate table mt_kuliah (kd_mtkul char(3), nm_mtkul varchar(30), sks int(2), primary key (kd_mtkul));\ncreate table mengajar (id int(3) auto_increment, nip char(5), kd_mtkul char(3), primary key (id));\ninsert into dosen values\n('01011','Budi Santoso','2003','Tanggerang'),\n('01012','Rio Hermawan','2009','Jakarta'),\n('01013','Tio Sadewa','2005','Jakarta'),\n('01014','Agus Supandi','2013','Bogor'),\n('01015','Nurlaela','2011','Depok');\ninsert into mt_kuliah values\n('101','Algoritma','4'),('202','PTIK','3'),('303','SIM','4'),('404','Basis Data','2'),('505','Java','3');\ninsert into mengajar (nip, kd_mtkul) values\n('01011','101'),('01011','303'),('01012','202'),('01012','404'),('01012','303'),\n('01013','505'),('01013','101'),('01014','404'),('01015','202'),('01015','303');\n",
            "hint": "dosen (nip char(5) pk, nm_dosen varchar(35), thn_masuk year, alamat varchar(50)); mt_kuliah (kd_mtkul char(3) pk, nm_mtkul varchar(30), sks int(2)); mengajar (id int(3) auto_increment pk, nip char(5), kd_mtkul char(3)). Data lengkap ada di slide pertemuan 12.",
            "checks": [
              {
                "type": "table",
                "name": "dosen",
                "columns": [
                  "nip",
                  "nm_dosen",
                  "thn_masuk",
                  "alamat"
                ],
                "label": "Tabel dosen punya empat kolom"
              },
              {
                "type": "table",
                "name": "mt_kuliah",
                "columns": [
                  "kd_mtkul",
                  "nm_mtkul",
                  "sks"
                ],
                "label": "Tabel mt_kuliah punya tiga kolom"
              },
              {
                "type": "table",
                "name": "mengajar",
                "columns": [
                  "id",
                  "nip",
                  "kd_mtkul"
                ],
                "label": "Tabel mengajar punya tiga kolom"
              },
              {
                "type": "rows",
                "table": "dosen",
                "count": 5,
                "label": "Tabel dosen berisi 5 baris"
              },
              {
                "type": "rows",
                "table": "mt_kuliah",
                "count": 5,
                "label": "Tabel mt_kuliah berisi 5 baris"
              },
              {
                "type": "rows",
                "table": "mengajar",
                "count": 10,
                "label": "Tabel mengajar berisi 10 baris"
              }
            ]
          }
        ],
        "id": "m412-s05"
      },
      {
        "title": "Latihan SQL 2/5: Dosen pengampu SIM",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Dosen pengampu SIM",
            "task": "Tampilkan nm_dosen semua dosen yang mengajar mata kuliah SIM, urut berdasarkan nm_dosen.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli.",
            "setup": "create database db_join_kampus;\nuse db_join_kampus;\ncreate table dosen (nip char(5), nm_dosen varchar(35), thn_masuk year, alamat varchar(50), primary key (nip));\ncreate table mt_kuliah (kd_mtkul char(3), nm_mtkul varchar(30), sks int(2), primary key (kd_mtkul));\ncreate table mengajar (id int(3) auto_increment, nip char(5), kd_mtkul char(3), primary key (id));\ninsert into dosen values\n('01011','Budi Santoso','2003','Tanggerang'),\n('01012','Rio Hermawan','2009','Jakarta'),\n('01013','Tio Sadewa','2005','Jakarta'),\n('01014','Agus Supandi','2013','Bogor'),\n('01015','Nurlaela','2011','Depok');\ninsert into mt_kuliah values\n('101','Algoritma','4'),('202','PTIK','3'),('303','SIM','4'),('404','Basis Data','2'),('505','Java','3');\ninsert into mengajar (nip, kd_mtkul) values\n('01011','101'),('01011','303'),('01012','202'),('01012','404'),('01012','303'),\n('01013','505'),('01013','101'),('01014','404'),('01015','202'),('01015','303');\n",
            "starter": "use db_join_kampus;\n\n",
            "solution": "use db_join_kampus;\n\nselect dosen.nm_dosen\nfrom mengajar\ninner join dosen on mengajar.nip=dosen.nip\ninner join mt_kuliah on mengajar.kd_mtkul=mt_kuliah.kd_mtkul\nwhere mt_kuliah.nm_mtkul = 'SIM'\norder by dosen.nm_dosen;",
            "hint": "Mulai dari tabel mengajar, gabungkan ke dosen dan mt_kuliah, lalu saring nm_mtkul.",
            "checks": [
              {
                "type": "output",
                "columns": [
                  "nm_dosen"
                ],
                "rows": [
                  [
                    "Budi Santoso"
                  ],
                  [
                    "Nurlaela"
                  ],
                  [
                    "Rio Hermawan"
                  ]
                ],
                "label": "Tiga dosen pengampu SIM, urut nama"
              }
            ]
          }
        ],
        "id": "m412-s06"
      },
      {
        "title": "Latihan SQL 3/5: Pengampu Basis Data menurut tahun masuk",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Pengampu Basis Data menurut tahun masuk",
            "task": "Tampilkan nm_dosen, thn_masuk, dan nm_mtkul untuk mata kuliah Basis Data, urut berdasarkan thn_masuk.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli.",
            "setup": "create database db_join_kampus;\nuse db_join_kampus;\ncreate table dosen (nip char(5), nm_dosen varchar(35), thn_masuk year, alamat varchar(50), primary key (nip));\ncreate table mt_kuliah (kd_mtkul char(3), nm_mtkul varchar(30), sks int(2), primary key (kd_mtkul));\ncreate table mengajar (id int(3) auto_increment, nip char(5), kd_mtkul char(3), primary key (id));\ninsert into dosen values\n('01011','Budi Santoso','2003','Tanggerang'),\n('01012','Rio Hermawan','2009','Jakarta'),\n('01013','Tio Sadewa','2005','Jakarta'),\n('01014','Agus Supandi','2013','Bogor'),\n('01015','Nurlaela','2011','Depok');\ninsert into mt_kuliah values\n('101','Algoritma','4'),('202','PTIK','3'),('303','SIM','4'),('404','Basis Data','2'),('505','Java','3');\ninsert into mengajar (nip, kd_mtkul) values\n('01011','101'),('01011','303'),('01012','202'),('01012','404'),('01012','303'),\n('01013','505'),('01013','101'),('01014','404'),('01015','202'),('01015','303');\n",
            "starter": "use db_join_kampus;\n\n",
            "solution": "use db_join_kampus;\n\nselect dosen.nm_dosen, dosen.thn_masuk, mt_kuliah.nm_mtkul\nfrom mengajar\ninner join dosen on mengajar.nip=dosen.nip\ninner join mt_kuliah on mengajar.kd_mtkul=mt_kuliah.kd_mtkul\nwhere mt_kuliah.nm_mtkul = 'Basis Data'\norder by dosen.thn_masuk;",
            "checks": [
              {
                "type": "output",
                "columns": [
                  "nm_dosen",
                  "thn_masuk",
                  "nm_mtkul"
                ],
                "rows": [
                  [
                    "Rio Hermawan",
                    "2009",
                    "Basis Data"
                  ],
                  [
                    "Agus Supandi",
                    "2013",
                    "Basis Data"
                  ]
                ],
                "label": "Dua pengampu, urut tahun masuk"
              }
            ]
          }
        ],
        "id": "m412-s07"
      },
      {
        "title": "Latihan SQL 4/5: Alias kolom",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Alias kolom",
            "task": "Tampilkan nip, nm_dosen dengan alias 'Nama Dosen', dan nm_mtkul dengan alias 'Mengajar' untuk semua pasangan dosen dan mata kuliah, urut berdasarkan nm_mtkul. Hasilnya harus 10 baris.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli.",
            "setup": "create database db_join_kampus;\nuse db_join_kampus;\ncreate table dosen (nip char(5), nm_dosen varchar(35), thn_masuk year, alamat varchar(50), primary key (nip));\ncreate table mt_kuliah (kd_mtkul char(3), nm_mtkul varchar(30), sks int(2), primary key (kd_mtkul));\ncreate table mengajar (id int(3) auto_increment, nip char(5), kd_mtkul char(3), primary key (id));\ninsert into dosen values\n('01011','Budi Santoso','2003','Tanggerang'),\n('01012','Rio Hermawan','2009','Jakarta'),\n('01013','Tio Sadewa','2005','Jakarta'),\n('01014','Agus Supandi','2013','Bogor'),\n('01015','Nurlaela','2011','Depok');\ninsert into mt_kuliah values\n('101','Algoritma','4'),('202','PTIK','3'),('303','SIM','4'),('404','Basis Data','2'),('505','Java','3');\ninsert into mengajar (nip, kd_mtkul) values\n('01011','101'),('01011','303'),('01012','202'),('01012','404'),('01012','303'),\n('01013','505'),('01013','101'),('01014','404'),('01015','202'),('01015','303');\n",
            "starter": "use db_join_kampus;\n\n",
            "solution": "use db_join_kampus;\n\nselect dosen.nip, dosen.nm_dosen as 'Nama Dosen', mt_kuliah.nm_mtkul as 'Mengajar'\nfrom mengajar\ninner join dosen on mengajar.nip=dosen.nip\ninner join mt_kuliah on mengajar.kd_mtkul=mt_kuliah.kd_mtkul\norder by mt_kuliah.nm_mtkul;",
            "hint": "Alias ditulis setelah kolom: kolom as 'Judul'.",
            "checks": [
              {
                "type": "output",
                "columns": [
                  "nip",
                  "Nama Dosen",
                  "Mengajar"
                ],
                "count": 10,
                "label": "10 baris dengan judul kolom beralias"
              }
            ]
          }
        ],
        "id": "m412-s08"
      },
      {
        "title": "Latihan SQL 5/5: Jumlah mata kuliah per dosen",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Jumlah mata kuliah per dosen",
            "task": "Tampilkan nm_dosen dan jumlah mata kuliah yang diajar (alias jumlah), urut berdasarkan nm_dosen.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli. Soal ini tambahan dan tidak ada di slide.",
            "setup": "create database db_join_kampus;\nuse db_join_kampus;\ncreate table dosen (nip char(5), nm_dosen varchar(35), thn_masuk year, alamat varchar(50), primary key (nip));\ncreate table mt_kuliah (kd_mtkul char(3), nm_mtkul varchar(30), sks int(2), primary key (kd_mtkul));\ncreate table mengajar (id int(3) auto_increment, nip char(5), kd_mtkul char(3), primary key (id));\ninsert into dosen values\n('01011','Budi Santoso','2003','Tanggerang'),\n('01012','Rio Hermawan','2009','Jakarta'),\n('01013','Tio Sadewa','2005','Jakarta'),\n('01014','Agus Supandi','2013','Bogor'),\n('01015','Nurlaela','2011','Depok');\ninsert into mt_kuliah values\n('101','Algoritma','4'),('202','PTIK','3'),('303','SIM','4'),('404','Basis Data','2'),('505','Java','3');\ninsert into mengajar (nip, kd_mtkul) values\n('01011','101'),('01011','303'),('01012','202'),('01012','404'),('01012','303'),\n('01013','505'),('01013','101'),('01014','404'),('01015','202'),('01015','303');\n",
            "starter": "use db_join_kampus;\n\n",
            "solution": "use db_join_kampus;\n\nselect dosen.nm_dosen, count(*) as jumlah\nfrom mengajar\ninner join dosen on mengajar.nip=dosen.nip\ninner join mt_kuliah on mengajar.kd_mtkul=mt_kuliah.kd_mtkul\ngroup by dosen.nip, dosen.nm_dosen\norder by dosen.nm_dosen;",
            "hint": "Gabungkan dulu, kelompokkan per dosen dengan group by, lalu hitung dengan count(*).",
            "checks": [
              {
                "type": "output",
                "columns": [
                  "nm_dosen",
                  "jumlah"
                ],
                "rows": [
                  [
                    "Agus Supandi",
                    "1"
                  ],
                  [
                    "Budi Santoso",
                    "2"
                  ],
                  [
                    "Nurlaela",
                    "2"
                  ],
                  [
                    "Rio Hermawan",
                    "3"
                  ],
                  [
                    "Tio Sadewa",
                    "2"
                  ]
                ],
                "label": "Jumlah mata kuliah tiap dosen"
              }
            ]
          }
        ],
        "id": "m412-s09"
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
                "question": "INNER JOIN menampilkan...",
                "options": [
                  "semua baris kedua tabel tanpa syarat",
                  "hanya baris yang punya pasangan di kedua tabel",
                  "semua baris tabel kiri",
                  "semua baris tabel kanan"
                ],
                "answer": 1,
                "explanation": "Baris tanpa pasangan di salah satu tabel tidak ikut."
              },
              {
                "question": "Apa fungsi tabel mengajar pada contoh dosen dan mata kuliah?",
                "options": [
                  "Menyimpan jumlah SKS",
                  "Menggantikan primary key dosen",
                  "Menghubungkan dosen dengan mata kuliah yang diajarnya",
                  "Menyimpan alamat dosen"
                ],
                "answer": 2,
                "explanation": "Tabel penghubung menyimpan pasangan kunci sehingga hubungan banyak-ke-banyak bisa direpresentasikan."
              },
              {
                "question": "dosen.nm_dosen as 'Nama Dosen' berfungsi untuk...",
                "options": [
                  "mengubah nama kolom di tabel dosen",
                  "menyaring dosen bernama Nama Dosen",
                  "membuat tabel baru",
                  "memberi judul kolom di hasil kueri"
                ],
                "answer": 3,
                "explanation": "Alias hanya berlaku pada hasil kueri itu."
              }
            ]
          }
        ],
        "id": "m412-s10"
      }
    ]
  },
  {
    "id": 413,
    "courseId": "PBD2",
    "group": "Perancangan Basis Data 2",
    "title": "LEFT JOIN: Buku dan Kategori",
    "description": "Gunakan LEFT JOIN untuk mempertahankan semua baris tabel kiri, kenali nilai NULL pada baris tanpa pasangan, dan cari data yang tidak berpasangan.",
    "steps": [
      {
        "title": "Database db_join_buku",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Latihan memakai dua tabel: buku (id_buku, judul, tahun_terbit, id_kategori) dan kategori_buku (id_kategori, nm_kategori). Kolom id_kategori di buku mengacu ke kategori_buku. Slide menulis create db_join_buku; yang salah, perintah yang benar adalah create database db_join_buku; dan sebuah use db_join_buku; sesudahnya."
          }
        ],
        "id": "m413-s01"
      },
      {
        "title": "Data dengan satu baris tanpa pasangan",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Enam buku diisi (PTIK, SIM, APSI, RPL, LINUX, SO) dan lima kategori (Manajemen Informatika, Sistem Informasi, Ilmu Komputer, Teknik Komputer, Jaringan Komputer). Buku SO memakai id_kategori 6 padahal kategori hanya sampai 5, dan kategori Jaringan Komputer (5) tidak dipakai buku mana pun. Dua kasus inilah yang membedakan jenis join."
          }
        ],
        "id": "m413-s02"
      },
      {
        "title": "LEFT JOIN",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "select * from buku left join kategori_buku on buku.id_kategori = kategori_buku.id_kategori; Tabel kiri (yang disebut setelah from, yaitu buku) ditampilkan seluruhnya. Jika sebuah buku tidak punya pasangan di kategori_buku, kolom milik kategori_buku berisi NULL. Hasilnya enam baris dan buku SO punya nm_kategori NULL."
          }
        ],
        "id": "m413-s03"
      },
      {
        "title": "Mencari baris tanpa pasangan",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Tambahkan where kategori_buku.id_kategori is null untuk menemukan buku tanpa kategori. Pakai is null, bukan = null, karena NULL berarti tidak ada nilai dan tidak bisa dibandingkan dengan tanda sama dengan. Slide juga menunjukkan right join pada kueri yang sama; pertemuan berikut membahasnya lebih jauh."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "select ... from tabel_kiri left join tabel_kanan on kiri.kunci = kanan.kunci [where kanan.kunci is null];"
          }
        ],
        "id": "m413-s04"
      },
      {
        "title": "Latihan SQL 1/4: Bangun db_join_buku",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Bangun db_join_buku",
            "task": "Buat tabel buku dan kategori_buku di database db_join_buku yang sudah ada, lalu isi datanya: 6 buku dan 5 kategori. Struktur kolom ada di petunjuk.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli.",
            "setup": "create database db_join_buku;",
            "starter": "use db_join_buku;\n\n-- create table buku ...\n-- create table kategori_buku ...\n\n-- insert data\n",
            "solution": "use db_join_buku;\ncreate table buku (id_buku int auto_increment, judul varchar(30), tahun_terbit year, id_kategori int, primary key (id_buku));\ncreate table kategori_buku (id_kategori int auto_increment, nm_kategori varchar(30), primary key (id_kategori));\ninsert into buku values\n('1','PTIK','2017','1'),('2','SIM','2015','2'),('3','APSI','2014','2'),\n('4','RPL','2016','3'),('5','LINUX','2014','4'),('6','SO','2013','6');\ninsert into kategori_buku values\n('1','Manajemen Informatika'),('2','Sistem Informasi'),('3','Ilmu Komputer'),\n('4','Teknik Komputer'),('5','Jaringan Komputer');\n",
            "hint": "buku (id_buku int auto_increment pk, judul varchar(30), tahun_terbit year, id_kategori int); kategori_buku (id_kategori int auto_increment pk, nm_kategori varchar(30)). Buku: PTIK 2017 k1, SIM 2015 k2, APSI 2014 k2, RPL 2016 k3, LINUX 2014 k4, SO 2013 k6.",
            "checks": [
              {
                "type": "table",
                "name": "buku",
                "columns": [
                  "id_buku",
                  "judul",
                  "tahun_terbit",
                  "id_kategori"
                ],
                "label": "Tabel buku punya empat kolom"
              },
              {
                "type": "table",
                "name": "kategori_buku",
                "columns": [
                  "id_kategori",
                  "nm_kategori"
                ],
                "label": "Tabel kategori_buku punya dua kolom"
              },
              {
                "type": "rows",
                "table": "buku",
                "count": 6,
                "label": "Tabel buku berisi 6 baris"
              },
              {
                "type": "rows",
                "table": "kategori_buku",
                "count": 5,
                "label": "Tabel kategori_buku berisi 5 baris"
              }
            ]
          }
        ],
        "id": "m413-s05"
      },
      {
        "title": "Latihan SQL 2/4: Semua buku beserta kategorinya",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Semua buku beserta kategorinya",
            "task": "Tampilkan judul dan nm_kategori untuk semua buku, termasuk buku yang tidak punya kategori. Urutkan berdasarkan id_buku.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli.",
            "setup": "create database db_join_buku;\nuse db_join_buku;\ncreate table buku (id_buku int auto_increment, judul varchar(30), tahun_terbit year, id_kategori int, primary key (id_buku));\ncreate table kategori_buku (id_kategori int auto_increment, nm_kategori varchar(30), primary key (id_kategori));\ninsert into buku values\n('1','PTIK','2017','1'),('2','SIM','2015','2'),('3','APSI','2014','2'),\n('4','RPL','2016','3'),('5','LINUX','2014','4'),('6','SO','2013','6');\ninsert into kategori_buku values\n('1','Manajemen Informatika'),('2','Sistem Informasi'),('3','Ilmu Komputer'),\n('4','Teknik Komputer'),('5','Jaringan Komputer');\n",
            "starter": "use db_join_buku;\n\n",
            "solution": "use db_join_buku;\n\nselect buku.judul, kategori_buku.nm_kategori\nfrom buku\nleft join kategori_buku on buku.id_kategori = kategori_buku.id_kategori\norder by buku.id_buku;",
            "hint": "Tabel kiri adalah buku. Semua barisnya muncul, yang tidak berpasangan diberi NULL.",
            "checks": [
              {
                "type": "output",
                "columns": [
                  "judul",
                  "nm_kategori"
                ],
                "rows": [
                  [
                    "PTIK",
                    "Manajemen Informatika"
                  ],
                  [
                    "SIM",
                    "Sistem Informasi"
                  ],
                  [
                    "APSI",
                    "Sistem Informasi"
                  ],
                  [
                    "RPL",
                    "Ilmu Komputer"
                  ],
                  [
                    "LINUX",
                    "Teknik Komputer"
                  ],
                  [
                    "SO",
                    "NULL"
                  ]
                ],
                "label": "Enam baris, buku SO berkategori NULL"
              }
            ]
          }
        ],
        "id": "m413-s06"
      },
      {
        "title": "Latihan SQL 3/4: Buku tanpa kategori",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Buku tanpa kategori",
            "task": "Tampilkan judul buku yang tidak punya pasangan di tabel kategori_buku.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli. Soal ini tambahan dan tidak ada di slide.",
            "setup": "create database db_join_buku;\nuse db_join_buku;\ncreate table buku (id_buku int auto_increment, judul varchar(30), tahun_terbit year, id_kategori int, primary key (id_buku));\ncreate table kategori_buku (id_kategori int auto_increment, nm_kategori varchar(30), primary key (id_kategori));\ninsert into buku values\n('1','PTIK','2017','1'),('2','SIM','2015','2'),('3','APSI','2014','2'),\n('4','RPL','2016','3'),('5','LINUX','2014','4'),('6','SO','2013','6');\ninsert into kategori_buku values\n('1','Manajemen Informatika'),('2','Sistem Informasi'),('3','Ilmu Komputer'),\n('4','Teknik Komputer'),('5','Jaringan Komputer');\n",
            "starter": "use db_join_buku;\n\n",
            "solution": "use db_join_buku;\n\nselect buku.judul\nfrom buku\nleft join kategori_buku on buku.id_kategori = kategori_buku.id_kategori\nwhere kategori_buku.id_kategori is null;",
            "hint": "Gunakan is null, bukan = null.",
            "checks": [
              {
                "type": "output",
                "columns": [
                  "judul"
                ],
                "rows": [
                  [
                    "SO"
                  ]
                ],
                "label": "Hanya buku SO"
              }
            ]
          }
        ],
        "id": "m413-s07"
      },
      {
        "title": "Latihan SQL 4/4: Kategori tanpa buku (RIGHT JOIN)",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Kategori tanpa buku (RIGHT JOIN)",
            "task": "Tampilkan nm_kategori yang belum dipakai oleh buku mana pun, memakai RIGHT JOIN dari buku ke kategori_buku.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli. Soal ini tambahan dan tidak ada di slide.",
            "setup": "create database db_join_buku;\nuse db_join_buku;\ncreate table buku (id_buku int auto_increment, judul varchar(30), tahun_terbit year, id_kategori int, primary key (id_buku));\ncreate table kategori_buku (id_kategori int auto_increment, nm_kategori varchar(30), primary key (id_kategori));\ninsert into buku values\n('1','PTIK','2017','1'),('2','SIM','2015','2'),('3','APSI','2014','2'),\n('4','RPL','2016','3'),('5','LINUX','2014','4'),('6','SO','2013','6');\ninsert into kategori_buku values\n('1','Manajemen Informatika'),('2','Sistem Informasi'),('3','Ilmu Komputer'),\n('4','Teknik Komputer'),('5','Jaringan Komputer');\n",
            "starter": "use db_join_buku;\n\n",
            "solution": "use db_join_buku;\n\nselect kategori_buku.nm_kategori\nfrom buku\nright join kategori_buku on buku.id_kategori = kategori_buku.id_kategori\nwhere buku.id_buku is null;",
            "hint": "Pada RIGHT JOIN yang dipertahankan adalah tabel kanan (kategori_buku).",
            "checks": [
              {
                "type": "output",
                "columns": [
                  "nm_kategori"
                ],
                "rows": [
                  [
                    "Jaringan Komputer"
                  ]
                ],
                "label": "Hanya Jaringan Komputer"
              }
            ]
          }
        ],
        "id": "m413-s08"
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
                "question": "LEFT JOIN selalu mempertahankan...",
                "options": [
                  "baris dengan id terkecil",
                  "semua baris tabel kiri",
                  "semua baris tabel kanan",
                  "hanya baris yang berpasangan"
                ],
                "answer": 1,
                "explanation": "Tabel kiri adalah tabel yang disebut sebelum kata left join."
              },
              {
                "question": "Buku SO berkategori NULL pada hasil LEFT JOIN karena...",
                "options": [
                  "tahun terbitnya paling lama",
                  "tabel kategori_buku kosong",
                  "id_kategori 6 tidak ada di tabel kategori_buku",
                  "judulnya terlalu pendek"
                ],
                "answer": 2,
                "explanation": "Tanpa pasangan, kolom tabel kanan diisi NULL."
              },
              {
                "question": "Cara benar mencari baris tanpa pasangan pada hasil LEFT JOIN adalah...",
                "options": [
                  "where kategori_buku.id_kategori = null",
                  "where kategori_buku.id_kategori = 0",
                  "order by kategori_buku.id_kategori null",
                  "where kategori_buku.id_kategori is null"
                ],
                "answer": 3,
                "explanation": "NULL diuji dengan is null karena perbandingan dengan = null tidak pernah benar."
              }
            ]
          }
        ],
        "id": "m413-s09"
      }
    ]
  },
  {
    "id": 414,
    "courseId": "PBD2",
    "group": "Perancangan Basis Data 2",
    "title": "RIGHT JOIN: Siswa dan Ekstrakurikuler",
    "description": "Gunakan RIGHT JOIN untuk mempertahankan semua baris tabel kanan, gabungkan tiga tabel dengan tabel keanggotaan, dan hitung anggota termasuk yang berjumlah nol.",
    "steps": [
      {
        "title": "Database dbEkskul",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Soal pertemuan ini membuat database dbEkskul dengan tiga tabel: siswa, ekstrakurikuler, dan keanggotaan, lalu mengisi data dan menampilkannya. Skema dan data di slide berupa gambar, jadi Academic Hub memakai versi sendiri: siswa (id_siswa, nama, kelas, jenis_kelamin), ekstrakurikuler (id_eks, nama_eks), dan keanggotaan (id_siswa, id_eks) sebagai tabel penghubung."
          }
        ],
        "id": "m414-s01"
      },
      {
        "title": "Soal SELECT dasar",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Soal dari slide: tampilkan isi tabel siswa, tabel ekstrakurikuler, dan keanggotaan; tampilkan siswa dengan urutan nama; tampilkan hanya kolom nama, kelas, dan jenis kelamin; tampilkan siswa dengan nama belakang berakhiran huruf i (pola like '%i'); tampilkan ekstrakurikuler yang namanya mengandung huruf tertentu dengan pola like '%k%'."
          }
        ],
        "id": "m414-s02"
      },
      {
        "title": "RIGHT JOIN",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "RIGHT JOIN adalah cermin LEFT JOIN: semua baris tabel kanan dipertahankan, baris tanpa pasangan di kiri berisi NULL. Dengan tabel penghubung: select ekstrakurikuler.nama_eks, siswa.nama from siswa inner join keanggotaan on siswa.id_siswa = keanggotaan.id_siswa right join ekstrakurikuler on keanggotaan.id_eks = ekstrakurikuler.id_eks; Ekskul tanpa anggota tetap muncul dengan nama NULL."
          }
        ],
        "id": "m414-s03"
      },
      {
        "title": "Menghitung termasuk nol",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Untuk menghitung anggota tiap ekskul, kelompokkan per ekskul dan hitung kolom tabel kiri: count(keanggotaan.id_siswa). count(*) menghitung baris, sehingga ekskul tanpa anggota yang tetap berisi satu baris NULL akan salah terhitung satu. count(kolom) melewatkan nilai NULL, jadi hasilnya nol dengan benar. LEFT JOIN dan RIGHT JOIN ekuivalen jika urutan tabelnya ditukar."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "select ... from tabel_kiri right join tabel_kanan on kiri.kunci = kanan.kunci;   count(kolom_kiri) menghitung hanya yang berpasangan"
          }
        ],
        "id": "m414-s04"
      },
      {
        "title": "Latihan SQL 1/4: Siswa berakhiran i",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Siswa berakhiran i",
            "task": "Tampilkan nama, kelas, dan jenis_kelamin untuk siswa yang namanya diakhiri huruf i, urut berdasarkan nama.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli. Skema dan data dbEkskul disusun ulang oleh Academic Hub karena tabel di slide berupa gambar.",
            "setup": "create database dbEkskul;\nuse dbEkskul;\ncreate table siswa (id_siswa char(3) primary key, nama varchar(30), kelas varchar(5), jenis_kelamin char(1));\ncreate table ekstrakurikuler (id_eks char(3) primary key, nama_eks varchar(30));\ncreate table keanggotaan (id_siswa char(3), id_eks char(3));\ninsert into siswa values\n('S01','Rani Pratami','X-A','P'),('S02','Budi Hartono','X-A','L'),('S03','Dewi Lestari','X-B','P'),\n('S04','Fajar Nugroho','X-B','L'),('S05','Sinta Maharani','XI-A','P');\ninsert into ekstrakurikuler values\n('E01','Pramuka'),('E02','Basket'),('E03','Karate'),('E04','Paduan Suara'),('E05','Robotik');\ninsert into keanggotaan values\n('S01','E01'),('S01','E04'),('S02','E02'),('S03','E01'),('S04','E02'),('S04','E05');\n",
            "starter": "use dbEkskul;\n\n",
            "solution": "use dbEkskul;\n\nselect nama, kelas, jenis_kelamin from siswa where nama like '%i' order by nama;",
            "hint": "Akhiran huruf i ditulis '%i'.",
            "checks": [
              {
                "type": "output",
                "columns": [
                  "nama",
                  "kelas",
                  "jenis_kelamin"
                ],
                "rows": [
                  [
                    "Dewi Lestari",
                    "X-B",
                    "P"
                  ],
                  [
                    "Rani Pratami",
                    "X-A",
                    "P"
                  ],
                  [
                    "Sinta Maharani",
                    "XI-A",
                    "P"
                  ]
                ],
                "label": "Tiga siswa berakhiran i"
              }
            ]
          }
        ],
        "id": "m414-s05"
      },
      {
        "title": "Latihan SQL 2/4: Anggota semua ekskul",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Anggota semua ekskul",
            "task": "Tampilkan nama_eks dan nama siswa untuk semua ekskul, termasuk ekskul tanpa anggota. Gabungkan siswa dan keanggotaan dengan INNER JOIN, lalu RIGHT JOIN ke ekstrakurikuler. Urutkan berdasarkan id_eks lalu id_siswa.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli. Skema dan data dbEkskul disusun ulang oleh Academic Hub karena tabel di slide berupa gambar.",
            "setup": "create database dbEkskul;\nuse dbEkskul;\ncreate table siswa (id_siswa char(3) primary key, nama varchar(30), kelas varchar(5), jenis_kelamin char(1));\ncreate table ekstrakurikuler (id_eks char(3) primary key, nama_eks varchar(30));\ncreate table keanggotaan (id_siswa char(3), id_eks char(3));\ninsert into siswa values\n('S01','Rani Pratami','X-A','P'),('S02','Budi Hartono','X-A','L'),('S03','Dewi Lestari','X-B','P'),\n('S04','Fajar Nugroho','X-B','L'),('S05','Sinta Maharani','XI-A','P');\ninsert into ekstrakurikuler values\n('E01','Pramuka'),('E02','Basket'),('E03','Karate'),('E04','Paduan Suara'),('E05','Robotik');\ninsert into keanggotaan values\n('S01','E01'),('S01','E04'),('S02','E02'),('S03','E01'),('S04','E02'),('S04','E05');\n",
            "starter": "use dbEkskul;\n\n",
            "solution": "use dbEkskul;\n\nselect ekstrakurikuler.nama_eks, siswa.nama\nfrom siswa\ninner join keanggotaan on siswa.id_siswa = keanggotaan.id_siswa\nright join ekstrakurikuler on keanggotaan.id_eks = ekstrakurikuler.id_eks\norder by ekstrakurikuler.id_eks, siswa.id_siswa;",
            "hint": "Tabel kanan pada join terakhir adalah ekstrakurikuler, jadi semua ekskul dipertahankan.",
            "checks": [
              {
                "type": "output",
                "columns": [
                  "nama_eks",
                  "nama"
                ],
                "rows": [
                  [
                    "Pramuka",
                    "Rani Pratami"
                  ],
                  [
                    "Pramuka",
                    "Dewi Lestari"
                  ],
                  [
                    "Basket",
                    "Budi Hartono"
                  ],
                  [
                    "Basket",
                    "Fajar Nugroho"
                  ],
                  [
                    "Karate",
                    "NULL"
                  ],
                  [
                    "Paduan Suara",
                    "Rani Pratami"
                  ],
                  [
                    "Robotik",
                    "Fajar Nugroho"
                  ]
                ],
                "label": "Tujuh baris, Karate bernama NULL"
              }
            ]
          }
        ],
        "id": "m414-s06"
      },
      {
        "title": "Latihan SQL 3/4: Ekskul tanpa anggota",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Ekskul tanpa anggota",
            "task": "Tampilkan nama_eks yang belum punya anggota sama sekali, memakai RIGHT JOIN dari keanggotaan ke ekstrakurikuler.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli. Skema dan data dbEkskul disusun ulang oleh Academic Hub karena tabel di slide berupa gambar. Soal ini tambahan dan tidak ada di slide.",
            "setup": "create database dbEkskul;\nuse dbEkskul;\ncreate table siswa (id_siswa char(3) primary key, nama varchar(30), kelas varchar(5), jenis_kelamin char(1));\ncreate table ekstrakurikuler (id_eks char(3) primary key, nama_eks varchar(30));\ncreate table keanggotaan (id_siswa char(3), id_eks char(3));\ninsert into siswa values\n('S01','Rani Pratami','X-A','P'),('S02','Budi Hartono','X-A','L'),('S03','Dewi Lestari','X-B','P'),\n('S04','Fajar Nugroho','X-B','L'),('S05','Sinta Maharani','XI-A','P');\ninsert into ekstrakurikuler values\n('E01','Pramuka'),('E02','Basket'),('E03','Karate'),('E04','Paduan Suara'),('E05','Robotik');\ninsert into keanggotaan values\n('S01','E01'),('S01','E04'),('S02','E02'),('S03','E01'),('S04','E02'),('S04','E05');\n",
            "starter": "use dbEkskul;\n\n",
            "solution": "use dbEkskul;\n\nselect ekstrakurikuler.nama_eks\nfrom keanggotaan\nright join ekstrakurikuler on keanggotaan.id_eks = ekstrakurikuler.id_eks\nwhere keanggotaan.id_siswa is null;",
            "hint": "Uji tabel kiri dengan is null.",
            "checks": [
              {
                "type": "output",
                "columns": [
                  "nama_eks"
                ],
                "rows": [
                  [
                    "Karate"
                  ]
                ],
                "label": "Hanya Karate"
              }
            ]
          }
        ],
        "id": "m414-s07"
      },
      {
        "title": "Latihan SQL 4/4: Jumlah anggota per ekskul",
        "type": "GUIDED",
        "duration": "6 min",
        "blocks": [
          {
            "type": "sql-lab",
            "title": "Jumlah anggota per ekskul",
            "task": "Tampilkan nama_eks dan jumlah anggota (alias jumlah) untuk semua ekskul termasuk yang berjumlah nol, urut berdasarkan id_eks.",
            "note": "Latihan tambahan Academic Hub. Dijalankan di simulator MySQL pada browser (SQLite), bukan MariaDB asli. Skema dan data dbEkskul disusun ulang oleh Academic Hub karena tabel di slide berupa gambar. Soal ini tambahan dan tidak ada di slide.",
            "setup": "create database dbEkskul;\nuse dbEkskul;\ncreate table siswa (id_siswa char(3) primary key, nama varchar(30), kelas varchar(5), jenis_kelamin char(1));\ncreate table ekstrakurikuler (id_eks char(3) primary key, nama_eks varchar(30));\ncreate table keanggotaan (id_siswa char(3), id_eks char(3));\ninsert into siswa values\n('S01','Rani Pratami','X-A','P'),('S02','Budi Hartono','X-A','L'),('S03','Dewi Lestari','X-B','P'),\n('S04','Fajar Nugroho','X-B','L'),('S05','Sinta Maharani','XI-A','P');\ninsert into ekstrakurikuler values\n('E01','Pramuka'),('E02','Basket'),('E03','Karate'),('E04','Paduan Suara'),('E05','Robotik');\ninsert into keanggotaan values\n('S01','E01'),('S01','E04'),('S02','E02'),('S03','E01'),('S04','E02'),('S04','E05');\n",
            "starter": "use dbEkskul;\n\n",
            "solution": "use dbEkskul;\n\nselect ekstrakurikuler.nama_eks, count(keanggotaan.id_siswa) as jumlah\nfrom keanggotaan\nright join ekstrakurikuler on keanggotaan.id_eks = ekstrakurikuler.id_eks\ngroup by ekstrakurikuler.id_eks, ekstrakurikuler.nama_eks\norder by ekstrakurikuler.id_eks;",
            "hint": "Hitung kolom milik tabel kiri, bukan count(*).",
            "checks": [
              {
                "type": "output",
                "columns": [
                  "nama_eks",
                  "jumlah"
                ],
                "rows": [
                  [
                    "Pramuka",
                    "2"
                  ],
                  [
                    "Basket",
                    "2"
                  ],
                  [
                    "Karate",
                    "0"
                  ],
                  [
                    "Paduan Suara",
                    "1"
                  ],
                  [
                    "Robotik",
                    "1"
                  ]
                ],
                "label": "Karate berjumlah 0, bukan 1"
              }
            ]
          }
        ],
        "id": "m414-s08"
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
                "question": "RIGHT JOIN selalu mempertahankan...",
                "options": [
                  "baris pertama tiap tabel",
                  "semua baris tabel kanan",
                  "semua baris tabel kiri",
                  "hanya baris yang berpasangan"
                ],
                "answer": 1,
                "explanation": "Tabel kanan adalah yang disebut sesudah kata right join."
              },
              {
                "question": "A left join B menghasilkan hasil yang sama dengan...",
                "options": [
                  "B inner join A tanpa on",
                  "A cross join B",
                  "B right join A (tabel ditukar)",
                  "A inner join B"
                ],
                "answer": 2,
                "explanation": "Left dan right join adalah cermin; menukar urutan tabel menukar arahnya."
              },
              {
                "question": "Mengapa count(keanggotaan.id_siswa) lebih tepat daripada count(*) saat menghitung anggota ekskul pada RIGHT JOIN?",
                "options": [
                  "count(*) tidak bisa dipakai dengan group by",
                  "count(kolom) lebih cepat selalu",
                  "count(*) menghitung kolom, bukan baris",
                  "count(kolom) melewatkan NULL sehingga ekskul tanpa anggota berjumlah 0"
                ],
                "answer": 3,
                "explanation": "Ekskul tanpa anggota tetap punya satu baris dengan kolom kiri NULL. count(*) menghitungnya satu, count(kolom) mengabaikan NULL."
              }
            ]
          }
        ],
        "id": "m414-s09"
      }
    ]
  }
];
