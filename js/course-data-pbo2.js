window.PBO2_COURSE_DATA = [
  {
    "id": 511,
    "courseId": "PBO2",
    "group": "Pemrograman Berorientasi Obyek 2",
    "title": "Pengembangan Aplikasi Desktop dengan Java NetBeans",
    "description": "Rancang struktur proyek aplikasi desktop Java Swing di NetBeans dengan pemisahan paket tampilan, model, dan logika bisnis.",
    "steps": [
      {
        "title": "Struktur proyek dan pemisahan tanggung jawab",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pada NetBeans, hindari menaruh seluruh kode logika bisnis dan kueri basis data di dalam ActionListener tombol form JFrame. Pisahkan kelas ke paket seperti ui (form Swing), model (entitas data), dan service atau dao (akses data)."
          }
        ],
        "id": "m511-s01"
      },
      {
        "title": "Event Dispatch Thread (EDT)",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Semua pembaruan komponen Swing (seperti JTable dan JLabel) harus berjalan di Event Dispatch Thread. Operasi lambat seperti pembacaan basis data besar sebaiknya dipisah memakai SwingWorker agar jendela aplikasi tidak membeku."
          }
        ],
        "id": "m511-s02"
      },
      {
        "title": "Pengelolaan navigasi antar-form",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Gunakan JDialog modal untuk form input tambahan atau konfirmasi, dan dispose() pada jendela yang sudah tidak dipakai agar memori tidak menumpuk saat pengguna berpindah menu."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Paket rapi: com.app.ui (JFrame/JDialog) -> com.app.service -> com.app.dao -> com.app.model"
          }
        ],
        "id": "m511-s03"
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
                "question": "Mengapa logika bisnis dan kueri SQL sebaiknya dipisahkan dari kelas JFrame pada aplikasi NetBeans?",
                "options": [
                  "Agar komponen Swing berubah menjadi aplikasi web",
                  "Agar kode mudah diuji, dirawat, dan digunakan ulang lintas form",
                  "Karena JFrame tidak boleh memiliki metode",
                  "Supaya Java tidak memerlukan JVM"
                ],
                "answer": 1,
                "explanation": "Pemisahan lapisan (UI, model, DAO) mencegah kode menumpuk di event handler dan memudahkan perbaikan bug."
              },
              {
                "question": "Apa akibat menjalankan operasi jaringan atau kueri berat langsung di Event Dispatch Thread (EDT) Swing?",
                "options": [
                  "JFrame langsung tersimpan ke database",
                  "NetBeans menghapus file form secara otomatis",
                  "Antarmuka aplikasi membeku (tidak merespons klik) sampai operasi selesai",
                  "Kueri otomatis berjalan dua kali lebih cepat"
                ],
                "answer": 2,
                "explanation": "EDT bertugas menggambar ulang UI dan memproses input pengguna; tugas berat di thread ini membuat layar macet."
              },
              {
                "question": "Metode apa yang dipanggil untuk menutup satu jendela Swing sekunder tanpa mematikan seluruh aplikasi?",
                "options": [
                  "dispose()",
                  "main(null)",
                  "finalize()",
                  "System.exit(0)"
                ],
                "answer": 0,
                "explanation": "dispose() membebaskan sumber daya jendela tersebut saja, sedangkan System.exit(0) menghentikan seluruh JVM."
              }
            ]
          }
        ],
        "id": "m511-s04"
      }
    ]
  },
  {
    "id": 513,
    "courseId": "PBO2",
    "group": "Pemrograman Berorientasi Obyek 2",
    "title": "Konektivitas Basis Data menggunakan JDBC",
    "description": "Bangun koneksi aplikasi Java ke basis data relasional memakai JDBC DriverManager, kelas konfigurasi terpusat, dan penutupan sumber daya yang aman.",
    "steps": [
      {
        "title": "Komponen inti koneksi JDBC",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "JDBC menghubungkan program Java dengan DBMS seperti MySQL melalui driver khusus (mysql-connector-j). String koneksi memuat protokol, host, port, nama basis data, dan parameter zona waktu atau karakter."
          }
        ],
        "id": "m513-s01"
      },
      {
        "title": "Pusatkan konfigurasi koneksi",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Buat satu kelas utilitas koneksi (misalnya KoneksiDB) yang membaca URL, pengguna, dan sandi dari satu tempat. Jangan menyalin-tempel DriverManager.getConnection(...) dengan kredensial berbeda di setiap form."
          }
        ],
        "id": "m513-s02"
      },
      {
        "title": "Tutup sumber daya dengan try-with-resources",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Obyek Connection, PreparedStatement, dan ResultSet memegang sumber daya sistem. Gunakan blok try-with-resources agar semuanya otomatis tertutup meskipun terjadi SQLException di tengah jalan."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "try (Connection con = DriverManager.getConnection(url, user, pass)) { ... }"
          }
        ],
        "id": "m513-s03"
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
                "question": "Apa manfaat utama membungkus obyek Connection, PreparedStatement, dan ResultSet dalam blok try-with-resources?",
                "options": [
                  "Basis data otomatis membuat tabel baru",
                  "Sumber daya otomatis ditutup setelah blok selesai meski terjadi eksepsi",
                  "Kueri SQL otomatis diterjemahkan ke bahasa Indonesia",
                  "Driver JDBC tidak perlu ditambahkan ke classpath"
                ],
                "answer": 1,
                "explanation": "try-with-resources memanggil close() secara otomatis sehingga mencegah kebocoran koneksi (connection leak)."
              },
              {
                "question": "Format URL JDBC yang benar untuk menyambungkan ke database MySQL bernama akademik di komputer lokal port 3306 adalah?",
                "options": [
                  "mysql:tcp://akademik:3306",
                  "file:///localhost/akademik",
                  "http://localhost:3306/akademik",
                  "jdbc:mysql://localhost:3306/akademik"
                ],
                "answer": 3,
                "explanation": "URL JDBC MySQL diawali skema jdbc:mysql:// diikuti host, port, dan nama database."
              },
              {
                "question": "Apa yang perlu ditambahkan ke Libraries proyek NetBeans agar DriverManager bisa berkomunikasi dengan MySQL?",
                "options": [
                  "Browser Chrome",
                  "File CSS Bootstrap",
                  "Plugin PDF Viewer",
                  "File JAR MySQL Connector/J (JDBC Driver)"
                ],
                "answer": 3,
                "explanation": "JDBC memerlukan implementasi driver spesifik DBMS (Connector/J untuk MySQL) di classpath proyek."
              }
            ]
          }
        ],
        "id": "m513-s04"
      }
    ]
  },
  {
    "id": 514,
    "courseId": "PBO2",
    "group": "Pemrograman Berorientasi Obyek 2",
    "title": "Pengenalan Operasi CRUD pada Basis Data",
    "description": "Terapkan operasi Create, Retrieve, Update, dan Delete di Java memakai PreparedStatement dan tampilkan hasilnya ke JTable.",
    "steps": [
      {
        "title": "PreparedStatement untuk keamanan dan kejelasan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Selalu gunakan PreparedStatement dengan tanda tanya (?) sebagai parameter daripada menggabungkan string input pengguna langsung ke teks SQL. Cara ini mencegah serangan SQL Injection sekaligus menangani kutip dan tipe data dengan benar."
          }
        ],
        "id": "m514-s01"
      },
      {
        "title": "executeQuery vs executeUpdate",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Gunakan executeQuery() untuk perintah SELECT yang mengembalikan ResultSet. Gunakan executeUpdate() untuk INSERT, UPDATE, dan DELETE yang mengembalikan jumlah baris terdampak."
          }
        ],
        "id": "m514-s02"
      },
      {
        "title": "Menampilkan hasil ke JTable",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Kosongkan DefaultTableModel (setRowCount(0)) sebelum mengisi baris baru dari ResultSet agar data di tabel tidak menumpuk saat tombol Muat Ulang diklik."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "PreparedStatement ps = con.prepareStatement(\"INSERT INTO barang(kode,nama) VALUES(?,?)\"); ps.executeUpdate();"
          }
        ],
        "id": "m514-s03"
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
                "question": "Mengapa PreparedStatement dengan parameter (?) jauh lebih aman daripada menggabungkan string SQL dengan tanda +?",
                "options": [
                  "Mengubah semua tipe data menjadi boolean",
                  "Memisahkan struktur perintah SQL dari data input sehingga mencegah SQL Injection",
                  "Menghapus kebutuhan koneksi JDBC",
                  "Membuat tabel tidak memerlukan primary key"
                ],
                "answer": 1,
                "explanation": "Parameter pada PreparedStatement diikat sebagai nilai murni, bukan bagian dari sintaks SQL yang dieksekusi."
              },
              {
                "question": "Metode PreparedStatement mana yang dipakai untuk menjalankan perintah INSERT, UPDATE, atau DELETE?",
                "options": [
                  "next()",
                  "getString()",
                  "executeQuery()",
                  "executeUpdate()"
                ],
                "answer": 3,
                "explanation": "executeUpdate() menjalankan perintah modifikasi data dan mengembalikan jumlah baris yang berubah."
              },
              {
                "question": "Apa yang terjadi jika DefaultTableModel pada JTable tidak dibersihkan (setRowCount(0)) sebelum memuat ulang data dari database?",
                "options": [
                  "Database otomatis terhapus",
                  "Program tidak bisa dikompilasi",
                  "Kolom tabel hilang seluruhnya",
                  "Baris lama tetap ada sehingga data tampil berulang/ganda"
                ],
                "answer": 3,
                "explanation": "Menambah baris tanpa mengosongkan model lama menumpuk hasil baru di bawah baris sebelumnya."
              }
            ]
          }
        ],
        "id": "m514-s04"
      }
    ]
  },
  {
    "id": 516,
    "courseId": "PBO2",
    "group": "Pemrograman Berorientasi Obyek 2",
    "title": "Operasi Pengubahan dan Penghapusan Data MySQL",
    "description": "Implementasikan fitur ubah (UPDATE) dan hapus (DELETE) data MySQL di aplikasi Swing lengkap dengan konfirmasi pengguna dan penanganan galat.",
    "steps": [
      {
        "title": "Kunci identitas baris yang dipilih",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Saat pengguna mengklik satu baris di JTable, ambil primary key baris tersebut untuk mengisi form edit dan menyimpannya sebagai acuan klausa WHERE. Jangan mengandalkan kolom non-unik seperti nama untuk UPDATE atau DELETE."
          }
        ],
        "id": "m516-s01"
      },
      {
        "title": "Konfirmasi sebelum menghapus",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Tampilkan dialog konfirmasi (JOptionPane.showConfirmDialog) sebelum menjalankan DELETE. Setelah executeUpdate() selesai, periksa apakah nilai kembaliannya > 0 lalu segarkan tampilan tabel."
          }
        ],
        "id": "m516-s02"
      },
      {
        "title": "Tangani pelanggaran foreign key",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Jika baris yang dihapus masih dirujuk oleh tabel transaksi lain, MySQL akan melempar SQLException. Tangkap eksepsi tersebut dan tampilkan pesan yang mudah dipahami pengguna, bukan stack trace mentah."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "UPDATE produk SET nama=?, harga=? WHERE id=? | DELETE FROM produk WHERE id=?"
          }
        ],
        "id": "m516-s03"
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
                "question": "Kolom apa yang paling aman dipakai di klausa WHERE saat mengubah atau menghapus satu baris dari JTable?",
                "options": [
                  "Tidak perlu klausa WHERE",
                  "Primary key unik milik baris tersebut",
                  "Kolom nama atau deskripsi yang boleh sama",
                  "Nomor urut tampilan di layar saja"
                ],
                "answer": 1,
                "explanation": "Primary key menjamin hanya satu baris target yang diubah atau dihapus."
              },
              {
                "question": "Apa arti nilai kembalian 0 dari metode ps.executeUpdate() pada perintah UPDATE?",
                "options": [
                  "Koneksi MySQL pasti terputus",
                  "Sintaks SQL pasti salah",
                  "Tidak ada baris di tabel yang cocok dengan kondisi WHERE",
                  "Seluruh tabel berhasil diubah"
                ],
                "answer": 2,
                "explanation": "executeUpdate() mengembalikan jumlah baris yang terpengaruh; 0 berarti tidak ada baris yang memenuhi kondisi."
              },
              {
                "question": "Bagaimana aplikasi Swing sebaiknya merespons SQLException saat pengguna mencoba menghapus data yang masih dipakai tabel lain?",
                "options": [
                  "Menampilkan dialog peringatan jelas bahwa data masih terhubung ke transaksi lain",
                  "Mengabaikan galat tanpa memberi tahu pengguna",
                  "Menghapus seluruh tabel di database",
                  "Menutup aplikasi secara paksa"
                ],
                "answer": 0,
                "explanation": "Penanganan eksepsi yang ramah memberi tahu penyebab kegagalan dan menjaga aplikasi tetap berjalan normal."
              }
            ]
          }
        ],
        "id": "m516-s04"
      }
    ]
  },
  {
    "id": 517,
    "courseId": "PBO2",
    "group": "Pemrograman Berorientasi Obyek 2",
    "title": "Deployment Aplikasi",
    "description": "Siapkan paket distribusi aplikasi desktop Java (.jar beserta folder lib dan konfigurasi) agar berjalan stabil di komputer target.",
    "steps": [
      {
        "title": "Build paket JAR dan pustaka pendukung",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Di NetBeans, proses Clean and Build menghasilkan folder dist berisi berkas .jar utama dan subfolder lib yang menampung dependensi seperti driver JDBC dan pustaka laporan. Keduanya harus dibawa bersama saat dipindahkan ke komputer lain."
          }
        ],
        "id": "m517-s01"
      },
      {
        "title": "Pisahkan konfigurasi dari kode kompilasi",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Simpan alamat host database, port, dan nama database di file konfigurasi eksternal (seperti config.properties) agar pengguna atau admin dapat menyesuaikannya tanpa mengompilasi ulang kode sumber."
          }
        ],
        "id": "m517-s02"
      },
      {
        "title": "Daftar periksa sebelum serah terima",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pastikan versi Java (JRE/JDK) di komputer target kompatibel dengan versi kompilasi proyek, skema SQL database sudah disiapkan dalam file .sql, dan jalur relatif aset (ikon/template laporan) tidak mengarah ke path absolut C:\\Users\\..."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Paket distribusi: dist/Aplikasi.jar + dist/lib/*.jar + config.properties + schema.sql"
          }
        ],
        "id": "m517-s03"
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
                "question": "Mengapa menyalin hanya file Aplikasi.jar tanpa folder dist/lib sering menyebabkan ClassNotFoundException di komputer target?",
                "options": [
                  "Folder lib berisi sistem operasi Java",
                  "Pustaka pihak ketiga seperti JDBC driver disimpan di dalam folder lib yang dirujuk oleh MANIFEST.MF",
                  "File JAR tidak memuat kode kelas proyek sendiri",
                  "Windows melarang menjalankan file JAR"
                ],
                "answer": 1,
                "explanation": "NetBeans meletakkan dependensi eksternal di dist/lib dan mencatat jalurnya di Class-Path manifest JAR."
              },
              {
                "question": "Mengapa path absolut seperti C:\\Users\\Budi\\Documents\\logo.png harus dihindari saat deployment?",
                "options": [
                  "Ukuran file gambar menjadi dua kali lipat",
                  "Database MySQL menolak path absolut",
                  "Path tersebut belum tentu ada di komputer pengguna lain sehingga aset gagal dimuat",
                  "Java tidak mendukung karakter garis miring terbalik"
                ],
                "answer": 2,
                "explanation": "Gunakan resource classpath atau path relatif agar aplikasi portabel di berbagai mesin."
              },
              {
                "question": "Apa manfaat menyimpan pengaturan host dan nama database di file config.properties eksternal?",
                "options": [
                  "Database tidak lagi membutuhkan driver JDBC",
                  "Aplikasi bisa berjalan tanpa JRE",
                  "Kecepatan CPU meningkat otomatis",
                  "Pengaturan bisa disesuaikan di komputer target tanpa mengompilasi ulang file JAR"
                ],
                "answer": 3,
                "explanation": "Konfigurasi eksternal memisahkan lingkungan deployment dari biner aplikasi."
              }
            ]
          }
        ],
        "id": "m517-s04"
      }
    ]
  },
  {
    "id": 519,
    "courseId": "PBO2",
    "group": "Pemrograman Berorientasi Obyek 2",
    "title": "Instalasi dan Pengaturan iReport dan JasperReports",
    "description": "Pasang pustaka JasperReports dan perancang template (.jrxml) serta selaraskan versi pustaka agar kompilasi laporan berjalan tanpa konflik.",
    "steps": [
      {
        "title": "Peran file .jrxml dan .jasper",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "File .jrxml adalah template laporan berbentuk XML yang dirancang secara visual (memuat header, kolom detail, dan ringkasan). File .jasper adalah hasil kompilasi dari .jrxml yang jauh lebih cepat dijalankan saat runtime aplikasi."
          }
        ],
        "id": "m519-s01"
      },
      {
        "title": "Keselarasan versi JDK dan pustaka",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Salah satu penyebab galat terbanyak saat memasang iReport/JasperReports adalah ketidakcocokan versi JDK dan konflik pustaka pendukung (seperti commons-logging, commons-digester, commons-collections, dan pustaka ekspor PDF iText/OpenPDF)."
          }
        ],
        "id": "m519-s02"
      },
      {
        "title": "Menguji koneksi datasource di perancang laporan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Sebelum menyatukan laporan ke kode Java, buat koneksi JDBC datasource di perancang laporan dan jalankan pratinjau (preview) untuk memastikan kueri SQL serta nama field cocok dengan kolom tabel."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Alur: desain (.jrxml) -> kompilasi (.jasper) -> isi data (JasperFillManager) -> tampil/ekspor (JasperViewer/PDF)"
          }
        ],
        "id": "m519-s03"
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
                "question": "Apa perbedaan antara berkas .jrxml dan berkas .jasper pada JasperReports?",
                "options": [
                  "Keduanya identik dan tidak saling berhubungan",
                  ".jrxml adalah sumber template XML, sedangkan .jasper adalah hasil kompilasinya untuk runtime",
                  ".jasper adalah file gambar latar belakang saja",
                  ".jrxml hanya dipakai untuk database SQLite"
                ],
                "answer": 1,
                "explanation": "Template .jrxml dikompilasi menjadi biner .jasper agar pengisian data di aplikasi lebih cepat."
              },
              {
                "question": "Mengapa proyek Java sering gagal menjalankan JasperReports meski file jasperreports.jar sudah ditambahkan?",
                "options": [
                  "Laporan hanya bisa dibuat dari browser",
                  "MySQL melarang kueri SELECT untuk laporan",
                  "Pustaka dependensi pendukung seperti Apache Commons atau library PDF belum ikut ditambahkan atau versinya bentrok",
                  "NetBeans tidak mendukung file XML"
                ],
                "answer": 2,
                "explanation": "JasperReports bergantung pada beberapa JAR pendukung yang versinya harus selaras."
              },
              {
                "question": "Apa keuntungan menguji pratinjau laporan langsung di desainer laporan sebelum memanggilnya dari kode Java?",
                "options": [
                  "Menghapus kebutuhan koneksi database saat aplikasi dijalankan",
                  "Mengubah otomatis bahasa pemrograman menjadi Python",
                  "Menyembunyikan seluruh kolom tabel",
                  "Memastikan kueri SQL, pemetaan field, dan tata letak sudah benar sebelum integrasi kode"
                ],
                "answer": 3,
                "explanation": "Pratinjau memisahkan masalah desain template dari masalah integrasi kode Java."
              }
            ]
          }
        ],
        "id": "m519-s04"
      }
    ]
  },
  {
    "id": 520,
    "courseId": "PBO2",
    "group": "Pemrograman Berorientasi Obyek 2",
    "title": "Langkah-langkah Membuat Aplikasi Report",
    "description": "Integrasikan pemanggilan laporan JasperReports dengan parameter filter dinamis, pratinjau JasperViewer, dan ekspor PDF dari aplikasi Java Swing.",
    "steps": [
      {
        "title": "Mengirim parameter filter ke laporan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Gunakan obyek HashMap<String, Object> untuk mengirim parameter seperti rentang tanggal atau kode kelas ke template laporan (misalnya $P{tglMulai}). Pastikan tipe data parameter di Java sama persis dengan deklarasi di template."
          }
        ],
        "id": "m520-s01"
      },
      {
        "title": "Menampilkan dan mengekspor laporan",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Panggil JasperFillManager.fillReport(...) dengan berkas .jasper, map parameter, dan koneksi JDBC aktif. Hasil obyek JasperPrint dapat ditampilkan lewat JasperViewer.viewReport(print, false) atau diekspor ke PDF via JasperExportManager.exportReportToPdfFile(...)."
          }
        ],
        "id": "m520-s02"
      },
      {
        "title": "Jangan mematikan aplikasi saat viewer ditutup",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Argumen kedua pada JasperViewer.viewReport(print, false) bernilai false (isExitOnClose = false). Jika dibiarkan true, menutup jendela pratinjau laporan akan ikut mematikan seluruh aplikasi desktop."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "JasperPrint jp = JasperFillManager.fillReport(stream, params, con); JasperViewer.viewReport(jp, false);"
          }
        ],
        "id": "m520-s03"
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
                "question": "Mengapa parameter kedua pada JasperViewer.viewReport(jasperPrint, false) sebaiknya diisi false?",
                "options": [
                  "Agar warna laporan berubah menjadi hitam putih",
                  "Agar menutup jendela pratinjau laporan tidak ikut menutup seluruh aplikasi utama",
                  "Agar laporan tidak menampilkan data dari database",
                  "Supaya laporan otomatis tercetak ke printer"
                ],
                "answer": 1,
                "explanation": "Parameter isExitOnClose = false mencegah jendela viewer memanggil System.exit() saat ditutup."
              },
              {
                "question": "Struktur data Java apa yang dipakai untuk mengirim nilai filter (seperti tanggal awal dan akhir) ke JasperFillManager.fillReport?",
                "options": [
                  "Array dua dimensi char",
                  "FileOutputStream",
                  "Map<String, Object> (misalnya HashMap)",
                  "Stack<Integer>"
                ],
                "answer": 2,
                "explanation": "JasperReports membaca parameter laporan berdasarkan pasangan nama parameter dan nilainya dalam Map."
              },
              {
                "question": "Kelas mana pada JasperReports yang digunakan untuk mengekspor hasil JasperPrint menjadi file PDF?",
                "options": [
                  "DriverManager",
                  "DefaultTableModel",
                  "JOptionPane",
                  "JasperExportManager"
                ],
                "answer": 3,
                "explanation": "JasperExportManager menyediakan metode exportReportToPdfFile untuk menyimpan laporan ke PDF."
              }
            ]
          }
        ],
        "id": "m520-s04"
      }
    ]
  }
];
