/* Academic Hub curriculum: v0.9.13 adaptive paths; Modules 01–08 preserved from v0.9.12. */
window.JWL_COURSE_DATA = [
  {
    "id": 1,
    "group": "01 · Web foundations",
    "title": "Konsep Dasar Web",
    "description": "Kenali bagaimana website bekerja dan istilah dasar yang akan sering kamu temui.",
    "steps": [
      {
        "title": "Apa itu website?",
        "type": "READING",
        "duration": "4 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Website adalah kumpulan halaman digital yang dapat berisi teks, gambar, animasi, suara, video, atau gabungan dari semuanya. Halaman-halaman tersebut saling terhubung dan diakses melalui web browser."
          },
          {
            "type": "p",
            "text": "Saat kamu membuka sebuah alamat website, browser meminta halaman kepada server. Server kemudian mengirimkan respons yang ditampilkan browser sebagai halaman web."
          },
          {
            "type": "callout",
            "title": "Inti konsep",
            "text": "Website bukan hanya tampilan yang terlihat di browser. Ada proses komunikasi antara browser, jaringan, dan server di baliknya."
          },
          {
            "type": "h",
            "text": "Contoh website yang sering kamu gunakan"
          },
          {
            "type": "list",
            "items": [
              "Portal berita dan informasi",
              "Toko online atau marketplace",
              "Website sekolah dan universitas",
              "Aplikasi berbasis web seperti email dan dashboard"
            ]
          }
        ]
      },
      {
        "title": "Jenis-jenis website",
        "type": "CONCEPT",
        "duration": "5 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Materi pengantar membedakan website berdasarkan cara konten disajikan dan bagaimana pengguna berinteraksi dengannya."
          },
          {
            "type": "cards",
            "items": [
              {
                "icon": "01",
                "title": "Web statis",
                "text": "Konten relatif tetap. Perubahan biasanya dilakukan dengan mengedit kode halaman secara langsung."
              },
              {
                "icon": "02",
                "title": "Web dinamis",
                "text": "Konten dapat diperbarui secara terstruktur, sering kali melalui halaman pengelolaan atau database."
              },
              {
                "icon": "03",
                "title": "Web interaktif",
                "text": "Pengguna dapat berinteraksi, misalnya melalui komentar, forum diskusi, atau fitur komunitas."
              }
            ]
          },
          {
            "type": "callout",
            "title": "Coba amati",
            "text": "Halaman profil sederhana bisa bersifat statis. Portal berita biasanya dinamis. Forum diskusi menambahkan interaksi antar pengguna."
          }
        ]
      },
      {
        "title": "Mengenal pemrograman web",
        "type": "READING",
        "duration": "4 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pemrograman web adalah proses membuat aplikasi atau halaman yang diakses melalui web browser dengan menggunakan bahasa dan teknologi web."
          },
          {
            "type": "cards",
            "items": [
              {
                "icon": "UI",
                "title": "Client-side",
                "text": "Bagian yang berjalan di browser pengguna. Contohnya HTML, CSS, dan JavaScript."
              },
              {
                "icon": "SV",
                "title": "Server-side",
                "text": "Bagian yang diproses di server, misalnya PHP atau Java pada aplikasi web."
              }
            ]
          },
          {
            "type": "p",
            "text": "Keduanya dapat bekerja bersama. Browser menampilkan antarmuka, sedangkan server dapat mengolah permintaan, menjalankan logika aplikasi, dan berkomunikasi dengan database."
          }
        ]
      },
      {
        "title": "Bahasa dan teknologi web",
        "type": "CONCEPT",
        "duration": "5 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Sebuah halaman web biasanya dibangun menggunakan beberapa teknologi yang memiliki tugas berbeda."
          },
          {
            "type": "cards",
            "items": [
              {
                "icon": "H",
                "title": "HTML",
                "text": "Menyusun struktur dan konten halaman."
              },
              {
                "icon": "C",
                "title": "CSS",
                "text": "Mengatur tampilan, warna, ukuran, dan tata letak."
              },
              {
                "icon": "JS",
                "title": "JavaScript",
                "text": "Menambahkan perilaku dan interaksi di browser."
              },
              {
                "icon": "PHP",
                "title": "PHP",
                "text": "Memproses logika aplikasi pada sisi server."
              }
            ]
          },
          {
            "type": "callout",
            "title": "Ingat perannya",
            "text": "HTML membentuk struktur, CSS mengatur tampilan, JavaScript memberi interaksi, sedangkan PHP dapat memproses data di server."
          }
        ]
      },
      {
        "title": "Istilah dasar dan struktur navigasi",
        "type": "READING",
        "duration": "6 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Dalam pemrograman web, kamu akan sering menjumpai istilah internet, World Wide Web (WWW), website, web server, URL, HTTP, DNS, IP address, hyperlink, dan web browser."
          },
          {
            "type": "h",
            "text": "Apa fungsi struktur navigasi?"
          },
          {
            "type": "p",
            "text": "Struktur navigasi adalah gambaran hubungan antarhalaman dan tautan dalam sebuah website. Struktur yang baik membantu pengguna menemukan informasi dengan mudah."
          },
          {
            "type": "list",
            "items": [
              "Linier — halaman diikuti secara berurutan.",
              "Hierarki — halaman utama memiliki halaman turunan.",
              "Non-linier — pengguna dapat berpindah melalui beberapa jalur.",
              "Campuran — menggabungkan beberapa pola navigasi."
            ]
          },
          {
            "type": "callout",
            "title": "Sebelum lanjut",
            "text": "Coba perhatikan menu website yang kamu gunakan. Apakah susunannya linier, hierarki, non-linier, atau gabungan?"
          }
        ]
      },
      {
        "title": "Knowledge check",
        "type": "CHECKPOINT",
        "duration": "2 min",
        "blocks": [
          {
            "type": "p",
            "text": "Uji pemahamanmu sebelum menyelesaikan Chapter 01."
          },
          {
            "type": "quiz",
            "question": "Teknologi apa yang digunakan untuk mengatur tampilan visual halaman HTML?",
            "options": [
              "HTML",
              "CSS",
              "PHP",
              "HTTP"
            ],
            "answer": 1,
            "explanation": "Benar. CSS mengatur tampilan seperti warna, ukuran teks, jarak, dan tata letak halaman."
          },
          {
            "type": "quiz",
            "question": "Website yang kontennya dapat diperbarui melalui sistem pengelolaan umumnya disebut ...",
            "options": [
              "Web statis",
              "Web dinamis",
              "File lokal",
              "Web offline"
            ],
            "answer": 1,
            "explanation": "Tepat. Website dinamis memungkinkan konten diperbarui secara terstruktur, sering kali melalui backend atau database."
          }
        ]
      }
    ]
  },
  {
    "id": 2,
    "group": "01 · Web foundations",
    "title": "Pengenalan HTML",
    "description": "Pelajari struktur dokumen HTML, elemen, tag, dan cara membangun halaman web pertamamu.",
    "level": "Level 1 · HTML fundamentals",
    "steps": [
      {
        "title": "Apa itu HTML?",
        "type": "READING",
        "duration": "4 min read",
        "blocks": [
          {
            "type": "p",
            "text": "HTML (HyperText Markup Language) adalah bahasa markup yang digunakan untuk menyusun struktur dan konten halaman web. Browser membaca elemen HTML lalu menampilkannya kepada pengguna."
          },
          {
            "type": "p",
            "text": "Dokumen HTML merupakan dokumen teks yang dapat dibuat menggunakan text editor dan disimpan dengan ekstensi .html."
          },
          {
            "type": "callout",
            "title": "Tujuan langkah ini",
            "text": "Kenali fungsi HTML sebelum mulai menulis elemen dan tag."
          }
        ]
      },
      {
        "title": "Struktur dasar dokumen",
        "type": "GUIDED",
        "duration": "5 min practice",
        "blocks": [
          {
            "type": "p",
            "text": "Dokumen HTML memiliki struktur dasar. Elemen <strong>head</strong> menyimpan informasi dokumen, sedangkan <strong>body</strong> berisi konten yang terlihat pada halaman."
          },
          {
            "type": "code",
            "task": "Ubah teks judul dan paragraf, lalu tekan Run untuk melihat hasilnya.",
            "starter": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Halaman Pertamaku</title>\n</head>\n<body>\n  <h1>Halo, dunia!</h1>\n  <p>Ini halaman web pertamaku.</p>\n</body>\n</html>"
          }
        ]
      },
      {
        "title": "Heading dan paragraf",
        "type": "CONCEPT",
        "duration": "4 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Heading digunakan untuk membuat judul dan subjudul. HTML menyediakan heading dari <strong>&lt;h1&gt;</strong> sampai <strong>&lt;h6&gt;</strong>. Paragraf ditulis menggunakan elemen <strong>&lt;p&gt;</strong>."
          },
          {
            "type": "list",
            "items": [
              "Gunakan h1 untuk judul utama halaman.",
              "Gunakan h2 dan seterusnya untuk membentuk hierarki subjudul.",
              "Gunakan p untuk mengelompokkan kalimat dalam paragraf."
            ]
          },
          {
            "type": "callout",
            "title": "Tips struktur",
            "text": "Pilih heading berdasarkan hierarki informasi, bukan sekadar ukuran huruf yang diinginkan."
          }
        ]
      },
      {
        "title": "Tag, atribut, dan tautan",
        "type": "CONCEPT",
        "duration": "5 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Tag menandai sebuah elemen HTML. Banyak elemen memiliki tag pembuka dan penutup. Atribut memberikan informasi tambahan pada elemen."
          },
          {
            "type": "code",
            "task": "Ubah teks tautan atau alamat URL pada contoh ini.",
            "starter": "<!DOCTYPE html>\n<html lang=\"id\">\n<body>\n  <h2>Belajar HTML</h2>\n  <p>Kunjungi situs pembelajaran:</p>\n  <a href=\"https://developer.mozilla.org/\">Dokumentasi HTML</a>\n</body>\n</html>"
          }
        ]
      },
      {
        "title": "Membuat daftar dan tabel",
        "type": "CONCEPT",
        "duration": "5 min read",
        "blocks": [
          {
            "type": "p",
            "text": "HTML menyediakan elemen untuk menampilkan informasi dalam bentuk daftar dan tabel."
          },
          {
            "type": "list",
            "items": [
              "ul dan li untuk daftar tanpa urutan.",
              "ol dan li untuk daftar berurutan.",
              "table untuk tabel, tr untuk baris, th untuk sel judul, dan td untuk sel data."
            ]
          },
          {
            "type": "callout",
            "title": "Kapan menggunakan tabel?",
            "text": "Gunakan tabel untuk data yang memiliki hubungan baris dan kolom, bukan untuk mengatur seluruh layout halaman."
          }
        ]
      },
      {
        "title": "Coding challenge: halaman profil",
        "type": "CHALLENGE",
        "duration": "8 min practice",
        "blocks": [
          {
            "type": "p",
            "text": "Buat halaman profil sederhana. Pastikan halaman memiliki judul utama, satu paragraf perkenalan, dan daftar tiga hal yang sedang kamu pelajari."
          },
          {
            "type": "code",
            "task": "Ubah nama dan isi profil, lalu tekan Run untuk memeriksa hasilnya.",
            "starter": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Profil Saya</title>\n</head>\n<body>\n  <h1>Nama Saya</h1>\n  <p>Saya sedang belajar pemrograman web.</p>\n  <h2>Materi yang saya pelajari</h2>\n  <ul>\n    <li>HTML</li>\n    <li>CSS</li>\n    <li>JavaScript</li>\n  </ul>\n</body>\n</html>"
          }
        ]
      }
    ]
  },
  {
    "id": 3,
    "group": "01 · Web foundations",
    "title": "Pengenalan PHP",
    "description": "Mengenal PHP sebagai bahasa sisi server, serta menggunakan variabel, tipe data, konstanta, dan komentar untuk membuat halaman web dinamis.",
    "level": "Level 2 · PHP fundamentals",
    "rps": {
      "meeting": 3,
      "page": 3,
      "outcomes": [
        "Menganalisis skrip PHP dalam membuat website.",
        "Menggunakan variabel, tipe data, konstanta, dan komentar dalam membuat website."
      ]
    },
    "sourceFiles": [
      "Pertemuan 3 - Java Web.pptx"
    ],
    "steps": [
      {
        "component": "1 · Orientasi dan konteks",
        "title": "PHP: dari halaman statis ke halaman yang diproses server",
        "type": "READING",
        "duration": "3 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Pada modul sebelumnya, kamu menyusun struktur halaman dengan HTML. Sekarang kita mulai mengenal PHP, bahasa skrip yang pada materi dosen digunakan untuk memproses bagian dinamis sebuah website."
          },
          {
            "type": "p",
            "text": "Bayangkan halaman yang menampilkan nama mahasiswa atau menghitung total belanja. Nilainya dapat diproses terlebih dahulu oleh server, lalu hasilnya dikirim ke browser."
          },
          {
            "type": "callout",
            "title": "Gagasan utama",
            "text": "HTML menyusun struktur halaman. PHP pada materi ini diproses di server dan hasilnya dikirim kembali agar dapat ditampilkan browser."
          }
        ],
        "sourceSlides": "PPT Pertemuan 3 · slide 1–3",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "2 · Learning Objectives",
        "title": "Kemampuan yang akan dicapai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Setelah menyelesaikan modul ini, kamu diharapkan mampu:"
          },
          {
            "type": "list",
            "items": [
              "Menganalisis skrip PHP sederhana untuk membuat halaman website.",
              "Menggunakan variabel dan tipe data dalam skrip PHP.",
              "Mendefinisikan dan menggunakan konstanta.",
              "Menambahkan komentar pada kode PHP.",
              "Menjelaskan mengapa file PHP dijalankan melalui server, bukan dibuka seperti file HTML biasa."
            ]
          },
          {
            "type": "callout",
            "title": "Acuan RPS",
            "text": "Tujuan utama mengikuti RPS pertemuan 3: skrip PHP, variabel, tipe data, konstanta, dan komentar."
          }
        ],
        "sourceSlides": "RPS pertemuan 3 · PDF halaman 3; PPT Pertemuan 3 · slide 1–8",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "3 · Materi Dosen",
        "title": "Mengenal PHP dan cara kerjanya",
        "type": "CONCEPT",
        "duration": "6 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT menjelaskan PHP sebagai bahasa skrip server-side. Artinya, kode PHP diproses di sisi server. Browser tidak menerima dan menjalankan kode PHP mentah seperti menjalankan JavaScript; browser menerima hasil pemrosesan yang umumnya berupa HTML."
          },
          {
            "type": "cards",
            "items": [
              {
                "icon": "01",
                "title": "HTML",
                "text": "File HTML dapat dibuka browser sebagai dokumen halaman."
              },
              {
                "icon": "02",
                "title": "PHP",
                "text": "File PHP perlu diproses oleh server yang mendukung PHP sebelum hasilnya dikirim ke browser."
              }
            ]
          },
          {
            "type": "h",
            "text": "Alur sederhana"
          },
          {
            "type": "list",
            "items": [
              "Pengguna membuka alamat halaman PHP melalui browser.",
              "Browser mengirim permintaan ke server lokal atau server web.",
              "Server menjalankan kode PHP pada file yang diminta.",
              "Hasil pemrosesan dikirim kembali sebagai respons untuk ditampilkan browser."
            ]
          },
          {
            "type": "p",
            "text": "PPT memberi contoh penggunaan localhost dan folder htdocs pada XAMPP. File contoh disimpan sebagai file berekstensi .php, lalu diakses melalui alamat localhost dan folder proyek."
          },
          {
            "type": "callout",
            "title": "Catatan sumber",
            "text": "Slide 1 menyebut sejarah PHP dan pengembangan awalnya. Informasi sejarah tersebut merupakan konteks dari materi dosen; fokus praktik modul ini adalah cara kerja PHP, variabel, tipe data, konstanta, dan komentar."
          }
        ],
        "sourceSlides": "PPT Pertemuan 3 · slide 1–3",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "3 · Materi Dosen",
        "title": "Tag PHP, HTML, dan output echo",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT menunjukkan bahwa kode PHP dapat ditulis di dalam dokumen HTML. Kode PHP diawali tag pembuka dan diakhiri tag penutup. Materi dosen menyebut tag standar sebagai bentuk yang digunakan dalam contoh."
          },
          {
            "type": "snippet",
            "language": "php",
            "code": "<?php\necho \"Ini Adalah Script PHP Pertama Saya <br>\";\necho \"Saya sedang belajar PHP\";\n?>",
            "caption": "Contoh echo dari PPT, slide 2.",
            "sourceStatus": "Materi Dosen",
            "sourceRef": "PPT Pertemuan 3 · slide 2",
            "note": "Contoh sumber dipertahankan. echo digunakan untuk mengirim teks ke output halaman.",
            "execution": "display-only",
            "runtimeRequirement": "isolated-php-runtime"
          },
          {
            "type": "p",
            "text": "Perintah <code>echo</code> digunakan untuk menampilkan teks atau nilai. Tag <code>&lt;br&gt;</code> adalah elemen HTML yang membuat baris berikutnya tampil di bawah."
          },
          {
            "type": "callout",
            "title": "Bedakan perannya",
            "text": "PHP memproses nilai di server. Tag HTML seperti <code>&lt;br&gt;</code> tetap menjadi bagian dari hasil halaman yang ditampilkan browser."
          }
        ],
        "sourceSlides": "PPT Pertemuan 3 · slide 2–3",
        "playground": "PHP Playground lokal tersedia tepat di bawah setiap cuplikan PHP. Contoh sumber tetap read-only, sedangkan salinan editor dapat diubah dan dijalankan."
      },
      {
        "component": "3 · Materi Dosen",
        "title": "Variabel dan tipe data",
        "type": "CONCEPT",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Variabel adalah nama yang digunakan untuk menyimpan nilai agar dapat dipakai kembali atau diolah. Dalam contoh PHP pada PPT, nama variabel diawali tanda dolar (<code>$</code>)."
          },
          {
            "type": "snippet",
            "language": "php",
            "code": "<?php\n$nim = \"12170829\";\n$nama = \"Bima Bintang Galaxy\";\n$kelas = \"12.1A.01\";\necho \"NIM Saya = $nim<br>\";\necho \"Nama Saya = $nama<br>\";\necho \"Kelas Saya = $kelas<br>\";\n?>",
            "caption": "Contoh variabel dan output identitas dari PPT, slide 5.",
            "sourceStatus": "Materi Dosen",
            "sourceRef": "PPT Pertemuan 3 · slide 5",
            "note": "",
            "execution": "display-only",
            "runtimeRequirement": "isolated-php-runtime"
          },
          {
            "type": "h",
            "text": "Tipe data yang ditampilkan pada PPT"
          },
          {
            "type": "list",
            "items": [
              "Integer — bilangan bulat, misalnya 134.",
              "Double — bilangan pecahan, misalnya 5.1234.",
              "String — kumpulan karakter atau teks, misalnya \"asep\".",
              "Boolean — nilai True atau False.",
              "Object — instance dari sebuah class.",
              "Array — kumpulan nilai yang disusun dalam satu variabel."
            ]
          },
          {
            "type": "callout",
            "title": "Perhatikan istilah sumber",
            "text": "Pada penjelasan variabel, PPT juga menyebut nilai NULL. Namun tabel tipe data di slide 6 hanya menampilkan enam jenis di atas. Perbedaan ini akan dijelaskan sebagai catatan pelengkap, bukan dihapus."
          }
        ],
        "sourceSlides": "PPT Pertemuan 3 · slide 4–6",
        "playground": "PHP Playground lokal tersedia tepat di bawah setiap cuplikan PHP. Contoh sumber tetap read-only, sedangkan salinan editor dapat diubah dan dijalankan."
      },
      {
        "component": "3 · Materi Dosen",
        "title": "Konstanta dan komentar",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Konstanta mirip dengan variabel karena menyimpan nilai yang dapat digunakan di bagian lain program. Perbedaannya, nilai konstanta ditetapkan saat didefinisikan dan tidak dimaksudkan untuk diubah selama program berjalan."
          },
          {
            "type": "snippet",
            "language": "php",
            "code": "<?php\ndefine(\"Judul\", \"Hitung Luas Lingkaran\");\ndefine(\"PHI\", 3.14);\necho Judul;\n?>",
            "caption": "Bentuk define() yang ditampilkan pada PPT, slide 7–8.",
            "sourceStatus": "Materi Dosen",
            "sourceRef": "PPT Pertemuan 3 · slide 7–8",
            "note": "",
            "execution": "display-only",
            "runtimeRequirement": "isolated-php-runtime"
          },
          {
            "type": "h",
            "text": "Komentar pada PHP"
          },
          {
            "type": "list",
            "items": [
              "<code>//</code> untuk komentar satu baris.",
              "<code>#</code> juga digunakan sebagai komentar satu baris pada contoh PPT.",
              "<code>/* ... */</code> untuk komentar yang dapat mencakup beberapa baris."
            ]
          },
          {
            "type": "p",
            "text": "Komentar membantu programmer memberi catatan pada kode. Isi komentar tidak diperlakukan sebagai perintah program."
          }
        ],
        "sourceSlides": "PPT Pertemuan 3 · slide 7–8",
        "playground": "PHP Playground lokal tersedia tepat di bawah setiap cuplikan PHP. Contoh sumber tetap read-only, sedangkan salinan editor dapat diubah dan dijalankan."
      },
      {
        "component": "4 · Pelengkap RPS",
        "title": "Catatan penting agar contoh PHP tidak membingungkan",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Bagian ini merupakan Pelengkap RPS dan catatan editorial atas contoh sumber. Tujuannya bukan mengganti PPT, melainkan memastikan contoh yang dipelajari dapat dipahami dan tidak menanamkan kekeliruan."
          },
          {
            "type": "h",
            "text": "1. Variabel"
          },
          {
            "type": "list",
            "items": [
              "Nama variabel diawali tanda <code>$</code>, misalnya <code>$nama</code> atau <code>$no_telp</code>.",
              "Nama variabel tidak menggunakan spasi.",
              "Nilai variabel dapat berupa teks, angka, Boolean, array, object, atau nilai kosong/null sebagaimana disebut dalam penjelasan PPT."
            ]
          },
          {
            "type": "h",
            "text": "2. Ketidaksesuaian tabel tipe data"
          },
          {
            "type": "p",
            "text": "PPT menyebut NULL dalam uraian variabel, tetapi tidak memasukkannya ke tabel enam tipe data. Simpan catatan ini saat belajar: NULL disebut dalam penjelasan sumber, sedangkan tabel sumber menampilkan enam jenis lain."
          },
          {
            "type": "h",
            "text": "3. Contoh luas lingkaran"
          },
          {
            "type": "p",
            "text": "Pada slide 8, kode menggunakan variabel <code>$r</code> tetapi deklarasinya tidak terlihat pada potongan kode. Gambar hasil menampilkan jari-jari 10 dan luas 314. Karena itu, contoh tersebut harus ditandai sebagai kode sumber yang tidak lengkap."
          },
          {
            "type": "callout",
            "title": "Aturan dokumentasi",
            "text": "Jika kode dilengkapi dengan <code>$r = 10;</code>, beri label <strong>rekonstruksi berdasarkan hasil visual PPT</strong>. Jangan menyatakan deklarasi tersebut sebagai baris yang memang tercetak pada sumber."
          }
        ],
        "sourceSlides": "PPT Pertemuan 3 · slide 6–8",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "5 · Demonstrasi",
        "title": "Demonstrasi: variabel, konstanta, komentar, dan perhitungan",
        "type": "GUIDED",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Perhatikan contoh berikut. Ini adalah versi demonstrasi yang dirapikan untuk menunjukkan hubungan variabel, konstanta, komentar, dan output. Materi dasarnya berasal dari PPT."
          },
          {
            "type": "snippet",
            "language": "php",
            "code": "<?php\n// Data sederhana\n$nama = \"Bima\";\n$jumlah = 5;\n$harga = 20000;\n\ndefine(\"PHI\", 3.14);\n$total = $jumlah * $harga;\n\n// Menampilkan hasil\necho \"Nama: \" . $nama . \"<br>\";\necho \"Jumlah beli: \" . $jumlah . \"<br>\";\necho \"Harga barang: \" . $harga . \"<br>\";\necho \"Total bayar: \" . $total . \"<br>\";\n?>",
            "caption": "Demonstrasi pembelajaran; menggabungkan pola variabel dan perhitungan pada PPT.",
            "sourceStatus": "Rekonstruksi pembelajaran",
            "sourceRef": "PPT Pertemuan 3 · slide 5–8",
            "note": "Contoh disusun ulang agar lengkap dan konsisten. Konstanta PHI diperlihatkan sebagai contoh define; tidak dipakai dalam hitung total.",
            "execution": "display-only",
            "runtimeRequirement": "isolated-php-runtime",
            "inlinePlayground": {
              "title": "Coba langsung: variabel dan perhitungan",
              "task": "Kode awal disalin dari contoh demonstrasi di atas. Ubah nama, jumlah, atau harga, lalu tekan Jalankan PHP untuk melihat perubahan hasil. Tampilan hasil menggunakan mode Web agar tag <br> tampil sebagai baris baru."
            }
          },
          {
            "type": "p",
            "text": "Jika ingin merekonstruksi contoh luas lingkaran dari slide 8, tambahkan deklarasi radius sebelum menghitung:"
          },
          {
            "type": "snippet",
            "language": "php",
            "code": "<?php\n$r = 10; // rekonstruksi dari hasil visual slide 8\ndefine(\"PHI\", 3.14);\n$luas = PHI * $r * $r;\necho \"Jari-jari: \" . $r . \"<br>\";\necho \"Luas lingkaran: \" . $luas;\n?>",
            "caption": "Rekonstruksi kode lingkaran berdasarkan output gambar PPT.",
            "sourceStatus": "Rekonstruksi berdasarkan visual",
            "sourceRef": "PPT Pertemuan 3 · slide 8",
            "note": "Baris $r = 10 tidak terlihat pada potongan sumber; ditambahkan untuk menjelaskan output 314.",
            "execution": "display-only",
            "runtimeRequirement": "isolated-php-runtime"
          }
        ],
        "sourceSlides": "PPT Pertemuan 3 · slide 5–8",
        "playground": "PHP Playground lokal tersedia tepat di bawah setiap cuplikan PHP. Contoh sumber tetap read-only, sedangkan salinan editor dapat diubah dan dijalankan."
      },
      {
        "component": "6 · Guided Practice",
        "title": "Latihan terbimbing: menghitung total pembelian",
        "type": "GUIDED",
        "duration": "8 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT memberi contoh jumlah pembelian 5 barang dengan harga satuan 20.000. Program mengalikan jumlah dengan harga untuk memperoleh total."
          },
          {
            "type": "list",
            "items": [
              "Periksa nilai variabel <code>$jumlah</code> dan <code>$harga</code>.",
              "Pastikan rumus total menggunakan perkalian.",
              "Ubah jumlah pembelian menjadi 3, lalu hitung kembali hasilnya.",
              "Ubah harga satuan menjadi 15.000 dan amati perubahan total."
            ]
          },
          {
            "type": "snippet",
            "language": "php",
            "code": "<?php\n$jumlah = 5;\n$harga = 20000;\n$total = $harga * $jumlah;\necho \"Jumlah Beli: \" . $jumlah . \"<br>\";\necho \"Harga Barang: \" . $harga . \"<br>\";\necho \"Total Bayar: \" . $total;\n?>",
            "caption": "Starter code latihan terbimbing berdasarkan contoh05.php.",
            "sourceStatus": "Starter latihan",
            "sourceRef": "PPT Pertemuan 3 · slide 6",
            "note": "Kode PHP ini ditampilkan sebagai starter; tombol Run PHP baru boleh aktif setelah runtime PHP terisolasi tersedia.",
            "execution": "display-only",
            "runtimeRequirement": "isolated-php-runtime"
          },
          {
            "type": "callout",
            "title": "Cek hasil awal",
            "text": "Dengan jumlah 5 dan harga 20.000, total yang diharapkan adalah 100.000."
          },
          {
            "type": "php-playground",
            "title": "Praktik: variabel dan perhitungan sederhana",
            "mode": "console",
            "task": "Ubah nama dan nilai kedua variabel. Jalankan kode, lalu amati bagaimana PHP menghitung rata-rata.",
            "starter": "<?php\n$nama = \"Budi\";\n$nilai1 = 80;\n$nilai2 = 90;\n\n$rataRata = ($nilai1 + $nilai2) / 2;\n\necho \"Nama: \" . $nama . PHP_EOL;\necho \"Nilai 1: \" . $nilai1 . PHP_EOL;\necho \"Nilai 2: \" . $nilai2 . PHP_EOL;\necho \"Rata-rata: \" . $rataRata . PHP_EOL;\n?>"
          }
        ],
        "sourceSlides": "PPT Pertemuan 3 · slide 6",
        "playground": "PHP Playground lokal tersedia tepat di bawah setiap cuplikan PHP. Contoh sumber tetap read-only, sedangkan salinan editor dapat diubah dan dijalankan."
      },
      {
        "component": "7 · Independent Practice",
        "title": "Tugas mandiri: halaman data mahasiswa sederhana",
        "type": "CHALLENGE",
        "duration": "12 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Buat satu file PHP yang menampilkan data mahasiswa dan satu hasil perhitungan sederhana. Kerjakan sendiri tanpa menyalin seluruh contoh demonstrasi."
          },
          {
            "type": "h",
            "text": "Ketentuan"
          },
          {
            "type": "list",
            "items": [
              "Buat variabel untuk nama, NIM, kelas, dan jumlah mata kuliah.",
              "Gunakan nilai string dan integer pada variabel yang sesuai.",
              "Buat satu konstanta untuk nama mata kuliah atau nama aplikasi.",
              "Tambahkan komentar pada bagian deklarasi data dan bagian output.",
              "Tampilkan seluruh nilai menggunakan <code>echo</code>.",
              "Tambahkan perhitungan sederhana, misalnya jumlah mata kuliah dikalikan jumlah SKS per mata kuliah."
            ]
          },
          {
            "type": "callout",
            "title": "Kriteria penyelesaian",
            "text": "File berekstensi <code>.php</code>, variabel menggunakan awalan <code>$</code>, konstanta didefinisikan, komentar terlihat pada source code, dan hasil tampil ketika diproses oleh PHP server."
          }
        ],
        "sourceSlides": "Tugas pengembangan berdasarkan RPS pertemuan 3 dan pola contoh PPT",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "8 · Knowledge Check",
        "title": "Uji pemahaman PHP dasar",
        "type": "CHECKPOINT",
        "duration": "4 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih jawaban terbaik. Perhatikan alasan setelah kamu memeriksa jawaban."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Di sisi mana kode PHP diproses menurut materi dosen?",
                "options": [
                  "Di browser pengguna",
                  "Di server",
                  "Di aplikasi pengolah gambar",
                  "Di file CSS"
                ],
                "answer": 1,
                "explanation": "PHP pada materi ini adalah server-side: kode diproses di server dan hasilnya dikirim ke browser."
              },
              {
                "question": "Simbol apa yang digunakan di awal nama variabel PHP?",
                "options": [
                  "#",
                  "@",
                  "$",
                  "&"
                ],
                "answer": 2,
                "explanation": "Contoh variabel pada PPT menggunakan tanda dolar, seperti $nama dan $kelas."
              },
              {
                "question": "Perintah PHP yang digunakan untuk menampilkan teks pada contoh PPT adalah ...",
                "options": [
                  "echo",
                  "select",
                  "input",
                  "style"
                ],
                "answer": 0,
                "explanation": "echo digunakan untuk mengirim teks atau nilai ke output halaman."
              },
              {
                "question": "Fungsi define() pada materi ini digunakan untuk ...",
                "options": [
                  "Membuat form",
                  "Mendefinisikan konstanta",
                  "Mengulang perintah",
                  "Membuat komentar"
                ],
                "answer": 1,
                "explanation": "define() digunakan pada contoh PPT untuk mendefinisikan konstanta seperti PHI."
              }
            ]
          }
        ],
        "sourceSlides": "PPT Pertemuan 3 · slide 2, 4–8; RPS pertemuan 3",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "9 · Summary & Completion",
        "title": "Ringkasan dan kriteria selesai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "PHP adalah bahasa skrip server-side pada materi ini.",
              "File PHP diproses melalui server, misalnya localhost pada lingkungan XAMPP yang dicontohkan PPT.",
              "Variabel PHP diawali tanda <code>$</code>.",
              "PPT membahas integer, double, string, Boolean, object, dan array; NULL juga disebut pada uraian variabel.",
              "Konstanta didefinisikan dengan <code>define()</code> pada contoh sumber.",
              "Komentar dapat ditulis dengan <code>//</code>, <code>#</code>, atau <code>/* ... */</code>."
            ]
          },
          {
            "type": "callout",
            "title": "Modul dinyatakan selesai jika",
            "text": "Kamu dapat menjelaskan alur PHP server-side, membuat variabel, mengenali tipe data, mendefinisikan konstanta, menambahkan komentar, dan menyelesaikan latihan perhitungan sederhana."
          },
          {
            "type": "p",
            "text": "Prasyarat berikutnya: memahami cara mengolah nilai dengan operator aritmatika dan operator lain yang diperkenalkan pada Modul 4."
          }
        ],
        "sourceSlides": "RPS pertemuan 3 · PDF halaman 3; PPT Pertemuan 3 · slide 1–8",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      }
    ]
  },
  {
    "id": 4,
    "group": "01 · Web foundations",
    "title": "Operator dalam Pemrograman Web",
    "description": "Mengolah nilai dengan operator aritmatika, perbandingan, logika, dan string dalam PHP.",
    "level": "Level 2 · PHP fundamentals",
    "rps": {
      "meeting": 4,
      "page": 4,
      "outcomes": [
        "Membuat operator aritmatika dalam website.",
        "Membedakan operator aritmatika yang digunakan dalam website."
      ]
    },
    "sourceFiles": [
      "Pertemuan 4 - Java Web.pptx"
    ],
    "steps": [
      {
        "component": "1 · Orientasi dan konteks",
        "title": "Operator: cara program mengolah nilai",
        "type": "READING",
        "duration": "3 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Pada Modul 3 kamu sudah menyimpan nilai ke dalam variabel. Sekarang nilai tersebut akan diolah. Program dapat menjumlahkan harga, menghitung jumlah barang, membandingkan nilai, atau menggabungkan teks."
          },
          {
            "type": "p",
            "text": "Simbol yang memberi tahu program operasi apa yang harus dilakukan disebut operator. Nilai yang diproses oleh operator disebut operand."
          },
          {
            "type": "callout",
            "title": "Konteks penggunaan",
            "text": "Operator membuat data yang disimpan dalam variabel dapat diolah menjadi hasil yang berguna bagi halaman atau aplikasi web."
          }
        ],
        "sourceSlides": "PPT Pertemuan 4 · slide 1; RPS pertemuan 4 · PDF halaman 4",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "2 · Learning Objectives",
        "title": "Kemampuan yang akan dicapai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Setelah menyelesaikan modul ini, kamu diharapkan mampu:"
          },
          {
            "type": "list",
            "items": [
              "Mengenali operator aritmatika yang digunakan dalam pemrograman web.",
              "Membuat operasi penjumlahan, pengurangan, perkalian, pembagian, dan sisa pembagian.",
              "Membedakan operator perbandingan dan logika yang ditampilkan pada PPT.",
              "Menggunakan operator string untuk menggabungkan teks.",
              "Menerapkan operator aritmatika dalam perhitungan sederhana."
            ]
          },
          {
            "type": "callout",
            "title": "Acuan RPS",
            "text": "RPS pertemuan 4 menekankan kemampuan membuat dan membedakan operator aritmatika yang digunakan dalam website. Operator lain tetap dipertahankan sebagai materi tambahan dari PPT."
          }
        ],
        "sourceSlides": "RPS pertemuan 4 · PDF halaman 4; PPT Pertemuan 4 · slide 1–6",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "3 · Materi Dosen",
        "title": "Operator aritmatika",
        "type": "CONCEPT",
        "duration": "6 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT memperkenalkan operator sebagai simbol untuk melakukan operasi terhadap nilai. Contoh yang ditampilkan menggunakan dua variabel angka, lalu menghitung hasil tambah, kurang, kali, dan bagi."
          },
          {
            "type": "cards",
            "items": [
              {
                "icon": "+",
                "title": "Penjumlahan",
                "text": "Menggabungkan dua nilai angka, misalnya 200 + 40."
              },
              {
                "icon": "−",
                "title": "Pengurangan",
                "text": "Menghitung selisih dua nilai, misalnya 200 − 40."
              },
              {
                "icon": "×",
                "title": "Perkalian",
                "text": "Mengalikan dua nilai, misalnya 200 × 40."
              },
              {
                "icon": "÷",
                "title": "Pembagian",
                "text": "Membagi satu nilai dengan nilai lain, misalnya 200 ÷ 40."
              },
              {
                "icon": "%",
                "title": "Modulus",
                "text": "Menghasilkan sisa pembagian, misalnya 5 % 2 menghasilkan 1."
              }
            ]
          },
          {
            "type": "p",
            "text": "Tabel PPT juga menampilkan increment (<code>++</code>) dan decrement (<code>--</code>) untuk menaikkan atau menurunkan nilai variabel satu satuan."
          }
        ],
        "sourceSlides": "PPT Pertemuan 4 · slide 1–2",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "3 · Materi Dosen",
        "title": "Operator perbandingan, logika, dan string",
        "type": "CONCEPT",
        "duration": "6 menit",
        "blocks": [
          {
            "type": "h",
            "text": "Operator perbandingan"
          },
          {
            "type": "p",
            "text": "Operator perbandingan membandingkan dua nilai dan menghasilkan nilai Boolean, yaitu benar (true) atau salah (false). PPT menampilkan <code>==</code>, <code>!=</code>, <code>&gt;</code>, <code>&gt;=</code>, <code>&lt;</code>, dan <code>&lt;=</code>."
          },
          {
            "type": "h",
            "text": "Operator logika"
          },
          {
            "type": "list",
            "items": [
              "<code>AND</code> atau <code>&amp;&amp;</code> — benar jika kedua kondisi benar.",
              "<code>OR</code> atau <code>||</code> — benar jika setidaknya satu kondisi benar.",
              "<code>XOR</code> — benar jika tepat satu kondisi benar.",
              "<code>!</code> — membalik nilai logika."
            ]
          },
          {
            "type": "h",
            "text": "Operator string"
          },
          {
            "type": "p",
            "text": "PPT menjelaskan operator string berupa tanda titik (<code>.</code>) untuk menggabungkan teks. Contohnya menggabungkan kalimat \"Aku Sedang belajar\", \"Pemrograman Web\", dan \"Menggunakan bahasa script PHP\"."
          },
          {
            "type": "callout",
            "title": "Ingat",
            "text": "Operator perbandingan dan logika membantu program mengambil keputusan. Operator string menyusun beberapa bagian teks menjadi satu output."
          }
        ],
        "sourceSlides": "PPT Pertemuan 4 · slide 3–5",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "4 · Pelengkap RPS",
        "title": "Koreksi istilah dan contoh pada sumber",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Bagian ini merupakan Pelengkap RPS sekaligus catatan editorial agar contoh dosen tidak dipahami secara keliru."
          },
          {
            "type": "h",
            "text": "Operator dan operand"
          },
          {
            "type": "p",
            "text": "Dalam istilah pemrograman, operator adalah simbol atau tanda operasi, sedangkan operand adalah nilai yang dikenai operasi. Pada paragraf PPT, kalimat terakhir tampak menuliskan istilah \"operator\" kembali untuk nilai yang dilibatkan. Istilah yang tepat untuk nilai tersebut adalah operand."
          },
          {
            "type": "h",
            "text": "Kesalahan tabel perbandingan"
          },
          {
            "type": "p",
            "text": "Tabel PPT menuliskan contoh <code>6 == 6</code> dengan hasil False. Hasil yang benar adalah True karena kedua nilai sama. Catat ini sebagai koreksi editorial, bukan sebagai isi tabel asli."
          },
          {
            "type": "h",
            "text": "Kesalahan penulisan decrement"
          },
          {
            "type": "p",
            "text": "Tabel menampilkan bentuk decrement yang tidak konsisten. Bentuk operator decrement yang dimaksud adalah <code>--</code>, misalnya <code>$x--</code>."
          },
          {
            "type": "h",
            "text": "Penggabungan string"
          },
          {
            "type": "p",
            "text": "Contoh sumber menempatkan titik sebagai karakter di dalam teks yang dicetak. Untuk benar-benar memakai operator penggabungan, titik harus berada di luar string dan menghubungkan variabel atau teks."
          }
        ],
        "sourceSlides": "PPT Pertemuan 4 · slide 1–5",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "5 · Demonstrasi",
        "title": "Demonstrasi: operasi aritmatika dan penggabungan string",
        "type": "GUIDED",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Contoh pertama mengikuti pola PPT: dua bilangan disimpan dalam variabel, kemudian hasil operasi dicetak."
          },
          {
            "type": "snippet",
            "language": "php",
            "code": "<?php\n$bil1 = 200;\n$bil2 = 40;\n\n$hasil = $bil1 + $bil2;\necho \"$bil1 + $bil2 = $hasil<br>\";\n\n$hasil = $bil1 - $bil2;\necho \"$bil1 - $bil2 = $hasil<br>\";\n\n$hasil = $bil1 / $bil2;\necho \"$bil1 / $bil2 = $hasil<br>\";\n?>",
            "caption": "Contoh aritmatika dari PPT, dirapikan untuk memperjelas urutan operasi.",
            "sourceStatus": "Materi Dosen · dirapikan",
            "sourceRef": "PPT Pertemuan 4 · slide 2",
            "note": "Kode sumber slide 2 menampilkan penjumlahan, pengurangan, dan pembagian. Operator perkalian tetap dibahas pada tabel jenis operator di slide 2, tetapi tidak tampak pada potongan kode tersebut.",
            "execution": "display-only",
            "runtimeRequirement": "isolated-php-runtime",
            "inlinePlayground": {
              "title": "Coba langsung: operator aritmatika",
              "task": "Ubah nilai bil1 dan bil2, lalu jalankan. Amati perubahan hasil penjumlahan, pengurangan, dan pembagian."
            }
          },
          {
            "type": "p",
            "text": "Tabel PPT juga mencantumkan operator perkalian. Contoh berikutnya memperlihatkan operator string secara nyata:"
          },
          {
            "type": "snippet",
            "language": "php",
            "code": "<?php\n$teks1 = \"Belajar\";\n$teks2 = \"Pemrograman Web\";\n$judul = $teks1 . \" \" . $teks2;\necho $judul;\n?>",
            "caption": "Versi demonstrasi operator concatenation titik.",
            "sourceStatus": "Pelengkap RPS / koreksi demonstrasi",
            "sourceRef": "PPT Pertemuan 4 · slide 5–6",
            "note": "Berbeda dari bentuk echo pada slide latihan yang menulis titik sebagai karakter teks; contoh ini menggunakan operator . untuk menggabungkan nilai.",
            "execution": "display-only",
            "runtimeRequirement": "isolated-php-runtime"
          }
        ],
        "sourceSlides": "PPT Pertemuan 4 · slide 2, 5–6",
        "playground": "PHP Playground lokal tersedia tepat di bawah setiap cuplikan PHP. Contoh sumber tetap read-only, sedangkan salinan editor dapat diubah dan dijalankan."
      },
      {
        "component": "6 · Guided Practice",
        "title": "Latihan terbimbing: menghitung volume kubus",
        "type": "GUIDED",
        "duration": "8 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT memberi latihan menghitung volume kubus dengan panjang sisi 15 cm. Rumus yang digunakan adalah sisi × sisi × sisi."
          },
          {
            "type": "list",
            "items": [
              "Buat variabel <code>$sisi</code> dengan nilai 15.",
              "Hitung volume menggunakan operator perkalian.",
              "Buat dua variabel teks: <code>$teks1</code> dan <code>$teks2</code>.",
              "Gabungkan kedua teks menggunakan operator titik (<code>.</code>).",
              "Tampilkan judul, panjang sisi, dan volume."
            ]
          },
          {
            "type": "snippet",
            "language": "php",
            "code": "<?php\n$sisi = 15;\n$teks1 = \"Belajar Menghitung\";\n$teks2 = \"Volume Kubus\";\n$volume = $sisi * $sisi * $sisi;\n$judul = $teks1 . \" \" . $teks2;\n\necho $judul . \"<br>\";\necho \"Panjang Sisi Kubus = \" . $sisi . \"<br>\";\necho \"Volume Kubus = \" . $volume . \" cm3\";\n?>",
            "caption": "Starter dan demonstrasi koreksi operator string pada latihan PPT.",
            "sourceStatus": "Starter latihan + koreksi berlabel",
            "sourceRef": "PPT Pertemuan 4 · slide 5–6",
            "note": "Hasil volume yang diharapkan adalah 3375 cm3. Operator string pada judul menggunakan concatenation yang benar.",
            "execution": "display-only",
            "runtimeRequirement": "isolated-php-runtime"
          },
          {
            "type": "php-playground",
            "title": "Praktik: operator aritmatika",
            "mode": "console",
            "task": "Ubah panjang sisi kubus, lalu tambahkan operasi harga × jumlah. Perhatikan perbedaan operator dan nilai yang dioperasikan.",
            "starter": "<?php\n$sisi = 5;\n$volume = $sisi * $sisi * $sisi;\n\n$harga = 12000;\n$jumlah = 3;\n$total = $harga * $jumlah;\n\necho \"Sisi kubus: \" . $sisi . PHP_EOL;\necho \"Volume kubus: \" . $volume . PHP_EOL;\necho \"Total belanja: Rp\" . $total . PHP_EOL;\n?>"
          }
        ],
        "sourceSlides": "PPT Pertemuan 4 · slide 5–6",
        "playground": "PHP Playground lokal tersedia tepat di bawah setiap cuplikan PHP. Contoh sumber tetap read-only, sedangkan salinan editor dapat diubah dan dijalankan."
      },
      {
        "component": "7 · Independent Practice",
        "title": "Tugas mandiri: kalkulator total belanja",
        "type": "CHALLENGE",
        "duration": "10 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Buat skrip PHP sederhana untuk menghitung total belanja. Gunakan variabel dan operator aritmatika yang telah dipelajari."
          },
          {
            "type": "h",
            "text": "Ketentuan"
          },
          {
            "type": "list",
            "items": [
              "Simpan nama barang dalam variabel string.",
              "Simpan harga satuan dan jumlah beli dalam variabel angka.",
              "Hitung subtotal dengan perkalian.",
              "Gunakan operator perbandingan untuk memeriksa apakah subtotal mencapai 50.000.",
              "Gunakan operator logika jika kamu menggabungkan dua syarat pemeriksaan.",
              "Gabungkan label dan nilai output menggunakan operator string titik."
            ]
          },
          {
            "type": "callout",
            "title": "Contoh data uji",
            "text": "Nama barang: Buku. Harga satuan: 12.500. Jumlah: 3. Subtotal yang diharapkan: 37.500. Pemeriksaan batas 50.000 bernilai False."
          }
        ],
        "sourceSlides": "Pengembangan latihan berdasarkan RPS operator aritmatika",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "8 · Knowledge Check",
        "title": "Uji pemahaman operator",
        "type": "CHECKPOINT",
        "duration": "4 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih jawaban terbaik."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Operator yang digunakan untuk menghitung sisa pembagian adalah ...",
                "options": [
                  "/",
                  "%",
                  "*",
                  "+"
                ],
                "answer": 1,
                "explanation": "Modulus (%) menghasilkan sisa pembagian. Contoh 5 % 2 menghasilkan 1."
              },
              {
                "question": "Hasil dari ekspresi 6 == 6 adalah ...",
                "options": [
                  "False",
                  "True",
                  "Null",
                  "Tidak dapat dibandingkan"
                ],
                "answer": 1,
                "explanation": "Kedua nilai sama, sehingga hasil perbandingannya True. Tabel PPT yang menulis False merupakan kesalahan sumber."
              },
              {
                "question": "Operator string PHP yang ditunjukkan pada PPT adalah ...",
                "options": [
                  "+",
                  "&",
                  " . ",
                  "*"
                ],
                "answer": 2,
                "explanation": "Titik (.) digunakan untuk menggabungkan teks dalam PHP."
              },
              {
                "question": "Operator && mewakili operasi logika ...",
                "options": [
                  "OR",
                  "AND",
                  "XOR",
                  "NOT"
                ],
                "answer": 1,
                "explanation": "&& adalah bentuk operator AND: kedua kondisi harus benar agar hasilnya benar."
              }
            ]
          }
        ],
        "sourceSlides": "PPT Pertemuan 4 · slide 2–6",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "9 · Summary & Completion",
        "title": "Ringkasan dan kriteria selesai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Operator adalah simbol operasi; operand adalah nilai yang diproses.",
              "Operator aritmatika meliputi tambah, kurang, kali, bagi, modulus, increment, dan decrement.",
              "Operator perbandingan menghasilkan Boolean true atau false.",
              "Operator logika menggabungkan atau membalik kondisi.",
              "Operator string titik (<code>.</code>) menggabungkan teks.",
              "Contoh operator harus diperiksa hasilnya; tabel sumber dapat mengandung kesalahan."
            ]
          },
          {
            "type": "callout",
            "title": "Modul dinyatakan selesai jika",
            "text": "Kamu dapat memilih operator yang tepat, menghitung volume kubus, memeriksa kondisi sederhana, dan menggabungkan teks dengan operator string."
          },
          {
            "type": "p",
            "text": "Prasyarat berikutnya: menggunakan nilai dari form dan memahami bagaimana data dikirim ke server pada Modul 5."
          }
        ],
        "sourceSlides": "RPS pertemuan 4 · PDF halaman 4; PPT Pertemuan 4 · slide 1–6",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      }
    ]
  },
  {
    "id": 5,
    "group": "01 · Web foundations",
    "title": "Form dan HTTP Server",
    "description": "Membuat form HTML, mengirim data menggunakan GET dan POST, serta memproses input pada sisi server dengan PHP.",
    "level": "Level 2 · Form processing",
    "rps": {
      "meeting": 5,
      "page": "4–5",
      "outcomes": [
        "Membedakan form dan penggunaan HTTP server dalam membuat website.",
        "Mempraktikkan penggunaan HTTP Server dengan metode GET dan POST."
      ]
    },
    "sourceFiles": [
      "Pertemuan 5 - Java Web.pptx · slide 1–9"
    ],
    "steps": [
      {
        "component": "1 · Orientasi dan konteks",
        "title": "Form: pintu masuk data dari pengguna",
        "type": "READING",
        "duration": "3 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Sebuah website tidak hanya menampilkan informasi. Pengguna juga dapat mengirim nama, alamat, pilihan, atau data lain melalui sebuah form."
          },
          {
            "type": "p",
            "text": "Form HTML menyediakan tempat untuk memasukkan data. Server kemudian dapat menerima dan memproses data tersebut. Modul ini mempertemukan HTML yang sudah dipelajari dengan pemrosesan PHP di sisi server."
          },
          {
            "type": "callout",
            "title": "Contoh dekat",
            "text": "Form pendaftaran, form login, form pemesanan, dan form unggah file merupakan contoh penggunaan form yang disebut dalam materi dosen."
          }
        ],
        "sourceSlides": "PPT Pertemuan 5 · slide 1–2; RPS pertemuan 5 · PDF halaman 4–5",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "2 · Learning Objectives",
        "title": "Kemampuan yang akan dicapai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Setelah menyelesaikan modul ini, kamu diharapkan mampu:"
          },
          {
            "type": "list",
            "items": [
              "Membedakan form HTML dan penggunaan HTTP server dalam pembuatan website.",
              "Menggunakan atribut action dan method pada form.",
              "Mempraktikkan pengiriman data menggunakan metode GET.",
              "Mempraktikkan pengiriman data menggunakan metode POST.",
              "Mengolah input dari form dengan PHP dan menampilkan hasilnya."
            ]
          },
          {
            "type": "callout",
            "title": "Acuan RPS",
            "text": "RPS pertemuan 5 secara eksplisit meminta praktik penggunaan HTTP Server dengan metode GET dan POST."
          }
        ],
        "sourceSlides": "RPS pertemuan 5 · PDF halaman 4–5; PPT Pertemuan 5 · slide 1–9",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "3 · Materi Dosen",
        "title": "Komponen form HTML",
        "type": "CONCEPT",
        "duration": "6 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT menjelaskan bahwa form digunakan ketika browser perlu mengirim data ke server. Form ditulis dengan tag <code>&lt;form&gt;</code> dan ditutup dengan <code>&lt;/form&gt;</code>."
          },
          {
            "type": "h",
            "text": "Atribut utama"
          },
          {
            "type": "list",
            "items": [
              "<code>action</code> menunjukkan halaman atau tujuan yang akan menerima data form.",
              "<code>method</code> menentukan metode pengiriman data, pada materi ini GET atau POST."
            ]
          },
          {
            "type": "h",
            "text": "Komponen input pada contoh PPT"
          },
          {
            "type": "list",
            "items": [
              "<code>input type=\"text\"</code> untuk memasukkan teks.",
              "<code>textarea</code> untuk memasukkan teks yang lebih panjang seperti alamat.",
              "<code>input type=\"radio\"</code> untuk memilih satu opsi dalam kelompok.",
              "<code>select</code> dan <code>option</code> untuk memilih dari daftar.",
              "<code>input type=\"checkbox\"</code> untuk pilihan yang dapat dicentang.",
              "<code>submit</code> untuk mengirim form dan <code>reset</code> untuk mengosongkan isian."
            ]
          },
          {
            "type": "callout",
            "title": "Perhatikan atribut name",
            "text": "Nama pada atribut <code>name</code> menjadi kunci yang digunakan PHP untuk mengambil nilai yang dikirim dari form."
          }
        ],
        "sourceSlides": "PPT Pertemuan 5 · slide 1–2 dan slide 7–9",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "3 · Materi Dosen",
        "title": "Pengiriman data dengan GET dan POST",
        "type": "CONCEPT",
        "duration": "6 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT menunjukkan dua metode pengiriman data dari form."
          },
          {
            "type": "cards",
            "items": [
              {
                "icon": "GET",
                "title": "Metode GET",
                "text": "Data dikirim sebagai parameter pada URL. Materi dosen memperlihatkan nilai nama muncul pada alamat halaman proses."
              },
              {
                "icon": "POST",
                "title": "Metode POST",
                "text": "Data dikirim melalui bagian body dari request. Nilainya tidak ditampilkan sebagai parameter URL seperti GET."
              }
            ]
          },
          {
            "type": "p",
            "text": "Pada contoh GET, form mengarah ke file <code>metodegetproses.php</code> dan menggunakan <code>method=\"get\"</code>. File proses mengambil nilai melalui <code>$_GET[\"nama\"]</code>. Contoh POST menggunakan pola serupa dengan <code>method=\"post\"</code> dan <code>$_POST[\"nama\"]</code>."
          },
          {
            "type": "h",
            "text": "Form dalam satu file"
          },
          {
            "type": "p",
            "text": "PPT juga memperlihatkan form yang mengirim data ke halaman itu sendiri melalui <code>$_SERVER['PHP_SELF']</code>. Fungsi <code>empty()</code> digunakan untuk memeriksa apakah nilai yang dicari kosong sebelum ditampilkan."
          }
        ],
        "sourceSlides": "PPT Pertemuan 5 · slide 2–5",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "4 · Pelengkap RPS",
        "title": "Alur request–response dan catatan keamanan input",
        "type": "CONCEPT",
        "duration": "6 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Bagian ini adalah Pelengkap RPS untuk memperjelas alur yang diminta RPS, bukan tambahan yang diklaim berasal dari PPT."
          },
          {
            "type": "h",
            "text": "Alur pengiriman form"
          },
          {
            "type": "list",
            "items": [
              "Pengguna mengisi komponen form di browser.",
              "Browser mengirim request ke alamat pada atribut action.",
              "Method GET atau POST menentukan cara data disertakan dalam request.",
              "Server menerima request dan menjalankan skrip PHP.",
              "PHP membaca nilai melalui superglobal yang sesuai, misalnya $_GET atau $_POST.",
              "Server mengirim hasil pemrosesan sebagai response yang kemudian ditampilkan browser."
            ]
          },
          {
            "type": "h",
            "text": "Koreksi penjelasan POST"
          },
          {
            "type": "p",
            "text": "Pada slide 4, PPT menyebut data POST akan ditampilkan di URL. Pernyataan tersebut tidak tepat. GET menampilkan parameter pada URL, sedangkan POST mengirim data melalui request body."
          },
          {
            "type": "h",
            "text": "Penanganan input"
          },
          {
            "type": "list",
            "items": [
              "Periksa apakah field memang dikirim sebelum membacanya, misalnya menggunakan <code>isset()</code> atau operator null coalescing.",
              "Validasi nilai sesuai kebutuhan, misalnya memastikan jumlah tiket berupa angka positif.",
              "Ketika menampilkan input pengguna kembali ke HTML, gunakan escaping seperti <code>htmlspecialchars()</code> agar karakter khusus tidak ditafsirkan sebagai markup."
            ]
          },
          {
            "type": "callout",
            "title": "Batas pembahasan",
            "text": "Pelengkap ini tidak mengubah contoh sumber. Ini adalah penguatan konsep agar praktik form tidak hanya berhasil, tetapi juga menangani input dengan lebih hati-hati."
          }
        ],
        "sourceSlides": "PPT Pertemuan 5 · slide 2–5; RPS pertemuan 5 · PDF halaman 4–5",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "5 · Demonstrasi",
        "title": "Demonstrasi: form GET, form POST, dan halaman proses",
        "type": "GUIDED",
        "duration": "8 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Contoh berikut memperlihatkan perbedaan atribut method dan cara PHP membaca nilai. File form dan file proses dibuat terpisah, mengikuti struktur contoh dosen."
          },
          {
            "type": "h",
            "text": "A. Form GET — metodeget.php"
          },
          {
            "type": "snippet",
            "language": "html",
            "code": "<form action=\"metodegetproses.php\" method=\"get\">\n  Masukkan nama:\n  <input type=\"text\" name=\"nama\">\n  <input type=\"submit\" value=\"Proses\">\n</form>",
            "caption": "Pola form GET dari PPT.",
            "sourceStatus": "Materi Dosen",
            "sourceRef": "PPT Pertemuan 5 · slide 2",
            "note": "",
            "execution": "display-only",
            "runtimeRequirement": "browser-html-preview"
          },
          {
            "type": "h",
            "text": "B. Halaman proses GET — metodegetproses.php"
          },
          {
            "type": "snippet",
            "language": "php",
            "code": "<?php\n$nama = $_GET[\"nama\"] ?? \"\";\necho \"Data nama yang diinputkan adalah: \" . htmlspecialchars($nama, ENT_QUOTES, \"UTF-8\");\n?>",
            "caption": "Versi demonstrasi proses GET dengan pemeriksaan nilai dan escaping.",
            "sourceStatus": "Pelengkap RPS / demonstrasi aman",
            "sourceRef": "PPT Pertemuan 5 · slide 2; dilengkapi untuk demonstrasi",
            "note": "",
            "execution": "display-only",
            "runtimeRequirement": "isolated-php-runtime"
          },
          {
            "type": "h",
            "text": "C. Form POST"
          },
          {
            "type": "snippet",
            "language": "html",
            "code": "<form action=\"metodepostproses.php\" method=\"post\">\n  Masukkan nama:\n  <input type=\"text\" name=\"nama\">\n  <input type=\"submit\" value=\"Proses\">\n</form>",
            "caption": "Pola form POST dari PPT.",
            "sourceStatus": "Materi Dosen",
            "sourceRef": "PPT Pertemuan 5 · slide 3",
            "note": "",
            "execution": "display-only",
            "runtimeRequirement": "browser-html-preview"
          },
          {
            "type": "h",
            "text": "D. Halaman proses POST"
          },
          {
            "type": "snippet",
            "language": "php",
            "code": "<?php\n$nama = $_POST[\"nama\"] ?? \"\";\necho \"Data nama yang diinputkan adalah: \" . htmlspecialchars($nama, ENT_QUOTES, \"UTF-8\");\n?>",
            "caption": "Versi demonstrasi proses POST dengan pemeriksaan nilai dan escaping.",
            "sourceStatus": "Pelengkap RPS / demonstrasi aman",
            "sourceRef": "PPT Pertemuan 5 · slide 3–4",
            "note": "",
            "execution": "display-only",
            "runtimeRequirement": "isolated-php-runtime"
          },
          {
            "type": "php-playground",
            "title": "Praktik Web: memproses data GET dan POST",
            "mode": "web",
            "method": "GET",
            "task": "Isi nama dan NIM pada panel request. Pilih GET atau POST, lalu jalankan. Skrip membaca data dari superglobal yang sesuai dan menampilkan hasilnya.",
            "requestFields": [
              {
                "name": "nama",
                "label": "Nama mahasiswa",
                "value": "Budi"
              },
              {
                "name": "nim",
                "label": "NIM",
                "value": "2026001"
              }
            ],
            "starter": "<?php\n$metode = $_SERVER[\"REQUEST_METHOD\"];\n$data = ($metode === \"POST\") ? $_POST : $_GET;\n\n$nama = trim((string)($data[\"nama\"] ?? \"\"));\n$nim = trim((string)($data[\"nim\"] ?? \"\"));\n\necho \"<h2>Hasil pemrosesan form</h2>\";\necho \"<p>Metode: \" . htmlspecialchars($metode, ENT_QUOTES, \"UTF-8\") . \"</p>\";\n\nif ($nama === \"\" || $nim === \"\") {\n    echo \"<p>Lengkapi nama dan NIM pada panel request.</p>\";\n} else {\n    echo \"<p>Nama: \" . htmlspecialchars($nama, ENT_QUOTES, \"UTF-8\") . \"</p>\";\n    echo \"<p>NIM: \" . htmlspecialchars($nim, ENT_QUOTES, \"UTF-8\") . \"</p>\";\n}\n?>"
          }
        ],
        "sourceSlides": "PPT Pertemuan 5 · slide 2–4",
        "playground": "PHP Playground lokal tersedia tepat di bawah setiap cuplikan PHP; editor HTML dan pratinjau browser tersedia tepat di bawah cuplikan HTML. Contoh sumber tetap read-only, sedangkan salinan editor dapat diubah dan dijalankan."
      },
      {
        "component": "6 · Guided Practice",
        "title": "Latihan terbimbing: form data mahasiswa",
        "type": "GUIDED",
        "duration": "10 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT menyediakan latihan form data mahasiswa yang mengumpulkan nama, alamat, jenis kelamin, pekerjaan, dan hobi. Data dikirim ke file <code>tampilmahasiswa.php</code> menggunakan POST, lalu ditampilkan dalam tabel."
          },
          {
            "type": "h",
            "text": "Langkah kerja"
          },
          {
            "type": "list",
            "items": [
              "Buat file <code>forminputmahasiswa.php</code>.",
              "Tambahkan input nama dan alamat.",
              "Tambahkan pilihan radio untuk jenis kelamin.",
              "Tambahkan select untuk pekerjaan.",
              "Tambahkan checkbox untuk beberapa hobi.",
              "Atur form menggunakan method POST dan action ke file proses.",
              "Buat file proses yang membaca nilai dari <code>$_POST</code> dan menampilkan ringkasan."
            ]
          },
          {
            "type": "callout",
            "title": "Catatan sumber",
            "text": "Kode jawaban PPT membaca beberapa checkbox secara langsung. Dalam praktik, periksa apakah checkbox dicentang sebelum menggunakan nilainya, karena field yang tidak dipilih dapat tidak terkirim."
          }
        ],
        "sourceSlides": "PPT Pertemuan 5 · slide 6–9",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "7 · Independent Practice",
        "title": "Tugas mandiri: form pendaftaran peserta",
        "type": "CHALLENGE",
        "duration": "12 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Buat form pendaftaran peserta kegiatan sederhana. Kamu boleh menentukan nama kegiatan, tetapi harus menerapkan konsep form dan pengiriman data yang telah dipelajari."
          },
          {
            "type": "h",
            "text": "Ketentuan"
          },
          {
            "type": "list",
            "items": [
              "Input nama peserta dan nomor telepon.",
              "Input alamat menggunakan textarea.",
              "Pilihan kategori peserta menggunakan select.",
              "Pilihan sesi menggunakan radio.",
              "Pilihan minat tambahan menggunakan checkbox.",
              "Kirim data menggunakan POST ke halaman proses.",
              "Tampilkan kembali data yang diterima dalam bentuk ringkasan.",
              "Sediakan tautan atau tombol untuk kembali ke form."
            ]
          },
          {
            "type": "callout",
            "title": "Kriteria selesai",
            "text": "Semua komponen dapat diisi, data sampai ke halaman proses, nilai yang tidak dikirim ditangani dengan aman, dan hasil tampil sebagai ringkasan. Tidak perlu menyimpan data ke database pada latihan ini."
          }
        ],
        "sourceSlides": "Pengembangan latihan berdasarkan RPS pertemuan 5 dan pola form mahasiswa PPT",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "8 · Knowledge Check",
        "title": "Uji pemahaman form dan HTTP",
        "type": "CHECKPOINT",
        "duration": "4 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih jawaban terbaik."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Atribut form yang menentukan halaman penerima data adalah ...",
                "options": [
                  "method",
                  "action",
                  "name",
                  "value"
                ],
                "answer": 1,
                "explanation": "action menunjukkan tujuan atau halaman yang menerima data form."
              },
              {
                "question": "Pada metode GET, parameter form umumnya dapat terlihat pada ...",
                "options": [
                  "URL",
                  "CSS",
                  "Nama file gambar",
                  "Komentar HTML"
                ],
                "answer": 0,
                "explanation": "GET mengirim parameter sebagai bagian dari URL."
              },
              {
                "question": "Pada metode POST, data form dikirim melalui ...",
                "options": [
                  "Warna halaman",
                  "Request body",
                  "Nama ekstensi file",
                  "Tag title"
                ],
                "answer": 1,
                "explanation": "POST membawa data melalui request body, bukan sebagai parameter URL seperti GET."
              },
              {
                "question": "Superglobal PHP yang digunakan untuk membaca data form dengan method POST adalah ...",
                "options": [
                  "$_GET",
                  "$_POST",
                  "$_HTML",
                  "$_FORM"
                ],
                "answer": 1,
                "explanation": "$_POST digunakan untuk membaca data yang dikirim melalui metode POST."
              }
            ]
          }
        ],
        "sourceSlides": "PPT Pertemuan 5 · slide 2–5; RPS pertemuan 5",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "9 · Summary & Completion",
        "title": "Ringkasan dan kriteria selesai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Form HTML mengumpulkan data yang dimasukkan pengguna.",
              "action menentukan tujuan pemrosesan; method menentukan metode pengiriman.",
              "GET mengirim parameter melalui URL.",
              "POST mengirim data melalui request body.",
              "PHP membaca nilai GET dengan <code>$_GET</code> dan POST dengan <code>$_POST</code>.",
              "<code>empty()</code> dapat membantu memeriksa apakah nilai kosong; validasi dan escaping merupakan pelengkap penting."
            ]
          },
          {
            "type": "callout",
            "title": "Modul dinyatakan selesai jika",
            "text": "Kamu dapat membuat form dengan beberapa jenis input, membedakan GET dan POST, memproses nilai menggunakan PHP, dan menampilkan ringkasan data."
          },
          {
            "type": "p",
            "text": "Prasyarat berikutnya: menggunakan percabangan untuk membuat keputusan berdasarkan nilai yang diterima dari pengguna."
          }
        ],
        "sourceSlides": "RPS pertemuan 5 · PDF halaman 4–5; PPT Pertemuan 5 · slide 1–9",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      }
    ]
  },
  {
    "id": 6,
    "group": "02 · Programming logic",
    "title": "Percabangan",
    "description": "Mengatur alur program dengan if, if-else, elseif, dan switch. Materi mempertahankan contoh PHP dan JavaScript dari dua PPT secara terpisah.",
    "level": "Level 2 · Programming logic",
    "rps": {
      "meeting": 6,
      "page": 5,
      "outcomes": [
        "Mengimplementasikan percabangan if tunggal, if-else, if majemuk, dan switch dalam website."
      ]
    },
    "sourceFiles": [
      "Pertemuan 5 - Java Web.pptx · slide 10–16",
      "Pertemuan 6 - Java Web.pptx · slide 1–10"
    ],
    "steps": [
      {
        "component": "1 · Orientasi dan konteks",
        "title": "Percabangan: program harus bisa memilih",
        "type": "READING",
        "duration": "3 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Program tidak selalu menjalankan semua instruksi secara lurus. Kadang program perlu memilih tindakan berdasarkan kondisi: apakah nilai memenuhi batas, apakah pengguna anggota, atau nomor yang dimasukkan termasuk rentang tertentu."
          },
          {
            "type": "p",
            "text": "Modul ini membahas percabangan pada dua bahasa yang muncul dalam sumber: PHP dan JavaScript. Keduanya menggunakan konsep kondisi, tetapi sintaks dan lingkungan eksekusinya berbeda."
          },
          {
            "type": "callout",
            "title": "Dua sumber, dua bahasa",
            "text": "PPT Pertemuan 5 slide 10–16 membahas percabangan PHP. PPT Pertemuan 6 slide 1–10 membahas percabangan JavaScript. Keduanya dipertahankan dan tidak dicampur."
          }
        ],
        "sourceSlides": "PPT Pertemuan 5 · slide 10–16; Pertemuan 6 · slide 1–10; RPS pertemuan 6 · PDF halaman 5",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "2 · Learning Objectives",
        "title": "Kemampuan yang akan dicapai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Setelah menyelesaikan modul ini, kamu diharapkan mampu:"
          },
          {
            "type": "list",
            "items": [
              "Mengimplementasikan percabangan if tunggal.",
              "Menggunakan if-else untuk dua kemungkinan hasil.",
              "Menggunakan percabangan majemuk dengan elseif/else if.",
              "Menggunakan switch untuk memilih berdasarkan nilai ekspresi.",
              "Mengidentifikasi kondisi benar dan salah.",
              "Menerapkan percabangan pada contoh kasus yang diberikan dalam PHP dan JavaScript."
            ]
          },
          {
            "type": "callout",
            "title": "Acuan RPS",
            "text": "RPS pertemuan 6 secara eksplisit meminta if tunggal, if-else, if majemuk, dan switch."
          }
        ],
        "sourceSlides": "RPS pertemuan 6 · PDF halaman 5",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "3 · Materi Dosen",
        "title": "Percabangan PHP: if, if-else, elseif, dan switch",
        "type": "CONCEPT",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT Pertemuan 5 menjelaskan percabangan PHP melalui kondisi yang bernilai TRUE atau FALSE."
          },
          {
            "type": "h",
            "text": "If tunggal"
          },
          {
            "type": "snippet",
            "language": "php",
            "code": "<?php\n$nilai = 75;\nif ($nilai >= 60) {\n    echo \"Anda lulus\";\n}\n?>",
            "caption": "Bentuk if tunggal; contoh ringkas untuk menjelaskan pola kondisi.",
            "sourceStatus": "Demonstrasi ringkas dari konsep sumber",
            "sourceRef": "PPT Pertemuan 5 · slide 10–11",
            "note": "",
            "execution": "display-only",
            "runtimeRequirement": "isolated-php-runtime"
          },
          {
            "type": "p",
            "text": "Blok di dalam if dijalankan ketika kondisi bernilai benar. Jika kondisi salah, blok if tunggal dilewati."
          },
          {
            "type": "h",
            "text": "If-else"
          },
          {
            "type": "snippet",
            "language": "php",
            "code": "<?php\n$nilai = 40;\nif ($nilai >= 60) {\n    echo \"Selamat, Anda Lulus\";\n} else {\n    echo \"Anda Tidak Lulus\";\n}\n?>",
            "caption": "Pola if-else pada contoh PPT.",
            "sourceStatus": "Materi Dosen · dirapikan",
            "sourceRef": "PPT Pertemuan 5 · slide 11–12",
            "note": "",
            "execution": "display-only",
            "runtimeRequirement": "isolated-php-runtime"
          },
          {
            "type": "h",
            "text": "If majemuk / elseif"
          },
          {
            "type": "p",
            "text": "Elseif digunakan ketika program perlu memeriksa beberapa kondisi secara berurutan. PPT memberikan contoh konversi nilai menjadi grade A sampai E berdasarkan rentang nilai."
          },
          {
            "type": "h",
            "text": "Switch"
          },
          {
            "type": "p",
            "text": "Switch digunakan untuk memilih tindakan berdasarkan nilai ekspresi yang cocok dengan salah satu case. PPT memberikan contoh mengubah angka 0–9 menjadi kata terbilang. Perintah <code>break</code> mengakhiri case yang cocok agar eksekusi tidak berlanjut ke case berikutnya."
          }
        ],
        "sourceSlides": "PPT Pertemuan 5 · slide 10–14",
        "playground": "PHP Playground lokal tersedia tepat di bawah setiap cuplikan PHP. Contoh sumber tetap read-only, sedangkan salinan editor dapat diubah dan dijalankan."
      },
      {
        "component": "3 · Materi Dosen",
        "title": "Percabangan JavaScript: if-else dan switch",
        "type": "CONCEPT",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT Pertemuan 6 membahas percabangan JavaScript. Contoh pertama meminta pengguna memasukkan bilangan, lalu program menentukan apakah bilangan positif, negatif, atau nol."
          },
          {
            "type": "h",
            "text": "If-else dan kondisi bertingkat"
          },
          {
            "type": "p",
            "text": "Contoh menggunakan <code>parseFloat()</code> untuk mengubah input menjadi angka dan <code>isNaN()</code> untuk memeriksa apakah hasil konversi bukan angka. Setelah itu program menggunakan if, else if, dan else untuk menentukan hasil."
          },
          {
            "type": "h",
            "text": "Studi kasus Travel Bintang Abadi"
          },
          {
            "type": "list",
            "items": [
              "Tujuan Jakarta: harga tiket 100.000.",
              "Tujuan Cirebon: harga tiket 150.000.",
              "Tujuan Tasikmalaya: harga tiket 200.000.",
              "Member mendapat diskon 10% dari subtotal.",
              "Subtotal dihitung dari harga tiket dikalikan jumlah tiket."
            ]
          },
          {
            "type": "h",
            "text": "Switch"
          },
          {
            "type": "p",
            "text": "PPT juga menggunakan switch untuk mengubah nomor bulan 1 sampai 12 menjadi nama bulan. Bagian default menangani angka yang tidak sesuai dengan pilihan case."
          },
          {
            "type": "callout",
            "title": "Perbedaan bahasa",
            "text": "Materi ini tetap menggunakan JavaScript. Jangan menyalin sintaks PHP seperti <code>$nama</code> atau <code>echo</code> ke dalam kode JavaScript."
          }
        ],
        "sourceSlides": "PPT Pertemuan 6 · slide 1–10",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "4 · Pelengkap RPS",
        "title": "Memahami kondisi dan menghindari cabang yang salah",
        "type": "CONCEPT",
        "duration": "6 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Bagian ini melengkapi RPS dengan cara membaca kondisi dan memeriksa kemungkinan input yang tidak sesuai."
          },
          {
            "type": "h",
            "text": "Nilai Boolean"
          },
          {
            "type": "p",
            "text": "Kondisi yang diperiksa oleh if menghasilkan nilai benar atau salah. Operator perbandingan seperti <code>&gt;=</code>, <code>&lt;</code>, dan <code>==</code> sering digunakan untuk membentuk kondisi."
          },
          {
            "type": "h",
            "text": "Urutan pemeriksaan"
          },
          {
            "type": "list",
            "items": [
              "Letakkan kondisi yang paling spesifik atau batas yang tepat agar rentang tidak saling menimpa.",
              "Pastikan semua rentang nilai memiliki batas bawah dan batas atas yang jelas.",
              "Gunakan else atau default untuk menangani kondisi yang tidak cocok, tetapi jangan menganggap semua input tak dikenal sebagai nilai yang valid."
            ]
          },
          {
            "type": "h",
            "text": "Catatan pada contoh travel"
          },
          {
            "type": "p",
            "text": "Pada kode sumber JavaScript, cabang else terakhir memberi harga 200.000 untuk semua tujuan yang bukan Jakarta atau Cirebon. Karena Tasikmalaya adalah tujuan ketiga yang dimaksud, kode sumber bekerja untuk pilihan yang disediakan, tetapi input lain juga akan dianggap Tasikmalaya. Pada demonstrasi, kita menambahkan pemeriksaan tujuan agar input yang tidak dikenal ditolak."
          },
          {
            "type": "h",
            "text": "Catatan rentang nilai PHP"
          },
          {
            "type": "p",
            "text": "Contoh grade pada PPT menggunakan batas seperti <code>&gt; 80</code> sampai <code>&lt;= 100</code> untuk A. Perhatikan batas tersebut ketika menguji nilai tepat 80, 68, 55, atau 38."
          }
        ],
        "sourceSlides": "PPT Pertemuan 5 · slide 13–16; Pertemuan 6 · slide 3–5",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "5 · Demonstrasi",
        "title": "Demonstrasi: PHP beasiswa dan JavaScript tiket",
        "type": "GUIDED",
        "duration": "9 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Demonstrasi dibagi menjadi dua bagian. Kode PHP dan JavaScript berada pada contoh yang terpisah karena keduanya dijalankan di lingkungan yang berbeda."
          },
          {
            "type": "h",
            "text": "A. PHP — keputusan beasiswa"
          },
          {
            "type": "snippet",
            "language": "php",
            "code": "<?php\n$ipk = 3.50;\n\nif ($ipk >= 3.0) {\n    $ket = \"Mendapat beasiswa sebesar Rp1.000.000\";\n} else {\n    $ket = \"Tidak dapat beasiswa\";\n}\n\necho \"IPK: \" . $ipk . \"<br>\";\necho $ket;\n?>",
            "caption": "Contoh ringkas if-else dari latihan beasiswa PPT.",
            "sourceStatus": "Demonstrasi ringkas",
            "sourceRef": "PPT Pertemuan 5 · slide 15–16",
            "note": "Sumber menyediakan rancangan form dan output beasiswa; snippet ini merangkum logika if-else agar fokus pada percabangan.",
            "execution": "display-only",
            "runtimeRequirement": "isolated-php-runtime"
          },
          {
            "type": "php-playground",
            "title": "Praktik PHP: percabangan beasiswa",
            "mode": "console",
            "task": "Ubah nilai IPK untuk mencoba kedua cabang. Setelah itu, tambahkan kondisi lain sesuai kebutuhan.",
            "starter": "<?php\n$ipk = 3.50;\n\nif ($ipk >= 3.0) {\n    $keterangan = \"Mendapat beasiswa\";\n} else {\n    $keterangan = \"Belum memenuhi syarat beasiswa\";\n}\n\necho \"IPK: \" . $ipk . PHP_EOL;\necho \"Keterangan: \" . $keterangan . PHP_EOL;\n?>"
          },
          {
            "type": "h",
            "text": "B. JavaScript — kalkulasi tiket"
          },
          {
            "type": "p",
            "text": "Contoh berikut dapat dijalankan di browser sandbox. Alur utamanya mengikuti studi kasus travel pada PPT: memilih harga berdasarkan tujuan, menghitung subtotal, memberi diskon 10% untuk member, lalu menghitung total."
          },
          {
            "type": "code",
            "task": "Uji tiga tujuan, ubah jumlah tiket, lalu centang Member untuk melihat diskon 10%. Kode juga memeriksa input kosong dan tujuan yang tidak dikenal.",
            "starter": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Travel Bintang Abadi</title>\n</head>\n<body>\n  <h2>Travel Bintang Abadi</h2>\n  <label>Nama:\n    <input id=\"nama\" type=\"text\">\n  </label><br><br>\n  <label>Tujuan:\n    <select id=\"tujuan\">\n      <option value=\"\">Pilih tujuan</option>\n      <option value=\"Jakarta\">Jakarta</option>\n      <option value=\"Cirebon\">Cirebon</option>\n      <option value=\"Tasikmalaya\">Tasikmalaya</option>\n    </select>\n  </label><br><br>\n  <label>Jumlah tiket:\n    <input id=\"jumlah\" type=\"number\" min=\"1\" value=\"1\">\n  </label><br><br>\n  <label><input id=\"member\" type=\"checkbox\"> Member</label><br><br>\n  <button type=\"button\" onclick=\"hitungTotal()\">Hitung</button>\n  <button type=\"button\" onclick=\"resetForm()\">Ulang</button>\n  <p id=\"hasil\" aria-live=\"polite\" style=\"white-space: pre-line;\">Hasil perhitungan akan tampil di sini.</p>\n\n  <script>\n    function hitungTotal() {\n      const nama = document.getElementById(\"nama\").value.trim();\n      const tujuan = document.getElementById(\"tujuan\").value;\n      const jumlah = parseFloat(document.getElementById(\"jumlah\").value);\n      const member = document.getElementById(\"member\").checked;\n      let harga = 0;\n\n      if (!nama || !tujuan || isNaN(jumlah) || !Number.isInteger(jumlah) || jumlah <= 0) {\n        document.getElementById(\"hasil\").textContent =\n          \"Lengkapi nama, tujuan, dan jumlah tiket yang valid.\";\n        return;\n      }\n\n      if (tujuan === \"Jakarta\") {\n        harga = 100000;\n      } else if (tujuan === \"Cirebon\") {\n        harga = 150000;\n      } else if (tujuan === \"Tasikmalaya\") {\n        harga = 200000;\n      } else {\n        document.getElementById(\"hasil\").textContent = \"Tujuan tidak dikenal.\";\n        return;\n      }\n\n      const subtotal = harga * jumlah;\n      const diskon = member ? subtotal * 0.10 : 0;\n      const total = subtotal - diskon;\n\n      document.getElementById(\"hasil\").textContent =\n        \"Nama: \" + nama + \"\\n\" +\n        \"Harga tiket: Rp \" + harga.toLocaleString(\"id-ID\") + \"\\n\" +\n        \"Subtotal: Rp \" + subtotal.toLocaleString(\"id-ID\") + \"\\n\" +\n        \"Diskon: Rp \" + diskon.toLocaleString(\"id-ID\") + \"\\n\" +\n        \"Total bayar: Rp \" + total.toLocaleString(\"id-ID\");\n    }\n\n    function resetForm() {\n      document.getElementById(\"nama\").value = \"\";\n      document.getElementById(\"tujuan\").value = \"\";\n      document.getElementById(\"jumlah\").value = \"1\";\n      document.getElementById(\"member\").checked = false;\n      document.getElementById(\"hasil\").textContent =\n        \"Hasil perhitungan akan tampil di sini.\";\n    }\n  </script>\n</body>\n</html>"
          },
          {
            "type": "callout",
            "title": "Catatan demonstrasi",
            "text": "Kode JavaScript ini merupakan versi pembelajaran yang mempertahankan harga dan aturan diskon dari PPT, sekaligus menambahkan validasi input. Penambahan validasi diberi label Pelengkap RPS."
          }
        ],
        "sourceSlides": "PPT Pertemuan 5 · slide 15–16; PPT Pertemuan 6 · slide 3–5",
        "playground": "PHP Playground lokal tersedia tepat di bawah setiap cuplikan PHP; editor HTML dan pratinjau browser tersedia tepat di bawah cuplikan HTML. Contoh sumber tetap read-only, sedangkan salinan editor dapat diubah dan dijalankan."
      },
      {
        "component": "6 · Guided Practice",
        "title": "Latihan terbimbing: tentukan hasil berdasarkan kondisi",
        "type": "GUIDED",
        "duration": "9 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Kerjakan dua latihan singkat berikut dengan memperhatikan bahasa pemrogramannya."
          },
          {
            "type": "h",
            "text": "Latihan A — PHP"
          },
          {
            "type": "list",
            "items": [
              "Gunakan variabel <code>$ipk</code>.",
              "Jika IPK minimal 3.0, tampilkan bahwa mahasiswa mendapat beasiswa Rp1.000.000.",
              "Jika kurang dari 3.0, tampilkan bahwa mahasiswa tidak mendapat beasiswa.",
              "Uji nilai 2.75, 3.00, dan 3.50."
            ]
          },
          {
            "type": "h",
            "text": "Latihan B — JavaScript"
          },
          {
            "type": "list",
            "items": [
              "Gunakan pilihan tujuan Jakarta, Cirebon, dan Tasikmalaya.",
              "Tentukan harga menggunakan if, else if, dan else.",
              "Hitung subtotal dari harga dikalikan jumlah tiket.",
              "Jika checkbox member aktif, hitung diskon 10%.",
              "Tampilkan total bayar."
            ]
          },
          {
            "type": "callout",
            "title": "Petunjuk",
            "text": "Pastikan setiap kondisi benar-benar memeriksa variabel yang tepat. Uji nilai batas dan input yang tidak valid."
          }
        ],
        "sourceSlides": "PPT Pertemuan 5 · slide 15–16; Pertemuan 6 · slide 3–5",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "7 · Independent Practice",
        "title": "Tugas mandiri: Travel Bintang Abadi dengan kelas tiket",
        "type": "CHALLENGE",
        "duration": "15 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT Pertemuan 6 slide 10 memberikan latihan lanjutan: travel memiliki tiga tujuan dan tiga kelas tiket. Buat program yang menerima input nama, tujuan, kelas, jumlah tiket, dan status member."
          },
          {
            "type": "h",
            "text": "Tabel harga dari PPT"
          },
          {
            "type": "list",
            "items": [
              "Jakarta: Eksekutif 70.000; Bisnis 40.000; Ekonomi 10.000.",
              "Solo: Eksekutif 80.000; Bisnis 50.000; Ekonomi 20.000.",
              "Surabaya: Eksekutif 90.000; Bisnis 60.000; Ekonomi 30.000."
            ]
          },
          {
            "type": "h",
            "text": "Ketentuan output"
          },
          {
            "type": "list",
            "items": [
              "Harga tiket per orang.",
              "Subtotal = harga tiket × jumlah tiket.",
              "Diskon = 10% × subtotal jika member.",
              "Total bayar = subtotal − diskon."
            ]
          },
          {
            "type": "p",
            "text": "Gunakan percabangan untuk menentukan harga berdasarkan kombinasi tujuan dan kelas. Pastikan tujuan dan kelas yang tidak tersedia ditangani sebagai input tidak valid."
          },
          {
            "type": "callout",
            "title": "Kriteria selesai",
            "text": "Program menampilkan harga tiket, subtotal, diskon, dan total bayar dengan benar untuk kombinasi tujuan, kelas, jumlah tiket, dan status member."
          }
        ],
        "sourceSlides": "PPT Pertemuan 6 · slide 10",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "8 · Knowledge Check",
        "title": "Uji pemahaman percabangan",
        "type": "CHECKPOINT",
        "duration": "4 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih jawaban terbaik."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Pernyataan if tunggal menjalankan blok ketika kondisi bernilai ...",
                "options": [
                  "False",
                  "True",
                  "Null saja",
                  "String kosong saja"
                ],
                "answer": 1,
                "explanation": "Blok if dijalankan ketika kondisi bernilai benar (TRUE)."
              },
              {
                "question": "Struktur yang tepat untuk memeriksa beberapa alternatif kondisi secara berurutan adalah ...",
                "options": [
                  "elseif",
                  "echo",
                  "foreach",
                  "define"
                ],
                "answer": 0,
                "explanation": "elseif memungkinkan program memeriksa kondisi alternatif setelah kondisi sebelumnya tidak terpenuhi."
              },
              {
                "question": "Pada switch, bagian default digunakan untuk ...",
                "options": [
                  "Mengulang semua case",
                  "Menangani nilai yang tidak cocok dengan case",
                  "Mendeklarasikan variabel",
                  "Menghentikan browser"
                ],
                "answer": 1,
                "explanation": "default dijalankan ketika tidak ada case yang cocok."
              },
              {
                "question": "Fungsi JavaScript isNaN() pada contoh PPT digunakan untuk ...",
                "options": [
                  "Memeriksa apakah nilai bukan angka",
                  "Menghitung diskon",
                  "Mengubah HTML menjadi PHP",
                  "Membuat konstanta"
                ],
                "answer": 0,
                "explanation": "isNaN() memeriksa apakah suatu nilai tidak dapat diperlakukan sebagai angka."
              }
            ]
          }
        ],
        "sourceSlides": "PPT Pertemuan 5 · slide 10–16; PPT Pertemuan 6 · slide 1–10",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "9 · Summary & Completion",
        "title": "Ringkasan dan kriteria selesai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Percabangan memilih jalur program berdasarkan kondisi.",
              "If tunggal menjalankan perintah ketika kondisi benar.",
              "If-else menyediakan dua jalur hasil.",
              "Elseif memungkinkan lebih dari dua alternatif kondisi.",
              "Switch memilih tindakan berdasarkan nilai ekspresi dan case.",
              "PPT 05 memberikan contoh PHP; PPT 06 memberikan contoh JavaScript."
            ]
          },
          {
            "type": "callout",
            "title": "Modul dinyatakan selesai jika",
            "text": "Kamu dapat membuat if, if-else, elseif, dan switch, menjelaskan kondisi Boolean, serta menyelesaikan salah satu studi kasus dengan bahasa yang konsisten."
          },
          {
            "type": "p",
            "text": "Prasyarat berikutnya: menggunakan perulangan untuk menjalankan instruksi berulang tanpa menulis perintah yang sama berkali-kali."
          }
        ],
        "sourceSlides": "RPS pertemuan 6 · PDF halaman 5; PPT Pertemuan 5 · slide 10–16; Pertemuan 6 · slide 1–10",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      }
    ]
  },
  {
    "id": 7,
    "group": "02 · Programming logic",
    "title": "Struktur Dasar Perulangan",
    "description": "Memahami dan menerapkan for, while, do-while, dan foreach untuk mengulang instruksi dan memproses array menggunakan PHP.",
    "level": "Level 2 · Programming logic",
    "rps": {
      "meeting": 8,
      "page": "5–6",
      "outcomes": [
        "Mengimplementasikan struktur dasar perulangan menggunakan for, while, do-while, dan foreach dalam website."
      ]
    },
    "sourceFiles": [
      "Pertemuan 7 - Java Web.pptx"
    ],
    "steps": [
      {
        "component": "1 · Orientasi dan konteks",
        "title": "Perulangan: ketika instruksi perlu dilakukan berkali-kali",
        "type": "READING",
        "duration": "3 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Bayangkan kamu perlu menampilkan angka 1 sampai 50. Menulis perintah cetak sebanyak 50 kali akan merepotkan dan sulit diperbaiki. Perulangan membuat program menjalankan instruksi berulang berdasarkan aturan tertentu."
          },
          {
            "type": "p",
            "text": "PPT menyebut perulangan sebagai looping dan menjelaskan bahwa teknik ini berguna untuk proses berulang, termasuk pekerjaan yang berkaitan dengan array, pencarian, dan penyaringan data."
          },
          {
            "type": "callout",
            "title": "Gagasan utama",
            "text": "Perulangan menghemat penulisan instruksi. Program mengulang selama aturan perulangan masih terpenuhi, atau sampai seluruh elemen data selesai diproses."
          }
        ],
        "sourceSlides": "PPT Pertemuan 7 · slide 1–2; RPS pertemuan 8 · PDF halaman 5–6",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "2 · Learning Objectives",
        "title": "Kemampuan yang akan dicapai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Setelah menyelesaikan modul ini, kamu diharapkan mampu:"
          },
          {
            "type": "list",
            "items": [
              "Menjelaskan pengertian dasar perulangan atau looping.",
              "Mengimplementasikan perulangan for.",
              "Mengimplementasikan perulangan while.",
              "Mengimplementasikan perulangan do-while.",
              "Mengimplementasikan perulangan foreach untuk membaca array.",
              "Membedakan cara kerja dan penggunaan keempat jenis perulangan tersebut."
            ]
          },
          {
            "type": "callout",
            "title": "Acuan RPS",
            "text": "RPS pertemuan 8 secara eksplisit menyebut for, while, do-while, dan foreach."
          }
        ],
        "sourceSlides": "RPS pertemuan 8 · PDF halaman 5–6; PPT Pertemuan 7 · slide 1–9",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "3 · Materi Dosen",
        "title": "Perulangan for dan while",
        "type": "CONCEPT",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "h",
            "text": "Perulangan for"
          },
          {
            "type": "p",
            "text": "PPT menggunakan for ketika jumlah pengulangan atau batasnya sudah dapat ditentukan. Bentuk umumnya memiliki tiga bagian: nilai awal, kondisi batas, dan perubahan nilai setiap putaran."
          },
          {
            "type": "snippet",
            "language": "php",
            "code": "<?php\nfor ($i = 1; $i <= 9; $i++) {\n    echo $i . \"<br>\";\n}\n?>",
            "caption": "Contoh for dari PPT, menampilkan angka 1 sampai 9.",
            "sourceStatus": "Materi Dosen",
            "sourceRef": "PPT Pertemuan 7 · slide 2–3",
            "note": "",
            "execution": "display-only",
            "runtimeRequirement": "isolated-php-runtime"
          },
          {
            "type": "h",
            "text": "Cara membaca for"
          },
          {
            "type": "list",
            "items": [
              "<code>$i = 1</code> — nilai awal variabel penghitung.",
              "<code>$i &lt;= 9</code> — perulangan berjalan selama kondisi ini benar.",
              "<code>$i++</code> — nilai penghitung bertambah satu setiap putaran."
            ]
          },
          {
            "type": "h",
            "text": "Perulangan while"
          },
          {
            "type": "p",
            "text": "While juga mengulang selama kondisi benar. Pada contoh PPT, nilai awal ditulis sebelum while dan increment ditulis di dalam blok perulangan."
          },
          {
            "type": "snippet",
            "language": "php",
            "code": "<?php\n$i = 1;\nwhile ($i <= 9) {\n    echo $i . \"<br>\";\n    $i++;\n}\n?>",
            "caption": "Contoh while dari PPT.",
            "sourceStatus": "Materi Dosen",
            "sourceRef": "PPT Pertemuan 7 · slide 3–4",
            "note": "",
            "execution": "display-only",
            "runtimeRequirement": "isolated-php-runtime"
          }
        ],
        "sourceSlides": "PPT Pertemuan 7 · slide 2–4",
        "playground": "PHP Playground lokal tersedia tepat di bawah setiap cuplikan PHP. Contoh sumber tetap read-only, sedangkan salinan editor dapat diubah dan dijalankan."
      },
      {
        "component": "3 · Materi Dosen",
        "title": "Perulangan do-while dan foreach",
        "type": "CONCEPT",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "h",
            "text": "Perulangan do-while"
          },
          {
            "type": "p",
            "text": "Do-while menjalankan isi blok terlebih dahulu, baru memeriksa kondisi. Karena urutan tersebut, isi blok setidaknya dijalankan satu kali."
          },
          {
            "type": "snippet",
            "language": "php",
            "code": "<?php\n$i = 1;\ndo {\n    echo $i . \"<br>\";\n    $i++;\n} while ($i <= 9);\n?>",
            "caption": "Contoh do-while dari PPT, increment setelah output.",
            "sourceStatus": "Materi Dosen",
            "sourceRef": "PPT Pertemuan 7 · slide 4–5",
            "note": "",
            "execution": "display-only",
            "runtimeRequirement": "isolated-php-runtime"
          },
          {
            "type": "p",
            "text": "PPT juga menunjukkan contoh ketika increment dipindahkan sebelum perintah cetak. Hasilnya berubah menjadi angka 2 sampai 10. Ini menunjukkan bahwa urutan instruksi di dalam blok memengaruhi output."
          },
          {
            "type": "h",
            "text": "Perulangan foreach"
          },
          {
            "type": "p",
            "text": "Foreach digunakan untuk membaca elemen array. PPT menampilkan dua bentuk: mengambil nilai saja, atau mengambil key dan value sekaligus."
          },
          {
            "type": "snippet",
            "language": "php",
            "code": "<?php\n$array = array(\"PHP\", \"Python\", \"Ruby\");\nforeach ($array as $value) {\n    echo $value . \"<br>\";\n}\n?>",
            "caption": "Foreach tanpa key dari PPT.",
            "sourceStatus": "Materi Dosen",
            "sourceRef": "PPT Pertemuan 7 · slide 7–8",
            "note": "",
            "execution": "display-only",
            "runtimeRequirement": "isolated-php-runtime"
          },
          {
            "type": "snippet",
            "language": "php",
            "code": "<?php\n$array = array(\"Java\", \"PHP\", \"C++\");\nforeach ($array as $key => $value) {\n    echo $key . \" yaitu bagian dari \" . $value . \"<br>\";\n}\n?>",
            "caption": "Foreach dengan key dan value dari PPT.",
            "sourceStatus": "Materi Dosen",
            "sourceRef": "PPT Pertemuan 7 · slide 8",
            "note": "",
            "execution": "display-only",
            "runtimeRequirement": "isolated-php-runtime"
          }
        ],
        "sourceSlides": "PPT Pertemuan 7 · slide 4–8",
        "playground": "PHP Playground lokal tersedia tepat di bawah setiap cuplikan PHP. Contoh sumber tetap read-only, sedangkan salinan editor dapat diubah dan dijalankan."
      },
      {
        "component": "4 · Pelengkap RPS",
        "title": "Memilih jenis perulangan dan menjaga kondisi berhenti",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Bagian ini melengkapi RPS dengan panduan membaca struktur perulangan dan menghindari pengulangan yang tidak berhenti."
          },
          {
            "type": "cards",
            "items": [
              {
                "icon": "FOR",
                "title": "For",
                "text": "Cocok ketika nilai awal, kondisi, dan perubahan penghitung dapat ditulis secara jelas dalam satu struktur."
              },
              {
                "icon": "WH",
                "title": "While",
                "text": "Cocok ketika pengulangan bergantung pada kondisi yang diperiksa sebelum isi blok dijalankan."
              },
              {
                "icon": "DO",
                "title": "Do-while",
                "text": "Cocok ketika isi blok perlu dijalankan setidaknya satu kali sebelum kondisi diperiksa."
              },
              {
                "icon": "FE",
                "title": "Foreach",
                "text": "Cocok ketika ingin memproses setiap elemen dalam array tanpa mengatur indeks secara manual."
              }
            ]
          },
          {
            "type": "h",
            "text": "Tiga bagian yang perlu diperiksa"
          },
          {
            "type": "list",
            "items": [
              "Nilai awal: dari mana penghitung atau data dimulai?",
              "Kondisi: kapan perulangan boleh terus berjalan?",
              "Perubahan: apa yang membuat kondisi akhirnya berhenti terpenuhi?"
            ]
          },
          {
            "type": "callout",
            "title": "Waspada",
            "text": "Jika nilai yang dipakai pada kondisi tidak pernah berubah ke arah yang membuat kondisi menjadi salah, perulangan dapat berjalan terus. Pastikan ada kondisi berhenti yang masuk akal."
          }
        ],
        "sourceSlides": "Pelengkap RPS untuk memperjelas implementasi empat jenis perulangan",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "5 · Demonstrasi",
        "title": "Demonstrasi: empat bentuk perulangan",
        "type": "GUIDED",
        "duration": "8 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Perhatikan perbedaan struktur berikut. Semua contoh menggunakan batas angka 1 sampai 3 agar alurnya mudah diperiksa."
          },
          {
            "type": "h",
            "text": "A. For"
          },
          {
            "type": "snippet",
            "language": "php",
            "code": "<?php\nfor ($i = 1; $i <= 3; $i++) {\n    echo $i . \" \";\n}\n?>",
            "caption": "For: nilai awal, kondisi, dan increment berada pada satu baris struktur.",
            "sourceStatus": "Materi Dosen · contoh ringkas",
            "sourceRef": "PPT Pertemuan 7 · slide 2–3",
            "note": "",
            "execution": "display-only",
            "runtimeRequirement": "isolated-php-runtime",
            "inlinePlayground": {
              "title": "Coba langsung: perulangan for",
              "task": "Ubah nilai awal, batas perulangan, atau increment. Jalankan kode dan amati berapa kali isi perulangan dijalankan."
            }
          },
          {
            "type": "h",
            "text": "B. While"
          },
          {
            "type": "snippet",
            "language": "php",
            "code": "<?php\n$i = 1;\nwhile ($i <= 3) {\n    echo $i . \" \";\n    $i++;\n}\n?>",
            "caption": "While: kondisi diperiksa sebelum isi blok dijalankan.",
            "sourceStatus": "Materi Dosen · contoh ringkas",
            "sourceRef": "PPT Pertemuan 7 · slide 3–4",
            "note": "",
            "execution": "display-only",
            "runtimeRequirement": "isolated-php-runtime"
          },
          {
            "type": "h",
            "text": "C. Do-while"
          },
          {
            "type": "snippet",
            "language": "php",
            "code": "<?php\n$i = 1;\ndo {\n    echo $i . \" \";\n    $i++;\n} while ($i <= 3);\n?>",
            "caption": "Do-while: isi blok dijalankan sebelum kondisi diperiksa.",
            "sourceStatus": "Materi Dosen · contoh ringkas",
            "sourceRef": "PPT Pertemuan 7 · slide 4–6",
            "note": "",
            "execution": "display-only",
            "runtimeRequirement": "isolated-php-runtime"
          },
          {
            "type": "h",
            "text": "D. Foreach"
          },
          {
            "type": "snippet",
            "language": "php",
            "code": "<?php\n$bahasa = array(\"PHP\", \"Python\", \"Ruby\");\nforeach ($bahasa as $nama) {\n    echo $nama . \"<br>\";\n}\n?>",
            "caption": "Foreach: setiap nilai array dibaca satu per satu.",
            "sourceStatus": "Materi Dosen · contoh ringkas",
            "sourceRef": "PPT Pertemuan 7 · slide 7–8",
            "note": "",
            "execution": "display-only",
            "runtimeRequirement": "isolated-php-runtime"
          }
        ],
        "sourceSlides": "PPT Pertemuan 7 · slide 2–8",
        "playground": "PHP Playground lokal tersedia tepat di bawah setiap cuplikan PHP. Contoh sumber tetap read-only, sedangkan salinan editor dapat diubah dan dijalankan."
      },
      {
        "component": "6 · Guided Practice",
        "title": "Latihan terbimbing: tampilkan kalimat sebanyak 20 kali",
        "type": "GUIDED",
        "duration": "8 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT memberikan latihan menampilkan kalimat \"Saya Sedang Belajar Dasar Pemrograman Web\" sebanyak 20 kali menggunakan perulangan. Slide 9 sudah memuat jawaban dengan for."
          },
          {
            "type": "h",
            "text": "Langkah pengerjaan"
          },
          {
            "type": "list",
            "items": [
              "Buat variabel penghitung mulai dari 1.",
              "Tentukan batas sampai 20.",
              "Tampilkan kalimat di dalam blok perulangan.",
              "Naikkan nilai penghitung satu angka pada setiap putaran.",
              "Pastikan output berisi 20 baris."
            ]
          },
          {
            "type": "snippet",
            "language": "php",
            "code": "<?php\nfor ($kata = 1; $kata <= 20; $kata++) {\n    echo \"Saya Sedang Belajar Dasar Pemrograman Web<br>\";\n}\n?>",
            "caption": "Jawaban latihan yang memang tersedia pada slide 9; dipakai sebagai demonstrasi setelah mahasiswa mencoba.",
            "sourceStatus": "Jawaban Materi Dosen",
            "sourceRef": "PPT Pertemuan 7 · slide 9",
            "note": "Karena jawaban sudah tersedia di sumber, gunakan terlebih dahulu sebagai contoh pembahasan. Untuk penilaian mandiri, berikan variasi tugas baru.",
            "execution": "display-only",
            "runtimeRequirement": "isolated-php-runtime"
          },
          {
            "type": "php-playground",
            "title": "Praktik: perulangan 20 kali",
            "mode": "console",
            "task": "Jalankan kode untuk menampilkan kalimat sebanyak 20 kali. Ubah nilai awal atau batas perulangan, lalu amati hasilnya.",
            "starter": "<?php\nfor ($i = 1; $i <= 20; $i++) {\n    echo $i . \". Saya sedang belajar PHP\" . PHP_EOL;\n}\n?>"
          }
        ],
        "sourceSlides": "PPT Pertemuan 7 · slide 8–9",
        "playground": "PHP Playground lokal tersedia tepat di bawah setiap cuplikan PHP. Contoh sumber tetap read-only, sedangkan salinan editor dapat diubah dan dijalankan."
      },
      {
        "component": "7 · Independent Practice",
        "title": "Tugas mandiri: daftar bahasa pemrograman",
        "type": "CHALLENGE",
        "duration": "12 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Buat satu file PHP yang menampilkan daftar bahasa pemrograman menggunakan array dan foreach. Setelah itu, gunakan tiga jenis loop lain untuk menghasilkan urutan angka."
          },
          {
            "type": "h",
            "text": "Bagian A — Foreach"
          },
          {
            "type": "list",
            "items": [
              "Buat array berisi lima nama bahasa pemrograman.",
              "Tampilkan semua nilai menggunakan foreach tanpa key.",
              "Tampilkan kembali menggunakan foreach dengan key dan value."
            ]
          },
          {
            "type": "h",
            "text": "Bagian B — For, while, dan do-while"
          },
          {
            "type": "list",
            "items": [
              "Gunakan for untuk menampilkan angka 1 sampai 10.",
              "Gunakan while untuk menampilkan angka genap dari 2 sampai 10.",
              "Gunakan do-while untuk menampilkan tiga pesan pengingat belajar."
            ]
          },
          {
            "type": "callout",
            "title": "Kriteria selesai",
            "text": "Semua output sesuai jumlah yang diminta, nilai penghitung berubah dengan benar, dan kamu dapat menjelaskan perbedaan kapan kondisi diperiksa pada while dan do-while."
          }
        ],
        "sourceSlides": "Pengembangan latihan berdasarkan RPS pertemuan 8 dan contoh array/loop PPT",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "8 · Knowledge Check",
        "title": "Uji pemahaman perulangan",
        "type": "CHECKPOINT",
        "duration": "4 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih jawaban terbaik."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Bagian utama dalam struktur for pada contoh PPT adalah ...",
                "options": [
                  "Nilai awal, kondisi, perubahan nilai",
                  "Form, action, method",
                  "Key, value, output",
                  "Head, body, title"
                ],
                "answer": 0,
                "explanation": "Contoh for memuat inisialisasi, kondisi, dan increment."
              },
              {
                "question": "Pada while, kondisi diperiksa ...",
                "options": [
                  "Setelah seluruh program selesai",
                  "Sebelum isi blok dijalankan",
                  "Hanya saat tombol diklik",
                  "Setelah browser ditutup"
                ],
                "answer": 1,
                "explanation": "While memeriksa kondisi terlebih dahulu. Jika benar, isi blok dijalankan."
              },
              {
                "question": "Apa perbedaan utama do-while dengan while?",
                "options": [
                  "Do-while tidak memakai kondisi",
                  "Do-while memeriksa kondisi sebelum isi blok",
                  "Do-while menjalankan isi blok sebelum memeriksa kondisi",
                  "Do-while hanya untuk array"
                ],
                "answer": 2,
                "explanation": "Do-while menjalankan isi blok lebih dahulu sehingga minimal satu kali."
              },
              {
                "question": "Perulangan yang digunakan untuk membaca elemen array satu per satu adalah ...",
                "options": [
                  "if",
                  "switch",
                  "foreach",
                  "define"
                ],
                "answer": 2,
                "explanation": "Foreach dirancang untuk menelusuri elemen array, baik nilainya saja maupun key dan value."
              }
            ]
          }
        ],
        "sourceSlides": "PPT Pertemuan 7 · slide 2–9; RPS pertemuan 8",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      },
      {
        "component": "9 · Summary & Completion",
        "title": "Ringkasan dan kriteria selesai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Perulangan menjalankan instruksi berulang sesuai kondisi atau data yang diproses.",
              "For menggunakan nilai awal, kondisi, dan perubahan penghitung.",
              "While memeriksa kondisi sebelum isi blok dijalankan.",
              "Do-while menjalankan isi blok sebelum memeriksa kondisi.",
              "Foreach digunakan untuk membaca elemen array; dapat mengambil value saja atau key dan value.",
              "Urutan increment memengaruhi nilai yang ditampilkan."
            ]
          },
          {
            "type": "callout",
            "title": "Modul dinyatakan selesai jika",
            "text": "Kamu dapat menulis dan membedakan for, while, do-while, dan foreach, serta menjelaskan bagaimana setiap perulangan berhenti."
          },
          {
            "type": "p",
            "text": "Prasyarat berikutnya: mulai menggunakan JavaScript untuk menambahkan perilaku dan interaksi pada halaman web."
          }
        ],
        "sourceSlides": "RPS pertemuan 8 · PDF halaman 5–6; PPT Pertemuan 7 · slide 1–9",
        "playground": "Tidak ada cuplikan kode pada langkah ini."
      }
    ]
  },
  {
    "id": 8,
    "group": "02 · Programming logic",
    "title": "JavaScript: Dasar dan Pembuatan File",
    "description": "Mengenal penulisan JavaScript pada dokumen HTML, penempatan script, fungsi, argumen, tanggal, dialog browser, dan pemanggilan file JavaScript eksternal.",
    "level": "Level 2 · JavaScript fundamentals",
    "rps": {
      "meeting": 9,
      "page": 6,
      "alignmentNote": "Pemetaan Modul 08 ke pertemuan 09 dan halaman 6 mengikuti blueprint mata kuliah yang digunakan pada proyek. Rumusan kemampuan akhir RPS verbatim belum dicantumkan karena dokumen RPS Java Web tidak tersedia pada bahan yang dapat diperiksa dalam tahap ini."
    },
    "sourceFiles": [
      "Pertemuan 8 - Java Web.pptx"
    ],
    "topics": [
      "Penulisan JavaScript pada HTML",
      "Penempatan script di bagian HEAD dan BODY",
      "Fungsi dan fungsi dengan argumen",
      "Objek Date dan penampilan tanggal",
      "Prompt, Confirm, dan Alert",
      "Pemanggilan file JavaScript eksternal"
    ],
    "steps": [
      {
        "component": "1 · Orientasi dan konteks",
        "title": "JavaScript: membuat halaman web merespons pengguna",
        "type": "READING",
        "duration": "3 menit",
        "blocks": [
          {
            "type": "p",
            "text": "HTML menyusun isi halaman web. JavaScript menambahkan instruksi yang dapat dijalankan browser, misalnya menampilkan pesan, merespons klik tombol, atau menampilkan tanggal saat halaman dibuka."
          },
          {
            "type": "p",
            "text": "Pada pertemuan ini, materi dosen memperkenalkan JavaScript melalui contoh sederhana yang ditulis di dalam dokumen HTML. Setelah itu, JavaScript dipisahkan ke file tersendiri bernama <code>program.js</code> dan dipanggil dari <code>index.html</code>."
          },
          {
            "type": "callout",
            "title": "Gagasan utama",
            "text": "JavaScript pada materi ini dijalankan di sisi client, yaitu browser pengguna. HTML menjadi dokumen yang memuat atau memanggil kode JavaScript."
          }
        ],
        "sourceSlides": "PPT Pertemuan 8 · slide 1–5",
        "playground": "Modul ini menggunakan JWL Multi-File Playground untuk mengedit index.html dan program.js secara terpisah."
      },
      {
        "component": "2 · Learning Objectives",
        "title": "Kemampuan yang akan dicapai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Setelah mempelajari materi dan menyelesaikan latihan, kamu diharapkan mampu:"
          },
          {
            "type": "list",
            "items": [
              "Menuliskan perintah JavaScript sederhana pada dokumen HTML.",
              "Mengenali penempatan JavaScript pada bagian HEAD dan BODY.",
              "Membuat fungsi sederhana dan fungsi yang menerima argumen.",
              "Menggunakan objek Date untuk memperoleh informasi tanggal.",
              "Menjelaskan kegunaan prompt, confirm, dan alert pada contoh dosen.",
              "Memisahkan kode JavaScript ke file program.js dan memanggilnya dari index.html."
            ]
          },
          {
            "type": "callout",
            "title": "Dasar penyusunan tujuan",
            "text": "Daftar ini merupakan tujuan operasional yang diturunkan dari topik dan latihan pada PPT Pertemuan 8, bukan kutipan verbatim rumusan kemampuan akhir RPS."
          }
        ],
        "sourceSlides": "PPT Pertemuan 8 · slide 1–5; pemetaan pertemuan 09 mengikuti blueprint mata kuliah",
        "playground": "Belum ada."
      },
      {
        "component": "3 · Materi Dosen",
        "title": "Contoh dasar penulisan JavaScript",
        "type": "CONCEPT",
        "duration": "8 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT memulai latihan dengan perintah <code>document.write()</code>. Perintah tersebut menuliskan teks ke dokumen ketika script dijalankan. Contoh pertama menampilkan kalimat <code>This message is written when the page loads</code>."
          },
          {
            "type": "h",
            "text": "Memformat teks dengan tag HTML"
          },
          {
            "type": "p",
            "text": "Contoh berikutnya memasukkan elemen HTML melalui string, yaitu <code>document.write(\"&lt;h1&gt;Hello World!&lt;/h1&gt;\")</code>. Browser kemudian membaca hasil tulisan tersebut sebagai heading HTML."
          },
          {
            "type": "h",
            "text": "Penempatan script di HEAD dan BODY"
          },
          {
            "type": "list",
            "items": [
              "PPT menampilkan contoh JavaScript pada bagian HEAD dengan fungsi <code>message()</code> yang dipanggil melalui atribut <code>onLoad</code> pada BODY.",
              "PPT juga mencantumkan subtopik JavaScript yang diletakkan pada bagian BODY. Namun, kode untuk subtopik d tidak tampak pada bahan slide yang diperiksa."
            ]
          },
          {
            "type": "h",
            "text": "Fungsi dan fungsi dengan argumen"
          },
          {
            "type": "p",
            "text": "Contoh fungsi sederhana bernama <code>myfunction()</code> menampilkan pesan <code>HELLO</code> melalui <code>alert()</code> ketika tombol ditekan. Contoh fungsi dengan argumen menggunakan parameter <code>txt</code>, sehingga pesan yang ditampilkan dapat berbeda sesuai nilai yang dikirim ketika fungsi dipanggil."
          },
          {
            "type": "p",
            "text": "Bentuk fungsi HEAD yang terlihat pada PPT dapat dibaca sebagai <code>function message() { alert(\"This alert box was called with the onload event\"); }</code>, kemudian dipanggil dari BODY melalui <code>onLoad=\"message()\"</code>. Struktur tag pada slide perlu dirapikan saat direkonstruksi."
          },
          {
            "type": "p",
            "text": "Contoh fungsi sederhana menggunakan <code>function myfunction() { alert(\"HELLO\"); }</code> dan dipanggil dari tombol melalui <code>onclick=\"myfunction()\"</code>."
          },
          {
            "type": "p",
            "text": "Contoh fungsi dengan argumen pada slide 3 terfragmentasi. Bentuk rekonstruksinya adalah <code>function myfunction(txt) { alert(txt); }</code>; tombol dapat mengirim nilai seperti <code>myfunction('Good Morning!')</code> atau <code>myfunction('Good Evening!')</code>. Ini adalah rekonstruksi, bukan salinan utuh listing pada PPT."
          },
          {
            "type": "h",
            "text": "Menampilkan tanggal"
          },
          {
            "type": "p",
            "text": "Contoh tanggal menggunakan <code>new Date()</code>, array nama hari dan bulan, serta metode <code>getDay()</code>, <code>getDate()</code>, <code>getMonth()</code>, dan <code>getFullYear()</code>. Potongan kode pada slide terpecah oleh tata letak, sehingga penyusunan kembali sintaksnya diberi status rekonstruksi."
          },
          {
            "type": "h",
            "text": "Prompt, Confirm, dan Alert"
          },
          {
            "type": "list",
            "items": [
              "<code>prompt()</code> menampilkan kotak dialog untuk meminta masukan teks dari pengguna.",
              "<code>confirm()</code> menampilkan pilihan konfirmasi dan menghasilkan nilai Boolean.",
              "<code>alert()</code> menampilkan pesan kepada pengguna."
            ]
          },
          {
            "type": "callout",
            "title": "Catatan pembacaan sumber",
            "text": "PPT menampilkan beberapa contoh sebagai potongan HTML/JavaScript yang tidak tersusun rapi akibat tata letak slide. Bagian yang perlu disatukan atau diperbaiki akan diberi label rekonstruksi, bukan dianggap salinan kode asli."
          }
        ],
        "sourceSlides": "PPT Pertemuan 8 · slide 1–4",
        "playground": "Contoh-contoh dasar akan diuji melalui editor multi-file pada langkah demonstrasi dan latihan."
      },
      {
        "component": "4 · Pelengkap RPS",
        "title": "Membaca dan merapikan contoh sumber",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Bagian ini melengkapi cara membaca contoh dosen. Tujuannya menjaga agar potongan kode yang tidak lengkap tidak disalin sebagai kode yang seolah-olah sudah utuh."
          },
          {
            "type": "h",
            "text": "Status contoh pada PPT"
          },
          {
            "type": "list",
            "items": [
              "Contoh menuliskan teks: potongan kode berada pada dua slide berurutan dan dapat digabungkan menjadi satu dokumen HTML.",
              "Contoh memformat teks: struktur HTML pada slide tampak berulang dan tidak rapi. Baris document.write yang masih terbaca dapat dipakai dalam rekonstruksi dokumen minimal.",
              "Contoh JavaScript di HEAD: fungsi message() dan pemanggilan onLoad terlihat, tetapi struktur tag HEAD pada sumber berulang.",
              "Contoh JavaScript di BODY: judul subtopik tersedia, tetapi listing kode tidak tampak. Tidak ada kode yang dikarang untuk mengisi kekosongan sumber.",
              "Contoh fungsi dengan argumen: susunan baris pada slide terpecah menjadi beberapa kolom. Bentuk fungsi dan dua tombol dapat direkonstruksi dari potongan yang terlihat.",
              "Contoh tanggal: baris array nama hari dan bulan serta beberapa document.write terpotong atau tergabung. Kode utuh perlu diberi label rekonstruksi.",
              "Contoh index.html: slide terakhir hanya memperlihatkan bagian awal dokumen dan pemanggilan program.js. Tag penutup dilengkapi untuk membuat contoh dapat dijalankan."
            ]
          },
          {
            "type": "h",
            "text": "Catatan tambahan untuk praktik"
          },
          {
            "type": "p",
            "text": "Nama file pada contoh dosen harus ditulis sama dengan nama yang dipanggil pada atribut <code>src</code>. Jika HTML memanggil <code>program.js</code>, file JavaScript tersebut harus tersedia dengan nama yang sama dan berada pada lokasi relatif yang sesuai."
          },
          {
            "type": "callout",
            "title": "Batas materi",
            "text": "PPT Pertemuan 8 berfokus pada pengenalan perintah JavaScript dan latihan sederhana. Penggunaan DOM modern, modul JavaScript, dan teknik aplikasi yang lebih lanjut tidak diperlakukan sebagai materi inti pertemuan ini."
          }
        ],
        "sourceSlides": "PPT Pertemuan 8 · slide 1–5",
        "playground": "Tidak ada."
      },
      {
        "component": "5 · Demonstrasi",
        "title": "Demonstrasi: fungsi JavaScript dari file terpisah",
        "type": "GUIDED",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Pada contoh dosen, fungsi sederhana dipanggil ketika tombol ditekan. Demonstrasi ini memisahkan HTML dan JavaScript agar terlihat jelas bagaimana index.html memanggil program.js. Isi fungsi mengikuti contoh HELLO pada PPT; struktur dua file merupakan demonstrasi pembelajaran."
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "task": "Buka tab program.js dan perhatikan fungsi myfunction(). Kembali ke index.html, lalu tekan Jalankan. Klik tombol pada preview untuk memanggil fungsi tersebut.",
            "note": "Demonstrasi integrasi dua file. Contoh fungsi berasal dari PPT Pertemuan 8 slide 2; pemisahan file digunakan sebagai pengantar latihan eksternal.",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Fungsi JavaScript</title>\n  <script type=\"text/javascript\" src=\"program.js\"></script>\n</head>\n<body>\n  <h1>Contoh Fungsi JavaScript</h1>\n  <button type=\"button\" onclick=\"myfunction()\">Call function</button>\n  <p>Tekan tombol untuk memanggil fungsi JavaScript.</p>\n</body>\n</html>",
              "program.js": "function myfunction() {\n  alert(\"HELLO\");\n}\n"
            }
          },
          {
            "type": "callout",
            "title": "Perhatikan alurnya",
            "text": "Browser membuka index.html, menemukan tag script dengan src=\"program.js\", lalu memuat kode JavaScript tersebut. Ketika tombol ditekan, atribut onclick memanggil fungsi myfunction()."
          }
        ],
        "sourceSlides": "PPT Pertemuan 8 · slide 2; demonstrasi pemisahan file mengacu pada slide 4–5",
        "playground": "JWL Multi-File Playground · index.html + program.js"
      },
      {
        "component": "6 · Guided Practice",
        "title": "Latihan terbimbing: membuat program.js dan index.html",
        "type": "GUIDED",
        "duration": "8 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT memberikan latihan membuat pesan interaktif dengan JavaScript. Program meminta nama pengguna, menampilkan pertanyaan konfirmasi, lalu menampilkan pesan berdasarkan jawaban. File JavaScript disimpan sebagai program.js dan dipanggil dari index.html."
          },
          {
            "type": "list",
            "items": [
              "Pastikan kedua file berada pada ruang latihan yang sama.",
              "Periksa bahwa nama pada atribut src di index.html sama dengan nama file JavaScript.",
              "Jalankan index.html melalui tombol Jalankan.",
              "Masukkan nama pada prompt, lalu pilih salah satu jawaban pada confirm.",
              "Amati perbedaan pesan alert untuk jawaban Ya dan Tidak."
            ]
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "task": "Jalankan latihan. Coba masukkan nama, lalu uji kedua pilihan pada kotak konfirmasi. Setelah itu, ubah teks pesan pada program.js dan jalankan kembali.",
            "note": "Rekonstruksi berlabel dari kode prompt/confirm pada slide 4 dan pemanggilan program.js pada slide 5. Struktur index.html dilengkapi karena listing sumber terpotong.",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Latihan JavaScript Eksternal</title>\n  <script type=\"text/javascript\" src=\"program.js\"></script>\n</head>\n<body>\n  <h1>Latihan JavaScript Eksternal</h1>\n  <p>Dialog interaktif akan muncul ketika halaman dijalankan.</p>\n</body>\n</html>",
              "program.js": "var n = prompt(\"Masukan nama anda:\");\nvar c = confirm(\"Hai \" + n + \"! Apakah saya tampan?\");\n\nif (c == true) {\n  alert('Oh Thanks!!');\n} else {\n  alert('Why?!!');\n}\n"
            }
          },
          {
            "type": "callout",
            "title": "Kesesuaian dengan sumber",
            "text": "Teks prompt, confirm, dan alert dipertahankan dari PPT. Penambahan tag penutup HTML hanya melengkapi struktur dokumen agar contoh dapat dijalankan."
          }
        ],
        "sourceSlides": "PPT Pertemuan 8 · slide 4–5",
        "playground": "JWL Multi-File Playground · index.html + program.js; dialog browser diizinkan dalam sandbox."
      },
      {
        "component": "7 · Independent Practice",
        "title": "Tugas mandiri: menampilkan tanggal lengkap",
        "type": "CHALLENGE",
        "duration": "10 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT menampilkan contoh penggunaan Date untuk mengambil hari, tanggal, bulan, dan tahun. Sekarang buat kembali contoh tersebut menggunakan dua file terpisah."
          },
          {
            "type": "list",
            "items": [
              "Gunakan new Date() untuk memperoleh tanggal saat ini.",
              "Buat array nama hari dan nama bulan.",
              "Gunakan getDay(), getDate(), getMonth(), dan getFullYear().",
              "Tampilkan hasil dalam urutan nama hari, tanggal, nama bulan, dan tahun.",
              "Pastikan index.html memanggil file program.js."
            ]
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "task": "Lengkapi bagian program.js yang masih berupa TODO. Jalankan halaman dan periksa apakah nama hari, tanggal, bulan, serta tahun tampil. Kamu boleh mengubah format tanda baca.",
            "note": "Starter latihan yang disusun ulang dari contoh tanggal pada slide 3. Listing sumber terfragmentasi; susunan kode ini merupakan rekonstruksi untuk tugas mandiri.",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Menampilkan Tanggal</title>\n</head>\n<body>\n  <h1>Tanggal Hari Ini</h1>\n  <script type=\"text/javascript\" src=\"program.js\"></script>\n</body>\n</html>",
              "program.js": "var d = new Date();\nvar weekday = new Array(\"Sunday\", \"Monday\", \"Tuesday\", \"Wednesday\", \"Thursday\", \"Friday\", \"Saturday\");\nvar monthname = new Array(\"Jan\", \"Feb\", \"Mar\", \"Apr\", \"May\", \"Jun\", \"Jul\", \"Aug\", \"Sep\", \"Oct\", \"Nov\", \"Dec\");\n\n// TODO: tampilkan nama hari, tanggal, nama bulan, dan tahun.\n"
            }
          },
          {
            "type": "callout",
            "title": "Target hasil",
            "text": "Halaman menampilkan satu baris tanggal lengkap, misalnya Monday 27. Nov 2026. Hasil aktual mengikuti tanggal pada perangkat ketika program dijalankan."
          }
        ],
        "sourceSlides": "PPT Pertemuan 8 · slide 3",
        "playground": "JWL Multi-File Playground · index.html + program.js"
      },
      {
        "component": "8 · Knowledge Check",
        "title": "Uji pemahaman JavaScript dasar",
        "type": "CHECKPOINT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih jawaban yang paling tepat berdasarkan materi dan contoh pada PPT."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Perintah yang digunakan pada contoh PPT untuk menuliskan teks ke dokumen adalah ...",
                "options": [
                  "document.read()",
                  "document.write()",
                  "window.print()",
                  "console.write()"
                ],
                "answer": 1,
                "explanation": "Contoh pada PPT menggunakan document.write() untuk menuliskan teks ke dokumen."
              },
              {
                "question": "Pada contoh fungsi sederhana, fungsi dipanggil ketika pengguna ...",
                "options": [
                  "Menutup browser",
                  "Menekan tombol",
                  "Mengubah ukuran layar",
                  "Memuat gambar"
                ],
                "answer": 1,
                "explanation": "Contoh myfunction() dihubungkan ke tombol melalui atribut onclick."
              },
              {
                "question": "Parameter pada contoh fungsi dengan argumen adalah ...",
                "options": [
                  "message",
                  "txt",
                  "weekday",
                  "monthname"
                ],
                "answer": 1,
                "explanation": "PPT menampilkan fungsi myfunction(txt), sehingga txt menjadi parameter yang menerima argumen."
              },
              {
                "question": "Metode Date yang digunakan untuk memperoleh nomor bulan adalah ...",
                "options": [
                  "getDay()",
                  "getDate()",
                  "getMonth()",
                  "getFullYear()"
                ],
                "answer": 2,
                "explanation": "Contoh tanggal pada PPT menggunakan getMonth() untuk memperoleh indeks bulan."
              },
              {
                "question": "Jika index.html memanggil program.js, atribut yang digunakan pada elemen script adalah ...",
                "options": [
                  "href",
                  "action",
                  "src",
                  "method"
                ],
                "answer": 2,
                "explanation": "Atribut src pada elemen script menunjuk file JavaScript yang akan dimuat."
              }
            ]
          }
        ],
        "sourceSlides": "PPT Pertemuan 8 · slide 1–5",
        "playground": "Tidak ada."
      },
      {
        "component": "9 · Summary & Completion",
        "title": "Ringkasan dan kriteria selesai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "JavaScript pada materi ini digunakan sebagai script sisi client yang dijalankan browser.",
              "document.write() menuliskan teks atau markup ke dokumen.",
              "Script dapat diletakkan di HEAD atau BODY; PPT memberikan contoh fungsi yang dipanggil melalui onLoad dan onclick.",
              "Fungsi dapat menerima argumen melalui parameter.",
              "Objek Date menyediakan informasi hari, tanggal, bulan, dan tahun.",
              "prompt(), confirm(), dan alert() digunakan untuk interaksi dialog sederhana.",
              "File JavaScript eksternal dipanggil dari HTML melalui atribut src dan harus tersedia pada lokasi yang sesuai."
            ]
          },
          {
            "type": "callout",
            "title": "Modul dinyatakan selesai jika",
            "text": "Kamu dapat menjelaskan contoh JavaScript dasar, menjalankan fungsi melalui tombol, memahami contoh tanggal, serta membuat index.html yang berhasil memanggil program.js."
          },
          {
            "type": "p",
            "text": "Modul berikutnya melanjutkan pembelajaran ke CSS dan dasar styling sesuai urutan chapter pada Java Web Lab."
          }
        ],
        "sourceSlides": "PPT Pertemuan 8 · slide 1–5; urutan chapter mengikuti blueprint 21 modul",
        "playground": "Tidak ada."
      }
    ]
  },
  {
    "id": 9,
    "group": "02 · Programming logic",
    "title": "CSS dan Dasar Styling",
    "description": "Mengatur tampilan halaman HTML menggunakan Cascading Style Sheets.",
    "level": "Dasar–Menengah",
    "rps": {
      "meeting": 10,
      "pages": [
        7
      ],
      "outcomes": [
        "Menganalisis perancangan desain teks pada CSS dan satuan CSS.",
        "Menggunakan selector serta declaration.",
        "Mengimplementasikan padding, margin, dan border pada CSS."
      ]
    },
    "sourceFiles": [
      "Pertemuan 9 - Java Web.pptx · slide 1–11",
      "pertemuan 17 - java web fix.pptx · slide 1–7 (bahan CSS tambahan)"
    ],
    "topics": [
      "Pengertian dan kegunaan CSS",
      "External, internal, dan inline CSS",
      "Selector, padding, margin, dan border"
    ],
    "summary": "Mengatur tampilan halaman web menggunakan Cascading Style Sheets.",
    "steps": [
      {
        "component": "1 · Orientasi dan konteks",
        "title": "CSS: mengatur tampilan, bukan struktur halaman",
        "type": "READING",
        "duration": "3 menit",
        "blocks": [
          {
            "type": "p",
            "text": "HTML menyusun struktur dan isi halaman. CSS mengatur bagaimana isi tersebut terlihat: warna, jenis huruf, ukuran, jarak, garis tepi, dan tata letak."
          },
          {
            "type": "p",
            "text": "Bayangkan halaman perpustakaan dengan daftar menu, berita, dan informasi buku. HTML menyediakan elemen-elemennya; CSS membuat elemen tersebut lebih rapi dan mudah dibaca."
          },
          {
            "type": "callout",
            "title": "Gagasan utama",
            "text": "CSS (Cascading Style Sheets) adalah bahasa stylesheet untuk mengatur presentasi dokumen HTML."
          }
        ],
        "sourceSlides": "PPT Pertemuan 9 · slide 1; PPT Pertemuan 17 (file fix) · slide 1–7 sebagai bahan CSS tambahan",
        "playground": "Belum ada.",
        "id": "m09-s01",
        "legacyIndex": 0
      },
      {
        "component": "2 · Learning Objectives",
        "title": "Kemampuan yang akan dicapai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Setelah menyelesaikan modul ini, kamu diharapkan mampu:"
          },
          {
            "type": "list",
            "items": [
              "Menjelaskan pengertian dan kegunaan CSS.",
              "Membedakan external, internal, dan inline style sheet.",
              "Menulis selector tag, id, dan class.",
              "Menggunakan properti warna, teks, background, dan satuan CSS.",
              "Menerapkan padding, margin, dan border berdasarkan box model."
            ]
          },
          {
            "type": "callout",
            "title": "Acuan RPS",
            "text": "RPS pertemuan 10 menekankan CSS, satuan dasar, selector, desain teks, padding, margin, dan border."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 7; PPT Pertemuan 9 · slide 1–8",
        "playground": "Tidak ada.",
        "id": "m09-s02",
        "legacyIndex": 1
      },
      {
        "component": "3 · Materi Dosen",
        "title": "Cara memasang CSS pada dokumen HTML",
        "type": "CONCEPT",
        "duration": "8 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT menjelaskan tiga cara memasang CSS: external style sheet, internal style sheet, dan inline style sheet."
          },
          {
            "type": "h",
            "text": "External style sheet"
          },
          {
            "type": "p",
            "text": "Aturan disimpan pada file .css terpisah. HTML memanggilnya menggunakan elemen link pada bagian head."
          },
          {
            "type": "snippet",
            "language": "css",
            "caption": "Contoh aturan CSS eksternal · PPT slide 2",
            "code": "p { text-align: justify; }",
            "sourceRef": "PPT Pertemuan 9 · slide 2",
            "sourceStatus": "Materi dosen",
            "execution": "display-only",
            "note": "Aturan ini berasal dari contoh file style.css pada PPT."
          },
          {
            "type": "h",
            "text": "Internal dan inline"
          },
          {
            "type": "snippet",
            "language": "html",
            "caption": "Contoh CSS internal · PPT slide 2",
            "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>CSS Internal</title>\n  <style>\n    p { text-align: justify; }\n  </style>\n</head>\n<body>\n  <p>Paragraf yang diatur CSS secara internal.</p>\n</body>\n</html>",
            "sourceRef": "PPT Pertemuan 9 · slide 2",
            "sourceStatus": "Materi dosen",
            "execution": "display-only",
            "note": "Struktur HTML dirapikan; aturan CSS mengikuti contoh PPT."
          },
          {
            "type": "p",
            "text": "Inline style ditulis langsung pada elemen HTML melalui atribut style. Untuk halaman yang memiliki banyak aturan, external stylesheet lebih mudah dirawat."
          }
        ],
        "sourceSlides": "PPT Pertemuan 9 · slide 2–3",
        "playground": "Cuplikan HTML dan CSS memperoleh editor praktik di bawah masing-masing contoh.",
        "id": "m09-s03",
        "legacyIndex": 2
      },
      {
        "component": "4 · Pelengkap RPS",
        "title": "Selector, satuan, properti, dan box model",
        "type": "CONCEPT",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Selector menentukan elemen mana yang akan diberi gaya. Declaration berisi pasangan properti dan nilai, dipisahkan tanda titik dua dan diakhiri titik koma."
          },
          {
            "type": "list",
            "items": [
              "Selector tag: p { color: blue; } memilih semua paragraf.",
              "Selector id: #teks { color: blue; } memilih elemen dengan id teks. Satu id sebaiknya unik dalam satu halaman.",
              "Selector class: .warna { background-color: lightgreen; } dapat dipakai oleh beberapa elemen.",
              "Satuan statis yang disebut PPT: in, cm, mm, pt, pc, px. Satuan relatif: %, em, ex.",
              "Pseudo-class yang dibahas: :link, :hover, :active, :visited, :first-child, :last-child, :nth-child(), :first-of-type, :last-of-type."
            ]
          },
          {
            "type": "h",
            "text": "Box model"
          },
          {
            "type": "list",
            "items": [
              "Content: area isi elemen.",
              "Padding: jarak bagian dalam antara content dan border.",
              "Border: garis tepi elemen.",
              "Margin: jarak bagian luar setelah border."
            ]
          },
          {
            "type": "callout",
            "title": "Catatan sumber tambahan",
            "text": "PPT bernama pertemuan 17 - java web fix.pptx ternyata berisi materi CSS, bukan event JavaScript. Isinya dipertahankan sebagai bahan tambahan Modul 09, bukan dipaksakan menjadi Modul 17."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 7; PPT Pertemuan 9 · slide 4–9; PPT pertemuan 17 (file fix) · slide 1–7",
        "playground": "Tidak ada.",
        "id": "m09-s04",
        "legacyIndex": 3
      },
      {
        "id": "m09-selector-declaration",
        "component": "3 · Materi Dosen",
        "title": "Membaca selector dan declaration CSS",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Selector menentukan elemen HTML yang akan diberi gaya. Setelah selector, declaration ditulis di dalam kurung kurawal dan berisi properti serta nilai."
          },
          {
            "type": "list",
            "items": [
              "Selector tag, misalnya p, memilih semua elemen paragraf.",
              "Selector id diawali # dan digunakan untuk elemen dengan identitas unik, misalnya #judul.",
              "Selector class diawali titik dan dapat digunakan pada beberapa elemen, misalnya .kartu.",
              "Properti dan nilai dipisahkan tanda titik dua; setiap declaration diakhiri titik koma."
            ]
          },
          {
            "type": "snippet",
            "language": "css",
            "caption": "Selector tag, ID, dan class · rekonstruksi dari contoh PPT",
            "code": "p { color: blue; }\n#judul { color: green; }\n.kartu { background-color: lightgreen; }",
            "sourceRef": "PPT Pertemuan 9 · slide 4–5",
            "sourceStatus": "Pendalaman materi dosen",
            "execution": "display-only",
            "note": "Pola selector mengikuti contoh PPT. Nilai warna dan nama selector pada cuplikan ini disusun sebagai latihan."
          }
        ],
        "sourceSlides": "PPT Pertemuan 9 · slide 4–5",
        "playground": "Inline CSS Playground tersedia tepat di bawah contoh.",
        "legacyIndex": null
      },
      {
        "id": "m09-box-model",
        "component": "4 · Pelengkap RPS",
        "title": "Memahami box model: content, padding, border, dan margin",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "CSS memperlakukan setiap elemen sebagai kotak. Area content memuat isi elemen; padding memberi ruang di dalam border; border membentuk garis tepi; margin memberi jarak di luar border."
          },
          {
            "type": "list",
            "items": [
              "Padding memperbesar ruang antara isi dan garis tepi.",
              "Border memiliki ketebalan, gaya, dan warna.",
              "Margin mengatur jarak elemen terhadap elemen atau area di sekitarnya.",
              "Urutan shorthand empat nilai adalah atas, kanan, bawah, kiri."
            ]
          },
          {
            "type": "snippet",
            "language": "css",
            "caption": "Mengubah ruang dalam dan luar elemen",
            "code": ".kartu {\n  padding: 20px;\n  border: 2px solid #356b54;\n  margin: 24px;\n  background: #eaf3ed;\n}",
            "sourceRef": "PPT Pertemuan 9 · slide 7–9",
            "sourceStatus": "Pendalaman materi dosen",
            "execution": "display-only",
            "note": "Properti padding, border, dan margin mengikuti uraian PPT; nilai contoh disusun untuk praktik."
          }
        ],
        "sourceSlides": "PPT Pertemuan 9 · slide 7–9; RPS JAVA WEB · halaman 7",
        "playground": "Inline CSS Playground tersedia tepat di bawah contoh.",
        "legacyIndex": null
      },
      {
        "component": "5 · Demonstrasi",
        "title": "Demonstrasi external CSS dengan dua file",
        "type": "GUIDED",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Kita akan membuat halaman kecil dengan index.html dan style.css. Ini memperlihatkan hubungan antara dokumen HTML dan file CSS eksternal."
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Latihan CSS</title>\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n  <main class=\"kartu\">\n    <h1 id=\"judul\">Perpustakaan XYZ</h1>\n    <p>CSS membantu halaman lebih teratur dan mudah dibaca.</p>\n    <a href=\"#daftar\">Lihat daftar buku</a>\n  </main>\n</body>\n</html>",
              "style.css": "body {\n  font-family: Arial, sans-serif;\n  background: #f1f4f2;\n  color: #26352e;\n}\n.kartu {\n  max-width: 620px;\n  margin: 32px auto;\n  padding: 24px;\n  background: white;\n  border: 1px solid #cbd5d1;\n  border-radius: 12px;\n}\n#judul { color: #246b50; }\na:hover { color: #a45b16; }\n"
            },
            "task": "Ubah warna pada style.css, lalu tekan Jalankan. Coba ganti selector #judul menjadi selector class dan sesuaikan atribut class pada HTML.",
            "note": "Demonstrasi dua file adalah penyusunan ulang untuk praktik. Konsep external stylesheet dan selector mengikuti PPT Pertemuan 9.",
            "mode": "preview"
          }
        ],
        "sourceSlides": "PPT Pertemuan 9 · slide 2, 4–5, 8",
        "playground": "JWL Multi-File Playground · index.html + style.css",
        "id": "m09-s05",
        "legacyIndex": 4
      },
      {
        "component": "6 · Guided Practice",
        "title": "Latihan terbimbing: menerapkan box model",
        "type": "GUIDED",
        "duration": "8 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Gunakan workspace untuk mengamati pengaruh padding, border, dan margin. Ubah satu properti setiap kali agar perubahan tampilannya mudah dibandingkan."
          },
          {
            "type": "list",
            "items": [
              "Mulai dengan padding 12px.",
              "Naikkan padding menjadi 28px dan amati jarak isi ke border.",
              "Ubah border dari 1px solid menjadi 4px dashed.",
              "Ubah margin menjadi 40px auto dan amati jarak kartu terhadap area di sekelilingnya.",
              "Coba selector :hover pada tautan."
            ]
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Box Model</title><link rel=\"stylesheet\" href=\"style.css\"></head><body>\n<div class=\"kartu\"><h2>Box Model CSS</h2><p>Amati content, padding, border, dan margin.</p></div>\n</body></html>",
              "style.css": ".kartu {\n  width: 280px;\n  padding: 20px;\n  border: 3px solid #356b54;\n  margin: 32px auto;\n  background: #eaf3ed;\n}\n"
            },
            "task": "Ubah setiap nilai padding, border, dan margin. Jalankan setelah satu perubahan agar kamu dapat membandingkan hasilnya.",
            "note": "Contoh praktik baru yang menerapkan penjelasan box model pada PPT.",
            "mode": "preview"
          }
        ],
        "sourceSlides": "PPT Pertemuan 9 · slide 7–8",
        "playground": "JWL Multi-File Playground · index.html + style.css",
        "id": "m09-s06",
        "legacyIndex": 5
      },
      {
        "component": "7 · Independent Practice",
        "title": "Tugas mandiri: halaman daftar buku",
        "type": "CHALLENGE",
        "duration": "10 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Buat tampilan daftar buku sederhana dengan CSS eksternal. Fokus pada selector, warna, ukuran teks, dan box model."
          },
          {
            "type": "list",
            "items": [
              "Buat judul halaman dan daftar minimal tiga buku.",
              "Gunakan class untuk kartu buku dan id untuk judul utama.",
              "Terapkan font-family, color, background-color, dan text-align.",
              "Atur padding, border, serta margin pada setiap kartu.",
              "Gunakan :hover pada tautan atau tombol."
            ]
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Katalog Buku</title><link rel=\"stylesheet\" href=\"style.css\"></head><body>\n<header><h1 id=\"judul\">Katalog Buku</h1><p>Daftar bacaan pilihan</p></header>\n<main><article class=\"buku\"><h2>Belajar HTML</h2><p>Dasar struktur halaman web.</p></article><article class=\"buku\"><h2>CSS Praktis</h2><p>Mengatur tampilan halaman.</p></article><article class=\"buku\"><h2>JavaScript Dasar</h2><p>Membuat halaman interaktif.</p></article></main>\n</body></html>",
              "style.css": "/* Lengkapi aturan CSS di bawah ini */\nbody { font-family: Arial, sans-serif; background: #f4f6f5; }\n#judul { color: #245b46; }\n.buku {\n  /* TODO: tambahkan padding, margin, border, dan background */\n}\n"
            },
            "task": "Lengkapi aturan .buku. Pastikan tiga kartu tampil terpisah dan mudah dibaca.",
            "note": "Tugas mandiri disusun sebagai penerapan tujuan RPS; bukan listing dari PPT.",
            "mode": "preview"
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 7; PPT Pertemuan 9 · slide 6–10",
        "playground": "JWL Multi-File Playground · index.html + style.css",
        "id": "m09-s07",
        "legacyIndex": 6
      },
      {
        "component": "8 · Knowledge Check",
        "title": "Uji pemahaman CSS",
        "type": "CHECKPOINT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih jawaban yang paling tepat."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "File CSS eksternal umumnya memiliki ekstensi ...",
                "options": [
                  ".html",
                  ".css",
                  ".js",
                  ".php"
                ],
                "answer": 1,
                "explanation": "PPT menjelaskan bahwa file stylesheet eksternal menggunakan akhiran .css."
              },
              {
                "question": "Selector id pada CSS diawali dengan ...",
                "options": [
                  "Titik (.)",
                  "Pagar (#)",
                  "Kurung siku",
                  "Garis miring"
                ],
                "answer": 1,
                "explanation": "PPT mencontohkan selector id dengan tanda #."
              },
              {
                "question": "Jarak antara content dan border disebut ...",
                "options": [
                  "Margin",
                  "Padding",
                  "Outline",
                  "Gap"
                ],
                "answer": 1,
                "explanation": "Padding adalah jarak bagian dalam antara content dan border."
              },
              {
                "question": "Pseudo-class untuk kondisi pointer berada di atas elemen adalah ...",
                "options": [
                  ":visited",
                  ":active",
                  ":hover",
                  ":first-child"
                ],
                "answer": 2,
                "explanation": ":hover diterapkan ketika pointer berada di atas elemen."
              }
            ]
          }
        ],
        "sourceSlides": "PPT Pertemuan 9 · slide 2–9",
        "playground": "Tidak ada.",
        "id": "m09-s08",
        "legacyIndex": 7
      },
      {
        "component": "9 · Summary & Completion",
        "title": "Ringkasan dan kriteria selesai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "CSS mengatur tampilan dokumen HTML.",
              "CSS dapat ditulis secara external, internal, atau inline.",
              "Selector memilih elemen; declaration berisi properti dan nilai.",
              "Satuan CSS dapat berupa statis dan relatif.",
              "Box model terdiri atas content, padding, border, dan margin."
            ]
          },
          {
            "type": "callout",
            "title": "Modul dinyatakan selesai jika",
            "text": "Kamu dapat menghubungkan file CSS eksternal, menggunakan selector, serta menerapkan properti dan box model pada halaman HTML."
          },
          {
            "type": "p",
            "text": "Modul berikutnya menggunakan CSS untuk membuat desain web yang menyesuaikan ukuran layar."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 7; PPT Pertemuan 9 · slide 1–10",
        "playground": "Tidak ada.",
        "id": "m09-s09",
        "legacyIndex": 8
      }
    ],
    "complexityScore": 2,
    "pathRationale": "CSS mencakup pemasangan stylesheet, selector, satuan, properti, pseudo-class, dan box model; latihan perlu memisahkan konsep styling dan tata letak.",
    "estimatedMinutes": 62,
    "learningPathMode": "adaptive-structured"
  },
  {
    "id": 10,
    "group": "02 · Programming logic",
    "title": "Desain Web Responsive",
    "description": "Membangun halaman yang nyaman digunakan di berbagai ukuran layar.",
    "level": "Menengah",
    "rps": {
      "meeting": 10,
      "pages": [
        7,
        8
      ],
      "outcomes": [
        "Menganalisis dan membuat desain web responsive.",
        "Merancang halaman index web responsive."
      ]
    },
    "sourceFiles": [
      "Pertemuan 10 - Java Web.pptx · slide 1–7"
    ],
    "topics": [
      "Konsep responsive design",
      "Membuat layout halaman",
      "Media query dan penyesuaian layar"
    ],
    "summary": "Membangun halaman yang nyaman digunakan di berbagai ukuran layar.",
    "steps": [
      {
        "component": "1 · Orientasi dan konteks",
        "title": "Desain web responsive: satu halaman, banyak ukuran layar",
        "type": "READING",
        "duration": "3 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Website dapat dibuka dari komputer, tablet, maupun ponsel. Lebar layar dan cara pengguna berinteraksi berbeda, sehingga layout yang hanya cocok untuk satu ukuran layar dapat menjadi sulit digunakan pada perangkat lain."
          },
          {
            "type": "p",
            "text": "Responsive design adalah pendekatan agar tata letak dan elemen halaman menyesuaikan ukuran layar. PPT menggunakan contoh tema website perpustakaan dengan kolom menu, berita, dan buku populer."
          },
          {
            "type": "callout",
            "title": "Gagasan utama",
            "text": "Responsive bukan sekadar mengecilkan seluruh halaman. Kita mengatur ulang lebar, posisi, dan susunan elemen berdasarkan ruang yang tersedia."
          }
        ],
        "sourceSlides": "PPT Pertemuan 10 · slide 1; RPS JAVA WEB · halaman 7–8",
        "playground": "Tidak ada.",
        "id": "m10-s01",
        "legacyIndex": 0
      },
      {
        "component": "2 · Learning Objectives",
        "title": "Kemampuan yang akan dicapai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Setelah menyelesaikan modul ini, kamu diharapkan mampu:"
          },
          {
            "type": "list",
            "items": [
              "Menjelaskan konsep responsive design.",
              "Membuat struktur halaman index untuk tema website perpustakaan.",
              "Menggunakan meta viewport.",
              "Menyusun kolom header, menu, konten utama, sidebar, dan footer.",
              "Menggunakan media query untuk menyesuaikan layout pada ukuran layar berbeda."
            ]
          },
          {
            "type": "callout",
            "title": "Acuan RPS",
            "text": "RPS pertemuan 10 meminta mahasiswa menganalisis dan membuat desain web responsive serta merancang halaman index web responsive."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 7–8; PPT Pertemuan 10 · slide 1–7",
        "playground": "Tidak ada.",
        "id": "m10-s02",
        "legacyIndex": 1
      },
      {
        "component": "3 · Materi Dosen",
        "title": "Struktur halaman dan file proyek",
        "type": "CONCEPT",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT meminta mahasiswa menentukan tema, membuat sketsa atau blueprint, lalu menyiapkan folder proyek. Contohnya adalah website perpustakaan bernama perpus."
          },
          {
            "type": "list",
            "items": [
              "Folder perpus menjadi folder utama website.",
              "Folder images menyimpan gambar.",
              "Folder css menyimpan file stylesheet.",
              "File index.html menjadi halaman utama yang dipanggil melalui browser."
            ]
          },
          {
            "type": "snippet",
            "language": "html",
            "caption": "Struktur HTML halaman responsive · rekonstruksi dari PPT slide 5–7",
            "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Website Responsive</title>\n  <link rel=\"stylesheet\" href=\"css/main.css\">\n</head>\n<body>\n  <div class=\"container\">\n    <header class=\"header\"><h1>Perpustakaan XYZ</h1></header>\n    <main class=\"main\">\n      <nav class=\"left\">Menu</nav>\n      <section class=\"middle\">Berita</section>\n      <aside class=\"right\">Buku Populer</aside>\n    </main>\n    <footer class=\"footer\">Copyright 2026</footer>\n  </div>\n</body>\n</html>",
            "sourceRef": "PPT Pertemuan 10 · slide 5–7",
            "sourceStatus": "Rekonstruksi struktur HTML dari listing yang tersebar pada slide 5–7; nama file CSS diselaraskan menjadi css/main.css.",
            "execution": "display-only"
          }
        ],
        "sourceSlides": "PPT Pertemuan 10 · slide 1, 5–7",
        "playground": "Cuplikan HTML dapat diedit dan dijalankan; latihan dua file ada pada demonstrasi.",
        "id": "m10-s03",
        "legacyIndex": 2
      },
      {
        "component": "4 · Pelengkap RPS",
        "title": "Viewport, media query, dan audit kode sumber",
        "type": "CONCEPT",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Meta viewport memberi tahu browser agar lebar layout mengikuti lebar perangkat. Media query menerapkan aturan CSS hanya ketika kondisi media, misalnya lebar layar, terpenuhi."
          },
          {
            "type": "list",
            "items": [
              "@media screen and (max-width: 1080px) dapat mengatur ulang container dan kolom.",
              "@media screen and (max-width: 780px) dapat mengubah kolom menjadi susunan vertikal.",
              "Gunakan max-width: 100% pada gambar agar gambar tidak melampaui area konten.",
              "Gunakan box-sizing: border-box agar perhitungan lebar lebih mudah diprediksi."
            ]
          },
          {
            "type": "callout",
            "title": "Audit sumber",
            "text": "PPT slide 2–4 mengandung beberapa deklarasi yang terpotong/tertukar, misalnya padding margin box-sizing dalam satu baris, ejaan backgroud, font-color, dan font-wight. Kesalahan sumber dipertahankan dalam catatan; contoh latihan di bawah adalah rekonstruksi yang diperbaiki."
          }
        ],
        "sourceSlides": "PPT Pertemuan 10 · slide 2–4; RPS JAVA WEB · halaman 7–8",
        "playground": "Tidak ada.",
        "id": "m10-s04",
        "legacyIndex": 3
      },
      {
        "id": "m10-viewport-structure",
        "component": "3 · Materi Dosen",
        "title": "Menyiapkan viewport dan struktur halaman responsive",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT menempatkan meta viewport pada bagian head agar lebar layout mengikuti lebar perangkat. Halaman contoh kemudian dibagi menjadi container, header, main, kolom kiri, tengah, kanan, dan footer."
          },
          {
            "type": "list",
            "items": [
              "width=device-width membuat lebar viewport mengikuti lebar perangkat.",
              "initial-scale=1.0 menetapkan skala awal halaman.",
              "Struktur container dan kolom memberi kerangka yang kemudian diatur oleh CSS.",
              "Folder images dan css dipisahkan dari file index.html pada contoh proyek perpustakaan."
            ]
          },
          {
            "type": "snippet",
            "language": "html",
            "caption": "Meta viewport dan kerangka halaman · PPT slide 5–7",
            "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Website Responsive</title>\n  <link rel=\"stylesheet\" href=\"css/main.css\">\n</head>\n<body>\n  <div class=\"container\">\n    <header class=\"header\">Perpustakaan XYZ</header>\n    <main class=\"main\">\n      <aside class=\"left\">Menu</aside>\n      <section class=\"middle\">Berita</section>\n      <aside class=\"right\">Buku populer</aside>\n    </main>\n    <footer class=\"footer\">Informasi situs</footer>\n  </div>\n</body>\n</html>",
            "sourceRef": "PPT Pertemuan 10 · slide 5–7",
            "sourceStatus": "Pendalaman materi dosen",
            "execution": "display-only",
            "note": "Struktur disusun ulang agar tag pembuka/penutup terbaca; nama bagian dan meta viewport mengikuti contoh PPT."
          }
        ],
        "sourceSlides": "PPT Pertemuan 10 · slide 1, 5–7",
        "playground": "Inline HTML Playground tersedia tepat di bawah contoh.",
        "legacyIndex": null
      },
      {
        "id": "m10-breakpoints",
        "component": "3 · Materi Dosen",
        "title": "Membaca breakpoint dan media query",
        "type": "CONCEPT",
        "duration": "6 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Media query menerapkan aturan CSS ketika kondisi layar memenuhi batas tertentu. PPT memberi contoh perubahan lebar container dan kolom pada layar di bawah 1080 piksel dan 780 piksel."
          },
          {
            "type": "list",
            "items": [
              "Breakpoint adalah batas ukuran layar untuk mengganti aturan tampilan.",
              "Pada layar yang lebih kecil, kolom dapat dibuat melebar penuh dan float dihentikan.",
              "Gambar perlu dibatasi agar tidak melampaui lebar area kontennya.",
              "Nilai breakpoint harus diuji pada beberapa lebar viewport, bukan hanya satu ukuran."
            ]
          },
          {
            "type": "snippet",
            "language": "css",
            "caption": "Media query untuk layar lebih kecil · rekonstruksi dari PPT",
            "code": "@media screen and (max-width: 780px) {\n  .header,\n  .footer {\n    text-align: center;\n  }\n\n  .left,\n  .middle,\n  .right {\n    width: 100%;\n    float: none;\n  }\n\n  img {\n    max-width: 100%;\n    height: auto;\n  }\n}",
            "sourceRef": "PPT Pertemuan 10 · slide 4–6",
            "sourceStatus": "Rekonstruksi pembelajaran",
            "execution": "display-only",
            "note": "PPT menampilkan media query dengan pemformatan baris yang terpecah. Aturan di atas disusun kembali dari properti dan breakpoint yang terlihat; bukan salinan verbatim."
          }
        ],
        "sourceSlides": "PPT Pertemuan 10 · slide 2–6",
        "playground": "Inline CSS Playground tersedia tepat di bawah contoh.",
        "legacyIndex": null
      },
      {
        "component": "5 · Demonstrasi",
        "title": "Demonstrasi layout perpustakaan responsive",
        "type": "GUIDED",
        "duration": "8 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Workspace berikut menggunakan dua file. Coba ubah lebar jendela preview atau gunakan mode responsive browser untuk melihat perpindahan tiga kolom menjadi satu kolom."
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>Perpustakaan XYZ</title><link rel=\"stylesheet\" href=\"main.css\"></head><body>\n<div class=\"container\"><header class=\"header\"><h1>Perpustakaan XYZ</h1></header><div class=\"layout\"><nav class=\"left\"><h2>Menu</h2><a href=\"#\">Home</a><a href=\"#\">Daftar Buku</a><a href=\"#\">Login</a></nav><main class=\"middle\"><h2>Berita</h2><p>Informasi terbaru dari perpustakaan.</p><div class=\"cover\">Sampul Buku</div></main><aside class=\"right\"><h2>Buku Populer</h2><a href=\"#\">Web Design</a><a href=\"#\">Pemrograman</a></aside></div><footer class=\"footer\">Copyright 2026</footer></div>\n</body></html>",
              "main.css": "* { box-sizing: border-box; }\nbody { margin: 0; font-family: Arial, sans-serif; background: #dedede; color: #26352e; }\n.container { max-width: 1080px; margin: 20px auto; padding: 12px; background: white; }\n.header, .footer { padding: 18px; background: #d9d4ff; text-align: center; }\n.layout { display: grid; grid-template-columns: 220px minmax(0,1fr) 220px; gap: 14px; margin: 14px 0; }\n.left, .middle, .right { padding: 14px; border: 1px solid #dedede; min-width: 0; }\n.left a, .right a { display: block; padding: 8px; border-bottom: 1px solid #ddd; }\n.cover { min-height: 120px; display: grid; place-items: center; background: #eaf1ed; }\n@media (max-width: 780px) { .layout { grid-template-columns: 1fr; } .header, .footer { text-align: center; } }\n"
            },
            "task": "Ubah breakpoint 780px menjadi 600px. Lihat pada ukuran berapa kolom berubah menjadi satu kolom.",
            "note": "Rekonstruksi modern dari rancangan tiga kolom dan media query pada PPT. Nilai dan nama class dirapikan agar dapat dijalankan.",
            "mode": "preview"
          }
        ],
        "sourceSlides": "PPT Pertemuan 10 · slide 1–7",
        "playground": "JWL Multi-File Playground · index.html + main.css",
        "id": "m10-s05",
        "legacyIndex": 4
      },
      {
        "component": "6 · Guided Practice",
        "title": "Latihan terbimbing: memperbaiki media query",
        "type": "GUIDED",
        "duration": "8 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT menampilkan beberapa breakpoint dan perubahan lebar kolom. Latihan ini meminta kamu menguji perubahan layout dengan ukuran layar yang berbeda."
          },
          {
            "type": "list",
            "items": [
              "Ubah grid-template-columns pada layout desktop.",
              "Tambahkan breakpoint tablet untuk mengurangi lebar sidebar.",
              "Tambahkan breakpoint ponsel untuk membuat satu kolom.",
              "Pastikan gambar dan teks tidak keluar dari container.",
              "Bandingkan tampilan sebelum dan sesudah breakpoint."
            ]
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>Latihan Breakpoint</title><link rel=\"stylesheet\" href=\"responsive.css\"></head><body><main class=\"container\"><header>Header</header><nav>Menu</nav><article>Konten utama website</article><aside>Sidebar</aside><footer>Footer</footer></main></body></html>",
              "responsive.css": "* { box-sizing: border-box; }\n.container { display: grid; grid-template-columns: 220px 1fr 220px; gap: 12px; max-width: 1000px; margin: 20px auto; }\nheader, footer { grid-column: 1 / -1; padding: 20px; background: #e5e2ff; }\nnav, article, aside { min-height: 160px; padding: 18px; background: #eef5f0; }\n@media (max-width: 900px) { .container { grid-template-columns: 180px 1fr; } aside { grid-column: 1 / -1; } }\n@media (max-width: 600px) { .container { grid-template-columns: 1fr; } header, footer, aside { grid-column: auto; } }\n"
            },
            "task": "Coba ubah breakpoint tablet dan ponsel. Perhatikan posisi aside pada ukuran menengah dan kecil.",
            "note": "Latihan tambahan yang mengoperasionalkan media query pada PPT."
          }
        ],
        "sourceSlides": "PPT Pertemuan 10 · slide 2–7",
        "playground": "JWL Multi-File Playground · index.html + responsive.css",
        "id": "m10-s06",
        "legacyIndex": 5
      },
      {
        "component": "7 · Independent Practice",
        "title": "Tugas mandiri: halaman index perpustakaan",
        "type": "CHALLENGE",
        "duration": "12 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Buat halaman index bertema perpustakaan dengan tiga bagian utama: menu, berita, dan buku populer. Halaman harus tetap dapat digunakan pada layar sempit."
          },
          {
            "type": "list",
            "items": [
              "Lengkapi menu minimal tiga tautan.",
              "Tambahkan satu berita dan satu area gambar pengganti.",
              "Buat daftar buku populer.",
              "Terapkan tiga layout: desktop, tablet, dan ponsel.",
              "Tuliskan breakpoint yang kamu pilih dan jelaskan alasannya."
            ]
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>Perpustakaan XYZ</title><link rel=\"stylesheet\" href=\"main.css\"></head><body><div class=\"container\"><header><h1>Perpustakaan XYZ</h1></header><div class=\"layout\"><nav><h2>Menu</h2><a href=\"#\">Home</a><a href=\"#\">Daftar Buku</a><a href=\"#\">Login</a></nav><main><h2>Berita</h2><p>Selamat datang di perpustakaan.</p><div class=\"image-placeholder\">Area gambar</div></main><aside><h2>Buku Populer</h2><ul><li>Web Design</li><li>Pemrograman</li><li>Database</li></ul></aside></div><footer>Copyright 2026</footer></div></body></html>",
              "main.css": "* { box-sizing: border-box; }\nbody { margin: 0; font-family: Verdana, Arial, sans-serif; background: #dedede; }\n.container { max-width: 1080px; margin: 20px auto; padding: 12px; background: white; }\nheader, footer { padding: 18px; background: #d9d4ff; text-align: center; }\n.layout { display: grid; grid-template-columns: 220px 1fr 220px; gap: 12px; margin: 12px 0; }\nnav, main, aside { padding: 14px; border: 1px solid #ddd; min-width: 0; }\na { display: block; padding: 8px 4px; color: #333; }\n.image-placeholder { min-height: 140px; background: #e7eee9; display: grid; place-items: center; }\n@media (max-width: 900px) { .layout { grid-template-columns: 30% 1fr; } aside { grid-column: 1 / -1; } }\n@media (max-width: 620px) { .layout { grid-template-columns: 1fr; } aside { grid-column: auto; } }\n"
            },
            "task": "Lengkapi desain sesuai kriteria. Kamu boleh mengubah warna dan ukuran, tetapi pastikan layout tetap responsif.",
            "note": "Tugas mandiri berbasis RPS dan contoh website perpustakaan pada PPT.",
            "mode": "preview"
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 7–8; PPT Pertemuan 10 · slide 1–7",
        "playground": "JWL Multi-File Playground · index.html + main.css",
        "id": "m10-s07",
        "legacyIndex": 6
      },
      {
        "component": "8 · Knowledge Check",
        "title": "Uji pemahaman responsive design",
        "type": "CHECKPOINT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih jawaban yang paling tepat."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Tag meta yang membantu browser menyesuaikan viewport dengan lebar perangkat adalah ...",
                "options": [
                  "charset",
                  "viewport",
                  "author",
                  "refresh"
                ],
                "answer": 1,
                "explanation": "PPT menampilkan meta name=viewport dengan width=device-width dan initial-scale=1.0."
              },
              {
                "question": "Aturan CSS yang diterapkan berdasarkan lebar layar disebut ...",
                "options": [
                  "Media query",
                  "Selector id",
                  "Inline style",
                  "Keyframe"
                ],
                "answer": 0,
                "explanation": "Media query memungkinkan aturan CSS aktif pada kondisi media tertentu."
              },
              {
                "question": "Folder yang disiapkan PPT untuk menyimpan stylesheet adalah ...",
                "options": [
                  "images",
                  "css",
                  "data",
                  "scripts"
                ],
                "answer": 1,
                "explanation": "PPT meminta folder images dan css di dalam folder perpus."
              },
              {
                "question": "Tujuan utama responsive design adalah ...",
                "options": [
                  "Menghapus HTML",
                  "Menyesuaikan tampilan dengan perangkat",
                  "Membuat semua teks menjadi kecil",
                  "Mengganti server"
                ],
                "answer": 1,
                "explanation": "Responsive design memberi pengalaman yang lebih optimal pada berbagai ukuran perangkat."
              }
            ]
          }
        ],
        "sourceSlides": "PPT Pertemuan 10 · slide 1–7; RPS JAVA WEB · halaman 7–8",
        "playground": "Tidak ada.",
        "id": "m10-s08",
        "legacyIndex": 7
      },
      {
        "component": "9 · Summary & Completion",
        "title": "Ringkasan dan kriteria selesai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Responsive design menyesuaikan tampilan website dengan ukuran perangkat.",
              "Meta viewport membantu browser menggunakan lebar perangkat.",
              "Layout dapat dibangun dari header, menu, konten, sidebar, dan footer.",
              "Media query mengubah aturan CSS berdasarkan breakpoint.",
              "Struktur file proyek perlu konsisten agar index.html dapat memanggil CSS dan aset."
            ]
          },
          {
            "type": "callout",
            "title": "Modul dinyatakan selesai jika",
            "text": "Kamu dapat membuat halaman index perpustakaan dengan layout yang menyesuaikan layar desktop, tablet, dan ponsel."
          },
          {
            "type": "p",
            "text": "Modul berikutnya kembali membahas JavaScript yang dijalankan oleh browser dan pemanggilan file script terpisah."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 7–8; PPT Pertemuan 10 · slide 1–7",
        "playground": "Tidak ada.",
        "id": "m10-s09",
        "legacyIndex": 8
      }
    ],
    "complexityScore": 2,
    "pathRationale": "Responsive design menggabungkan struktur halaman, viewport, kolom, media query, dan pengujian pada beberapa ukuran layar.",
    "estimatedMinutes": 65,
    "learningPathMode": "adaptive-structured"
  },
  {
    "id": 11,
    "group": "02 · Programming logic",
    "title": "JavaScript dan Browser Navigator",
    "description": "Memahami bagaimana JavaScript dijalankan dan berinteraksi dengan browser.",
    "level": "Dasar",
    "rps": {
      "meeting": 11,
      "pages": [
        8
      ],
      "outcomes": [
        "Menganalisis kebutuhan dan penulisan JavaScript dengan file terpisah dari HTML.",
        "Memahami JavaScript sebagai script pada dokumen HTML dan browser (navigator)."
      ]
    },
    "sourceFiles": [
      "Pertemuan 11- Java Web.pptx · slide 1–5"
    ],
    "topics": [
      "JavaScript pada dokumen HTML",
      "Browser dan navigator",
      "Pemanggilan file script terpisah"
    ],
    "summary": "Memahami bagaimana JavaScript dijalankan dan berinteraksi dengan browser.",
    "steps": [
      {
        "component": "1 · Orientasi dan konteks",
        "title": "JavaScript berjalan di browser pengguna",
        "type": "READING",
        "duration": "3 menit",
        "blocks": [
          {
            "type": "p",
            "text": "JavaScript adalah bahasa skrip sisi client yang dikenal browser. Ketika browser membuka dokumen HTML, script JavaScript yang tertanam atau dipanggil dari file terpisah dapat dijalankan untuk memberi respons pada halaman."
          },
          {
            "type": "p",
            "text": "RPS menyebut JavaScript dan browser (navigator). Artinya, selain memahami dokumen HTML yang memanggil script, mahasiswa perlu mengenali informasi lingkungan browser yang dapat dibaca melalui objek navigator."
          },
          {
            "type": "callout",
            "title": "Gagasan utama",
            "text": "HTML menjadi dokumen yang memuat script. Browser menjalankan JavaScript dan menyediakan objek seperti navigator untuk membaca informasi lingkungan client."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 8; PPT Pertemuan 11 · slide 1, 3–5",
        "playground": "Tidak ada.",
        "id": "m11-s01",
        "legacyIndex": 0
      },
      {
        "component": "2 · Learning Objectives",
        "title": "Kemampuan yang akan dicapai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Setelah mempelajari modul ini, kamu diharapkan mampu:"
          },
          {
            "type": "list",
            "items": [
              "Menjelaskan JavaScript sebagai script sisi client.",
              "Menjelaskan hubungan dokumen HTML, browser, dan file JavaScript.",
              "Memisahkan kode JavaScript ke file eksternal.",
              "Mengenali objek navigator dan membaca properti browser yang tersedia.",
              "Menguji pemanggilan file JavaScript melalui browser."
            ]
          },
          {
            "type": "callout",
            "title": "Acuan RPS",
            "text": "RPS pertemuan 11 menekankan penulisan JavaScript yang terpisah dari HTML dan browser (navigator) yang memanggil halaman berisi script."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 8; PPT Pertemuan 11 · slide 1, 3",
        "playground": "Tidak ada.",
        "id": "m11-s02",
        "legacyIndex": 1
      },
      {
        "component": "3 · Materi Dosen",
        "title": "JavaScript pada browser dan file eksternal",
        "type": "CONCEPT",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT menjelaskan JavaScript sebagai script sisi client yang dikenal browser. Kode dapat ditempatkan di dokumen HTML atau disimpan pada file eksternal."
          },
          {
            "type": "snippet",
            "language": "html",
            "caption": "Contoh pemanggilan file JavaScript eksternal · PPT slide 3",
            "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>JavaScript Eksternal</title>\n</head>\n<body>\n  <script src=\"xxx.js\"></script>\n  <p>The actual script is in an external script file called \"xxx.js\".</p>\n</body>\n</html>",
            "sourceRef": "PPT Pertemuan 11 · slide 3",
            "sourceStatus": "Materi dosen",
            "execution": "display-only",
            "note": "Nama xxx.js dipertahankan sebagaimana contoh sumber. Saat praktik, nama file harus sama dengan file yang tersedia."
          },
          {
            "type": "p",
            "text": "RPS menggunakan istilah browser (navigator). Objek navigator adalah objek browser yang dapat memberi informasi lingkungan client, misalnya bahasa browser, status online, dan user agent."
          },
          {
            "type": "snippet",
            "language": "javascript",
            "caption": "Contoh membaca informasi navigator · pelengkap RPS",
            "code": "const info = {\n  bahasa: navigator.language,\n  online: navigator.onLine,\n  userAgent: navigator.userAgent\n};\nconsole.log(info);",
            "sourceRef": "RPS JAVA WEB · halaman 8 · pelengkap; bukan listing PPT",
            "sourceStatus": "Pelengkap RPS",
            "execution": "display-only",
            "note": "Properti navigator ditambahkan untuk mengoperasionalkan istilah browser (navigator) pada RPS. User agent tidak selalu dapat diandalkan untuk mengenali browser secara pasti."
          }
        ],
        "sourceSlides": "PPT Pertemuan 11 · slide 1, 3; RPS JAVA WEB · halaman 8",
        "playground": "Editor HTML/JavaScript dan multi-file tersedia pada demonstrasi.",
        "id": "m11-s03",
        "legacyIndex": 2
      },
      {
        "component": "4 · Pelengkap RPS",
        "title": "Memahami objek navigator dan lokasi file",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "navigator.language memberikan preferensi bahasa browser, misalnya id-ID atau en-US.",
              "navigator.onLine menunjukkan status koneksi menurut browser; nilai ini bukan jaminan bahwa sebuah server tertentu dapat dijangkau.",
              "navigator.userAgent berisi string identifikasi browser/perangkat, tetapi formatnya dapat berubah dan tidak cocok dijadikan satu-satunya dasar keputusan.",
              "Atribut src pada elemen script menunjuk file JavaScript. Path relatif dihitung dari lokasi file HTML.",
              "Atribut defer dapat digunakan agar file eksternal diproses setelah dokumen selesai diparsing. Ini pelengkap modern, bukan sintaks utama pada PPT."
            ]
          },
          {
            "type": "callout",
            "title": "Penting",
            "text": "Jika HTML memanggil program.js, file tersebut harus benar-benar tersedia pada lokasi dan nama yang sama. Salah nama atau salah path menyebabkan script tidak dimuat."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 8; PPT Pertemuan 11 · slide 3",
        "playground": "Tidak ada.",
        "id": "m11-s04",
        "legacyIndex": 3
      },
      {
        "id": "m11-function-arguments-return",
        "component": "3 · Materi Dosen",
        "title": "Fungsi, argumen, dan nilai kembali",
        "type": "CONCEPT",
        "duration": "6 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT memperlihatkan fungsi yang dipanggil melalui tombol, fungsi dengan argumen, dan fungsi yang mengembalikan nilai. Fungsi mengelompokkan instruksi agar dapat dipanggil saat diperlukan."
          },
          {
            "type": "list",
            "items": [
              "Fungsi tanpa argumen dipanggil dengan nama fungsi diikuti tanda kurung.",
              "Argumen mengirim nilai ke fungsi ketika fungsi dipanggil.",
              "return mengirimkan hasil dari fungsi kembali ke bagian pemanggil.",
              "Satu fungsi dapat dipanggil beberapa kali dengan argumen yang berbeda."
            ]
          },
          {
            "type": "snippet",
            "language": "javascript",
            "caption": "Fungsi dengan argumen dan return · rekonstruksi PPT",
            "code": "function salam(nama) {\n  return 'Halo, ' + nama + '!';\n}\n\nfunction jumlah(a, b) {\n  return a + b;\n}\n\nconsole.log(salam('Mahasiswa'));\nconsole.log(jumlah(2, 3));",
            "sourceRef": "PPT Pertemuan 11 · slide 4–5",
            "sourceStatus": "Rekonstruksi pembelajaran",
            "execution": "display-only",
            "note": "Struktur fungsi, argumen, dan return mengikuti contoh PPT. Nama fungsi dan output disederhanakan untuk demonstrasi."
          }
        ],
        "sourceSlides": "PPT Pertemuan 11 · slide 4–5",
        "playground": "Inline JavaScript Playground tersedia tepat di bawah contoh.",
        "legacyIndex": null
      },
      {
        "component": "5 · Demonstrasi",
        "title": "Demonstrasi index.html memanggil program.js",
        "type": "GUIDED",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Demonstrasi ini memperlihatkan dua file: index.html menjadi dokumen utama dan program.js berisi instruksi JavaScript. Script menampilkan informasi browser pada elemen halaman."
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>Browser Navigator</title><script src=\"program.js\" defer></script></head><body>\n<h1>Informasi Browser</h1><ul><li>Bahasa: <span id=\"bahasa\"></span></li><li>Status online: <span id=\"online\"></span></li></ul><p id=\"agent\"></p>\n</body></html>",
              "program.js": "document.getElementById('bahasa').textContent = navigator.language;\ndocument.getElementById('online').textContent = navigator.onLine ? 'Online' : 'Offline';\ndocument.getElementById('agent').textContent = 'Informasi browser tersedia melalui navigator.userAgent.';\n"
            },
            "task": "Tekan Jalankan. Periksa apakah informasi bahasa dan status online tampil. Ubah file program.js untuk menampilkan properti navigator lain yang tersedia.",
            "note": "Contoh navigator merupakan pelengkap RPS. Pola pemanggilan file eksternal mengikuti PPT.",
            "mode": "preview"
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 8; PPT Pertemuan 11 · slide 3",
        "playground": "JWL Multi-File Playground · index.html + program.js",
        "id": "m11-s05",
        "legacyIndex": 4
      },
      {
        "component": "6 · Guided Practice",
        "title": "Latihan terbimbing: periksa file JavaScript",
        "type": "GUIDED",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Uji bagaimana browser memuat script dari file yang berbeda. Latihan ini menekankan ketepatan nama file dan pemisahan tanggung jawab."
          },
          {
            "type": "list",
            "items": [
              "Ubah nama file program.js menjadi latihan.js melalui tab editor (buat file baru jika perlu).",
              "Ubah atribut src pada index.html agar menunjuk latihan.js.",
              "Pindahkan salah satu pesan ke file JavaScript eksternal.",
              "Jalankan dan amati hasilnya.",
              "Ubah nama src secara sengaja menjadi file yang tidak tersedia, lalu perhatikan bahwa instruksi JavaScript tidak berjalan. Kembalikan nama file yang benar."
            ]
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Uji File Eksternal</title><script src=\"latihan.js\" defer></script></head><body><h1 id=\"judul\"></h1><p id=\"pesan\"></p></body></html>",
              "latihan.js": "document.getElementById('judul').textContent = 'File eksternal berhasil dimuat';\ndocument.getElementById('pesan').textContent = 'Nama file pada atribut src cocok dengan file yang tersedia.';\n"
            },
            "task": "Pastikan src=\"latihan.js\" cocok dengan tab file latihan.js. Jalankan dan lihat apakah pesan tampil.",
            "note": "Latihan tambahan untuk memahami langkah pemanggilan file eksternal."
          }
        ],
        "sourceSlides": "PPT Pertemuan 11 · slide 3; RPS JAVA WEB · halaman 8",
        "playground": "JWL Multi-File Playground · index.html + latihan.js",
        "id": "m11-s06",
        "legacyIndex": 5
      },
      {
        "component": "7 · Independent Practice",
        "title": "Tugas mandiri: kartu informasi browser",
        "type": "CHALLENGE",
        "duration": "9 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Buat kartu yang menampilkan bahasa browser, status online, dan jumlah panjang string user agent. Jangan menampilkan seluruh user agent jika terlalu panjang; cukup ringkas."
          },
          {
            "type": "list",
            "items": [
              "Buat file index.html dan program.js.",
              "Tampilkan navigator.language.",
              "Tampilkan navigator.onLine sebagai Online atau Offline.",
              "Tampilkan panjang navigator.userAgent menggunakan .length.",
              "Tambahkan penjelasan bahwa informasi browser dapat berbeda pada setiap perangkat."
            ]
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Kartu Browser</title><script src=\"program.js\" defer></script></head><body><h1>Ringkasan Browser</h1><dl><dt>Bahasa</dt><dd id=\"bahasa\"></dd><dt>Koneksi</dt><dd id=\"koneksi\"></dd><dt>Panjang user agent</dt><dd id=\"panjang\"></dd></dl></body></html>",
              "program.js": "// TODO: isi tiga elemen berikut menggunakan navigator.\ndocument.getElementById('bahasa').textContent = navigator.language;\ndocument.getElementById('koneksi').textContent = navigator.onLine ? 'Online' : 'Offline';\ndocument.getElementById('panjang').textContent = navigator.userAgent.length + ' karakter';\n"
            },
            "task": "Periksa hasil setiap properti. Coba jalankan pada browser lain jika tersedia dan bandingkan hasilnya.",
            "note": "Tugas mandiri pelengkap RPS, bukan contoh listing pada PPT.",
            "mode": "preview"
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 8",
        "playground": "JWL Multi-File Playground · index.html + program.js",
        "id": "m11-s07",
        "legacyIndex": 6
      },
      {
        "component": "8 · Knowledge Check",
        "title": "Uji pemahaman JavaScript dan browser",
        "type": "CHECKPOINT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih jawaban yang paling tepat."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "JavaScript yang disebut pada PPT berjalan di sisi ...",
                "options": [
                  "Database",
                  "Client/browser",
                  "Compiler CSS",
                  "File gambar"
                ],
                "answer": 1,
                "explanation": "PPT menjelaskan JavaScript sebagai script sisi client yang dikenal browser."
              },
              {
                "question": "Atribut untuk memanggil file eksternal pada tag script adalah ...",
                "options": [
                  "href",
                  "src",
                  "action",
                  "method"
                ],
                "answer": 1,
                "explanation": "PPT menggunakan script src=\"xxx.js\"."
              },
              {
                "question": "Objek browser yang digunakan untuk membaca informasi lingkungan client adalah ...",
                "options": [
                  "navigator",
                  "document.forms",
                  "Math",
                  "Array"
                ],
                "answer": 0,
                "explanation": "RPS secara eksplisit menyebut browser (navigator)."
              },
              {
                "question": "Apa yang terjadi jika nama pada src tidak cocok dengan file yang tersedia?",
                "options": [
                  "Browser otomatis membuat file",
                  "Script eksternal tidak berhasil dimuat",
                  "HTML berubah menjadi CSS",
                  "Database terhapus"
                ],
                "answer": 1,
                "explanation": "Browser hanya dapat memuat file pada path yang benar."
              }
            ]
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 8; PPT Pertemuan 11 · slide 3",
        "playground": "Tidak ada.",
        "id": "m11-s08",
        "legacyIndex": 7
      },
      {
        "component": "9 · Summary & Completion",
        "title": "Ringkasan dan kriteria selesai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "JavaScript dijalankan oleh browser pada sisi client.",
              "HTML dapat memuat JavaScript langsung atau memanggil file eksternal.",
              "Atribut src menentukan lokasi file JavaScript.",
              "Objek navigator menyediakan informasi lingkungan browser.",
              "Nama file dan path harus sesuai agar script berhasil dimuat."
            ]
          },
          {
            "type": "callout",
            "title": "Modul dinyatakan selesai jika",
            "text": "Kamu dapat membuat dua file yang saling terhubung dan menampilkan informasi browser menggunakan navigator."
          },
          {
            "type": "p",
            "text": "Modul berikutnya membahas variabel, tipe data, dan operator pada JavaScript."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 8; PPT Pertemuan 11 · slide 1–5",
        "playground": "Tidak ada.",
        "id": "m11-s09",
        "legacyIndex": 8
      }
    ],
    "complexityScore": 1,
    "pathRationale": "Fokus pada JavaScript sisi client, pemanggilan file eksternal, informasi browser, serta fungsi dasar.",
    "estimatedMinutes": 53,
    "learningPathMode": "adaptive-structured"
  },
  {
    "id": 12,
    "group": "02 · Programming logic",
    "title": "JavaScript: Tipe Data dan Variabel",
    "description": "Mengenali data yang digunakan JavaScript dan cara menyimpannya.",
    "level": "Dasar",
    "rps": {
      "meeting": 12,
      "pages": [
        9
      ],
      "outcomes": [
        "Membuat dan membedakan tipe numeric, string, dan Boolean.",
        "Mengenali tipe null serta operator pemberian nilai dalam JavaScript."
      ]
    },
    "sourceFiles": [
      "Pertemuan 11- Java Web.pptx · slide 1–3",
      "RPS JAVA WEB.pdf · halaman 9"
    ],
    "topics": [
      "Variabel dan deklarasi",
      "Tipe numeric, string, boolean, dan null",
      "Operator dan pemberian nilai"
    ],
    "summary": "Mengenali data yang digunakan JavaScript dan cara menyimpannya.",
    "steps": [
      {
        "component": "1 · Orientasi dan konteks",
        "title": "Variabel dan tipe data: menyimpan informasi untuk program",
        "type": "READING",
        "duration": "3 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Program membutuhkan tempat untuk menyimpan nilai sebelum nilai tersebut ditampilkan atau diolah. Pada JavaScript, variabel memberi nama pada nilai yang sedang digunakan."
          },
          {
            "type": "p",
            "text": "Nilainya dapat berupa angka, teks, Boolean, atau null. Memahami tipe data membantu kita memilih operasi yang sesuai."
          },
          {
            "type": "callout",
            "title": "Gagasan utama",
            "text": "Variabel adalah nama untuk mengakses nilai; tipe data menjelaskan jenis nilai yang disimpan."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 9; PPT Pertemuan 11 · slide 1–2",
        "playground": "Tidak ada.",
        "id": "m12-s01",
        "legacyIndex": 0
      },
      {
        "component": "2 · Learning Objectives",
        "title": "Kemampuan yang akan dicapai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Setelah menyelesaikan modul ini, kamu diharapkan mampu:"
          },
          {
            "type": "list",
            "items": [
              "Mendeklarasikan variabel JavaScript.",
              "Mengenali tipe numeric, string, Boolean, dan null.",
              "Memberi dan mengubah nilai variabel.",
              "Menggunakan operator assignment.",
              "Membedakan operator aritmatika, perbandingan, dan logika yang ditampilkan PPT."
            ]
          },
          {
            "type": "callout",
            "title": "Acuan RPS",
            "text": "RPS pertemuan 12 meminta mahasiswa membuat dan membedakan tipe numeric, string, dan Boolean; bahan kajian juga menyebut null dan operator pemberian nilai."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 9; PPT Pertemuan 11 · slide 1–2",
        "playground": "Tidak ada.",
        "id": "m12-s02",
        "legacyIndex": 1
      },
      {
        "component": "3 · Materi Dosen",
        "title": "Deklarasi variabel dan operator JavaScript",
        "type": "CONCEPT",
        "duration": "8 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT memberikan contoh variabel name dengan nilai string, lalu menampilkan nilainya menggunakan document.write()."
          },
          {
            "type": "snippet",
            "language": "html",
            "caption": "Deklarasi variabel · PPT Pertemuan 11 slide 3",
            "code": "<!DOCTYPE html>\n<html lang=\"id\"><body>\n<script type=\"text/javascript\">\n  var name = \"Hege\";\n  document.write(name);\n  document.write(\"<h1>\" + name + \"</h1>\");\n</script>\n</body></html>",
            "sourceRef": "PPT Pertemuan 11 · slide 3",
            "sourceStatus": "Materi dosen",
            "execution": "display-only",
            "note": "Baris dirapikan menjadi pernyataan terpisah; nama variabel dan nilai mengikuti PPT."
          },
          {
            "type": "p",
            "text": "PPT juga mencantumkan operator aritmatika (+, -, *, /, %, ++, --), operator penugasan (=, +=, -=, *=, /=, %=), operator perbandingan, dan operator logika (&&, ||, !)."
          },
          {
            "type": "snippet",
            "language": "javascript",
            "caption": "Contoh operator assignment · rekonstruksi dari tabel PPT",
            "code": "let total = 10;\ntotal += 5; // total menjadi 15\ntotal -= 2; // total menjadi 13\nconsole.log(total);",
            "sourceRef": "PPT Pertemuan 11 · slide 1–2",
            "sourceStatus": "Rekonstruksi",
            "execution": "display-only",
            "note": "Contoh kecil untuk mempraktikkan tabel operator penugasan pada PPT."
          }
        ],
        "sourceSlides": "PPT Pertemuan 11 · slide 1–3; RPS JAVA WEB · halaman 9",
        "playground": "Cuplikan HTML/JavaScript memiliki editor langsung.",
        "id": "m12-s03",
        "legacyIndex": 2
      },
      {
        "component": "4 · Pelengkap RPS",
        "title": "Numeric, string, Boolean, null, dan typeof",
        "type": "CONCEPT",
        "duration": "6 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Numeric: nilai angka seperti 25 atau 3.14.",
              "String: teks yang diapit tanda kutip, misalnya \"Java Web\".",
              "Boolean: nilai logika true atau false.",
              "Null: nilai kosong yang diberikan secara sengaja.",
              "typeof digunakan untuk memeriksa tipe nilai. Hasil typeof null adalah \"object\" karena perilaku historis JavaScript; ini bukan berarti null merupakan objek biasa."
            ]
          },
          {
            "type": "callout",
            "title": "Tambahan modern",
            "text": "PPT memakai var pada contoh. JavaScript modern juga menyediakan let dan const. Fokus RPS tetap pada pemahaman variabel dan tipe data; let/const hanya pengayaan."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 9; PPT Pertemuan 11 · slide 1–2",
        "playground": "Tidak ada.",
        "id": "m12-s04",
        "legacyIndex": 3
      },
      {
        "id": "m12-operator-groups",
        "component": "3 · Materi Dosen",
        "title": "Membedakan operator aritmetika, penugasan, perbandingan, dan logika",
        "type": "CONCEPT",
        "duration": "6 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT Pertemuan 11 mengelompokkan operator JavaScript menjadi operator aritmetika, penugasan, perbandingan, dan logika. Kelompok operator ini digunakan untuk menghitung nilai maupun mengevaluasi kondisi."
          },
          {
            "type": "list",
            "items": [
              "Aritmetika: +, -, *, /, %, ++, dan --.",
              "Penugasan: =, +=, -=, *=, /=, dan %=.",
              "Perbandingan: ==, !=, >, <, >=, dan <= menghasilkan nilai Boolean.",
              "Logika: &&, ||, dan ! menggabungkan atau membalik kondisi."
            ]
          },
          {
            "type": "snippet",
            "language": "javascript",
            "caption": "Contoh kelompok operator · PPT Pertemuan 11",
            "code": "let x = 6;\nlet y = 3;\n\nconsole.log(x + y);      // aritmetika\nx += 2;                  // penugasan\nconsole.log(x >= y);     // perbandingan\nconsole.log(x < 10 && y > 1); // logika",
            "sourceRef": "PPT Pertemuan 11 · slide 1–2",
            "sourceStatus": "Rekonstruksi pembelajaran",
            "execution": "display-only",
            "note": "Operator mengikuti daftar pada PPT. Nilai variabel disusun agar hasil tiap kelompok mudah diamati."
          }
        ],
        "sourceSlides": "PPT Pertemuan 11 · slide 1–2",
        "playground": "Inline JavaScript Playground tersedia tepat di bawah contoh.",
        "legacyIndex": null
      },
      {
        "component": "5 · Demonstrasi",
        "title": "Demonstrasi tipe data dan perubahan nilai",
        "type": "GUIDED",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Jalankan contoh dua file berikut. Perhatikan bahwa variabel dapat menyimpan jenis nilai yang berbeda, dan operator assignment dapat memperbarui nilai."
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Variabel JavaScript</title><script src=\"program.js\" defer></script></head><body><h1>Data JavaScript</h1><pre id=\"hasil\"></pre></body></html>",
              "program.js": "let umur = 20;\nlet nama = 'Peserta Demo';\nlet aktif = true;\nlet catatan = null;\nlet total = 10;\ntotal += 5;\n\nconst data = [umur, nama, aktif, catatan, total];\nconst label = ['numeric', 'string', 'Boolean', 'null', 'hasil assignment'];\ndocument.getElementById('hasil').textContent = data.map((nilai, i) => label[i] + ': ' + nilai + ' (typeof: ' + typeof nilai + ')').join('\\n');\n"
            },
            "task": "Jalankan, lalu ubah nilai umur, nama, aktif, dan total. Amati nilai dan hasil typeof.",
            "note": "Contoh praktik tambahan yang menggabungkan daftar tipe data RPS dan operator assignment PPT.",
            "mode": "preview"
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 9; PPT Pertemuan 11 · slide 1–2",
        "playground": "JWL Multi-File Playground · index.html + program.js",
        "id": "m12-s05",
        "legacyIndex": 4
      },
      {
        "component": "6 · Guided Practice",
        "title": "Latihan terbimbing: hitung total belanja",
        "type": "GUIDED",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Gunakan variabel untuk menyimpan nama barang, jumlah, dan harga. Hitung total menggunakan operator aritmatika dan assignment."
          },
          {
            "type": "list",
            "items": [
              "Buat variabel namaBarang bertipe string.",
              "Buat jumlah dan harga bertipe numeric.",
              "Hitung subtotal dengan perkalian.",
              "Gunakan += untuk menambahkan biaya lain.",
              "Tampilkan nilai dan tipe data masing-masing."
            ]
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Total Belanja</title><script src=\"program.js\" defer></script></head><body><h1>Ringkasan Belanja</h1><pre id=\"hasil\"></pre></body></html>",
              "program.js": "const namaBarang = 'Buku';\nlet jumlah = 3;\nlet harga = 12000;\nlet biayaTambahan = 2000;\nlet total = jumlah * harga;\ntotal += biayaTambahan;\n\ndocument.getElementById('hasil').textContent =\n  'Barang: ' + namaBarang + '\\nJumlah: ' + jumlah + '\\nHarga: ' + harga + '\\nTotal: ' + total;\n"
            },
            "task": "Ubah jumlah menjadi 5 dan harga menjadi 15000. Hitung perkiraan total sebelum menjalankan program.",
            "note": "Latihan terbimbing untuk mengoperasikan variabel dan operator."
          }
        ],
        "sourceSlides": "PPT Pertemuan 11 · slide 1–3; RPS JAVA WEB · halaman 9",
        "playground": "JWL Multi-File Playground · index.html + program.js",
        "id": "m12-s06",
        "legacyIndex": 5
      },
      {
        "component": "7 · Independent Practice",
        "title": "Tugas mandiri: profil data mahasiswa",
        "type": "CHALLENGE",
        "duration": "9 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Buat profil sederhana dengan setidaknya empat variabel: nama, semester, status aktif, dan catatan tambahan. Tampilkan juga tipe datanya."
          },
          {
            "type": "list",
            "items": [
              "Gunakan string untuk nama.",
              "Gunakan numeric untuk semester.",
              "Gunakan Boolean untuk status aktif.",
              "Gunakan null untuk catatan yang belum diisi.",
              "Tampilkan tipe data dengan typeof.",
              "Tambahkan satu operator assignment untuk mengubah semester atau jumlah SKS."
            ]
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Profil Mahasiswa</title><script src=\"program.js\" defer></script></head><body><h1>Profil Mahasiswa</h1><pre id=\"profil\"></pre></body></html>",
              "program.js": "const nama = 'Nama Mahasiswa';\nlet semester = 3;\nconst aktif = true;\nconst catatan = null;\nlet sks = 18;\nsks += 2;\n\nconst profil = { nama, semester, aktif, catatan, sks };\ndocument.getElementById('profil').textContent = Object.entries(profil).map(([k,v]) => `${k}: ${v} | ${typeof v}`).join('\\n');\n"
            },
            "task": "Ganti data contoh dengan data fiktif. Pastikan tipe data setiap variabel sesuai kebutuhan.",
            "note": "Tugas mandiri yang diturunkan dari capaian RPS."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 9",
        "playground": "JWL Multi-File Playground · index.html + program.js",
        "id": "m12-s07",
        "legacyIndex": 6
      },
      {
        "component": "8 · Knowledge Check",
        "title": "Uji pemahaman variabel dan tipe data",
        "type": "CHECKPOINT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih jawaban yang paling tepat."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Tipe data untuk menyimpan teks adalah ...",
                "options": [
                  "Numeric",
                  "String",
                  "Boolean",
                  "Null"
                ],
                "answer": 1,
                "explanation": "String digunakan untuk menyimpan teks."
              },
              {
                "question": "Nilai Boolean hanya terdiri dari ...",
                "options": [
                  "0 dan 1 sebagai teks",
                  "true dan false",
                  "angka dan desimal",
                  "null dan undefined"
                ],
                "answer": 1,
                "explanation": "Boolean memiliki dua nilai logika: true dan false."
              },
              {
                "question": "Operator += pada JavaScript berarti ...",
                "options": [
                  "Mengurangi nilai",
                  "Menambahkan nilai ke variabel lalu menyimpan hasilnya",
                  "Membandingkan dua nilai",
                  "Mengubah nilai menjadi string"
                ],
                "answer": 1,
                "explanation": "x += y setara dengan x = x + y."
              },
              {
                "question": "Nilai null digunakan untuk ...",
                "options": [
                  "Menyatakan nilai kosong secara sengaja",
                  "Menyatakan teks kosong saja",
                  "Menyimpan semua tipe data",
                  "Membuat array"
                ],
                "answer": 0,
                "explanation": "null menandakan tidak ada nilai/objek yang diberikan secara sengaja."
              }
            ]
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 9; PPT Pertemuan 11 · slide 1–2",
        "playground": "Tidak ada.",
        "id": "m12-s08",
        "legacyIndex": 7
      },
      {
        "component": "9 · Summary & Completion",
        "title": "Ringkasan dan kriteria selesai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Variabel memberi nama pada nilai yang digunakan program.",
              "RPS menekankan numeric, string, Boolean, dan null.",
              "Operator aritmatika mengolah angka; assignment memperbarui nilai.",
              "Operator perbandingan menghasilkan nilai Boolean.",
              "Operator logika menggabungkan atau membalik kondisi."
            ]
          },
          {
            "type": "callout",
            "title": "Modul dinyatakan selesai jika",
            "text": "Kamu dapat membuat variabel dengan tipe yang sesuai, mengubah nilainya, dan menjelaskan hasil operasi dasar."
          },
          {
            "type": "p",
            "text": "Modul berikutnya menggunakan JavaScript untuk membaca nilai dari elemen input pada form."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 9; PPT Pertemuan 11 · slide 1–2",
        "playground": "Tidak ada.",
        "id": "m12-s09",
        "legacyIndex": 8
      }
    ],
    "complexityScore": 1,
    "pathRationale": "Fokus pada deklarasi variabel, tipe data dasar, dan kelompok operator yang digunakan dalam ekspresi.",
    "estimatedMinutes": 55,
    "learningPathMode": "adaptive-structured"
  },
  {
    "id": 13,
    "group": "02 · Programming logic",
    "title": "JavaScript: Objek Input Data",
    "description": "Mengambil dan mengolah data dari elemen form.",
    "level": "Menengah",
    "rps": {
      "meeting": 13,
      "pages": [
        9,
        10
      ],
      "outcomes": [
        "Mengimplementasikan objek text, radio, textarea, dan select dalam website."
      ]
    },
    "sourceFiles": [
      "Pertemuan 13 - Java Web.pptx · slide 6",
      "Pert 15 - Java Web.pptx · slide 3–4"
    ],
    "topics": [
      "Objek text dan radio",
      "Checkbox dan textarea",
      "Select dan pengolahan nilai form"
    ],
    "summary": "Mengambil dan mengolah data dari elemen form.",
    "steps": [
      {
        "component": "1 · Orientasi dan konteks",
        "title": "Objek input: membaca data yang dimasukkan pengguna",
        "type": "READING",
        "duration": "3 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Form HTML menyediakan tempat bagi pengguna untuk memasukkan informasi. JavaScript dapat membaca nilai dari input text, radio, textarea, dan select untuk menampilkan ringkasan atau memproses pilihan."
          },
          {
            "type": "p",
            "text": "RPS meminta mahasiswa membedakan objek text, radio, textarea, dan select dalam pembuatan website."
          },
          {
            "type": "callout",
            "title": "Gagasan utama",
            "text": "Elemen form adalah antarmuka input. JavaScript membaca nilai elemen tersebut untuk mengetahui pilihan atau data pengguna."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 9–10; PPT Pertemuan 13 · slide 6; PPT Pertemuan 15 · slide 3–4",
        "playground": "Tidak ada.",
        "id": "m13-s01",
        "legacyIndex": 0
      },
      {
        "component": "2 · Learning Objectives",
        "title": "Kemampuan yang akan dicapai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Setelah menyelesaikan modul ini, kamu diharapkan mampu:"
          },
          {
            "type": "list",
            "items": [
              "Mengenali input text dan membaca nilainya.",
              "Membaca pilihan radio berdasarkan nama grup.",
              "Mengambil teks dari textarea.",
              "Membaca nilai pilihan select.",
              "Menggabungkan beberapa nilai input menjadi ringkasan."
            ]
          },
          {
            "type": "callout",
            "title": "Acuan RPS",
            "text": "RPS pertemuan 13 menyebut objek text, radio, dan textarea; select juga disebut dalam kemampuan akhir."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 9–10",
        "playground": "Tidak ada.",
        "id": "m13-s02",
        "legacyIndex": 1
      },
      {
        "component": "3 · Materi Dosen",
        "title": "Objek form dan nilai input",
        "type": "CONCEPT",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT Pertemuan 15 memberikan contoh form registrasi yang memuat NIM, nama, dan alamat. Atribut name digunakan pada contoh untuk mengakses elemen melalui document.f."
          },
          {
            "type": "snippet",
            "language": "html",
            "caption": "Contoh field input text · PPT Pertemuan 15 slide 3–4",
            "code": "<form name=\"f\">\n  <label>NIM <input type=\"text\" name=\"inim\"></label>\n  <label>Nama <input type=\"text\" name=\"inama\"></label>\n  <label>Alamat <input type=\"text\" name=\"ialamat\"></label>\n</form>",
            "sourceRef": "PPT Pertemuan 15 · slide 3–4",
            "sourceStatus": "Materi dosen",
            "execution": "display-only",
            "note": "Cuplikan form dipisahkan dari fungsi validasi yang ada pada slide yang sama."
          },
          {
            "type": "p",
            "text": "PPT Pertemuan 13 juga menggunakan elemen select untuk memilih latihan. RPS melengkapi cakupan dengan objek radio dan textarea."
          },
          {
            "type": "snippet",
            "language": "html",
            "caption": "Contoh select dan textarea · rekonstruksi pelengkap RPS",
            "code": "<label>Program studi\n  <select id=\"prodi\"><option value=\"SI\">Sistem Informasi</option><option value=\"TI\">Teknik Informatika</option></select>\n</label>\n<label>Alamat<textarea id=\"alamat\"></textarea></label>",
            "sourceRef": "RPS JAVA WEB · halaman 9–10; PPT Pertemuan 13 · slide 6",
            "sourceStatus": "Rekonstruksi",
            "execution": "display-only",
            "note": "RPS menyebut textarea dan select; struktur contoh disusun untuk latihan."
          }
        ],
        "sourceSlides": "PPT Pertemuan 15 · slide 3–4; PPT Pertemuan 13 · slide 6; RPS JAVA WEB · halaman 9–10",
        "playground": "Cuplikan form dapat diedit dan dijalankan di browser.",
        "id": "m13-s03",
        "legacyIndex": 2
      },
      {
        "component": "4 · Pelengkap RPS",
        "title": "Cara membaca value dari setiap objek input",
        "type": "CONCEPT",
        "duration": "6 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Text: gunakan input.value untuk membaca teks yang diketik.",
              "Radio: cari input radio yang checked pada satu grup name yang sama.",
              "Textarea: gunakan textarea.value untuk membaca teks beberapa baris.",
              "Select: gunakan select.value untuk membaca value option terpilih.",
              "Label dan id yang konsisten membantu JavaScript menemukan elemen yang tepat."
            ]
          },
          {
            "type": "callout",
            "title": "Catatan sumber",
            "text": "RPS menyebut objek radio dan textarea, tetapi listing lengkap untuk keduanya tidak tampak pada PPT yang diperiksa. Contoh lengkap pada latihan diberi status rekonstruksi/pelengkap RPS."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 9–10; PPT Pertemuan 13 · slide 6; PPT Pertemuan 15 · slide 3–4",
        "playground": "Tidak ada.",
        "id": "m13-s04",
        "legacyIndex": 3
      },
      {
        "id": "m13-text-radio",
        "component": "3 · Materi Dosen",
        "title": "Membaca input text dan pilihan radio",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Input text menerima teks satu baris. Radio digunakan ketika pengguna harus memilih satu pilihan dari kelompok yang memiliki nama sama. Nilai yang dibaca JavaScript berasal dari elemen yang dipilih."
          },
          {
            "type": "list",
            "items": [
              "Gunakan input.value untuk membaca isi text.",
              "Radio dalam satu kelompok memakai atribut name yang sama.",
              "Periksa properti checked untuk menemukan pilihan radio aktif.",
              "Gunakan label agar setiap kontrol memiliki keterangan yang jelas."
            ]
          },
          {
            "type": "snippet",
            "language": "html",
            "caption": "Input text dan radio · rekonstruksi berdasarkan RPS",
            "code": "<label>NIM <input id=\"nim\" type=\"text\"></label>\n<fieldset>\n  <legend>Jenis peserta</legend>\n  <label><input type=\"radio\" name=\"peserta\" value=\"Mahasiswa\"> Mahasiswa</label>\n  <label><input type=\"radio\" name=\"peserta\" value=\"Umum\"> Umum</label>\n</fieldset>",
            "sourceRef": "RPS JAVA WEB · halaman 9–10; PPT Pertemuan 15 · slide 3–4",
            "sourceStatus": "Rekonstruksi pembelajaran",
            "execution": "display-only",
            "note": "PPT menampilkan field text pada form registrasi. Radio disebut secara eksplisit pada RPS; struktur radio di sini merupakan contoh latihan, bukan listing verbatim PPT."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 9–10; PPT Pertemuan 15 · slide 3–4",
        "playground": "Inline HTML Playground tersedia tepat di bawah contoh.",
        "legacyIndex": null
      },
      {
        "id": "m13-textarea-select",
        "component": "4 · Pelengkap RPS",
        "title": "Menggunakan textarea dan select",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Textarea digunakan untuk masukan teks yang dapat terdiri dari beberapa baris. Select menyediakan daftar pilihan yang dapat dipilih pengguna. RPS menyebut kedua objek ini sebagai bagian dari praktik input data."
          },
          {
            "type": "list",
            "items": [
              "Textarea dibaca melalui properti value seperti input text.",
              "Select menyimpan nilai dari option yang sedang dipilih.",
              "Atribut value pada option menjadi nilai yang dibaca program.",
              "Gunakan label dan option yang deskriptif agar data yang diterima jelas."
            ]
          },
          {
            "type": "snippet",
            "language": "html",
            "caption": "Textarea dan select · contoh pengayaan RPS",
            "code": "<label>Program studi\n  <select id=\"prodi\">\n    <option value=\"SI\">Sistem Informasi</option>\n    <option value=\"TI\">Teknik Informatika</option>\n  </select>\n</label>\n<label>Alasan mengikuti kegiatan\n  <textarea id=\"alasan\" rows=\"3\"></textarea>\n</label>",
            "sourceRef": "RPS JAVA WEB · halaman 9–10; PPT Pertemuan 13 · slide 6",
            "sourceStatus": "Rekonstruksi pembelajaran",
            "execution": "display-only",
            "note": "PPT Pertemuan 13 menampilkan elemen select. Textarea tercantum pada RPS; contoh textarea disusun sebagai pengayaan."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 9–10; PPT Pertemuan 13 · slide 6",
        "playground": "Inline HTML Playground tersedia tepat di bawah contoh.",
        "legacyIndex": null
      },
      {
        "component": "5 · Demonstrasi",
        "title": "Demonstrasi form data mahasiswa",
        "type": "GUIDED",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Form berikut menggabungkan input text, radio, textarea, dan select. Saat tombol ditekan, JavaScript membaca nilai setiap objek dan menampilkannya sebagai ringkasan."
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Form Mahasiswa</title><script src=\"program.js\" defer></script></head><body>\n<h1>Data Mahasiswa</h1><form id=\"formMahasiswa\">\n<label>Nama <input id=\"nama\" type=\"text\" required></label><fieldset><legend>Jenis kelamin</legend><label><input type=\"radio\" name=\"jk\" value=\"Perempuan\"> Perempuan</label><label><input type=\"radio\" name=\"jk\" value=\"Laki-laki\"> Laki-laki</label></fieldset>\n<label>Program studi <select id=\"prodi\"><option value=\"SI\">Sistem Informasi</option><option value=\"TI\">Teknik Informatika</option></select></label>\n<label>Alamat <textarea id=\"alamat\" rows=\"3\"></textarea></label><button type=\"submit\">Tampilkan</button></form><pre id=\"hasil\"></pre>\n</body></html>",
              "program.js": "document.getElementById('formMahasiswa').addEventListener('submit', function(event) {\n  event.preventDefault();\n  const nama = document.getElementById('nama').value;\n  const jk = document.querySelector('input[name=\"jk\"]:checked')?.value || 'Belum dipilih';\n  const prodi = document.getElementById('prodi').value;\n  const alamat = document.getElementById('alamat').value;\n  document.getElementById('hasil').textContent = `Nama: ${nama}\\nJenis kelamin: ${jk}\\nProdi: ${prodi}\\nAlamat: ${alamat}`;\n});\n"
            },
            "task": "Isi form dan tekan Tampilkan. Ubah pilihan radio, select, dan isi textarea untuk melihat perubahan ringkasan.",
            "note": "Contoh demonstrasi disusun dari cakupan objek input pada RPS dan form registrasi PPT."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 9–10; PPT Pertemuan 13 · slide 6; PPT Pertemuan 15 · slide 3–4",
        "playground": "JWL Multi-File Playground · index.html + program.js",
        "id": "m13-s05",
        "legacyIndex": 4
      },
      {
        "component": "6 · Guided Practice",
        "title": "Latihan terbimbing: pilihan radio dan select",
        "type": "GUIDED",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Fokus pada dua objek pilihan. Radio digunakan ketika pengguna memilih satu opsi dalam satu kelompok, sedangkan select menyediakan daftar pilihan."
          },
          {
            "type": "list",
            "items": [
              "Buat dua radio dengan name yang sama.",
              "Baca radio yang checked.",
              "Buat select dengan tiga option.",
              "Baca value dari select.",
              "Tampilkan hasil tanpa memuat ulang halaman."
            ]
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Pilihan Program</title><script src=\"program.js\" defer></script></head><body><h1>Pilih Program</h1>\n<form id=\"pilihan\"><label><input type=\"radio\" name=\"kelas\" value=\"Pagi\"> Pagi</label><label><input type=\"radio\" name=\"kelas\" value=\"Malam\"> Malam</label><select id=\"jurusan\"><option value=\"SI\">Sistem Informasi</option><option value=\"TI\">Teknik Informatika</option><option value=\"DKV\">DKV</option></select><button type=\"submit\">Periksa pilihan</button></form><p id=\"hasil\"></p></body></html>",
              "program.js": "document.getElementById('pilihan').addEventListener('submit', function(e) {\n  e.preventDefault();\n  const kelas = document.querySelector('input[name=\"kelas\"]:checked');\n  const jurusan = document.getElementById('jurusan');\n  document.getElementById('hasil').textContent = 'Kelas: ' + (kelas ? kelas.value : 'Belum dipilih') + ' | Jurusan: ' + jurusan.value;\n});\n"
            },
            "task": "Coba jalankan tanpa memilih radio, lalu pilih radio dan jalankan lagi. Amati perbedaan hasilnya.",
            "note": "Latihan tambahan untuk membedakan radio dan select."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 9–10",
        "playground": "JWL Multi-File Playground · index.html + program.js",
        "id": "m13-s06",
        "legacyIndex": 5
      },
      {
        "component": "7 · Independent Practice",
        "title": "Tugas mandiri: formulir pendaftaran kegiatan",
        "type": "CHALLENGE",
        "duration": "10 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Buat formulir pendaftaran kegiatan kampus. Form harus mengumpulkan nama, jenis peserta, program studi, dan alasan mengikuti kegiatan."
          },
          {
            "type": "list",
            "items": [
              "Gunakan input text untuk nama.",
              "Gunakan radio untuk kategori peserta.",
              "Gunakan select untuk program studi.",
              "Gunakan textarea untuk alasan.",
              "Tampilkan seluruh data pada bagian ringkasan.",
              "Pastikan ada pesan jika radio belum dipilih."
            ]
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Pendaftaran Kegiatan</title><script src=\"program.js\" defer></script></head><body><h1>Pendaftaran Kegiatan Kampus</h1><form id=\"daftar\"><label>Nama <input id=\"nama\" required></label><fieldset><legend>Peserta</legend><label><input type=\"radio\" name=\"peserta\" value=\"Mahasiswa\"> Mahasiswa</label><label><input type=\"radio\" name=\"peserta\" value=\"Umum\"> Umum</label></fieldset><label>Prodi <select id=\"prodi\"><option>SI</option><option>TI</option><option>Manajemen</option></select></label><label>Alasan <textarea id=\"alasan\"></textarea></label><button>Daftar</button></form><section><h2>Ringkasan</h2><pre id=\"hasil\"></pre></section></body></html>",
              "program.js": "document.getElementById('daftar').addEventListener('submit', function(e) {\n  e.preventDefault();\n  const peserta = document.querySelector('input[name=\"peserta\"]:checked');\n  if (!peserta) { document.getElementById('hasil').textContent = 'Pilih kategori peserta terlebih dahulu.'; return; }\n  document.getElementById('hasil').textContent = [\n    'Nama: ' + document.getElementById('nama').value,\n    'Kategori: ' + peserta.value,\n    'Prodi: ' + document.getElementById('prodi').value,\n    'Alasan: ' + document.getElementById('alasan').value\n  ].join('\\n');\n});\n"
            },
            "task": "Lengkapi form, jalankan, dan uji kasus ketika kategori peserta belum dipilih.",
            "note": "Tugas mandiri berdasarkan cakupan objek input RPS; kode merupakan contoh latihan tambahan."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 9–10",
        "playground": "JWL Multi-File Playground · index.html + program.js",
        "id": "m13-s07",
        "legacyIndex": 6
      },
      {
        "component": "8 · Knowledge Check",
        "title": "Uji pemahaman objek input",
        "type": "CHECKPOINT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih jawaban yang paling tepat."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Properti yang digunakan untuk membaca isi input text adalah ...",
                "options": [
                  "innerHTML",
                  "value",
                  "src",
                  "href"
                ],
                "answer": 1,
                "explanation": "Nilai input form dibaca melalui properti value."
              },
              {
                "question": "Untuk membaca pilihan radio yang aktif, kita mencari elemen dengan kondisi ...",
                "options": [
                  "disabled",
                  "checked",
                  "selectedIndex",
                  "readonly"
                ],
                "answer": 1,
                "explanation": "Radio yang dipilih memiliki checked bernilai true."
              },
              {
                "question": "Elemen yang sesuai untuk masukan teks beberapa baris adalah ...",
                "options": [
                  "input type=radio",
                  "textarea",
                  "select",
                  "button"
                ],
                "answer": 1,
                "explanation": "Textarea digunakan untuk teks beberapa baris."
              },
              {
                "question": "Nilai option yang sedang dipilih pada select dapat dibaca melalui ...",
                "options": [
                  "select.value",
                  "select.src",
                  "select.href",
                  "select.name.length"
                ],
                "answer": 0,
                "explanation": "Properti value pada select memberikan nilai option yang terpilih."
              }
            ]
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 9–10; PPT Pertemuan 13 · slide 6; PPT Pertemuan 15 · slide 3–4",
        "playground": "Tidak ada.",
        "id": "m13-s08",
        "legacyIndex": 7
      },
      {
        "component": "9 · Summary & Completion",
        "title": "Ringkasan dan kriteria selesai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Input text menyimpan teks satu baris.",
              "Radio memilih satu nilai dari satu kelompok.",
              "Textarea menerima teks beberapa baris.",
              "Select menyediakan daftar pilihan.",
              "JavaScript membaca value dan checked untuk membuat ringkasan input."
            ]
          },
          {
            "type": "callout",
            "title": "Modul dinyatakan selesai jika",
            "text": "Kamu dapat membuat form dengan text, radio, textarea, dan select serta membaca nilainya menggunakan JavaScript."
          },
          {
            "type": "p",
            "text": "Modul berikutnya memperluas pengolahan objek input, termasuk checkbox dan data tambahan."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 9–10",
        "playground": "Tidak ada.",
        "id": "m13-s09",
        "legacyIndex": 8
      }
    ],
    "complexityScore": 2,
    "pathRationale": "Mahasiswa perlu membedakan beberapa kontrol form dan cara membaca nilai dari text, radio, textarea, serta select.",
    "estimatedMinutes": 59,
    "learningPathMode": "adaptive-structured"
  },
  {
    "id": 14,
    "group": "02 · Programming logic",
    "title": "JavaScript: Objek Lanjutan",
    "description": "Memperluas pemahaman objek JavaScript melalui latihan input lanjutan.",
    "level": "Menengah",
    "rps": {
      "meeting": 15,
      "pages": [
        10
      ],
      "outcomes": [
        "Mengimplementasikan dan membedakan objek text, checkbox, serta objek data dalam website."
      ]
    },
    "sourceFiles": [
      "Pert 15 - Java Web.pptx · slide 3–4",
      "Pertemuan 12 - java web.pptx · slide 2–3 (Date sebagai pengayaan)",
      "Pertemuan 18 Java Web.pptx · slide 2–3 (Date sebagai pengayaan)"
    ],
    "topics": [
      "Objek dan properti lanjutan",
      "Pengolahan input",
      "Latihan penerapan objek"
    ],
    "summary": "Memperluas pemahaman objek JavaScript melalui latihan.",
    "steps": [
      {
        "component": "1 · Orientasi dan konteks",
        "title": "Objek input lanjutan: mengelola pilihan lebih dari satu",
        "type": "READING",
        "duration": "3 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Setelah mengenal text, radio, textarea, dan select, kita dapat memperluas form dengan checkbox. Checkbox memungkinkan pengguna memilih lebih dari satu opsi."
          },
          {
            "type": "p",
            "text": "RPS pertemuan 15 menyebut objek text, checkbox, dan istilah 'object data'. Istilah terakhir dipertahankan sebagaimana tertulis di RPS; PPT terkait juga memuat materi objek Date pada pertemuan 12/18, sehingga Date dipakai sebagai pengayaan yang relevan, bukan dianggap kutipan pasti istilah tersebut."
          },
          {
            "type": "callout",
            "title": "Gagasan utama",
            "text": "Input lanjutan membantu halaman mengumpulkan kombinasi data teks, pilihan jamak, dan data tanggal."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 10; PPT Pertemuan 15 · slide 3–4; PPT Pertemuan 12/18 · materi Date sebagai pengayaan",
        "playground": "Tidak ada.",
        "id": "m14-s01",
        "legacyIndex": 0
      },
      {
        "component": "2 · Learning Objectives",
        "title": "Kemampuan yang akan dicapai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Setelah menyelesaikan modul ini, kamu diharapkan mampu:"
          },
          {
            "type": "list",
            "items": [
              "Membaca nilai dari objek text.",
              "Membaca beberapa checkbox yang dipilih.",
              "Membedakan checkbox dan radio.",
              "Mengambil nilai tanggal dari input date sebagai pengayaan.",
              "Menyusun ringkasan data dari beberapa objek input."
            ]
          },
          {
            "type": "callout",
            "title": "Acuan RPS",
            "text": "RPS pertemuan 15 meminta mahasiswa mengimplementasikan dan membedakan objek text, checkbox, serta objek data."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 10",
        "playground": "Tidak ada.",
        "id": "m14-s02",
        "legacyIndex": 1
      },
      {
        "component": "3 · Materi Dosen",
        "title": "Text, checkbox, dan pemrosesan pilihan",
        "type": "CONCEPT",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT Pertemuan 15 menunjukkan form registrasi dengan field text dan fungsi pemeriksaan apakah NIM, nama, serta alamat sudah diisi. RPS menambahkan checkbox sebagai materi objek input lanjutan."
          },
          {
            "type": "snippet",
            "language": "html",
            "caption": "Contoh input text pada form registrasi · PPT Pertemuan 15",
            "code": "<input type=\"text\" name=\"inim\" size=\"9\">\n<input type=\"text\" name=\"inama\" size=\"23\">\n<input type=\"text\" name=\"ialamat\" size=\"34\">",
            "sourceRef": "PPT Pert 15 · slide 3–4",
            "sourceStatus": "Materi dosen",
            "execution": "display-only",
            "note": "Cuplikan field dipertahankan; fungsi validasi lengkap berada pada listing di slide 3–4."
          },
          {
            "type": "snippet",
            "language": "html",
            "caption": "Contoh checkbox · pelengkap RPS",
            "code": "<label><input type=\"checkbox\" name=\"minat\" value=\"Web\"> Web</label>\n<label><input type=\"checkbox\" name=\"minat\" value=\"Database\"> Database</label>\n<label><input type=\"checkbox\" name=\"minat\" value=\"Jaringan\"> Jaringan</label>",
            "sourceRef": "RPS JAVA WEB · halaman 10 · pelengkap",
            "sourceStatus": "Rekonstruksi",
            "execution": "display-only",
            "note": "RPS menyebut objek checkbox; contoh checkbox disusun sebagai pelengkap karena listing khusus tidak tampak pada PPT."
          }
        ],
        "sourceSlides": "PPT Pert 15 · slide 3–4; RPS JAVA WEB · halaman 10",
        "playground": "Contoh form dan checkbox memperoleh editor praktik.",
        "id": "m14-s03",
        "legacyIndex": 2
      },
      {
        "component": "4 · Pelengkap RPS",
        "title": "Checkbox, radio, dan tanggal",
        "type": "CONCEPT",
        "duration": "6 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Radio: satu pilihan aktif dalam satu kelompok.",
              "Checkbox: beberapa pilihan dapat aktif bersamaan.",
              "Input date: memberikan nilai tanggal dengan format yang ditangani browser.",
              "Untuk beberapa checkbox dengan name yang sama, gunakan querySelectorAll('input[name=\"minat\"]:checked') agar semua pilihan dapat dibaca.",
              "Validasi sisi client membantu pengalaman pengguna, tetapi validasi server tetap dibutuhkan pada aplikasi nyata."
            ]
          },
          {
            "type": "callout",
            "title": "Batas istilah sumber",
            "text": "RPS menulis 'object data' pada baris pertemuan 15. Kita tidak mengubah istilah tersebut diam-diam menjadi Date; objek Date dibahas sebagai pengayaan karena PPT Pertemuan 12/18 memang mengajarkan Date."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 10; PPT Pertemuan 12/18 · slide 2–3",
        "playground": "Tidak ada.",
        "id": "m14-s04",
        "legacyIndex": 3
      },
      {
        "id": "m14-checkbox-multiple",
        "component": "3 · Materi Dosen",
        "title": "Mengelola checkbox sebagai pilihan jamak",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Checkbox berbeda dari radio. Dalam satu kelompok checkbox, pengguna dapat memilih lebih dari satu nilai. Karena itu, hasil pembacaan checkbox dapat berupa kumpulan pilihan, bukan hanya satu nilai."
          },
          {
            "type": "list",
            "items": [
              "Setiap checkbox sebaiknya memiliki label yang dapat dibaca.",
              "Gunakan name yang sama untuk kelompok pilihan dan value yang berbeda.",
              "Ambil semua checkbox yang checked, lalu kumpulkan nilainya.",
              "Uji kondisi ketika tidak ada pilihan, satu pilihan, dan beberapa pilihan."
            ]
          },
          {
            "type": "snippet",
            "language": "javascript",
            "caption": "Mengumpulkan checkbox terpilih · rekonstruksi RPS",
            "code": "const pilihan = [...document.querySelectorAll('input[name=\"minat\"]:checked')]\n  .map(item => item.value);\n\nconsole.log(pilihan);",
            "sourceRef": "RPS JAVA WEB · halaman 10",
            "sourceStatus": "Rekonstruksi pembelajaran",
            "execution": "display-only",
            "note": "RPS menyebut checkbox pada pertemuan 15. Contoh pembacaan beberapa pilihan ini merupakan rekonstruksi latihan; listing checkbox tidak tampak pada PPT yang diperiksa."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 10",
        "playground": "Inline JavaScript Playground tersedia tepat di bawah contoh.",
        "legacyIndex": null
      },
      {
        "id": "m14-object-data-term",
        "component": "4 · Pelengkap RPS",
        "title": "Menafsirkan istilah object data tanpa menyamakannya dengan Date",
        "type": "CONCEPT",
        "duration": "4 menit",
        "blocks": [
          {
            "type": "p",
            "text": "RPS menggunakan istilah “object data” pada uraian pertemuan 15. Istilah ini dipertahankan apa adanya karena dokumen tidak memberi definisi yang cukup untuk memastikan bahwa yang dimaksud adalah objek Date."
          },
          {
            "type": "list",
            "items": [
              "Objek Date memang dibahas pada PPT Pertemuan 12/18, tetapi itu merupakan topik sumber tersendiri.",
              "Jangan menganggap istilah “object data” pada RPS otomatis berarti Date.",
              "Input bertipe date dapat digunakan sebagai pengayaan form, tetapi perlu diberi label sebagai praktik tambahan.",
              "Nilai input date dibaca sebagai string dengan format tanggal yang disediakan browser."
            ]
          },
          {
            "type": "snippet",
            "language": "html",
            "caption": "Input tanggal sebagai pengayaan form",
            "code": "<label>Tanggal mulai\n  <input id=\"tanggalMulai\" type=\"date\">\n</label>",
            "sourceRef": "RPS JAVA WEB · halaman 10; PPT Pertemuan 12/18 · slide 2–3",
            "sourceStatus": "Pengayaan pembelajaran",
            "execution": "display-only",
            "note": "RPS memakai istilah “object data” tanpa uraian rinci. Input date ditampilkan sebagai pengayaan, bukan sebagai penafsiran pasti atas istilah RPS."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 10; PPT Pertemuan 12/18 · slide 2–3",
        "playground": "Inline HTML Playground tersedia tepat di bawah contoh.",
        "legacyIndex": null
      },
      {
        "component": "5 · Demonstrasi",
        "title": "Demonstrasi checkbox dan input tanggal",
        "type": "GUIDED",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Demonstrasi menggabungkan input text, checkbox, dan date. JavaScript membaca semua checkbox terpilih dan menggabungkannya menjadi satu daftar."
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Minat Mahasiswa</title><script src=\"program.js\" defer></script></head><body><h1>Profil Minat</h1><form id=\"formMinat\"><label>Nama <input id=\"nama\" required></label><fieldset><legend>Minat belajar</legend><label><input type=\"checkbox\" name=\"minat\" value=\"Web\"> Web</label><label><input type=\"checkbox\" name=\"minat\" value=\"Database\"> Database</label><label><input type=\"checkbox\" name=\"minat\" value=\"Jaringan\"> Jaringan</label></fieldset><label>Tanggal bergabung <input id=\"tanggal\" type=\"date\"></label><button>Proses</button></form><pre id=\"hasil\"></pre></body></html>",
              "program.js": "document.getElementById('formMinat').addEventListener('submit', function(e) {\n  e.preventDefault();\n  const nama = document.getElementById('nama').value;\n  const minat = Array.from(document.querySelectorAll('input[name=\"minat\"]:checked')).map(el => el.value);\n  const tanggal = document.getElementById('tanggal').value || 'Belum diisi';\n  document.getElementById('hasil').textContent = `Nama: ${nama}\\nMinat: ${minat.join(', ') || 'Belum dipilih'}\\nTanggal: ${tanggal}`;\n});\n"
            },
            "task": "Pilih lebih dari satu checkbox, lalu tekan Proses. Bandingkan hasilnya ketika tidak ada checkbox yang dipilih.",
            "note": "Contoh rekonstruksi/pelengkap RPS; bukan listing utuh dari PPT."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 10; PPT Pert 15 · slide 3–4",
        "playground": "JWL Multi-File Playground · index.html + program.js",
        "id": "m14-s05",
        "legacyIndex": 4
      },
      {
        "component": "6 · Guided Practice",
        "title": "Latihan terbimbing: membuat preferensi pengguna",
        "type": "GUIDED",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Buat form preferensi yang menggabungkan text, checkbox, dan date. Gunakan label yang jelas dan berikan pesan jika pengguna belum memilih minat."
          },
          {
            "type": "list",
            "items": [
              "Baca nama dari input text.",
              "Ambil semua checkbox terpilih.",
              "Periksa apakah array pilihan kosong.",
              "Baca tanggal dari input date.",
              "Tampilkan ringkasan pada elemen hasil."
            ]
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Preferensi</title><script src=\"program.js\" defer></script></head><body><form id=\"preferensi\"><label>Nama <input id=\"nama\" required></label><p>Pilih minat:</p><label><input type=\"checkbox\" name=\"minat\" value=\"Frontend\"> Frontend</label><label><input type=\"checkbox\" name=\"minat\" value=\"Backend\"> Backend</label><label><input type=\"checkbox\" name=\"minat\" value=\"UI Design\"> UI Design</label><label>Tanggal mulai <input id=\"mulai\" type=\"date\"></label><button>Simpan preferensi</button></form><p id=\"hasil\"></p></body></html>",
              "program.js": "document.getElementById('preferensi').addEventListener('submit', function(e) {\n  e.preventDefault();\n  const selected = [...document.querySelectorAll('input[name=\"minat\"]:checked')].map(x => x.value);\n  const nama = document.getElementById('nama').value;\n  const mulai = document.getElementById('mulai').value || '-';\n  document.getElementById('hasil').textContent = selected.length\n    ? `${nama}: ${selected.join(', ')} | Mulai: ${mulai}`\n    : 'Pilih minimal satu minat.';\n});\n"
            },
            "task": "Uji kondisi tanpa checkbox dan dengan beberapa checkbox. Tambahkan satu opsi baru jika diperlukan.",
            "note": "Latihan terbimbing berbasis objek input pada RPS."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 10",
        "playground": "JWL Multi-File Playground · index.html + program.js",
        "id": "m14-s06",
        "legacyIndex": 5
      },
      {
        "component": "7 · Independent Practice",
        "title": "Tugas mandiri: form minat dan jadwal belajar",
        "type": "CHALLENGE",
        "duration": "10 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Buat form yang meminta nama, pilihan topik belajar (checkbox), dan tanggal mulai. Hasilnya harus tampil dalam format ringkas."
          },
          {
            "type": "list",
            "items": [
              "Minimal tiga checkbox.",
              "Tampilkan jumlah pilihan yang dipilih.",
              "Tampilkan nama dan tanggal mulai.",
              "Tampilkan pesan jika tidak ada pilihan.",
              "Jelaskan mengapa checkbox berbeda dari radio."
            ]
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Jadwal Belajar</title><script src=\"program.js\" defer></script></head><body><h1>Jadwal Belajar</h1><form id=\"jadwal\"><label>Nama <input id=\"nama\" required></label><fieldset><legend>Topik</legend><label><input type=\"checkbox\" name=\"topik\" value=\"HTML\"> HTML</label><label><input type=\"checkbox\" name=\"topik\" value=\"CSS\"> CSS</label><label><input type=\"checkbox\" name=\"topik\" value=\"JavaScript\"> JavaScript</label></fieldset><label>Tanggal mulai <input id=\"tanggal\" type=\"date\"></label><button>Rangkum</button></form><pre id=\"hasil\"></pre></body></html>",
              "program.js": "document.getElementById('jadwal').addEventListener('submit', function(e) {\n  e.preventDefault();\n  const topik = [...document.querySelectorAll('input[name=\"topik\"]:checked')].map(x => x.value);\n  const nama = document.getElementById('nama').value;\n  const tanggal = document.getElementById('tanggal').value || 'Belum ditentukan';\n  document.getElementById('hasil').textContent = `Nama: ${nama}\\nJumlah topik: ${topik.length}\\nTopik: ${topik.join(', ') || 'Belum dipilih'}\\nMulai: ${tanggal}`;\n});\n"
            },
            "task": "Lengkapi tampilan hasil dan uji dengan 0, 1, serta 3 pilihan topik.",
            "note": "Tugas mandiri pelengkap RPS."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 10",
        "playground": "JWL Multi-File Playground · index.html + program.js",
        "id": "m14-s07",
        "legacyIndex": 6
      },
      {
        "component": "8 · Knowledge Check",
        "title": "Uji pemahaman objek lanjutan",
        "type": "CHECKPOINT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih jawaban yang paling tepat."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Perbedaan utama checkbox dan radio adalah ...",
                "options": [
                  "Checkbox dapat memilih beberapa opsi; radio umumnya satu opsi per grup",
                  "Radio selalu memilih semua opsi",
                  "Checkbox hanya untuk angka",
                  "Keduanya tidak dapat dibaca JavaScript"
                ],
                "answer": 0,
                "explanation": "Checkbox memungkinkan beberapa pilihan aktif sekaligus; radio memilih satu opsi dalam satu grup."
              },
              {
                "question": "Selector untuk mengambil checkbox terpilih bernama minat adalah ...",
                "options": [
                  "input[name=\"minat\"]:checked",
                  "input[type=\"text\"]",
                  "textarea:disabled",
                  "select:hover"
                ],
                "answer": 0,
                "explanation": "Pseudo-class :checked memilih kontrol yang sedang dicentang."
              },
              {
                "question": "Nilai input tanggal dapat dibaca melalui ...",
                "options": [
                  "value",
                  "href",
                  "src",
                  "className saja"
                ],
                "answer": 0,
                "explanation": "Seperti input lainnya, nilai input date dibaca melalui value."
              },
              {
                "question": "Apakah istilah 'object data' pada RPS boleh langsung dianggap sebagai Date?",
                "options": [
                  "Ya, tanpa catatan",
                  "Tidak; istilah sumber perlu dipertahankan dan Date diberi label pengayaan",
                  "Ya, karena semua data adalah Date",
                  "Tidak boleh dibahas"
                ],
                "answer": 1,
                "explanation": "Istilah pada RPS ambigu; Date dibahas sebagai pengayaan karena ada PPT yang secara eksplisit mengajarkan objek Date."
              }
            ]
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 10; PPT Pertemuan 15 · slide 3–4",
        "playground": "Tidak ada.",
        "id": "m14-s08",
        "legacyIndex": 7
      },
      {
        "component": "9 · Summary & Completion",
        "title": "Ringkasan dan kriteria selesai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Input text membaca data teks.",
              "Checkbox dapat menghasilkan beberapa pilihan sekaligus.",
              "Radio dan checkbox memiliki perilaku pilihan berbeda.",
              "Input date memberi nilai tanggal melalui value.",
              "JavaScript dapat merangkum beberapa objek input."
            ]
          },
          {
            "type": "callout",
            "title": "Modul dinyatakan selesai jika",
            "text": "Kamu dapat membaca text, checkbox, dan tanggal serta menampilkan ringkasan preferensi pengguna."
          },
          {
            "type": "p",
            "text": "Modul berikutnya membahas array, Date, dan Math sebagai objek bawaan JavaScript."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 10; PPT Pertemuan 12/18 · materi Date",
        "playground": "Tidak ada.",
        "id": "m14-s09",
        "legacyIndex": 8
      }
    ],
    "complexityScore": 2,
    "pathRationale": "Materi memerlukan pemahaman pilihan jamak melalui checkbox dan penafsiran istilah object data yang belum rinci pada RPS.",
    "estimatedMinutes": 58,
    "learningPathMode": "adaptive-structured"
  },
  {
    "id": 15,
    "group": "02 · Programming logic",
    "title": "JavaScript: Array, Date, dan Math",
    "description": "Mengolah kumpulan data, tanggal, dan perhitungan menggunakan objek bawaan.",
    "level": "Menengah–Lanjutan",
    "rps": {
      "meeting": 16,
      "pages": [
        10,
        11
      ],
      "outcomes": [
        "Mengimplementasikan dan membedakan objek Array dan Math.",
        "Mempraktikkan objek Array dan Math dalam pembuatan website."
      ]
    },
    "sourceFiles": [
      "Pertemuan 12 - java web.pptx · slide 1–5",
      "Pertemuan 18 Java Web.pptx · slide 1–5 (materi array/date/math tambahan)",
      "java Web - Pertemuan 16.pptx · slide 1–8 (materi string/date/array tambahan)"
    ],
    "topics": [
      "Array dan indeks",
      "Objek Date",
      "Objek Math dan perhitungan"
    ],
    "summary": "Mengolah kumpulan data, tanggal, dan perhitungan menggunakan objek bawaan.",
    "steps": [
      {
        "component": "1 · Orientasi dan konteks",
        "title": "Array, Date, dan Math: tiga alat bantu JavaScript",
        "type": "READING",
        "duration": "3 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Program sering perlu menyimpan banyak nilai yang sejenis, membaca tanggal, atau melakukan perhitungan. JavaScript menyediakan Array untuk kumpulan nilai, Date untuk tanggal/waktu, dan Math untuk operasi matematika."
          },
          {
            "type": "callout",
            "title": "Gagasan utama",
            "text": "Array mengelompokkan nilai, Date mengelola tanggal/waktu, dan Math menyediakan fungsi matematika."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 10–11; PPT Pertemuan 12, 16, dan 18",
        "playground": "Tidak ada.",
        "id": "m15-s01",
        "legacyIndex": 0
      },
      {
        "component": "2 · Learning Objectives",
        "title": "Kemampuan yang akan dicapai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Setelah menyelesaikan modul ini, kamu diharapkan mampu:"
          },
          {
            "type": "list",
            "items": [
              "Membuat array dan membaca elemen berdasarkan indeks.",
              "Menggunakan length untuk mengetahui jumlah elemen.",
              "Menggunakan Date untuk membaca tanggal dan waktu.",
              "Menggunakan metode Math seperti max, min, pow, round, random, dan sqrt.",
              "Membuat halaman sederhana yang menggabungkan array, Date, dan Math."
            ]
          },
          {
            "type": "callout",
            "title": "Acuan RPS",
            "text": "RPS pertemuan 16 menekankan implementasi dan pembedaan objek Array dan Math. Objek Date menjadi bagian materi PPT pendukung."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 10–11; PPT Pertemuan 12 · slide 1–5",
        "playground": "Tidak ada.",
        "id": "m15-s02",
        "legacyIndex": 1
      },
      {
        "component": "3 · Materi Dosen",
        "title": "Objek Array dan perulangan",
        "type": "CONCEPT",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT menjelaskan array sebagai variabel yang dapat memuat beberapa nilai. Contoh menggunakan tiga elemen dengan indeks 0, 1, dan 2."
          },
          {
            "type": "snippet",
            "language": "html",
            "caption": "Contoh array tiga elemen · PPT Pertemuan 12 slide 1–2",
            "code": "<!DOCTYPE html>\n<html lang=\"id\"><body>\n<h3>Latihan Objek Array</h3>\n<script>\n  var nama = new Array(\"Dian\", \"Andri\", \"Irawan\");\n  document.write(nama[2]);\n</script>\n</body></html>",
            "sourceRef": "PPT Pertemuan 12 · slide 1",
            "sourceStatus": "Materi dosen",
            "execution": "display-only",
            "note": "Susunan tag HTML dirapikan; isi array mengikuti PPT."
          },
          {
            "type": "p",
            "text": "PPT berikutnya menggunakan for untuk membaca seluruh elemen. PPT 16 juga menunjukkan penggunaan length agar jumlah elemen tidak perlu ditulis secara manual."
          },
          {
            "type": "snippet",
            "language": "javascript",
            "caption": "Contoh membaca array dengan length · rekonstruksi modern",
            "code": "const nama = [\"Dian\", \"Andri\", \"Irawan\"];\nfor (let i = 0; i < nama.length; i++) {\n  console.log(nama[i]);\n}",
            "sourceRef": "PPT Pertemuan 12 · slide 2; PPT Pertemuan 16 · slide 6",
            "sourceStatus": "Rekonstruksi",
            "execution": "display-only",
            "note": "Menggunakan sintaks array modern, tetapi konsep indeks dan perulangan mengikuti sumber."
          }
        ],
        "sourceSlides": "PPT Pertemuan 12 · slide 1–2; PPT Pertemuan 16 · slide 6",
        "playground": "Editor JavaScript tersedia di bawah cuplikan.",
        "id": "m15-s03",
        "legacyIndex": 2
      },
      {
        "component": "4 · Pelengkap RPS",
        "title": "Objek Date dan Math",
        "type": "CONCEPT",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Date menyimpan informasi tanggal dan waktu. Metode yang ditampilkan pada PPT antara lain getDate(), getDay(), getMonth(), getFullYear(), getHours(), getMinutes(), dan getSeconds()."
          },
          {
            "type": "list",
            "items": [
              "getDay() menghasilkan indeks hari 0–6; Minggu adalah 0.",
              "getMonth() menghasilkan indeks bulan 0–11; Januari adalah 0.",
              "getFullYear() menghasilkan tahun empat digit.",
              "Math.max(a,b) mengambil nilai terbesar; Math.min(a,b) mengambil nilai terkecil.",
              "Math.pow(a,b) menghitung pangkat; Math.sqrt(a) menghitung akar kuadrat; Math.round() membulatkan; Math.random() menghasilkan angka acak antara 0 dan 1."
            ]
          },
          {
            "type": "callout",
            "title": "Catatan koreksi sumber",
            "text": "Contoh tanggal pada PPT menggunakan hari[t.getDay()-1] dan getYear(). Pengurangan indeks dapat menghasilkan hari yang salah pada hari Minggu; getYear() juga bukan pilihan yang disarankan. Contoh praktik akan menggunakan getDay() dengan array yang dimulai dari Minggu dan getFullYear()."
          }
        ],
        "sourceSlides": "PPT Pertemuan 12 · slide 2–5; PPT Pertemuan 16 · slide 2–8; PPT Pertemuan 18 · slide 1–5; RPS JAVA WEB · halaman 10–11",
        "playground": "Tidak ada.",
        "id": "m15-s04",
        "legacyIndex": 3
      },
      {
        "id": "m15-array-declaration-index",
        "component": "3 · Materi Dosen",
        "title": "Mendeklarasikan array dan membaca indeks",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Array menyimpan beberapa nilai secara berurutan dalam satu variabel. PPT memperlihatkan pendeklarasian dengan new Array() dan pengisian elemen melalui indeks."
          },
          {
            "type": "list",
            "items": [
              "Indeks array dimulai dari 0.",
              "Elemen pertama berada pada indeks 0, elemen kedua pada indeks 1.",
              "Elemen dapat diisi satu per satu atau langsung ketika array dibuat.",
              "Mengakses indeks yang tidak berisi nilai menghasilkan undefined."
            ]
          },
          {
            "type": "snippet",
            "language": "javascript",
            "caption": "Deklarasi dan indeks array · PPT Pertemuan 12/18",
            "code": "const nama = new Array('Dian', 'Andri', 'Irawan');\nconsole.log(nama[0]);\nconsole.log(nama[2]);",
            "sourceRef": "PPT Pertemuan 12/18 · slide 1",
            "sourceStatus": "Rekonstruksi pembelajaran",
            "execution": "display-only",
            "note": "PPT menampilkan new Array dan indeks 0, 1, 2. const digunakan sebagai bentuk penulisan modern untuk contoh praktik."
          }
        ],
        "sourceSlides": "PPT Pertemuan 12/18 · slide 1",
        "playground": "Inline JavaScript Playground tersedia tepat di bawah contoh.",
        "legacyIndex": null
      },
      {
        "id": "m15-array-length-loop",
        "component": "3 · Materi Dosen",
        "title": "Menelusuri seluruh elemen array dengan length dan perulangan",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT memperlihatkan perulangan for untuk membaca elemen array. Properti length membantu program mengetahui jumlah elemen sehingga batas perulangan tidak harus ditulis sebagai angka tetap."
          },
          {
            "type": "list",
            "items": [
              "length mengembalikan jumlah elemen array.",
              "Indeks terakhir adalah length - 1.",
              "Perulangan dimulai dari indeks 0 dan berlanjut selama indeks lebih kecil dari length.",
              "Setiap iterasi membaca satu elemen berdasarkan indeks."
            ]
          },
          {
            "type": "snippet",
            "language": "javascript",
            "caption": "Perulangan array menggunakan length · PPT",
            "code": "const nilai = ['A', 'B', 'C'];\nfor (let i = 0; i < nilai.length; i++) {\n  console.log('Nilai ke-' + (i + 1) + ': ' + nilai[i]);\n}",
            "sourceRef": "PPT Pertemuan 12/18 · slide 2; PPT Pertemuan 16 · slide 6",
            "sourceStatus": "Rekonstruksi pembelajaran",
            "execution": "display-only",
            "note": "Pola for dan pembacaan indeks mengikuti contoh PPT; console.log digunakan agar output mudah diamati."
          }
        ],
        "sourceSlides": "PPT Pertemuan 12/18 · slide 2; PPT Pertemuan 16 · slide 6",
        "playground": "Inline JavaScript Playground tersedia tepat di bawah contoh.",
        "legacyIndex": null
      },
      {
        "id": "m15-date-methods",
        "component": "4 · Pelengkap RPS",
        "title": "Membaca tanggal dan waktu dengan objek Date",
        "type": "CONCEPT",
        "duration": "6 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Objek Date digunakan untuk membaca dan memanipulasi tanggal serta waktu. PPT mencantumkan metode getDate(), getDay(), getMonth(), getFullYear(), getHours(), getMinutes(), dan getSeconds()."
          },
          {
            "type": "list",
            "items": [
              "getDate() menghasilkan tanggal dalam bulan, mulai 1 sampai 31.",
              "getDay() menghasilkan indeks hari 0 sampai 6; Minggu bernilai 0.",
              "getMonth() menghasilkan indeks bulan 0 sampai 11; Januari bernilai 0.",
              "getFullYear() menghasilkan tahun empat digit.",
              "getHours(), getMinutes(), dan getSeconds() membaca bagian waktu."
            ]
          },
          {
            "type": "snippet",
            "language": "javascript",
            "caption": "Membaca tanggal dan waktu · PPT Pertemuan 12/18",
            "code": "const sekarang = new Date();\nconsole.log(sekarang.getDate());\nconsole.log(sekarang.getMonth() + 1);\nconsole.log(sekarang.getFullYear());\nconsole.log(sekarang.getHours() + ':' + sekarang.getMinutes());",
            "sourceRef": "PPT Pertemuan 12/18 · slide 2–3",
            "sourceStatus": "Rekonstruksi pembelajaran",
            "execution": "display-only",
            "note": "Metode mengikuti daftar PPT. Penambahan 1 pada getMonth() digunakan agar nomor bulan tampil dalam rentang 1–12."
          }
        ],
        "sourceSlides": "PPT Pertemuan 12/18 · slide 2–3; PPT Pertemuan 16 · slide 2–4",
        "playground": "Inline JavaScript Playground tersedia tepat di bawah contoh.",
        "legacyIndex": null
      },
      {
        "id": "m15-math-methods",
        "component": "4 · Pelengkap RPS",
        "title": "Memilih metode Math untuk perhitungan",
        "type": "CONCEPT",
        "duration": "6 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Objek Math menyediakan metode untuk operasi matematika. PPT mencantumkan abs, ceil, max, min, pow, random, round, sqrt, serta fungsi trigonometri."
          },
          {
            "type": "list",
            "items": [
              "Math.abs() menghasilkan nilai absolut.",
              "Math.max() dan Math.min() mencari nilai terbesar dan terkecil.",
              "Math.pow(a, b) menghitung a pangkat b.",
              "Math.round() membulatkan ke bilangan bulat terdekat.",
              "Math.sqrt() menghitung akar kuadrat.",
              "Math.random() menghasilkan nilai acak dalam rentang 0 sampai kurang dari 1."
            ]
          },
          {
            "type": "snippet",
            "language": "javascript",
            "caption": "Metode Math yang dicontohkan PPT",
            "code": "const a = 10;\nconst b = 5;\nconsole.log(Math.max(a, b));\nconsole.log(Math.pow(b, a));\nconsole.log(Math.round(Math.random() * 50000));\nconsole.log(Math.sqrt(25));",
            "sourceRef": "PPT Pertemuan 12/18 · slide 4–5",
            "sourceStatus": "Rekonstruksi pembelajaran",
            "execution": "display-only",
            "note": "Metode mengikuti tabel dan contoh PPT. Angka contoh disederhanakan untuk memudahkan pemeriksaan hasil."
          }
        ],
        "sourceSlides": "PPT Pertemuan 12/18 · slide 4–5",
        "playground": "Inline JavaScript Playground tersedia tepat di bawah contoh.",
        "legacyIndex": null
      },
      {
        "component": "5 · Demonstrasi",
        "title": "Demonstrasi array, tanggal, dan perhitungan",
        "type": "GUIDED",
        "duration": "8 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Workspace ini menampilkan daftar nama, tanggal saat ini, serta hasil perhitungan Math. Jalankan lalu ubah data array dan nilai yang dihitung."
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Array Date Math</title><script src=\"program.js\" defer></script></head><body><h1>Array, Date, dan Math</h1><h2>Daftar</h2><ul id=\"daftar\"></ul><pre id=\"info\"></pre></body></html>",
              "program.js": "const nama = ['Dian', 'Andri', 'Irawan'];\nconst daftar = document.getElementById('daftar');\nnama.forEach(item => { const li = document.createElement('li'); li.textContent = item; daftar.appendChild(li); });\nconst sekarang = new Date();\nconst hari = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];\nconst bulan = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];\nconst hasilMath = `max(10,5) = ${Math.max(10,5)}\\n2 pangkat 5 = ${Math.pow(2,5)}\\nAkar 81 = ${Math.sqrt(81)}`;\ndocument.getElementById('info').textContent = `${hari[sekarang.getDay()]}, ${sekarang.getDate()} ${bulan[sekarang.getMonth()]} ${sekarang.getFullYear()}\\n${hasilMath}`;\n"
            },
            "task": "Tambahkan satu nama pada array dan ubah nilai Math.pow. Jalankan kembali untuk melihat hasilnya.",
            "note": "Rekonstruksi demonstrasi yang menggabungkan tiga objek yang dibahas pada PPT.",
            "mode": "preview"
          }
        ],
        "sourceSlides": "PPT Pertemuan 12 · slide 1–5; PPT Pertemuan 18 · slide 1–5",
        "playground": "JWL Multi-File Playground · index.html + program.js",
        "id": "m15-s05",
        "legacyIndex": 4
      },
      {
        "component": "6 · Guided Practice",
        "title": "Latihan terbimbing: nilai dan rata-rata sederhana",
        "type": "GUIDED",
        "duration": "8 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Gunakan array untuk menyimpan beberapa nilai. Hitung total, rata-rata, nilai tertinggi, dan nilai terendah."
          },
          {
            "type": "list",
            "items": [
              "Simpan minimal lima nilai di dalam array.",
              "Gunakan forEach atau perulangan for untuk menjumlahkan nilai.",
              "Hitung rata-rata dari total dibagi jumlah elemen.",
              "Gunakan Math.max dan Math.min dengan spread operator sebagai pengayaan.",
              "Tampilkan hasil pada halaman."
            ]
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Analisis Nilai</title><script src=\"program.js\" defer></script></head><body><h1>Analisis Nilai</h1><pre id=\"hasil\"></pre></body></html>",
              "program.js": "const nilai = [80, 75, 90, 85, 70];\nlet total = 0;\nnilai.forEach(n => total += n);\nconst rataRata = total / nilai.length;\nconst tertinggi = Math.max(...nilai);\nconst terendah = Math.min(...nilai);\ndocument.getElementById('hasil').textContent = `Nilai: ${nilai.join(', ')}\\nJumlah data: ${nilai.length}\\nTotal: ${total}\\nRata-rata: ${rataRata}\\nTertinggi: ${tertinggi}\\nTerendah: ${terendah}`;\n"
            },
            "task": "Ubah nilai pada array. Pastikan rata-rata dan nilai tertinggi/terendah berubah sesuai data.",
            "note": "Latihan terbimbing untuk menggabungkan array dan Math."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 10–11; PPT Pertemuan 12 · slide 1–5",
        "playground": "JWL Multi-File Playground · index.html + program.js",
        "id": "m15-s06",
        "legacyIndex": 5
      },
      {
        "component": "7 · Independent Practice",
        "title": "Tugas mandiri: laporan aktivitas harian",
        "type": "CHALLENGE",
        "duration": "10 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Buat laporan sederhana yang menampilkan tanggal saat ini, daftar tiga aktivitas, jumlah aktivitas, dan angka acak sebagai nomor laporan."
          },
          {
            "type": "list",
            "items": [
              "Gunakan array untuk daftar aktivitas.",
              "Gunakan length untuk jumlah aktivitas.",
              "Gunakan Date untuk tanggal saat ini.",
              "Gunakan Math.random dan Math.floor untuk nomor laporan.",
              "Tampilkan laporan secara terstruktur."
            ]
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Laporan Harian</title><script src=\"program.js\" defer></script></head><body><h1>Laporan Harian</h1><pre id=\"laporan\"></pre></body></html>",
              "program.js": "const aktivitas = ['Membaca materi', 'Mengerjakan latihan', 'Mengulas hasil'];\nconst d = new Date();\nconst nomor = Math.floor(Math.random() * 9000) + 1000;\nconst tanggal = `${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`;\ndocument.getElementById('laporan').textContent = `Nomor laporan: ${nomor}\\nTanggal: ${tanggal}\\nJumlah aktivitas: ${aktivitas.length}\\n- ${aktivitas.join('\\n- ')}`;\n"
            },
            "task": "Jalankan beberapa kali untuk melihat nomor laporan acak berubah. Tambahkan satu aktivitas ke array.",
            "note": "Tugas mandiri pelengkap materi Array, Date, dan Math."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 10–11; PPT Pertemuan 12 · slide 1–5; PPT Pertemuan 16 · slide 6–8",
        "playground": "JWL Multi-File Playground · index.html + program.js",
        "id": "m15-s07",
        "legacyIndex": 6
      },
      {
        "component": "8 · Knowledge Check",
        "title": "Uji pemahaman Array, Date, dan Math",
        "type": "CHECKPOINT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih jawaban yang paling tepat."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Indeks elemen pertama array JavaScript adalah ...",
                "options": [
                  "-1",
                  "0",
                  "1",
                  "2"
                ],
                "answer": 1,
                "explanation": "PPT menunjukkan indeks array dimulai dari 0."
              },
              {
                "question": "Properti untuk mengetahui jumlah elemen array adalah ...",
                "options": [
                  "size",
                  "length",
                  "count()",
                  "total"
                ],
                "answer": 1,
                "explanation": "PPT Pertemuan 16 mencantumkan length untuk jumlah elemen."
              },
              {
                "question": "getMonth() menghasilkan nilai dalam rentang ...",
                "options": [
                  "1–12",
                  "0–11",
                  "0–6",
                  "1–31"
                ],
                "answer": 1,
                "explanation": "Indeks bulan pada Date dimulai dari 0 sampai 11."
              },
              {
                "question": "Metode Math untuk menghitung akar kuadrat adalah ...",
                "options": [
                  "Math.pow()",
                  "Math.max()",
                  "Math.sqrt()",
                  "Math.round()"
                ],
                "answer": 2,
                "explanation": "Math.sqrt() menghasilkan akar kuadrat."
              }
            ]
          }
        ],
        "sourceSlides": "PPT Pertemuan 12 · slide 1–5; PPT Pertemuan 16 · slide 2–8",
        "playground": "Tidak ada.",
        "id": "m15-s08",
        "legacyIndex": 7
      },
      {
        "component": "9 · Summary & Completion",
        "title": "Ringkasan dan kriteria selesai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Array menyimpan beberapa nilai dalam satu variabel dan menggunakan indeks.",
              "length menunjukkan jumlah elemen array.",
              "Date menyediakan informasi tanggal dan waktu.",
              "Math menyediakan metode perhitungan seperti max, min, pow, random, round, dan sqrt.",
              "Gunakan getFullYear dan pemetaan getDay yang benar untuk menampilkan tanggal."
            ]
          },
          {
            "type": "callout",
            "title": "Modul dinyatakan selesai jika",
            "text": "Kamu dapat membuat array, membaca tanggal, serta melakukan perhitungan sederhana dengan objek Math."
          },
          {
            "type": "p",
            "text": "Modul berikutnya membahas String, Document, dan Window."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 10–11; PPT Pertemuan 12/16/18",
        "playground": "Tidak ada.",
        "id": "m15-s09",
        "legacyIndex": 8
      }
    ],
    "complexityScore": 3,
    "pathRationale": "Tiga objek bawaan dengan metode dan pola penggunaan berbeda perlu dipelajari terpisah, lalu digabungkan dalam latihan.",
    "estimatedMinutes": 74,
    "learningPathMode": "adaptive-structured"
  },
  {
    "id": 16,
    "group": "02 · Programming logic",
    "title": "JavaScript: String, Document, dan Window",
    "description": "Memanipulasi teks, dokumen, dan jendela browser.",
    "level": "Menengah–Lanjutan",
    "rps": {
      "meeting": 17,
      "pages": [
        11,
        12
      ],
      "outcomes": [
        "Mengimplementasikan objek String, Document, dan Window dalam website."
      ]
    },
    "sourceFiles": [
      "Pertemuan 13 - Java Web.pptx · slide 1–7",
      "java Web - Pertemuan 16.pptx · slide 1–5 (rujukan String tambahan)"
    ],
    "topics": [
      "Objek String",
      "Objek Document",
      "Objek Window"
    ],
    "summary": "Memanipulasi teks, dokumen, dan jendela browser.",
    "steps": [
      {
        "component": "1 · Orientasi dan konteks",
        "title": "String, Document, dan Window",
        "type": "READING",
        "duration": "3 menit",
        "blocks": [
          {
            "type": "p",
            "text": "JavaScript menyediakan objek bawaan untuk mengolah teks dan berinteraksi dengan halaman serta jendela browser. Modul ini membahas tiga objek yang disebut dalam RPS: String, Document, dan Window."
          },
          {
            "type": "callout",
            "title": "Gagasan utama",
            "text": "String mengolah teks; Document mengakses dokumen HTML; Window berhubungan dengan jendela atau konteks browser."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 11–12; PPT Pertemuan 13 · slide 1–7; PPT Pertemuan 16 · slide 1–5",
        "playground": "Tidak ada.",
        "id": "m16-s01",
        "legacyIndex": 0
      },
      {
        "component": "2 · Learning Objectives",
        "title": "Kemampuan yang akan dicapai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Setelah menyelesaikan modul ini, kamu diharapkan mampu:"
          },
          {
            "type": "list",
            "items": [
              "Menggunakan property length dan method String yang dibahas PPT.",
              "Membaca dan mengubah informasi dokumen melalui objek document.",
              "Menggunakan document.write dan document.writeln pada contoh sumber.",
              "Mengenali method window seperti alert, confirm, prompt, open, dan location.",
              "Membedakan contoh lama pada PPT dengan cara manipulasi DOM yang lebih aman untuk praktik baru."
            ]
          },
          {
            "type": "callout",
            "title": "Acuan RPS",
            "text": "RPS pertemuan 17 menyebut objek String, Document, dan Window."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 11–12; PPT Pertemuan 13 · slide 1–6",
        "playground": "Tidak ada.",
        "id": "m16-s02",
        "legacyIndex": 1
      },
      {
        "component": "3 · Materi Dosen",
        "title": "Objek String dan Document",
        "type": "CONCEPT",
        "duration": "8 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT menjelaskan String sebagai kumpulan karakter. Property length menghitung jumlah karakter. Method yang dicantumkan antara lain charAt, indexOf, substring, toLowerCase, toUpperCase, split, dan link."
          },
          {
            "type": "snippet",
            "language": "html",
            "caption": "Contoh String dari PPT · disusun ulang",
            "code": "<!DOCTYPE html>\n<html lang=\"id\"><body>\n<h3>Latihan Objek String</h3>\n<script>\n  const nama = \"Shafana Vevica\";\n  const panjang = nama.length;\n  const potongan = nama.substring(1, 4);\n  document.writeln('Nama: ' + nama + '<br>');\n  document.writeln('Panjang: ' + panjang + '<br>');\n  document.writeln('Huruf besar: ' + nama.toUpperCase() + '<br>');\n  document.writeln('Substring: ' + potongan + '<br>');\n</script>\n</body></html>",
            "sourceRef": "PPT Pertemuan 13 · slide 1–2",
            "sourceStatus": "Rekonstruksi",
            "execution": "display-only",
            "note": "Pada sumber terdapat penulisan Nama,length yang seharusnya Nama.length; contoh di sini dirapikan dan diberi label rekonstruksi."
          },
          {
            "type": "p",
            "text": "Objek Document digunakan untuk mengakses dokumen HTML, misalnya judul, warna latar, link, form, serta output. PPT mencantumkan write() dan writeln()."
          },
          {
            "type": "snippet",
            "language": "javascript",
            "caption": "Contoh perubahan dokumen · pelengkap modern",
            "code": "document.title = 'Belajar objek Document';\ndocument.body.style.backgroundColor = 'lightblue';\ndocument.getElementById('hasil').textContent = 'Teks diubah melalui DOM.';",
            "sourceRef": "PPT Pertemuan 13 · slide 3–4; pelengkap modern",
            "sourceStatus": "Pelengkap",
            "execution": "display-only",
            "note": "PPT mengajarkan properti document; contoh menggunakan DOM modern sebagai alternatif yang lebih terkontrol."
          }
        ],
        "sourceSlides": "PPT Pertemuan 13 · slide 1–4; PPT Pertemuan 16 · slide 1–5",
        "playground": "Editor praktik tersedia untuk HTML/JavaScript.",
        "id": "m16-s03",
        "legacyIndex": 2
      },
      {
        "component": "4 · Pelengkap RPS",
        "title": "Objek Window dan batas browser modern",
        "type": "CONCEPT",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT menyebut window sebagai objek tertinggi pada konteks browser. Properti dan method yang dibahas meliputi length, location.href, status, alert, confirm, prompt, close, open, dan print."
          },
          {
            "type": "list",
            "items": [
              "alert() menampilkan pesan.",
              "confirm() meminta konfirmasi dan menghasilkan Boolean.",
              "prompt() meminta masukan teks.",
              "location.href digunakan untuk berpindah alamat.",
              "open() membuka jendela baru jika diizinkan browser.",
              "close() tidak selalu dapat menutup tab yang dibuka pengguna sendiri. window.status tidak didukung secara konsisten pada browser modern."
            ]
          },
          {
            "type": "callout",
            "title": "Batas sandbox",
            "text": "Academic Hub membatasi popup dan navigasi keluar pada preview. Contoh window.open/close dari PPT tetap dipelajari sebagai konsep, tetapi tidak semua aksi dapat dijalankan di ruang latihan."
          }
        ],
        "sourceSlides": "PPT Pertemuan 13 · slide 4–6",
        "playground": "Tidak ada.",
        "id": "m16-s04",
        "legacyIndex": 3
      },
      {
        "id": "m16-string-methods",
        "component": "3 · Materi Dosen",
        "title": "Mengolah teks dengan property dan method String",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT menjelaskan String sebagai objek yang berisi rangkaian karakter. Contoh menggunakan length, substring(), dan toUpperCase(); PPT tambahan juga mencantumkan match(), replace(), dan search()."
          },
          {
            "type": "list",
            "items": [
              "length menghitung jumlah karakter.",
              "substring(start, end) mengambil bagian teks dari rentang indeks.",
              "toUpperCase() mengubah huruf menjadi kapital.",
              "replace() mengganti bagian teks yang cocok.",
              "search() mencari posisi pola teks dan menghasilkan -1 jika tidak ditemukan."
            ]
          },
          {
            "type": "snippet",
            "language": "javascript",
            "caption": "Method String dari contoh PPT",
            "code": "const nama = 'Shafana Vevica';\nconsole.log(nama.length);\nconsole.log(nama.substring(1, 4));\nconsole.log(nama.toUpperCase());\nconsole.log(nama.replace('Vevica', 'Mahasiswa'));",
            "sourceRef": "PPT Pertemuan 13 · slide 1–2; PPT Pertemuan 16 · slide 2, 5",
            "sourceStatus": "Rekonstruksi pembelajaran",
            "execution": "display-only",
            "note": "Method mengikuti materi PPT; nilai contoh diturunkan dari nama yang digunakan pada slide."
          }
        ],
        "sourceSlides": "PPT Pertemuan 13 · slide 1–2; PPT Pertemuan 16 · slide 2, 5",
        "playground": "Inline JavaScript Playground tersedia tepat di bawah contoh.",
        "legacyIndex": null
      },
      {
        "id": "m16-document-object",
        "component": "3 · Materi Dosen",
        "title": "Mengakses dan mengubah dokumen melalui objek Document",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Objek document memberi akses ke dokumen HTML yang sedang dibuka. PPT menjelaskan penggunaan document untuk menulis output dan mengakses informasi atau tampilan dokumen."
          },
          {
            "type": "list",
            "items": [
              "document.title membaca atau mengubah judul dokumen.",
              "document.write() dan document.writeln() menulis konten ke dokumen; penggunaan setelah halaman selesai dimuat dapat mengganti isi dokumen.",
              "document.body.style dapat digunakan untuk mengubah style elemen body.",
              "Untuk interaksi halaman modern, elemen biasanya dipilih terlebih dahulu lalu propertinya diubah."
            ]
          },
          {
            "type": "snippet",
            "language": "javascript",
            "caption": "Mengubah judul dan tampilan dokumen",
            "code": "document.title = 'Belajar Document';\ndocument.body.style.backgroundColor = 'lightblue';\nconst hasil = document.createElement('p');\nhasil.textContent = 'Dokumen berhasil diubah.';\ndocument.body.appendChild(hasil);",
            "sourceRef": "PPT Pertemuan 13 · slide 3–4",
            "sourceStatus": "Pengayaan pembelajaran",
            "execution": "display-only",
            "note": "Objek document dan contoh perubahan tampilan mengikuti topik PPT. createElement dan appendChild adalah pengayaan untuk praktik DOM yang lebih aman daripada document.write setelah load."
          }
        ],
        "sourceSlides": "PPT Pertemuan 13 · slide 3–4",
        "playground": "Inline JavaScript Playground tersedia tepat di bawah contoh.",
        "legacyIndex": null
      },
      {
        "id": "m16-window-object",
        "component": "4 · Pelengkap RPS",
        "title": "Memahami objek Window, dialog, dan perpindahan halaman",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Window mewakili konteks jendela atau tab browser. PPT menampilkan beberapa property dan method Window, termasuk ukuran jendela, print(), serta location.href."
          },
          {
            "type": "list",
            "items": [
              "alert() menampilkan pesan kepada pengguna.",
              "confirm() meminta persetujuan dan menghasilkan Boolean.",
              "prompt() meminta masukan teks.",
              "print() membuka dialog cetak browser.",
              "location.href membaca atau mengubah alamat halaman.",
              "Popup dan navigasi keluar dapat dibatasi oleh browser atau sandbox."
            ]
          },
          {
            "type": "snippet",
            "language": "javascript",
            "caption": "Membaca keputusan confirm tanpa popup",
            "code": "const setuju = window.confirm('Lanjutkan proses?');\nconsole.log(setuju ? 'Pengguna setuju' : 'Pengguna membatalkan');",
            "sourceRef": "PPT Pertemuan 13 · slide 5–6",
            "sourceStatus": "Pengayaan pembelajaran",
            "execution": "display-only",
            "note": "confirm dan objek Window mengikuti konsep PPT. Pada Playground, dialog dapat dibatasi browser; uji langsung pada halaman lokal bila dialog tidak muncul."
          }
        ],
        "sourceSlides": "PPT Pertemuan 13 · slide 5–6",
        "playground": "Inline JavaScript Playground tersedia tepat di bawah contoh.",
        "legacyIndex": null
      },
      {
        "component": "5 · Demonstrasi",
        "title": "Demonstrasi String dan manipulasi dokumen",
        "type": "GUIDED",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Contoh berikut mengolah string, lalu menampilkan hasilnya pada elemen HTML. Dengan cara ini hasil tidak perlu ditulis ulang ke dokumen menggunakan document.write()."
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>String dan Document</title><script src=\"program.js\" defer></script></head><body><h1 id=\"judul\">Latihan String</h1><input id=\"teks\" value=\"Java Web Programming\"><button id=\"proses\">Proses</button><pre id=\"hasil\"></pre></body></html>",
              "program.js": "document.getElementById('proses').addEventListener('click', function() {\n  const teks = document.getElementById('teks').value;\n  const hasil = [\n    'Panjang: ' + teks.length,\n    'Huruf besar: ' + teks.toUpperCase(),\n    'Huruf kecil: ' + teks.toLowerCase(),\n    'Karakter pertama: ' + teks.charAt(0),\n    'Posisi kata Web: ' + teks.indexOf('Web')\n  ];\n  document.getElementById('hasil').textContent = hasil.join('\\n');\n  document.title = 'Hasil String';\n});\n"
            },
            "task": "Ubah teks input, lalu tekan Proses. Amati perubahan panjang dan posisi kata.",
            "note": "Contoh praktik menggabungkan String dan Document; metode mengikuti topik PPT."
          }
        ],
        "sourceSlides": "PPT Pertemuan 13 · slide 1–4; PPT Pertemuan 16 · slide 1–5",
        "playground": "JWL Multi-File Playground · index.html + program.js",
        "id": "m16-s05",
        "legacyIndex": 4
      },
      {
        "component": "6 · Guided Practice",
        "title": "Latihan terbimbing: dialog Window",
        "type": "GUIDED",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT menunjukkan alert, prompt, confirm, serta penggunaan window.location. Latihan ini menggunakan dialog sederhana, tetapi tidak melakukan navigasi ke luar sandbox."
          },
          {
            "type": "list",
            "items": [
              "Buat tombol untuk memanggil prompt.",
              "Simpan jawaban ke variabel.",
              "Gunakan confirm untuk meminta persetujuan.",
              "Tampilkan hasil ke elemen halaman, bukan memanggil window.close().",
              "Ubah document.title setelah pengguna memberi jawaban."
            ]
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Window Dialog</title><script src=\"program.js\" defer></script></head><body><h1>Latihan Objek Window</h1><button id=\"mulai\">Mulai</button><p id=\"hasil\"></p></body></html>",
              "program.js": "document.getElementById('mulai').addEventListener('click', function() {\n  const nama = prompt('Masukkan nama Anda:');\n  if (nama === null) { document.getElementById('hasil').textContent = 'Input dibatalkan.'; return; }\n  const setuju = confirm('Halo ' + nama + ', lanjutkan latihan?');\n  document.getElementById('hasil').textContent = setuju ? 'Selamat belajar, ' + nama + '!' : 'Latihan dihentikan.';\n  document.title = 'Latihan untuk ' + nama;\n});\n"
            },
            "task": "Klik Mulai, uji tombol OK dan Cancel pada confirm. Hasil akan tampil di halaman.",
            "note": "Contoh dialog mengikuti konsep PPT; perilaku navigasi/close tidak dijalankan karena pembatasan sandbox."
          }
        ],
        "sourceSlides": "PPT Pertemuan 13 · slide 4–6",
        "playground": "JWL Multi-File Playground · index.html + program.js",
        "id": "m16-s06",
        "legacyIndex": 5
      },
      {
        "component": "7 · Independent Practice",
        "title": "Tugas mandiri: halaman profil interaktif",
        "type": "CHALLENGE",
        "duration": "10 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Buat halaman profil sederhana yang mengolah nama pengguna, menampilkan jumlah karakter, mengubah judul dokumen, dan memberi konfirmasi sebelum mengubah warna latar."
          },
          {
            "type": "list",
            "items": [
              "Gunakan input text untuk nama.",
              "Gunakan String.length dan toUpperCase().",
              "Gunakan confirm() untuk meminta persetujuan.",
              "Ubah document.title dan document.body.style.backgroundColor.",
              "Tampilkan ringkasan pada elemen hasil."
            ]
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Profil Interaktif</title><script src=\"program.js\" defer></script></head><body><h1>Profil Interaktif</h1><input id=\"nama\" placeholder=\"Nama Anda\"><button id=\"tampilkan\">Tampilkan</button><pre id=\"hasil\"></pre></body></html>",
              "program.js": "document.getElementById('tampilkan').addEventListener('click', function() {\n  const nama = document.getElementById('nama').value.trim();\n  if (!nama) { alert('Nama belum diisi.'); return; }\n  const setuju = confirm('Gunakan nama ini sebagai judul halaman?');\n  if (setuju) {\n    document.title = nama;\n    document.body.style.backgroundColor = '#eef5f0';\n  }\n  document.getElementById('hasil').textContent = `Nama: ${nama}\\nPanjang karakter: ${nama.length}\\nHuruf besar: ${nama.toUpperCase()}`;\n});\n"
            },
            "task": "Uji dengan nama kosong, nama pendek, dan nama lengkap. Pastikan dialog konfirmasi bekerja.",
            "note": "Tugas mandiri menggabungkan konsep String, Document, dan Window."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 11–12; PPT Pertemuan 13 · slide 1–6",
        "playground": "JWL Multi-File Playground · index.html + program.js",
        "id": "m16-s07",
        "legacyIndex": 6
      },
      {
        "component": "8 · Knowledge Check",
        "title": "Uji pemahaman String, Document, dan Window",
        "type": "CHECKPOINT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih jawaban yang paling tepat."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Property untuk mengetahui jumlah karakter string adalah ...",
                "options": [
                  "size",
                  "length",
                  "count",
                  "width"
                ],
                "answer": 1,
                "explanation": "PPT menggunakan property length pada objek String."
              },
              {
                "question": "Method String untuk mengubah huruf menjadi kapital adalah ...",
                "options": [
                  "toLowerCase()",
                  "toUpperCase()",
                  "substring()",
                  "charAt()"
                ],
                "answer": 1,
                "explanation": "toUpperCase() mengubah huruf menjadi kapital."
              },
              {
                "question": "Objek untuk mengakses dokumen HTML adalah ...",
                "options": [
                  "window",
                  "document",
                  "navigator",
                  "Math"
                ],
                "answer": 1,
                "explanation": "PPT menjelaskan objek document untuk mengakses informasi dan tampilan dokumen."
              },
              {
                "question": "Method Window yang meminta konfirmasi dan mengembalikan Boolean adalah ...",
                "options": [
                  "alert()",
                  "confirm()",
                  "prompt()",
                  "print()"
                ],
                "answer": 1,
                "explanation": "confirm() menghasilkan true atau false sesuai pilihan pengguna."
              }
            ]
          }
        ],
        "sourceSlides": "PPT Pertemuan 13 · slide 1–6; PPT Pertemuan 16 · slide 1–5",
        "playground": "Tidak ada.",
        "id": "m16-s08",
        "legacyIndex": 7
      },
      {
        "component": "9 · Summary & Completion",
        "title": "Ringkasan dan kriteria selesai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "String menyediakan length dan method untuk memanipulasi teks.",
              "Document mengakses dan memanipulasi dokumen HTML.",
              "Window menyediakan dialog dan kontrol konteks browser.",
              "alert, confirm, dan prompt memiliki tujuan berbeda.",
              "window.open/close/location dapat dibatasi browser atau sandbox."
            ]
          },
          {
            "type": "callout",
            "title": "Modul dinyatakan selesai jika",
            "text": "Kamu dapat memanipulasi string, mengubah dokumen, serta menggunakan dialog browser dengan memahami batas keamanannya."
          },
          {
            "type": "p",
            "text": "Modul berikutnya membahas event yang terjadi ketika pengguna berinteraksi dengan halaman."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 11–12; PPT Pertemuan 13 · slide 1–6",
        "playground": "Tidak ada.",
        "id": "m16-s09",
        "legacyIndex": 8
      }
    ],
    "complexityScore": 3,
    "pathRationale": "String, Document, dan Window memiliki fungsi berbeda; masing-masing memerlukan pemahaman property, method, dan dampaknya pada halaman.",
    "estimatedMinutes": 66,
    "learningPathMode": "adaptive-structured"
  },
  {
    "id": 17,
    "group": "03 · Web interaction",
    "title": "Event dalam JavaScript",
    "description": "Membuat halaman web yang merespons tindakan pengguna.",
    "level": "Menengah",
    "rps": {
      "meeting": 17,
      "pages": [
        11,
        12
      ],
      "outcomes": [
        "Mengimplementasikan event yang terjadi pada dokumen HTML, input pengguna, dan klik tombol."
      ]
    },
    "sourceFiles": [
      "Pert 15 - Java Web.pptx · slide 1–7"
    ],
    "topics": [
      "Konsep event",
      "Event klik dan input",
      "Merespons interaksi pengguna"
    ],
    "summary": "Membuat halaman web yang merespons tindakan pengguna.",
    "steps": [
      {
        "component": "1 · Orientasi dan konteks",
        "title": "Event: halaman merespons tindakan pengguna",
        "type": "READING",
        "duration": "3 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Event adalah kejadian pada halaman HTML, misalnya pengguna mengklik tombol, mengubah input, memindahkan pointer, atau ketika dokumen selesai dimuat."
          },
          {
            "type": "p",
            "text": "Dengan event, halaman tidak hanya menampilkan informasi, tetapi dapat memberikan respons sesuai tindakan pengguna."
          },
          {
            "type": "callout",
            "title": "Gagasan utama",
            "text": "Event menghubungkan tindakan pengguna atau kejadian browser dengan fungsi JavaScript."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 11–12; PPT Pert 15 · slide 1–7",
        "playground": "Tidak ada.",
        "id": "m17-s01",
        "legacyIndex": 0
      },
      {
        "component": "2 · Learning Objectives",
        "title": "Kemampuan yang akan dicapai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Setelah menyelesaikan modul ini, kamu diharapkan mampu:"
          },
          {
            "type": "list",
            "items": [
              "Menjelaskan konsep event pada halaman HTML.",
              "Mengenali event click, change, focus, blur, load, unload, mouseover, dan mouseout.",
              "Menghubungkan event dengan fungsi JavaScript.",
              "Membuat interaksi sederhana yang merespons pengguna.",
              "Membedakan event umum dan event submit yang dibahas khusus pada modul berikutnya."
            ]
          },
          {
            "type": "callout",
            "title": "Acuan RPS",
            "text": "RPS pertemuan 17 menyebut kejadian pada HTML ketika dokumen dibuat/dimuat, pengguna memasukkan data, dan pengguna mengklik tombol."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 11–12; PPT Pert 15 · slide 1–6",
        "playground": "Tidak ada.",
        "id": "m17-s02",
        "legacyIndex": 1
      },
      {
        "component": "3 · Materi Dosen",
        "title": "Daftar event dan contoh penanganan",
        "type": "CONCEPT",
        "duration": "8 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT mencantumkan event onClick, onChange, onBlur, onFocus, onAbort, onError, onLoad, onUnload, onMouseOver, onMouseOut, onReset, onSelect, dan onSubmit."
          },
          {
            "type": "snippet",
            "language": "html",
            "caption": "Contoh event click · PPT Pertemuan 15 slide 2",
            "code": "<script>\nfunction warna(pilihan) {\n  alert(\"Anda Memilih Warna \" + pilihan);\n  document.bgColor = pilihan;\n}\n</script>\n<input type=\"button\" value=\"Biru\" onclick=\"warna('lightblue')\">\n<input type=\"button\" value=\"Pink\" onclick=\"warna('pink')\">",
            "sourceRef": "PPT Pert 15 · slide 2",
            "sourceStatus": "Materi dosen",
            "execution": "display-only",
            "note": "Contoh inti dari PPT; dapat diuji pada editor HTML di bawah."
          },
          {
            "type": "p",
            "text": "PPT juga memberikan contoh pemeriksaan field melalui onFocus dan onBlur, serta event onLoad/onUnload dan onMouseOver/onMouseOut. Beberapa contoh merujuk file gambar eksternal."
          }
        ],
        "sourceSlides": "PPT Pert 15 · slide 1–6; RPS JAVA WEB · halaman 11–12",
        "playground": "Cuplikan event click memperoleh editor langsung.",
        "id": "m17-s03",
        "legacyIndex": 2
      },
      {
        "component": "4 · Pelengkap RPS",
        "title": "Event modern dan aset yang tidak disertakan",
        "type": "CONCEPT",
        "duration": "6 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "click: pengguna menekan elemen.",
              "change: nilai kontrol berubah dan perubahan dikonfirmasi.",
              "focus/blur: elemen menerima atau kehilangan fokus.",
              "mouseover/mouseout: pointer masuk atau keluar dari elemen.",
              "load: resource selesai dimuat.",
              "submit: form dikirim; dibahas lebih rinci pada Modul 18."
            ]
          },
          {
            "type": "callout",
            "title": "Ketergantungan sumber",
            "text": "Contoh PPT menggunakan fanon.gif, fanoff.gif, logo1.gif, dan logo2.gif. File gambar tersebut tidak disertakan dalam PPT yang diterima, sehingga contoh gambar tidak dapat dijalankan apa adanya. Latihan pengganti menggunakan CSS tanpa aset eksternal."
          }
        ],
        "sourceSlides": "PPT Pert 15 · slide 1–7; RPS JAVA WEB · halaman 11–12",
        "playground": "Tidak ada.",
        "id": "m17-s04",
        "legacyIndex": 3
      },
      {
        "id": "m17-click-event",
        "component": "3 · Materi Dosen",
        "title": "Menangani event click dengan fungsi",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Event adalah kejadian pada halaman HTML, misalnya pengguna mengklik tombol. PPT menunjukkan event onclick yang memanggil fungsi JavaScript."
          },
          {
            "type": "list",
            "items": [
              "Event handler menghubungkan kejadian dengan fungsi.",
              "onclick dijalankan ketika elemen diklik.",
              "Fungsi dapat mengubah isi halaman atau memberi umpan balik kepada pengguna.",
              "Pisahkan fungsi dari elemen agar alur program lebih mudah dibaca."
            ]
          },
          {
            "type": "snippet",
            "language": "javascript",
            "caption": "Menangani klik tombol",
            "code": "const tombol = document.getElementById('aksi');\nconst hasil = document.getElementById('hasil');\ntombol.addEventListener('click', function () {\n  hasil.textContent = 'Tombol telah diklik.';\n});",
            "sourceRef": "PPT Pert 15 · slide 1–2",
            "sourceStatus": "Pengayaan pembelajaran",
            "execution": "display-only",
            "note": "PPT menunjukkan onclick yang memanggil fungsi. addEventListener digunakan sebagai bentuk penulisan modern untuk tujuan yang sama."
          }
        ],
        "sourceSlides": "PPT Pert 15 · slide 1–2",
        "playground": "Inline JavaScript Playground tersedia tepat di bawah contoh.",
        "legacyIndex": null
      },
      {
        "id": "m17-focus-blur-change",
        "component": "3 · Materi Dosen",
        "title": "Mengenali focus, blur, dan change pada input",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT memperlihatkan onFocus dan onBlur pada field registrasi. Focus terjadi ketika elemen menerima fokus; blur terjadi ketika elemen kehilangan fokus. Change digunakan ketika nilai kontrol berubah."
          },
          {
            "type": "list",
            "items": [
              "focus: pengguna mulai berinteraksi dengan elemen.",
              "blur: pengguna meninggalkan elemen.",
              "change: nilai kontrol berubah dan perubahan dikonfirmasi.",
              "Validasi sederhana dapat dilakukan saat blur, tetapi pesan kesalahan juga perlu disediakan ketika form dikirim."
            ]
          },
          {
            "type": "snippet",
            "language": "javascript",
            "caption": "Focus dan blur pada field",
            "code": "const nama = document.getElementById('nama');\nconst pesan = document.getElementById('pesan');\nnama.addEventListener('focus', () => {\n  pesan.textContent = 'Silakan isi nama.';\n});\nnama.addEventListener('blur', () => {\n  pesan.textContent = nama.value.trim() ? 'Nama terisi.' : 'Nama belum diisi.';\n});",
            "sourceRef": "PPT Pert 15 · slide 3–4",
            "sourceStatus": "Rekonstruksi pembelajaran",
            "execution": "display-only",
            "note": "Perilaku focus dan blur mengikuti contoh registrasi PPT. Implementasi addEventListener disusun ulang sebagai praktik."
          }
        ],
        "sourceSlides": "PPT Pert 15 · slide 3–4",
        "playground": "Inline JavaScript Playground tersedia tepat di bawah contoh.",
        "legacyIndex": null
      },
      {
        "id": "m17-load-hover-events",
        "component": "4 · Pelengkap RPS",
        "title": "Menangani load, unload, mouseover, dan mouseout",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT juga menunjukkan event onLoad dan onUnload, serta onMouseOver dan onMouseOut. Kelompok event ini berkaitan dengan pemuatan halaman dan perubahan posisi pointer."
          },
          {
            "type": "list",
            "items": [
              "load berjalan ketika resource atau halaman selesai dimuat.",
              "unload berkaitan dengan proses meninggalkan halaman; browser modern membatasi beberapa perilakunya.",
              "mouseover terjadi ketika pointer masuk ke area elemen.",
              "mouseout terjadi ketika pointer keluar dari area elemen.",
              "PPT menyebut file gambar fanon.gif, fanoff.gif, logo1.gif, dan logo2.gif, tetapi aset tersebut tidak disertakan dalam arsip."
            ]
          },
          {
            "type": "callout",
            "title": "Catatan aset sumber",
            "text": "Contoh pertukaran gambar dari PPT tidak dapat direproduksi persis karena file GIF yang dirujuk tidak tersedia. Latihan dapat menggunakan teks atau bentuk CSS sebagai pengganti visual, dengan status pengganti yang jelas."
          }
        ],
        "sourceSlides": "PPT Pert 15 · slide 4–7",
        "playground": "Praktik event dapat menggunakan Multi-File Playground yang sudah tersedia pada demonstrasi.",
        "legacyIndex": null
      },
      {
        "component": "5 · Demonstrasi",
        "title": "Demonstrasi click, change, focus, dan blur",
        "type": "GUIDED",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Demonstrasi berikut memakai addEventListener agar fungsi event terpisah dari markup. Konsep event yang dipelajari tetap sama dengan daftar pada PPT."
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Event JavaScript</title><script src=\"program.js\" defer></script></head><body><h1>Latihan Event</h1><button id=\"klik\">Klik saya</button><p id=\"hasil\">Belum ada event.</p><label>Masukkan nama <input id=\"nama\"></label><p id=\"status\"></p><label>Pilih warna <select id=\"warna\"><option value=\"white\">Putih</option><option value=\"lightblue\">Biru muda</option><option value=\"pink\">Pink</option></select></label></body></html>",
              "program.js": "const hasil = document.getElementById('hasil');\ndocument.getElementById('klik').addEventListener('click', () => { hasil.textContent = 'Event click terjadi.'; });\nconst nama = document.getElementById('nama');\nnama.addEventListener('focus', () => { document.getElementById('status').textContent = 'Field sedang aktif.'; });\nnama.addEventListener('blur', () => { document.getElementById('status').textContent = nama.value ? 'Input diterima.' : 'Nama belum diisi.'; });\ndocument.getElementById('warna').addEventListener('change', e => { document.body.style.backgroundColor = e.target.value; });\n"
            },
            "task": "Klik tombol, fokuskan lalu tinggalkan input nama, dan ubah pilihan warna. Amati pesan setiap event.",
            "note": "Contoh modern untuk menguji event yang tercantum pada PPT."
          }
        ],
        "sourceSlides": "PPT Pert 15 · slide 1–3; RPS JAVA WEB · halaman 11–12",
        "playground": "JWL Multi-File Playground · index.html + program.js",
        "id": "m17-s05",
        "legacyIndex": 4
      },
      {
        "component": "6 · Guided Practice",
        "title": "Latihan terbimbing: hover dan perubahan tampilan",
        "type": "GUIDED",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT menggunakan onMouseOver dan onMouseOut untuk mengganti gambar kipas. Karena file gambar sumber tidak tersedia, latihan ini mengganti warna kartu menggunakan CSS."
          },
          {
            "type": "list",
            "items": [
              "Buat satu kartu dengan teks petunjuk.",
              "Tambahkan event mouseover untuk mengubah warna kartu.",
              "Tambahkan event mouseout untuk mengembalikan warna.",
              "Tambahkan event click untuk menampilkan pesan.",
              "Uji dengan pointer dan keyboard."
            ]
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Mouse Events</title><script src=\"program.js\" defer></script><style>.kartu{padding:24px;border:1px solid #999;width:260px;transition:background .2s}</style></head><body><h1>Event Mouse</h1><div class=\"kartu\" id=\"kartu\" tabindex=\"0\">Arahkan pointer ke sini</div><p id=\"hasil\"></p></body></html>",
              "program.js": "const kartu = document.getElementById('kartu');\nkartu.addEventListener('mouseover', () => { kartu.style.backgroundColor = '#dcefe3'; });\nkartu.addEventListener('mouseout', () => { kartu.style.backgroundColor = 'white'; });\nkartu.addEventListener('click', () => { document.getElementById('hasil').textContent = 'Kartu diklik.'; });\n"
            },
            "task": "Arahkan pointer, keluar dari kartu, lalu klik kartu. Uji juga fokus keyboard dengan Tab.",
            "note": "Pengganti visual untuk contoh fanon.gif/fanoff.gif yang tidak tersedia."
          }
        ],
        "sourceSlides": "PPT Pert 15 · slide 6–7",
        "playground": "JWL Multi-File Playground · index.html + program.js",
        "id": "m17-s06",
        "legacyIndex": 5
      },
      {
        "component": "7 · Independent Practice",
        "title": "Tugas mandiri: kartu interaktif",
        "type": "CHALLENGE",
        "duration": "9 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Buat kartu profil yang merespons setidaknya tiga event: click, focus/blur, dan mouseover/mouseout atau change."
          },
          {
            "type": "list",
            "items": [
              "Tampilkan nama dan tombol aksi.",
              "Tampilkan pesan ketika tombol diklik.",
              "Gunakan input yang memberi pesan ketika fokus berubah.",
              "Gunakan hover untuk mengubah tampilan kartu.",
              "Jelaskan event apa yang dipicu pada setiap tindakan."
            ]
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Kartu Interaktif</title><script src=\"program.js\" defer></script><style>.kartu{padding:20px;border:1px solid #bbb;max-width:340px}.aktif{background:#e8f2ec}</style></head><body><article class=\"kartu\" id=\"kartu\"><h2>Profil Mahasiswa</h2><label>Nama <input id=\"nama\"></label><button id=\"sapa\">Sapa</button><p id=\"hasil\"></p></article></body></html>",
              "program.js": "const kartu = document.getElementById('kartu');\nconst nama = document.getElementById('nama');\nnama.addEventListener('focus', () => kartu.classList.add('aktif'));\nnama.addEventListener('blur', () => kartu.classList.remove('aktif'));\nkartu.addEventListener('mouseover', () => { kartu.style.borderColor = '#2d7655'; });\nkartu.addEventListener('mouseout', () => { kartu.style.borderColor = '#bbb'; });\ndocument.getElementById('sapa').addEventListener('click', () => { document.getElementById('hasil').textContent = 'Halo, ' + (nama.value || 'mahasiswa') + '!'; });\n"
            },
            "task": "Pastikan setiap event menghasilkan respons yang terlihat. Tambahkan satu event lain dari daftar PPT.",
            "note": "Tugas mandiri berbasis RPS dan daftar event PPT."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 11–12; PPT Pert 15 · slide 1–6",
        "playground": "JWL Multi-File Playground · index.html + program.js",
        "id": "m17-s07",
        "legacyIndex": 6
      },
      {
        "component": "8 · Knowledge Check",
        "title": "Uji pemahaman event JavaScript",
        "type": "CHECKPOINT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih jawaban yang paling tepat."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Event yang terjadi ketika pengguna mengklik tombol adalah ...",
                "options": [
                  "onBlur",
                  "onClick",
                  "onLoad",
                  "onAbort"
                ],
                "answer": 1,
                "explanation": "PPT menjelaskan onClick terjadi ketika pengguna mengklik elemen form atau link."
              },
              {
                "question": "Event ketika elemen kehilangan fokus adalah ...",
                "options": [
                  "onFocus",
                  "onBlur",
                  "onChange",
                  "onLoad"
                ],
                "answer": 1,
                "explanation": "onBlur terjadi ketika elemen kehilangan fokus."
              },
              {
                "question": "Event ketika pointer berada di atas elemen adalah ...",
                "options": [
                  "onMouseOver",
                  "onMouseOut",
                  "onReset",
                  "onSelect"
                ],
                "answer": 0,
                "explanation": "onMouseOver terjadi ketika pointer berada di atas elemen."
              },
              {
                "question": "Event yang terjadi saat dokumen selesai dimuat adalah ...",
                "options": [
                  "onUnload",
                  "onError",
                  "onLoad",
                  "onAbort"
                ],
                "answer": 2,
                "explanation": "PPT menjelaskan onLoad ketika browser selesai memuat dokumen."
              }
            ]
          }
        ],
        "sourceSlides": "PPT Pert 15 · slide 1–6; RPS JAVA WEB · halaman 11–12",
        "playground": "Tidak ada.",
        "id": "m17-s08",
        "legacyIndex": 7
      },
      {
        "component": "9 · Summary & Completion",
        "title": "Ringkasan dan kriteria selesai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Event mewakili kejadian atau tindakan pada halaman.",
              "click, change, focus, blur, load, mouseover, dan mouseout adalah contoh event.",
              "Event dapat dihubungkan dengan fungsi JavaScript.",
              "Aset gambar yang dirujuk PPT tidak disertakan, sehingga latihan menggunakan CSS sebagai pengganti visual.",
              "Submit dibahas khusus pada modul berikutnya."
            ]
          },
          {
            "type": "callout",
            "title": "Modul dinyatakan selesai jika",
            "text": "Kamu dapat menghubungkan tindakan pengguna dengan fungsi JavaScript dan menampilkan respons yang sesuai."
          },
          {
            "type": "p",
            "text": "Modul berikutnya fokus pada event submit dan pengolahan data form."
          }
        ],
        "sourceSlides": "PPT Pert 15 · slide 1–7; RPS JAVA WEB · halaman 11–12",
        "playground": "Tidak ada.",
        "id": "m17-s09",
        "legacyIndex": 8
      }
    ],
    "complexityScore": 2,
    "pathRationale": "Event mencakup beberapa pemicu dan respons, termasuk click, focus, blur, load, mouseover, dan mouseout.",
    "estimatedMinutes": 64,
    "learningPathMode": "adaptive-structured"
  },
  {
    "id": 18,
    "group": "03 · Web interaction",
    "title": "Event Submit dan Pengiriman Data",
    "description": "Memvalidasi dan mengirim data dari form ketika pengguna melakukan submit.",
    "level": "Menengah–Lanjutan",
    "rps": {
      "meeting": 18,
      "pages": [
        12,
        13
      ],
      "outcomes": [
        "Membuat dan mengimplementasikan event onSubmit.",
        "Mengolah input dan menampilkan/mengirim data ke tempat lain atau tabel."
      ]
    },
    "sourceFiles": [
      "Pert 15 - Java Web.pptx · slide 1, 3–4 (rujukan event/form)",
      "RPS JAVA WEB.pdf · halaman 12–13"
    ],
    "topics": [
      "Event onsubmit",
      "Validasi input",
      "Mengirim data ke proses atau file lain"
    ],
    "summary": "Memvalidasi dan mengirim data dari form ketika pengguna melakukan submit.",
    "steps": [
      {
        "component": "1 · Orientasi dan konteks",
        "title": "Event submit: memproses data ketika form dikirim",
        "type": "READING",
        "duration": "3 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Pada form, pengguna mengisi data lalu menekan tombol submit. Event submit terjadi pada elemen form ketika proses pengiriman dimulai. JavaScript dapat memeriksa data sebelum data diteruskan."
          },
          {
            "type": "p",
            "text": "RPS meminta mahasiswa mengimplementasikan event onSubmit, input data, dan pengiriman data ke tempat lain atau tabel."
          },
          {
            "type": "callout",
            "title": "Gagasan utama",
            "text": "Submit adalah momen ketika form mengirim data. JavaScript dapat memvalidasi dan menyiapkan data sebelum proses berikutnya."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 12–13; PPT Pert 15 · slide 1, 3–4",
        "playground": "Tidak ada.",
        "id": "m18-s01",
        "legacyIndex": 0
      },
      {
        "component": "2 · Learning Objectives",
        "title": "Kemampuan yang akan dicapai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Setelah menyelesaikan modul ini, kamu diharapkan mampu:"
          },
          {
            "type": "list",
            "items": [
              "Mengenali event submit pada form.",
              "Membaca nilai input sebelum diproses.",
              "Melakukan validasi sederhana.",
              "Mencegah reload halaman untuk simulasi client-side.",
              "Menampilkan data yang dikirim pada tabel ringkasan."
            ]
          },
          {
            "type": "callout",
            "title": "Acuan RPS",
            "text": "RPS pertemuan 18 meminta mahasiswa membuat dan mengimplementasikan event onSubmit serta mengirimkan input ke tempat lain atau tabel."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 12–13",
        "playground": "Tidak ada.",
        "id": "m18-s02",
        "legacyIndex": 1
      },
      {
        "component": "3 · Materi Dosen",
        "title": "Event onSubmit dan pengiriman data",
        "type": "CONCEPT",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT Pertemuan 15 mencantumkan onSubmit sebagai event yang dibangkitkan ketika pengguna menekan tombol submit. Contoh form registrasi pada PPT menunjukkan input NIM, nama, dan alamat, sedangkan RPS meminta pengiriman data ke bagian atau file lain."
          },
          {
            "type": "snippet",
            "language": "html",
            "caption": "Contoh struktur form registrasi · PPT Pert 15 slide 3–4",
            "code": "<form name=\"f\" method=\"get\">\n  <input type=\"text\" name=\"inim\">\n  <input type=\"text\" name=\"inama\">\n  <input type=\"text\" name=\"ialamat\">\n  <input type=\"submit\" value=\"Kirim\">\n  <input type=\"reset\" value=\"Reset\">\n</form>",
            "sourceRef": "PPT Pert 15 · slide 3–4",
            "sourceStatus": "Materi dosen",
            "execution": "display-only",
            "note": "Cuplikan struktur form disederhanakan dari contoh registrasi; PPT juga menampilkan tombol Kirim yang ditangani melalui onclick."
          },
          {
            "type": "p",
            "text": "Pada latihan browser, event submit dapat dicegat dengan preventDefault() agar data ditampilkan pada tabel tanpa berpindah halaman. Ini simulasi client-side, bukan penyimpanan permanen ke file atau database."
          }
        ],
        "sourceSlides": "PPT Pert 15 · slide 1, 3–4; RPS JAVA WEB · halaman 12–13",
        "playground": "Contoh form memiliki editor langsung.",
        "id": "m18-s03",
        "legacyIndex": 2
      },
      {
        "component": "4 · Pelengkap RPS",
        "title": "Validasi, submit, dan batas simulasi browser",
        "type": "CONCEPT",
        "duration": "6 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "event.preventDefault() mencegah perilaku default form, misalnya reload atau navigasi.",
              "FormData dapat membaca pasangan nama dan nilai dari elemen form.",
              "Validasi dapat memeriksa apakah field wajib sudah diisi.",
              "Data yang ditampilkan ke tabel di browser hanya berada di halaman aktif dan tidak otomatis tersimpan ke server.",
              "Pengiriman ke file/server sebenarnya membutuhkan endpoint server, misalnya Servlet atau PHP, dan dibahas pada materi web server terkait."
            ]
          },
          {
            "type": "callout",
            "title": "Penting",
            "text": "Playground ini mensimulasikan submit di browser. Ia tidak menulis file pada komputer dan tidak menyimpan data ke database."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 12–13; PPT Pert 15 · slide 1, 3–4",
        "playground": "Tidak ada.",
        "id": "m18-s04",
        "legacyIndex": 3
      },
      {
        "id": "m18-submit-event-flow",
        "component": "3 · Materi Dosen",
        "title": "Memahami alur event submit pada form",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "RPS pertemuan 18 meminta implementasi event onSubmit. Event submit terjadi ketika pengguna mengirim form; JavaScript dapat membaca nilai sebelum data ditampilkan atau diteruskan ke proses berikutnya."
          },
          {
            "type": "list",
            "items": [
              "Form memiliki event submit.",
              "Handler menerima event yang dikirim browser.",
              "Validasi dilakukan sebelum data diproses.",
              "Jika simulasi dilakukan di halaman yang sama, perilaku default dapat dicegah."
            ]
          },
          {
            "type": "callout",
            "title": "Status sumber",
            "text": "RPS menyebut event onSubmit secara eksplisit. PPT Pertemuan 15 yang tersedia lebih banyak memperlihatkan onFocus, onBlur, onLoad, onUnload, dan event mouse; contoh submit berikut adalah rekonstruksi untuk memenuhi capaian RPS."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 12–13; PPT Pert 15 · slide 3–4",
        "playground": "Tidak ada.",
        "legacyIndex": null
      },
      {
        "id": "m18-form-values-validation",
        "component": "4 · Pelengkap RPS",
        "title": "Membaca dan memvalidasi data sebelum diproses",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Sebelum menampilkan atau mengirim data, program perlu membaca nilai field dan memeriksa apakah data wajib sudah diisi. Nilai dari input dapat dibersihkan dari spasi di awal dan akhir menggunakan trim()."
          },
          {
            "type": "list",
            "items": [
              "Ambil nilai field dari properti value.",
              "Gunakan trim() untuk memeriksa input yang hanya berisi spasi.",
              "Tampilkan pesan yang menjelaskan field mana yang perlu dilengkapi.",
              "Gunakan preventDefault() ketika praktik dilakukan sebagai simulasi client-side tanpa pengiriman ke server."
            ]
          },
          {
            "type": "snippet",
            "language": "javascript",
            "caption": "Validasi form sederhana · rekonstruksi RPS",
            "code": "const form = document.getElementById('formPendaftaran');\nform.addEventListener('submit', function (event) {\n  event.preventDefault();\n  const nama = document.getElementById('nama').value.trim();\n  const pesan = document.getElementById('pesan');\n  pesan.textContent = nama ? 'Data siap diproses.' : 'Nama wajib diisi.';\n});",
            "sourceRef": "RPS JAVA WEB · halaman 12–13",
            "sourceStatus": "Rekonstruksi pembelajaran",
            "execution": "display-only",
            "note": "Contoh submit dan preventDefault disusun untuk latihan RPS; tidak diklaim sebagai listing PPT."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 12–13",
        "playground": "Inline JavaScript Playground tersedia tepat di bawah contoh.",
        "legacyIndex": null
      },
      {
        "id": "m18-display-submitted-data",
        "component": "4 · Pelengkap RPS",
        "title": "Menampilkan data yang dikirim ke tabel",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "RPS menyebut data yang dikirim dapat ditempatkan pada file lain atau teks terpisah dalam suatu tabel. Pada latihan browser lokal, data dapat ditampilkan ke baris tabel sebagai simulasi; penyimpanan permanen membutuhkan backend atau database."
          },
          {
            "type": "list",
            "items": [
              "Buat elemen tbody sebagai tempat baris baru.",
              "Buat baris dan sel berdasarkan nilai form.",
              "Gunakan textContent untuk memasukkan teks pengguna.",
              "Bedakan tampilan hasil simulasi dengan penyimpanan server atau database."
            ]
          },
          {
            "type": "snippet",
            "language": "javascript",
            "caption": "Menambahkan data ke tabel · rekonstruksi RPS",
            "code": "const baris = document.createElement('tr');\nconst sel = document.createElement('td');\nsel.textContent = document.getElementById('nama').value.trim();\nbaris.appendChild(sel);\ndocument.querySelector('#tabelPendaftar tbody').appendChild(baris);",
            "sourceRef": "RPS JAVA WEB · halaman 12–13",
            "sourceStatus": "Rekonstruksi pembelajaran",
            "execution": "display-only",
            "note": "RPS menyebut penempatan data ke tabel atau file lain. Contoh DOM table ini adalah simulasi client-side, bukan penyimpanan permanen."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 12–13",
        "playground": "Inline JavaScript Playground tersedia tepat di bawah contoh.",
        "legacyIndex": null
      },
      {
        "component": "5 · Demonstrasi",
        "title": "Demonstrasi submit form ke tabel ringkasan",
        "type": "GUIDED",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Isi nama dan NIM, lalu tekan Tambahkan. JavaScript menangani event submit, memeriksa field, dan menambahkan satu baris ke tabel."
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Submit Form</title><script src=\"program.js\" defer></script></head><body><h1>Data Mahasiswa</h1><form id=\"formData\"><label>NIM <input name=\"nim\" required></label><label>Nama <input name=\"nama\" required></label><button type=\"submit\">Tambahkan</button></form><table border=\"1\"><thead><tr><th>NIM</th><th>Nama</th></tr></thead><tbody id=\"baris\"></tbody></table><p id=\"status\"></p></body></html>",
              "program.js": "document.getElementById('formData').addEventListener('submit', function(event) {\n  event.preventDefault();\n  const data = new FormData(event.currentTarget);\n  const nim = String(data.get('nim') || '').trim();\n  const nama = String(data.get('nama') || '').trim();\n  if (!nim || !nama) { document.getElementById('status').textContent = 'NIM dan nama wajib diisi.'; return; }\n  const tr = document.createElement('tr');\n  [nim, nama].forEach(value => { const td = document.createElement('td'); td.textContent = value; tr.appendChild(td); });\n  document.getElementById('baris').appendChild(tr);\n  document.getElementById('status').textContent = 'Data ditambahkan pada tabel halaman ini.';\n  event.currentTarget.reset();\n});\n"
            },
            "task": "Tambahkan dua data mahasiswa. Coba kosongkan salah satu field dan amati validasi.",
            "note": "Rekonstruksi contoh praktik dari RPS; bukan listing onSubmit lengkap dari PPT."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 12–13; PPT Pert 15 · slide 1, 3–4",
        "playground": "JWL Multi-File Playground · index.html + program.js",
        "id": "m18-s05",
        "legacyIndex": 4
      },
      {
        "component": "6 · Guided Practice",
        "title": "Latihan terbimbing: validasi dan reset form",
        "type": "GUIDED",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Tambahkan validasi agar email atau NIM tidak kosong. Setelah data berhasil ditambahkan, reset form dan fokuskan kembali ke input pertama."
          },
          {
            "type": "list",
            "items": [
              "Tambahkan input email atau NIM.",
              "Periksa trim() agar spasi saja tidak dianggap isi.",
              "Tampilkan pesan kesalahan jika input kosong.",
              "Setelah berhasil, tambahkan data ke tabel.",
              "Panggil reset() dan focus() setelah berhasil."
            ]
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Validasi Submit</title><script src=\"program.js\" defer></script></head><body><form id=\"form\"><label>Email <input name=\"email\" type=\"email\" required></label><label>Nama <input name=\"nama\" required></label><button>Kirim</button></form><p id=\"pesan\"></p><ul id=\"daftar\"></ul></body></html>",
              "program.js": "const form = document.getElementById('form');\nform.addEventListener('submit', function(e) {\n  e.preventDefault();\n  const email = form.elements.email.value.trim();\n  const nama = form.elements.nama.value.trim();\n  if (!email || !nama) { document.getElementById('pesan').textContent = 'Lengkapi semua data.'; return; }\n  const li = document.createElement('li'); li.textContent = `${nama} (${email})`;\n  document.getElementById('daftar').appendChild(li);\n  document.getElementById('pesan').textContent = 'Data berhasil ditambahkan ke daftar halaman.';\n  form.reset(); form.elements.email.focus();\n});\n"
            },
            "task": "Uji form dengan data kosong, email tidak valid, dan data lengkap.",
            "note": "Latihan terbimbing pada validasi event submit."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 12–13",
        "playground": "JWL Multi-File Playground · index.html + program.js",
        "id": "m18-s06",
        "legacyIndex": 5
      },
      {
        "component": "7 · Independent Practice",
        "title": "Tugas mandiri: form pendaftaran kelas",
        "type": "CHALLENGE",
        "duration": "10 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Buat form pendaftaran kelas yang mengumpulkan nama, email, dan kelas yang dipilih. Saat submit, data tampil sebagai baris tabel."
          },
          {
            "type": "list",
            "items": [
              "Gunakan minimal dua input dan satu select.",
              "Gunakan event submit.",
              "Validasi seluruh field wajib.",
              "Tambahkan data ke tabel tanpa reload halaman.",
              "Tampilkan jumlah pendaftar pada bagian ringkasan.",
              "Tuliskan catatan bahwa data hanya tersimpan selama halaman aktif."
            ]
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Pendaftaran Kelas</title><script src=\"program.js\" defer></script></head><body><h1>Pendaftaran Kelas</h1><form id=\"daftar\"><label>Nama <input name=\"nama\" required></label><label>Email <input name=\"email\" type=\"email\" required></label><label>Kelas <select name=\"kelas\"><option value=\"HTML\">HTML</option><option value=\"CSS\">CSS</option><option value=\"JavaScript\">JavaScript</option></select></label><button>Daftar</button></form><p id=\"jumlah\">Jumlah pendaftar: 0</p><table border=\"1\"><thead><tr><th>Nama</th><th>Email</th><th>Kelas</th></tr></thead><tbody id=\"data\"></tbody></table></body></html>",
              "program.js": "let jumlah = 0;\ndocument.getElementById('daftar').addEventListener('submit', function(e) {\n  e.preventDefault();\n  const fd = new FormData(e.currentTarget);\n  const values = ['nama','email','kelas'].map(k => String(fd.get(k) || '').trim());\n  if (values.some(v => !v)) return;\n  const row = document.createElement('tr');\n  values.forEach(v => { const cell = document.createElement('td'); cell.textContent = v; row.appendChild(cell); });\n  document.getElementById('data').appendChild(row);\n  jumlah += 1;\n  document.getElementById('jumlah').textContent = 'Jumlah pendaftar: ' + jumlah;\n  e.currentTarget.reset();\n});\n"
            },
            "task": "Uji minimal tiga pendaftar. Pastikan jumlah bertambah dan data masuk ke tabel.",
            "note": "Tugas mandiri untuk capaian RPS; penyimpanan masih simulasi client-side."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 12–13",
        "playground": "JWL Multi-File Playground · index.html + program.js",
        "id": "m18-s07",
        "legacyIndex": 6
      },
      {
        "component": "8 · Knowledge Check",
        "title": "Uji pemahaman event submit",
        "type": "CHECKPOINT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih jawaban yang paling tepat."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Event yang berjalan ketika form dikirim adalah ...",
                "options": [
                  "click",
                  "submit",
                  "blur",
                  "load"
                ],
                "answer": 1,
                "explanation": "RPS dan PPT menyebut event onSubmit."
              },
              {
                "question": "Method untuk mencegah pengiriman form default pada simulasi client-side adalah ...",
                "options": [
                  "preventDefault()",
                  "stopTimer()",
                  "resetBuffer()",
                  "document.close()"
                ],
                "answer": 0,
                "explanation": "preventDefault() mencegah navigasi/reload default ketika latihan memproses form sendiri."
              },
              {
                "question": "FormData digunakan untuk ...",
                "options": [
                  "Membaca pasangan nama dan nilai form",
                  "Mengubah CSS",
                  "Membuka jendela baru",
                  "Menghapus file HTML"
                ],
                "answer": 0,
                "explanation": "FormData menyediakan cara membaca data dari form."
              },
              {
                "question": "Apakah tabel hasil pada Playground otomatis tersimpan ke database?",
                "options": [
                  "Ya, selalu",
                  "Tidak, ini hanya simulasi pada halaman aktif",
                  "Ya, ke file PHP",
                  "Tidak bisa menampilkan data"
                ],
                "answer": 1,
                "explanation": "Workspace browser tidak memiliki endpoint database; data hanya ditampilkan selama halaman aktif."
              }
            ]
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 12–13; PPT Pert 15 · slide 1, 3–4",
        "playground": "Tidak ada.",
        "id": "m18-s08",
        "legacyIndex": 7
      },
      {
        "component": "9 · Summary & Completion",
        "title": "Ringkasan dan kriteria selesai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Event submit terjadi ketika form dikirim.",
              "JavaScript dapat membaca data form dan memvalidasinya.",
              "preventDefault() memungkinkan simulasi pemrosesan di halaman.",
              "Data dapat ditampilkan dalam tabel, tetapi tidak otomatis tersimpan permanen.",
              "Pengiriman ke server memerlukan endpoint backend."
            ]
          },
          {
            "type": "callout",
            "title": "Modul dinyatakan selesai jika",
            "text": "Kamu dapat membuat event submit, memvalidasi input, dan menampilkan data ke tabel ringkasan."
          },
          {
            "type": "p",
            "text": "Modul berikutnya membahas marquee dan frame sebagai materi web yang terdapat pada RPS."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 12–13; PPT Pert 15 · slide 1, 3–4",
        "playground": "Tidak ada.",
        "id": "m18-s09",
        "legacyIndex": 8
      }
    ],
    "complexityScore": 3,
    "pathRationale": "Event submit menggabungkan pembacaan input, validasi, pencegahan perilaku default, dan penyajian data.",
    "estimatedMinutes": 64,
    "learningPathMode": "adaptive-structured"
  },
  {
    "id": 19,
    "group": "03 · Web interaction",
    "title": "Marquee dan Frame",
    "description": "Mengenal materi marquee dan frame serta alternatif implementasi modern.",
    "level": "Dasar–Menengah",
    "rps": {
      "meeting": 19,
      "pages": [
        13
      ],
      "outcomes": [
        "Membuat dan mengimplementasikan marquee serta frame dalam website."
      ]
    },
    "sourceFiles": [
      "Pertemuan 19 - Java Web.pptx · slide 1–4"
    ],
    "topics": [
      "Konsep marquee",
      "Konsep frame",
      "Penerapan dan evaluasi"
    ],
    "summary": "Mengenal materi marquee dan frame sesuai cakupan perkuliahan.",
    "steps": [
      {
        "component": "1 · Orientasi dan konteks",
        "title": "Marquee dan frame pada halaman web",
        "type": "READING",
        "duration": "3 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT membahas marquee sebagai teks yang berjalan pada halaman atau status bar, serta frame untuk menampilkan beberapa halaman web dalam satu tampilan."
          },
          {
            "type": "p",
            "text": "Materi ini menggunakan teknologi HTML lama. Kita tetap mempelajari contoh dosen sesuai RPS, lalu membandingkannya dengan pendekatan modern karena marquee dan frameset sudah tidak direkomendasikan untuk halaman baru."
          },
          {
            "type": "callout",
            "title": "Gagasan utama",
            "text": "Pahami tujuan visual marquee dan pembagian area frame, lalu kenali cara modern untuk mencapai kebutuhan serupa."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 13; PPT Pertemuan 19 · slide 1–4",
        "playground": "Tidak ada.",
        "id": "m19-s01",
        "legacyIndex": 0
      },
      {
        "component": "2 · Learning Objectives",
        "title": "Kemampuan yang akan dicapai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Setelah menyelesaikan modul ini, kamu diharapkan mampu:"
          },
          {
            "type": "list",
            "items": [
              "Menjelaskan fungsi marquee pada contoh PPT.",
              "Mengenali struktur frameset dan frame pada contoh lama.",
              "Menjelaskan hubungan halaman utama, menu, dan halaman isi.",
              "Membuat efek teks bergerak menggunakan CSS sebagai alternatif modern.",
              "Membuat layout beberapa panel sebagai simulasi konsep frame."
            ]
          },
          {
            "type": "callout",
            "title": "Acuan RPS",
            "text": "RPS pertemuan 19 meminta mahasiswa membuat dan mengimplementasikan marquee serta frame dalam website."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 13; PPT Pertemuan 19 · slide 1–3",
        "playground": "Tidak ada.",
        "id": "m19-s02",
        "legacyIndex": 1
      },
      {
        "component": "3 · Materi Dosen",
        "title": "Marquee dan frame menurut PPT",
        "type": "CONCEPT",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT menjelaskan marquee pada halaman dan status bar. Contoh JavaScript menggunakan string pesan yang digeser dengan substr() dan dipanggil berulang melalui setTimeout()."
          },
          {
            "type": "snippet",
            "language": "html",
            "caption": "Contoh marquee legacy · ringkasan dari PPT slide 1",
            "code": "<!DOCTYPE html>\n<html lang=\"id\"><body>\n<marquee>Hallo Friend... Apa Khabar? Welcome To My Website</marquee>\n</body></html>",
            "sourceRef": "PPT Pertemuan 19 · slide 1",
            "sourceStatus": "Materi dosen",
            "execution": "display-only",
            "note": "Tag marquee dipertahankan sebagai contoh sumber, tetapi sudah usang dan tidak direkomendasikan untuk proyek baru."
          },
          {
            "type": "p",
            "text": "PPT kemudian menggunakan frameset dengan dua frame: menu.html dan awal.html. Halaman menu memilih file latihan lalu mengubah frame kedua melalui parent.fr2.location.href."
          },
          {
            "type": "snippet",
            "language": "html",
            "caption": "Contoh frameset legacy · PPT slide 2",
            "code": "<!DOCTYPE html>\n<html>\n<frameset cols=\"30%,*\">\n  <frame src=\"menu.html\" name=\"fr1\">\n  <frame src=\"awal.html\" name=\"fr2\">\n</frameset>\n</html>",
            "sourceRef": "PPT Pertemuan 19 · slide 2",
            "sourceStatus": "Materi dosen",
            "execution": "display-only",
            "note": "Frameset/frame merupakan teknologi lama yang tidak digunakan pada HTML modern."
          }
        ],
        "sourceSlides": "PPT Pertemuan 19 · slide 1–3",
        "playground": "Cuplikan HTML legacy memiliki editor, sedangkan demonstrasi modern menggunakan workspace multi-file.",
        "id": "m19-s03",
        "legacyIndex": 2
      },
      {
        "component": "4 · Pelengkap RPS",
        "title": "Alternatif modern: animasi CSS dan layout panel",
        "type": "CONCEPT",
        "duration": "6 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Gunakan CSS @keyframes dan transform untuk membuat teks bergerak, bukan tag marquee.",
              "Gunakan CSS Grid atau Flexbox untuk membagi area halaman menjadi panel menu dan konten.",
              "Gunakan iframe hanya jika benar-benar perlu menyematkan dokumen terpisah dan pertimbangkan atribut sandbox.",
              "Frameset dan frame bukan bagian dari HTML modern; jangan memulai proyek baru dengan pola tersebut."
            ]
          },
          {
            "type": "callout",
            "title": "Batas preview",
            "text": "Sandbox Academic Hub membatasi pemuatan frame bertingkat dan navigasi keluar. Karena itu latihan modern di bawah menampilkan layout panel dengan CSS Grid sebagai simulasi pembagian area, bukan membuka situs eksternal."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 13; PPT Pertemuan 19 · slide 1–3",
        "playground": "Tidak ada.",
        "id": "m19-s04",
        "legacyIndex": 3
      },
      {
        "component": "5 · Demonstrasi",
        "title": "Demonstrasi teks bergerak dan panel menu",
        "type": "GUIDED",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Contoh ini membuat teks bergerak dengan CSS animation dan panel menu yang mengganti isi area konten. Tujuannya mempertahankan ide marquee dan frame tanpa menggunakan elemen legacy."
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Marquee dan Panel</title><link rel=\"stylesheet\" href=\"style.css\"><script src=\"program.js\" defer></script></head><body><div class=\"ticker\"><span>Selamat datang di website pembelajaran Java Web</span></div><div class=\"layout\"><nav><button data-halaman=\"awal\">Awal</button><button data-halaman=\"materi\">Materi</button><button data-halaman=\"latihan\">Latihan</button></nav><main id=\"konten\"><h1>Halaman Awal</h1><p>Pilih menu di sebelah kiri.</p></main></div></body></html>",
              "style.css": "body { font-family: Arial, sans-serif; margin: 0; padding: 16px; }\n.ticker { overflow: hidden; white-space: nowrap; background: #e8f2ec; padding: 10px; }\n.ticker span { display: inline-block; padding-left: 100%; animation: jalan 12s linear infinite; }\n@keyframes jalan { from { transform: translateX(0); } to { transform: translateX(-100%); } }\n.layout { display: grid; grid-template-columns: 180px 1fr; gap: 12px; margin-top: 16px; }\nnav, main { padding: 16px; border: 1px solid #bbb; }\nnav button { display: block; width: 100%; margin-bottom: 8px; padding: 8px; }\n@media (max-width: 600px) { .layout { grid-template-columns: 1fr; } }\n",
              "program.js": "const konten = {\n  awal: '<h1>Halaman Awal</h1><p>Area konten utama.</p>',\n  materi: '<h1>Materi</h1><p>Area ini menampilkan materi yang dipilih.</p>',\n  latihan: '<h1>Latihan</h1><p>Area ini menampilkan latihan yang dipilih.</p>'\n};\ndocument.querySelectorAll('[data-halaman]').forEach(button => button.addEventListener('click', () => {\n  document.getElementById('konten').innerHTML = konten[button.dataset.halaman];\n}));\n"
            },
            "task": "Tekan tombol menu dan amati perubahan area konten. Perhatikan bahwa layout panel menggambarkan tujuan frame tanpa memakai frameset.",
            "note": "Alternatif modern yang disusun sebagai pengayaan; contoh legacy tetap tersedia di atas.",
            "mode": "preview"
          }
        ],
        "sourceSlides": "PPT Pertemuan 19 · slide 1–3; RPS JAVA WEB · halaman 13",
        "playground": "JWL Multi-File Playground · index.html + style.css + program.js",
        "id": "m19-s05",
        "legacyIndex": 4
      },
      {
        "component": "6 · Guided Practice",
        "title": "Latihan terbimbing: buat panel navigasi",
        "type": "GUIDED",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Ubah contoh agar memiliki empat menu. Gunakan satu area konten yang berganti berdasarkan pilihan menu."
          },
          {
            "type": "list",
            "items": [
              "Tambahkan tombol menu baru.",
              "Tambahkan isi baru pada objek konten.",
              "Pastikan data-menu sesuai dengan key objek.",
              "Ubah durasi animasi teks menjadi 8 detik.",
              "Uji layout pada lebar layar kecil."
            ]
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Panel Navigasi</title><link rel=\"stylesheet\" href=\"style.css\"><script src=\"program.js\" defer></script></head><body><div class=\"ticker\"><span>Informasi Perpustakaan</span></div><div class=\"layout\"><nav><button data-page=\"home\">Home</button><button data-page=\"buku\">Daftar Buku</button><button data-page=\"profil\">Profil</button><button data-page=\"kontak\">Kontak</button></nav><main id=\"panel\"><h1>Home</h1></main></div></body></html>",
              "style.css": ".ticker{overflow:hidden;white-space:nowrap;background:#e9f2ed;padding:12px}.ticker span{display:inline-block;padding-left:100%;animation:move 8s linear infinite}@keyframes move{to{transform:translateX(-100%)}}.layout{display:grid;grid-template-columns:180px 1fr;gap:12px;margin-top:12px}nav,main{padding:16px;border:1px solid #bbb}button{display:block;width:100%;margin:5px 0;padding:8px}@media(max-width:600px){.layout{grid-template-columns:1fr}}",
              "program.js": "const pages={home:'<h1>Home</h1><p>Selamat datang.</p>',buku:'<h1>Daftar Buku</h1><p>Daftar koleksi.</p>',profil:'<h1>Profil</h1><p>Tentang perpustakaan.</p>',kontak:'<h1>Kontak</h1><p>Informasi kontak.</p>'};\ndocument.querySelectorAll('[data-page]').forEach(btn=>btn.addEventListener('click',()=>{document.getElementById('panel').innerHTML=pages[btn.dataset.page];}));\n"
            },
            "task": "Tambahkan satu halaman baru dan pastikan tombolnya dapat mengganti panel.",
            "note": "Latihan modern untuk memahami pemisahan menu dan area konten.",
            "mode": "preview"
          }
        ],
        "sourceSlides": "PPT Pertemuan 19 · slide 1–3",
        "playground": "JWL Multi-File Playground · index.html + style.css + program.js",
        "id": "m19-s06",
        "legacyIndex": 5
      },
      {
        "component": "7 · Independent Practice",
        "title": "Tugas mandiri: halaman informasi dengan efek berjalan",
        "type": "CHALLENGE",
        "duration": "9 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Buat halaman informasi yang memiliki teks berjalan, menu, dan area konten. Kamu boleh memakai CSS Grid atau Flexbox."
          },
          {
            "type": "list",
            "items": [
              "Teks berjalan tidak boleh menggunakan tag marquee.",
              "Sediakan minimal tiga pilihan menu.",
              "Klik menu harus mengganti konten di area utama.",
              "Pastikan layout berubah menjadi satu kolom pada layar sempit.",
              "Tuliskan perbedaan solusi modern dengan marquee/frameset pada PPT."
            ]
          },
          {
            "type": "multi-file",
            "entry": "index.html",
            "files": {
              "index.html": "<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Informasi Kampus</title><link rel=\"stylesheet\" href=\"style.css\"><script src=\"program.js\" defer></script></head><body><header class=\"ticker\"><span>Pengumuman: jadwal kegiatan kampus</span></header><div class=\"layout\"><nav><button data-page=\"pengumuman\">Pengumuman</button><button data-page=\"jadwal\">Jadwal</button><button data-page=\"kontak\">Kontak</button></nav><main id=\"panel\"><h1>Pengumuman</h1></main></div></body></html>",
              "style.css": "body{font-family:Arial,sans-serif;margin:0;padding:16px}.ticker{overflow:hidden;white-space:nowrap;background:#eaf3ed;padding:12px}.ticker span{display:inline-block;padding-left:100%;animation:run 10s linear infinite}@keyframes run{to{transform:translateX(-100%)}}.layout{display:grid;grid-template-columns:190px 1fr;gap:12px;margin-top:16px}nav,main{padding:16px;border:1px solid #bbb}button{display:block;width:100%;margin:6px 0;padding:9px}@media(max-width:620px){.layout{grid-template-columns:1fr}}",
              "program.js": "const pageData={pengumuman:'<h1>Pengumuman</h1><p>Informasi terbaru.</p>',jadwal:'<h1>Jadwal</h1><p>Agenda kegiatan.</p>',kontak:'<h1>Kontak</h1><p>Hubungi pengelola.</p>'};\ndocument.querySelectorAll('[data-page]').forEach(btn=>btn.addEventListener('click',()=>{document.getElementById('panel').innerHTML=pageData[btn.dataset.page];}));\n"
            },
            "task": "Lengkapi konten dan uji semua tombol. Ubah durasi animasi dan breakpoint sesuai rancanganmu.",
            "note": "Tugas mandiri; solusi menggunakan CSS dan JavaScript modern."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 13; PPT Pertemuan 19 · slide 1–3",
        "playground": "JWL Multi-File Playground · index.html + style.css + program.js",
        "id": "m19-s07",
        "legacyIndex": 6
      },
      {
        "component": "8 · Knowledge Check",
        "title": "Uji pemahaman marquee dan frame",
        "type": "CHECKPOINT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih jawaban yang paling tepat."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Menurut PPT, marquee adalah ...",
                "options": [
                  "Teks yang berjalan pada halaman website",
                  "Tabel database",
                  "File CSS",
                  "Metode HTTP"
                ],
                "answer": 0,
                "explanation": "PPT mendefinisikan marquee sebagai teks yang dapat berjalan pada halaman website."
              },
              {
                "question": "Tag lama yang digunakan untuk membagi halaman menjadi beberapa frame adalah ...",
                "options": [
                  "frameset",
                  "section",
                  "article",
                  "main"
                ],
                "answer": 0,
                "explanation": "Contoh PPT menggunakan frameset dan frame."
              },
              {
                "question": "Alternatif modern untuk membuat teks bergerak adalah ...",
                "options": [
                  "CSS animation",
                  "PHP echo saja",
                  "SQL trigger",
                  "Meta refresh"
                ],
                "answer": 0,
                "explanation": "CSS animation dapat membuat gerak tanpa elemen marquee."
              },
              {
                "question": "Mengapa frameset tidak direkomendasikan untuk halaman baru?",
                "options": [
                  "Karena merupakan teknologi HTML lama",
                  "Karena tidak dapat berisi teks",
                  "Karena membutuhkan PHP",
                  "Karena hanya bekerja pada ponsel"
                ],
                "answer": 0,
                "explanation": "Frameset/frame merupakan pendekatan lama dan bukan bagian dari struktur HTML modern."
              }
            ]
          }
        ],
        "sourceSlides": "PPT Pertemuan 19 · slide 1–3; RPS JAVA WEB · halaman 13",
        "playground": "Tidak ada.",
        "id": "m19-s08",
        "legacyIndex": 7
      },
      {
        "component": "9 · Summary & Completion",
        "title": "Ringkasan dan kriteria selesai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Marquee membuat teks bergerak pada contoh lama PPT.",
              "Frame membagi tampilan halaman menjadi beberapa area.",
              "PPT menggunakan frameset, frame, dan parent.fr2.location.href.",
              "CSS animation dapat menggantikan marquee; CSS Grid/Flexbox dapat menggantikan layout frameset.",
              "Teknologi legacy dipelajari untuk memahami sumber, bukan menjadi pilihan utama proyek baru."
            ]
          },
          {
            "type": "callout",
            "title": "Modul dinyatakan selesai jika",
            "text": "Kamu dapat menjelaskan marquee dan frame pada PPT serta membuat alternatif modern berupa animasi CSS dan panel navigasi."
          },
          {
            "type": "p",
            "text": "Modul berikutnya memasuki topik Java Web, MVC, Spring, dan Tomcat."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 13; PPT Pertemuan 19 · slide 1–3",
        "playground": "Tidak ada.",
        "id": "m19-s09",
        "legacyIndex": 8
      }
    ],
    "complexityScore": 2,
    "pathRationale": "Materi marquee dan frame relatif terfokus, tetapi perlu membedakan teknik lama pada PPT dan alternatif praktik modern.",
    "estimatedMinutes": 48,
    "learningPathMode": "adaptive-structured"
  },
  {
    "id": 20,
    "group": "04 · Java web application",
    "title": "Java Web, MVC, Spring, dan Tomcat",
    "description": "Mengenal arsitektur aplikasi Java Web dan menyiapkan lingkungan pengembangannya.",
    "level": "Lanjutan",
    "rps": {
      "meeting": 20,
      "pages": [
        14
      ],
      "outcomes": [
        "Mengimplementasikan dan mengonfigurasikan IDE NetBeans pada perangkat.",
        "Memahami Java Web, MVC, framework, Spring, dan software pengembangan aplikasi."
      ]
    },
    "sourceFiles": [
      "Pertemuan 20 - Java Web.pptx · slide 1–6",
      "Pertemuan 14 - Java Web Programming.pptx · slide 1–9 (materi JSP tambahan)"
    ],
    "topics": [
      "Java Web, Servlet, dan JSP",
      "Pola Model–View–Controller",
      "Spring Framework",
      "Konfigurasi NetBeans dan Apache Tomcat",
      "WAR dan web.xml"
    ],
    "summary": "Mengenal arsitektur aplikasi Java Web dan menyiapkan lingkungan pengembangannya.",
    "steps": [
      {
        "component": "1 · Orientasi dan konteks",
        "title": "Dari website client-side ke Java Web",
        "type": "READING",
        "duration": "3 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Pada modul sebelumnya, JavaScript berjalan di browser. Java Web membahas aplikasi web yang dibangun menggunakan komponen Java dan dijalankan melalui web container."
          },
          {
            "type": "p",
            "text": "PPT menjelaskan Web Component seperti Servlet dan JSP. Komponen tersebut dapat berkomunikasi dengan komponen Java lain, misalnya JDBC untuk database."
          },
          {
            "type": "callout",
            "title": "Gagasan utama",
            "text": "Aplikasi Java Web membutuhkan komponen server-side dan web container yang mengelola request, response, keamanan, serta siklus hidup komponen."
          }
        ],
        "sourceSlides": "PPT Pertemuan 20 · slide 1–6; RPS JAVA WEB · halaman 14",
        "playground": "Tidak ada.",
        "id": "m20-s01",
        "legacyIndex": 0
      },
      {
        "component": "2 · Learning Objectives",
        "title": "Kemampuan yang akan dicapai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Setelah menyelesaikan modul ini, kamu diharapkan mampu:"
          },
          {
            "type": "list",
            "items": [
              "Menjelaskan Java Web dan web component.",
              "Membedakan web server/web container dan client.",
              "Menjelaskan pola MVC dan tanggung jawab Model, View, Controller.",
              "Menjelaskan fungsi framework dan fitur Spring yang disebut PPT.",
              "Mengenali NetBeans, Apache Tomcat, WAR, dan web.xml dalam alur pengembangan."
            ]
          },
          {
            "type": "callout",
            "title": "Acuan RPS",
            "text": "RPS pertemuan 20 menekankan implementasi Java Web Programming dan konfigurasi IDE NetBeans dengan web server Tomcat, serta bahan kajian MVC, framework, dan Spring."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 14; PPT Pertemuan 20 · slide 1–6",
        "playground": "Tidak ada.",
        "id": "m20-s02",
        "legacyIndex": 1
      },
      {
        "component": "3 · Materi Dosen",
        "title": "Web application, MVC, framework, dan Spring",
        "type": "CONCEPT",
        "duration": "9 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT menjelaskan web application sebagai paket yang siap di-deploy ke web container. Isinya dapat mencakup Servlet/JSP, file HTML dan gambar, library, serta deployment descriptor seperti web.xml. Paket dapat dibentuk menjadi file WAR."
          },
          {
            "type": "h",
            "text": "Model–View–Controller"
          },
          {
            "type": "list",
            "items": [
              "Model merepresentasikan data dan hubungan data.",
              "View bertanggung jawab pada tampilan, pada contoh PPT menggunakan JSP.",
              "Controller menerima request, memeriksa, memproses, lalu meneruskan data ke View; PPT menggunakan Servlet sebagai Controller."
            ]
          },
          {
            "type": "h",
            "text": "Framework dan Spring"
          },
          {
            "type": "p",
            "text": "Framework adalah kerangka kerja yang menyediakan kumpulan class, function, dan aturan penggunaan agar pengembang tidak selalu membuat fungsi dasar dari awal. PPT menyebut Spring sebagai framework enterprise dan mencantumkan Transaction Management, JDBC Exception Handling, integrasi Hibernate/JDO/iBatis, AOP, dan MVC."
          },
          {
            "type": "snippet",
            "language": "jsp",
            "caption": "Contoh deklarasi dan ekspresi JSP · PPT Pertemuan 14 slide 3",
            "code": "<%! int angka = 10; %>\n<div id=\"tampil\">Nilai dari angka = <%= angka %></div>",
            "sourceRef": "PPT Pertemuan 14 · slide 3",
            "sourceStatus": "Materi tambahan JSP",
            "execution": "display-only",
            "note": "PPT Pertemuan 14 berjudul Dasar-dasar JSP. Materi ini ditempatkan sebagai pendamping Modul 20 karena RPS Modul 20 membahas Java Web; bukan sebagai pengganti topik objek JavaScript."
          },
          {
            "type": "multi-file",
            "entry": "contoh.jsp",
            "files": {
              "contoh.jsp": "<%@ page contentType=\"text/html;charset=UTF-8\" language=\"java\" %>\n<%! int angka = 10; %>\n<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>Contoh JSP</title></head><body>\n<div id=\"tampil\">Nilai dari angka = <%= angka %></div>\n</body></html>\n",
              "README.txt": "Simpan contoh.jsp pada folder Web Pages project Java Web di NetBeans. File JSP memerlukan JSP engine pada web container seperti Apache Tomcat. Academic Hub hanya menyediakan editor source; jalankan file di project NetBeans."
            },
            "task": "Edit contoh.jsp, lalu salin ke Web Pages pada project NetBeans. Jalankan melalui Tomcat untuk melihat hasil ekspresi JSP.",
            "note": "Workspace source-only tepat di bawah cuplikan JSP. JSP tidak dieksekusi oleh browser preview Academic Hub.",
            "mode": "external",
            "runtimeNote": "Runtime JSP membutuhkan Java/JDK dan web container (misalnya Tomcat). Jalankan dari project NetBeans; tidak ada eksekusi JSP di browser Academic Hub."
          },
          {
            "type": "callout",
            "title": "Pemetaan sumber",
            "text": "PPT Pertemuan 14 berisi JSP, komentar, directives, actions, dan implicit objects. Materi JSP dipertahankan sebagai pendamping Java Web. PPT Pertemuan 20 tetap menjadi sumber utama MVC, Spring, web container, dan WAR."
          }
        ],
        "sourceSlides": "PPT Pertemuan 20 · slide 1–6; PPT Pertemuan 14 · slide 1–9; RPS JAVA WEB · halaman 14",
        "playground": "Contoh JSP dipraktikkan melalui workspace source-only dan NetBeans.",
        "id": "m20-s03",
        "legacyIndex": 2
      },
      {
        "component": "4 · Pelengkap RPS",
        "title": "Konfigurasi IDE, Tomcat, dan deployment",
        "type": "CONCEPT",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "NetBeans digunakan sebagai IDE untuk membuat project dan mengelola file Java/JSP.",
              "Apache Tomcat bertindak sebagai web container untuk menjalankan Servlet/JSP.",
              "XAMPP pada PPT merupakan software pendukung terpisah; Tomcat tidak sama dengan Apache HTTP Server pada XAMPP.",
              "web.xml dapat berisi konfigurasi deployment, servlet mapping, welcome file, dan informasi aplikasi.",
              "WAR (Web Application Archive) adalah paket aplikasi web untuk dideploy ke container."
            ]
          },
          {
            "type": "callout",
            "title": "Catatan versi",
            "text": "PPT menyebut JDK 1.6/7 dan NetBeans 7.3/7.4.1. Itu adalah versi historis dari bahan ajar. NetBeans 8.2 milik pengguna tidak otomatis berarti JDK atau Tomcat sudah dikonfigurasi. Periksa versi JDK dan server di perangkat sebelum membuat project."
          }
        ],
        "sourceSlides": "PPT Pertemuan 20 · slide 1–6; PPT Pertemuan 14 · slide 2; RPS JAVA WEB · halaman 14",
        "playground": "Tidak ada.",
        "id": "m20-s04",
        "legacyIndex": 3
      },
      {
        "id": "m20-web-components-container",
        "component": "3 · Materi Dosen",
        "title": "Membedakan web component dan web container",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT mendefinisikan Java Web sebagai teknologi Java untuk membangun aplikasi web. Web component yang disebut adalah Servlet dan JSP. Web container menampung web component serta menyediakan layanan seperti request dispatching, security, dan lifecycle management."
          },
          {
            "type": "list",
            "items": [
              "Servlet dan JSP adalah contoh web component.",
              "Web container mengelola komponen web dan siklus hidupnya.",
              "Apache Tomcat disebut sebagai salah satu contoh web container.",
              "Web component dapat berkomunikasi dengan komponen Java lain, misalnya JDBC."
            ]
          },
          {
            "type": "callout",
            "title": "Pembedaan penting",
            "text": "Web component adalah bagian aplikasi yang menangani permintaan atau tampilan. Web container adalah lingkungan yang mengelola dan menjalankan komponen tersebut."
          }
        ],
        "sourceSlides": "PPT Pertemuan 20 · slide 1",
        "playground": "Tidak ada.",
        "legacyIndex": null
      },
      {
        "id": "m20-web-application-structure",
        "component": "3 · Materi Dosen",
        "title": "Mengenali struktur sebuah Web Application",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT menyebut aplikasi web sebagai paket yang siap di-deploy ke web container. Isinya bukan hanya halaman HTML, tetapi juga komponen web, library, dan deployment descriptor."
          },
          {
            "type": "list",
            "items": [
              "Web component: Servlet, JSP, dan komponen web lain.",
              "File pendukung: HTML, gambar, dan file aplikasi.",
              "Library: misalnya driver database dan JSTL.",
              "Deployment descriptor: web.xml.",
              "Paket aplikasi web dapat dikemas sebagai file WAR."
            ]
          },
          {
            "type": "callout",
            "title": "Hubungan antarbagian",
            "text": "HTML/JSP menyediakan tampilan, Servlet memproses request, library mendukung fungsi aplikasi, sedangkan web.xml memberi informasi konfigurasi deployment."
          }
        ],
        "sourceSlides": "PPT Pertemuan 20 · slide 2",
        "playground": "Tidak ada.",
        "legacyIndex": null
      },
      {
        "id": "m20-mvc-responsibilities",
        "component": "3 · Materi Dosen",
        "title": "Memisahkan tanggung jawab Model, View, dan Controller",
        "type": "CONCEPT",
        "duration": "6 menit",
        "blocks": [
          {
            "type": "p",
            "text": "MVC memisahkan aplikasi menjadi Model, View, dan Controller. PPT menjelaskan pembagian tanggung jawab tim: programmer berfokus pada Controller, DBA pada Model, dan designer pada View."
          },
          {
            "type": "list",
            "items": [
              "Model merepresentasikan data dan hubungan data, termasuk objek yang berhubungan dengan database.",
              "View bertanggung jawab menyajikan tampilan; contoh PPT menggunakan JSP.",
              "Controller menerima request, memeriksa, dan mengatur proses aplikasi.",
              "Pemisahan ini membantu tanggung jawab pengembangan menjadi lebih jelas."
            ]
          },
          {
            "type": "callout",
            "title": "Jangan tertukar",
            "text": "Model bukan halaman tampilan; View bukan tempat utama untuk menjalankan proses bisnis; Controller mengatur alur request dan proses."
          }
        ],
        "sourceSlides": "PPT Pertemuan 20 · slide 2–3",
        "playground": "Tidak ada.",
        "legacyIndex": null
      },
      {
        "id": "m20-mvc-request-response-flow",
        "component": "3 · Materi Dosen",
        "title": "Menelusuri alur request dan response pada MVC",
        "type": "CONCEPT",
        "duration": "6 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT menjelaskan alur Java Web MVC dari browser menuju web container. Request diterima Servlet sebagai Controller, diproses bersama Model, lalu hasilnya diberikan kepada JSP sebagai View sebelum response dikirim kembali ke browser."
          },
          {
            "type": "list",
            "items": [
              "Browser mengirim HTTP request ke web container.",
              "Servlet bertindak sebagai Controller dan memeriksa request.",
              "Model merepresentasikan data yang dibutuhkan proses.",
              "Controller menyerahkan data/objek kepada View.",
              "JSP menampilkan data dan mengirim response ke browser."
            ]
          },
          {
            "type": "callout",
            "title": "Urutan untuk diingat",
            "text": "Browser → Web Container → Servlet/Controller → Model → JSP/View → Browser."
          }
        ],
        "sourceSlides": "PPT Pertemuan 20 · slide 3",
        "playground": "Tidak ada.",
        "legacyIndex": null
      },
      {
        "id": "m20-framework-spring",
        "component": "3 · Materi Dosen",
        "title": "Memahami framework dan posisi Spring",
        "type": "CONCEPT",
        "duration": "6 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT menggambarkan framework sebagai kerangka kerja atau kumpulan class dan function yang membantu developer menangani kebutuhan umum aplikasi. Spring dibahas sebagai framework enterprise yang mendukung pengelolaan transaksi, integrasi JDBC, AOP, dan MVC."
          },
          {
            "type": "list",
            "items": [
              "Framework menyediakan struktur dan aturan penggunaan library.",
              "Developer menggunakan fungsi yang telah tersedia, bukan selalu membangun semuanya dari awal.",
              "Spring memungkinkan pemakaian modul tertentu sesuai kebutuhan.",
              "PPT menyebut Transaction Management, JDBC Exception Handling, integrasi Hibernate/JDO/iBatis, AOP, dan MVC."
            ]
          },
          {
            "type": "callout",
            "title": "Batas cakupan",
            "text": "Bagian ini memperkenalkan konsep dan fitur menurut PPT. Modul ini belum mengajarkan konfigurasi proyek Spring secara mendalam."
          }
        ],
        "sourceSlides": "PPT Pertemuan 20 · slide 4–5",
        "playground": "Tidak ada.",
        "legacyIndex": null
      },
      {
        "id": "m20-development-environment",
        "component": "4 · Pelengkap RPS",
        "title": "Menyiapkan lingkungan pengembangan Java Web",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT mencantumkan JDK, NetBeans, Apache Tomcat, XAMPP, dan MySQL Front sebagai software pendukung pada bahan ajar. Daftar tersebut adalah konteks versi historis PPT; versi yang tersedia pada komputer mahasiswa dapat berbeda."
          },
          {
            "type": "list",
            "items": [
              "JDK menyediakan compiler dan runtime Java.",
              "NetBeans berfungsi sebagai IDE untuk mengelola project dan kode.",
              "Tomcat menjalankan komponen web seperti Servlet/JSP.",
              "XAMPP menyediakan layanan pendukung seperti Apache/MySQL untuk kebutuhan tertentu; bukan pengganti Tomcat.",
              "Periksa kompatibilitas JDK, NetBeans, Servlet API, dan Tomcat sebelum membuat project."
            ]
          },
          {
            "type": "callout",
            "title": "Catatan versi",
            "text": "PPT menyebut JDK 1.6 dan NetBeans 7.3. Pengguna NetBeans 8.2 tidak otomatis memiliki Tomcat yang terdaftar atau JDK yang cocok; konfigurasi harus diperiksa di komputer masing-masing."
          }
        ],
        "sourceSlides": "PPT Pertemuan 20 · slide 5; RPS JAVA WEB · halaman 14",
        "playground": "Tidak ada.",
        "legacyIndex": null
      },
      {
        "id": "m20-war-webxml",
        "component": "4 · Materi Dosen",
        "title": "Memahami WAR dan deployment descriptor web.xml",
        "type": "CONCEPT",
        "duration": "6 menit",
        "blocks": [
          {
            "type": "p",
            "text": "WAR (Web Application Archive) adalah paket aplikasi web yang digunakan untuk mengimpor atau men-deploy aplikasi ke web server/web container. PPT menjelaskan bahwa web.xml berisi informasi deployment, tipe MIME, konfigurasi session, dan pengaturan aplikasi."
          },
          {
            "type": "list",
            "items": [
              "WAR mengemas halaman, Servlet/JSP, source file, dan resource terkait.",
              "web.xml merupakan deployment descriptor berbentuk XML.",
              "web.xml memberi informasi konfigurasi aplikasi kepada lingkungan deployment.",
              "WAR bukan database; ia adalah paket aplikasi."
            ]
          },
          {
            "type": "multi-file",
            "entry": "web.xml",
            "files": {
              "web.xml": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<web-app xmlns=\"http://xmlns.jcp.org/xml/ns/javaee\"\n         version=\"3.1\">\n  <display-name>LatihanJavaWeb</display-name>\n</web-app>",
              "README.txt": "Workspace sumber untuk mempelajari deployment descriptor. Contoh web.xml disusun sebagai ilustrasi minimal; sesuaikan namespace dan versi dengan Tomcat/Servlet API yang digunakan."
            },
            "task": "Buka web.xml dan identifikasi elemen root web-app serta display-name. Salin file ke project NetBeans untuk mempelajari struktur deployment.",
            "note": "Contoh minimal disusun untuk praktik berdasarkan uraian PPT; bukan listing lengkap dari slide.",
            "mode": "external",
            "execution": "external",
            "runtimeNote": "Diperlukan project Java Web dan Apache Tomcat yang kompatibel. Academic Hub hanya menyediakan editor sumber, bukan menjalankan WAR."
          }
        ],
        "sourceSlides": "PPT Pertemuan 20 · slide 2, 6; RPS JAVA WEB · halaman 14",
        "playground": "Java/JSP menggunakan Multi-File Source Workspace dan dijalankan melalui NetBeans + Tomcat.",
        "legacyIndex": null
      },
      {
        "component": "5 · Demonstrasi",
        "title": "Demonstrasi alur MVC dengan Servlet dan JSP",
        "type": "GUIDED",
        "duration": "8 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Workspace ini berisi contoh Model, Controller, dan View. Kode tidak dieksekusi di browser Academic Hub karena membutuhkan JDK, Servlet API, JSP engine, dan Tomcat. Edit file di sini, lalu salin ke project NetBeans."
          },
          {
            "type": "multi-file",
            "entry": "README.txt",
            "files": {
              "README.txt": "JAVA WEB MVC - LATIHAN PROJECT\n\nTujuan: mengenali pemisahan Model, View, dan Controller.\n\nTempatkan file pada project NetBeans Web Application:\n- Greeting.java -> Source Packages/model/Greeting.java\n- HelloServlet.java -> Source Packages/controller/HelloServlet.java\n- index.jsp -> Web Pages/index.jsp\n- hello.jsp -> Web Pages/hello.jsp\n- web.xml -> Web Pages/WEB-INF/web.xml\n\nCara uji: buat project Java Web, pastikan Tomcat terdaftar, salin file sesuai lokasi, jalankan project, lalu buka /hello.\nContoh memakai javax.servlet untuk Java EE/Tomcat 8-9. Tomcat 10+ memakai jakarta.servlet dan memerlukan penyesuaian.\nVersi software pada PPT merupakan referensi historis, bukan rekomendasi instalasi saat ini.\n",
              "Greeting.java": "package model;\n\npublic class Greeting {\n    private final String message;\n\n    public Greeting(String message) {\n        this.message = message;\n    }\n\n    public String getMessage() {\n        return message;\n    }\n}\n",
              "HelloServlet.java": "package controller;\n\nimport java.io.IOException;\nimport javax.servlet.ServletException;\nimport javax.servlet.http.HttpServlet;\nimport javax.servlet.http.HttpServletRequest;\nimport javax.servlet.http.HttpServletResponse;\nimport model.Greeting;\n\npublic class HelloServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest request, HttpServletResponse response)\n            throws ServletException, IOException {\n        Greeting greeting = new Greeting(\"Halo dari Java Web MVC\");\n        request.setAttribute(\"message\", greeting.getMessage());\n        request.getRequestDispatcher(\"/hello.jsp\").forward(request, response);\n    }\n}\n",
              "index.jsp": "<%@ page contentType=\"text/html;charset=UTF-8\" language=\"java\" %>\n<!DOCTYPE html>\n<html lang=\"id\">\n<head><meta charset=\"UTF-8\"><title>Contoh MVC</title></head>\n<body>\n  <h1>Java Web MVC</h1>\n  <p>Halaman utama aplikasi.</p>\n  <a href=\"${pageContext.request.contextPath}/hello\">Panggil HelloServlet</a>\n</body>\n</html>\n",
              "hello.jsp": "<%@ page contentType=\"text/html;charset=UTF-8\" language=\"java\" %>\n<!DOCTYPE html>\n<html lang=\"id\">\n<head><meta charset=\"UTF-8\"><title>Hasil MVC</title></head>\n<body>\n  <h1>${message}</h1>\n  <p>Halaman ini menjadi View yang menerima data dari Controller.</p>\n  <a href=\"${pageContext.request.contextPath}/\">Kembali</a>\n</body>\n</html>\n",
              "web.xml": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<web-app xmlns=\"http://xmlns.jcp.org/xml/ns/javaee\" version=\"3.1\">\n  <display-name>JavaWebMVC</display-name>\n  <servlet>\n    <servlet-name>HelloServlet</servlet-name>\n    <servlet-class>controller.HelloServlet</servlet-class>\n  </servlet>\n  <servlet-mapping>\n    <servlet-name>HelloServlet</servlet-name>\n    <url-pattern>/hello</url-pattern>\n  </servlet-mapping>\n  <welcome-file-list><welcome-file>index.jsp</welcome-file></welcome-file-list>\n</web-app>\n"
            },
            "task": "Buka setiap tab file. Pahami bahwa Greeting.java adalah Model, HelloServlet.java adalah Controller, dan hello.jsp adalah View. Salin file ke lokasi project NetBeans sesuai README.",
            "note": "Contoh MVC rekonstruksi pembelajaran dari alur pada PPT Pertemuan 20 slide 2–3. Bukan listing kode asli PPT.",
            "mode": "external",
            "runtimeNote": "Runtime Java Web tidak dijalankan di browser. Gunakan NetBeans 8.2 dengan JDK dan Apache Tomcat yang sesuai. Contoh memakai javax.servlet (Tomcat 8/9); Tomcat 10+ membutuhkan penyesuaian namespace jakarta.servlet."
          }
        ],
        "sourceSlides": "PPT Pertemuan 20 · slide 2–3; PPT Pertemuan 14 · slide 3–7",
        "playground": "Java/JSP Source Workspace · edit/copy di Academic Hub, jalankan di NetBeans + Tomcat",
        "id": "m20-s05",
        "legacyIndex": 4
      },
      {
        "component": "6 · Guided Practice",
        "title": "Latihan terbimbing: menyiapkan project Java Web",
        "type": "GUIDED",
        "duration": "8 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Ikuti alur pembuatan project di NetBeans. Jangan menginstal versi JDK lama hanya karena tercantum pada PPT; cocokkan versi server dengan JDK yang tersedia."
          },
          {
            "type": "list",
            "items": [
              "Buka NetBeans 8.2 dan buat project Java Web/Web Application jika dukungan server tersedia.",
              "Pilih Apache Tomcat sebagai server project. Jika belum terdaftar, tambahkan instalasi Tomcat melalui pengaturan server NetBeans.",
              "Buat package model dan controller.",
              "Tempatkan Greeting.java dan HelloServlet.java pada package yang sesuai.",
              "Tempatkan index.jsp dan hello.jsp pada Web Pages.",
              "Tempatkan web.xml pada WEB-INF.",
              "Jalankan project dan uji tautan /hello."
            ]
          },
          {
            "type": "callout",
            "title": "Jika belum bisa dijalankan",
            "text": "Catat pesan error dan versi JDK/Tomcat. Jangan mengubah namespace javax menjadi jakarta atau sebaliknya tanpa mengetahui versi server."
          }
        ],
        "sourceSlides": "PPT Pertemuan 20 · slide 1–6; PPT Pertemuan 14 · slide 2–3",
        "playground": "Workspace source-only tetap tersedia untuk mengedit file.",
        "id": "m20-s06",
        "legacyIndex": 5
      },
      {
        "component": "7 · Independent Practice",
        "title": "Tugas mandiri: diagram alur MVC dan WAR",
        "type": "CHALLENGE",
        "duration": "10 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Buat ringkasan proyek Java Web sederhana. Tunjukkan bagaimana browser, web container, Servlet, Model, JSP, dan browser saling berhubungan."
          },
          {
            "type": "list",
            "items": [
              "Gambarkan alur browser mengirim request ke web container.",
              "Tunjukkan Servlet sebagai Controller.",
              "Tunjukkan Model sebagai representasi data.",
              "Tunjukkan JSP sebagai View.",
              "Jelaskan kapan web.xml digunakan.",
              "Jelaskan fungsi file WAR ketika aplikasi akan dideploy."
            ]
          },
          {
            "type": "callout",
            "title": "Kriteria hasil",
            "text": "Diagram harus menunjukkan arah request dan response serta tanggung jawab setiap komponen. Jangan menyamakan web container dengan database."
          }
        ],
        "sourceSlides": "PPT Pertemuan 20 · slide 1–6; RPS JAVA WEB · halaman 14",
        "playground": "Tidak ada.",
        "id": "m20-s07",
        "legacyIndex": 6
      },
      {
        "component": "8 · Knowledge Check",
        "title": "Uji pemahaman Java Web dan MVC",
        "type": "CHECKPOINT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih jawaban yang paling tepat."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Komponen Java yang disebut PPT sebagai web component adalah ...",
                "options": [
                  "Servlet dan JSP",
                  "CSS dan SVG",
                  "MySQL dan XAMPP",
                  "HTML dan PNG"
                ],
                "answer": 0,
                "explanation": "PPT menyebut Servlet dan JSP sebagai contoh web component."
              },
              {
                "question": "Dalam pola MVC, komponen yang menerima request dan mengatur proses adalah ...",
                "options": [
                  "View",
                  "Controller",
                  "Model",
                  "CSS"
                ],
                "answer": 1,
                "explanation": "PPT menjelaskan Servlet sebagai Controller pada alur MVC."
              },
              {
                "question": "Web container yang disebut pada PPT sebagai contoh free software adalah ...",
                "options": [
                  "Apache Tomcat",
                  "Microsoft Word",
                  "MySQL Front",
                  "NetBeans Editor"
                ],
                "answer": 0,
                "explanation": "Apache Tomcat disebut sebagai salah satu web container."
              },
              {
                "question": "File WAR digunakan untuk ...",
                "options": [
                  "Mengemas aplikasi web untuk deployment",
                  "Menyimpan file CSS saja",
                  "Mengganti JDK",
                  "Membuat query SQL"
                ],
                "answer": 0,
                "explanation": "PPT menjelaskan WAR sebagai package aplikasi web untuk diimpor/deploy ke web server."
              }
            ]
          }
        ],
        "sourceSlides": "PPT Pertemuan 20 · slide 1–6; RPS JAVA WEB · halaman 14",
        "playground": "Tidak ada.",
        "id": "m20-s08",
        "legacyIndex": 7
      },
      {
        "component": "9 · Summary & Completion",
        "title": "Ringkasan dan kriteria selesai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Java Web menggunakan Servlet/JSP sebagai web component.",
              "Tomcat adalah web container yang mengelola komponen web.",
              "MVC memisahkan Model, View, dan Controller.",
              "Framework menyediakan struktur dan fungsi siap pakai; PPT memperkenalkan Spring.",
              "web.xml mengatur deployment; WAR mengemas aplikasi web."
            ]
          },
          {
            "type": "callout",
            "title": "Modul dinyatakan selesai jika",
            "text": "Kamu dapat menjelaskan alur MVC, fungsi Tomcat, dan peran NetBeans, web.xml, serta WAR dalam pengembangan Java Web."
          },
          {
            "type": "p",
            "text": "Modul berikutnya masuk ke Servlet dan penerapan operasi CRUD."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 14; PPT Pertemuan 20 · slide 1–6; PPT Pertemuan 14 · slide 1–9",
        "playground": "Tidak ada.",
        "id": "m20-s09",
        "legacyIndex": 8
      }
    ],
    "complexityScore": 4,
    "pathRationale": "Java Web menggabungkan web component, container, struktur aplikasi, MVC, framework/Spring, IDE, server, dan deployment WAR.",
    "estimatedMinutes": 93,
    "learningPathMode": "adaptive-structured"
  },
  {
    "id": 21,
    "group": "04 · Java web application",
    "title": "CRUD pada Java Web",
    "description": "Membangun aplikasi Java Web dengan operasi Create, Read, Update, dan Delete.",
    "level": "Lanjutan",
    "rps": {
      "meeting": 21,
      "pages": [
        15
      ],
      "outcomes": [
        "Membuat Servlet dan mengimplementasikannya dalam studi kasus.",
        "Membuat website berbasis CRUD (Create, Read, Update, Delete)."
      ]
    },
    "sourceFiles": [
      "Pertemuan 21 - java Web.pptx · slide 1–6",
      "RPS JAVA WEB.pdf · halaman 15"
    ],
    "topics": [
      "Create dan Read",
      "Update dan Delete",
      "Menghubungkan CRUD dalam studi kasus"
    ],
    "summary": "Membangun aplikasi Java Web dengan operasi Create, Read, Update, dan Delete.",
    "steps": [
      {
        "component": "1 · Orientasi dan konteks",
        "title": "Servlet dan CRUD: mengelola data melalui request",
        "type": "READING",
        "duration": "3 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Servlet adalah API Java untuk menambahkan konten dinamis pada web server berbasis Java. Servlet menerima request dari client, memprosesnya, lalu menghasilkan response."
          },
          {
            "type": "p",
            "text": "RPS meminta mahasiswa membuat Servlet dan menerapkannya pada studi kasus CRUD: Create, Read, Update, Delete."
          },
          {
            "type": "callout",
            "title": "Gagasan utama",
            "text": "Servlet menjadi penghubung antara HTTP request, proses aplikasi, dan HTTP response."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 15; PPT Pertemuan 21 · slide 1–6",
        "playground": "Tidak ada.",
        "id": "m21-s01",
        "legacyIndex": 0
      },
      {
        "component": "2 · Learning Objectives",
        "title": "Kemampuan yang akan dicapai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Setelah menyelesaikan modul ini, kamu diharapkan mampu:"
          },
          {
            "type": "list",
            "items": [
              "Menjelaskan definisi dan siklus hidup Servlet.",
              "Mengenali page-centric dan servlet-centric architecture.",
              "Mengenali fungsi HttpServletRequest dan HttpServletResponse.",
              "Menjelaskan getMethod(), getParameter(), dan method request/response lain yang dibahas PPT.",
              "Menerapkan operasi CRUD pada studi kasus Java Web."
            ]
          },
          {
            "type": "callout",
            "title": "Acuan RPS",
            "text": "RPS pertemuan 21 meminta mahasiswa membuat Servlet dan mengimplementasikan website berbasis CRUD."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 15; PPT Pertemuan 21 · slide 1–6",
        "playground": "Tidak ada.",
        "id": "m21-s02",
        "legacyIndex": 1
      },
      {
        "component": "3 · Materi Dosen",
        "title": "Servlet lifecycle, request, dan response",
        "type": "CONCEPT",
        "duration": "9 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT menjelaskan siklus hidup Servlet: container memanggil init() untuk inisialisasi, service() untuk menangani setiap request, dan destroy() ketika Servlet tidak lagi digunakan."
          },
          {
            "type": "list",
            "items": [
              "init(): dipanggil sekali untuk inisialisasi.",
              "service(): dipanggil untuk menangani request dan menentukan method yang sesuai.",
              "destroy(): dipanggil ketika Servlet akan dihentikan oleh container."
            ]
          },
          {
            "type": "p",
            "text": "HttpServletRequest memberi akses pada informasi request, seperti method, URI, header, parameter, alamat client, dan port. HttpServletResponse menyediakan method untuk membentuk response, mengatur header, mengirim error, redirect, dan mengelola buffer."
          },
          {
            "type": "snippet",
            "language": "java",
            "caption": "Contoh membaca method dan parameter request · ilustrasi API",
            "code": "String method = request.getMethod();\nString nama = request.getParameter(\"nama\");\nString path = request.getRequestURI();",
            "sourceRef": "PPT Pertemuan 21 · slide 3–5",
            "sourceStatus": "Rekonstruksi pembelajaran",
            "execution": "display-only",
            "note": "PPT menjelaskan method getMethod(), getParameter(), dan getRequestURI(), tetapi tidak menyajikan potongan kode lengkap seperti ini."
          },
          {
            "type": "multi-file",
            "entry": "RequestInfoServlet.java",
            "files": {
              "RequestInfoServlet.java": "package controller;\n\nimport java.io.IOException;\nimport javax.servlet.ServletException;\nimport javax.servlet.http.HttpServlet;\nimport javax.servlet.http.HttpServletRequest;\nimport javax.servlet.http.HttpServletResponse;\n\npublic class RequestInfoServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest request, HttpServletResponse response)\n            throws ServletException, IOException {\n        String method = request.getMethod();\n        String nama = request.getParameter(\"nama\");\n        String uri = request.getRequestURI();\n        response.setContentType(\"text/plain;charset=UTF-8\");\n        response.getWriter().println(\"Method: \" + method);\n        response.getWriter().println(\"Nama: \" + nama);\n        response.getWriter().println(\"URI: \" + uri);\n    }\n}\n",
              "README.txt": "Contoh rekonstruksi untuk mempraktikkan getMethod(), getParameter(), dan getRequestURI() yang dijelaskan PPT Pertemuan 21. Tempatkan RequestInfoServlet.java pada Source Packages/controller di project NetBeans dan buat mapping URL melalui web.xml. Gunakan javax.servlet untuk Tomcat 8/9; Tomcat 10+ memerlukan jakarta.servlet."
            },
            "task": "Edit RequestInfoServlet.java, lalu salin ke Source Packages/controller pada project NetBeans. Buat mapping /request-info pada web.xml dan uji melalui Tomcat.",
            "note": "Workspace source-only tepat di bawah contoh API. PPT menjelaskan method request tetapi tidak menyediakan listing servlet lengkap ini; kode diberi label rekonstruksi.",
            "mode": "external",
            "runtimeNote": "Runtime Servlet membutuhkan JDK, Servlet API, dan Tomcat. Jalankan melalui NetBeans; tidak ada eksekusi Java di browser Academic Hub."
          },
          {
            "type": "callout",
            "title": "Catatan sumber",
            "text": "PPT Pertemuan 21 membahas dasar Servlet dan API request/response. Listing CRUD lengkap tidak disediakan pada slide yang diperiksa."
          }
        ],
        "sourceSlides": "PPT Pertemuan 21 · slide 1–6; RPS JAVA WEB · halaman 15",
        "playground": "Java source ditampilkan di workspace eksternal NetBeans.",
        "id": "m21-s03",
        "legacyIndex": 2
      },
      {
        "component": "4 · Pelengkap RPS",
        "title": "Menghubungkan Servlet dengan operasi CRUD",
        "type": "CONCEPT",
        "duration": "7 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Create: menerima data baru dan menambahkannya ke penyimpanan.",
              "Read: mengambil dan menampilkan daftar atau detail data.",
              "Update: mengubah data berdasarkan ID.",
              "Delete: menghapus data berdasarkan ID.",
              "Request biasanya membawa parameter melalui GET atau POST; Servlet membaca parameter menggunakan request.getParameter()."
            ]
          },
          {
            "type": "callout",
            "title": "Batas contoh",
            "text": "RPS meminta CRUD, tetapi PPT 21 yang tersedia berfokus pada Servlet lifecycle, arsitektur, HttpServletRequest, dan HttpServletResponse. Contoh CRUD pada workspace berikut adalah rekonstruksi pembelajaran tambahan, bukan kode asli PPT."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 15; PPT Pertemuan 21 · slide 1–6",
        "playground": "Tidak ada.",
        "id": "m21-s04",
        "legacyIndex": 3
      },
      {
        "id": "m21-servlet-api-container",
        "component": "3 · Materi Dosen",
        "title": "Memahami Servlet API dan hubungan dengan Web Container",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT mendefinisikan Servlet sebagai API pemrograman Java untuk menambahkan konten dinamis pada web server berbasis Java. Servlet menerima request dan menghasilkan response; Web Container mengelola siklus hidup serta pemetaan URL."
          },
          {
            "type": "list",
            "items": [
              "Servlet merupakan komponen server-side.",
              "HttpServlet merupakan turunan yang menangani kebutuhan HTTP.",
              "Web Container memanggil Servlet sesuai pemetaan URL dan mengelola lifecycle.",
              "PPT menyebut package javax.servlet; namespace tersebut terkait generasi Servlet yang digunakan bahan ajar."
            ]
          },
          {
            "type": "callout",
            "title": "Catatan kompatibilitas",
            "text": "PPT menggunakan javax.servlet. Jangan menggantinya otomatis menjadi jakarta.servlet tanpa menyesuaikan versi Tomcat dan API yang digunakan."
          }
        ],
        "sourceSlides": "PPT Pertemuan 21 · slide 1",
        "playground": "Tidak ada.",
        "legacyIndex": null
      },
      {
        "id": "m21-servlet-lifecycle",
        "component": "3 · Materi Dosen",
        "title": "Menelusuri lifecycle Servlet: init, service, destroy",
        "type": "CONCEPT",
        "duration": "6 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT menjelaskan tahapan utama siklus hidup Servlet. init() dipanggil ketika Servlet diinisialisasi, service() menangani setiap request, dan destroy() dipanggil ketika Servlet akan dihentikan."
          },
          {
            "type": "list",
            "items": [
              "init() dipanggil satu kali untuk inisialisasi Servlet.",
              "service() dipanggil untuk setiap request yang masuk dan menentukan penanganan request.",
              "destroy() dipanggil satu kali ketika Servlet akan dihentikan.",
              "Urutan lifecycle dikelola oleh Web Container, bukan dipanggil bebas oleh browser."
            ]
          },
          {
            "type": "multi-file",
            "entry": "ServletLifecycle.java",
            "files": {
              "ServletLifecycle.java": "import javax.servlet.ServletException;\nimport javax.servlet.http.HttpServlet;\nimport javax.servlet.http.HttpServletRequest;\nimport javax.servlet.http.HttpServletResponse;\nimport java.io.IOException;\n\npublic class ServletLifecycle extends HttpServlet {\n    @Override\n    public void init() throws ServletException {\n        System.out.println(\"Servlet diinisialisasi\");\n    }\n\n    @Override\n    protected void doGet(HttpServletRequest request, HttpServletResponse response)\n            throws ServletException, IOException {\n        response.setContentType(\"text/plain\");\n        response.getWriter().println(\"Request diterima\");\n    }\n\n    @Override\n    public void destroy() {\n        System.out.println(\"Servlet dihentikan\");\n    }\n}",
              "README.txt": "Contoh rekonstruksi untuk mempelajari init(), service() melalui dispatch doGet(), dan destroy(). Kode memerlukan Servlet API serta Tomcat yang kompatibel. PPT menjelaskan konsep lifecycle; contoh ini bukan listing verbatim PPT."
            },
            "task": "Buka ServletLifecycle.java, identifikasi init(), doGet(), dan destroy(). Salin ke project NetBeans dengan konfigurasi Servlet API yang sesuai.",
            "note": "Contoh Java direkonstruksi untuk praktik dari uraian lifecycle PPT; tidak diklaim sebagai kode asli slide.",
            "mode": "external",
            "execution": "external",
            "runtimeNote": "Memerlukan JDK, Servlet API, dan Tomcat kompatibel. Jalankan melalui project Java Web di NetBeans."
          }
        ],
        "sourceSlides": "PPT Pertemuan 21 · slide 1–2; RPS JAVA WEB · halaman 15",
        "playground": "Java menggunakan Multi-File Source Workspace dan dijalankan melalui NetBeans + Tomcat.",
        "legacyIndex": null
      },
      {
        "id": "m21-servlet-context-config",
        "component": "4 · Materi Dosen",
        "title": "Membedakan ServletContext dan ServletConfig",
        "type": "CONCEPT",
        "duration": "4 menit",
        "blocks": [
          {
            "type": "p",
            "text": "PPT membedakan ServletContext dan ServletConfig. ServletContext tersedia satu untuk satu aplikasi dan dapat digunakan oleh Servlet dalam aplikasi tersebut. ServletConfig dimiliki masing-masing Servlet dan menyediakan parameter inisialisasi untuk Servlet itu."
          },
          {
            "type": "list",
            "items": [
              "ServletContext berada pada lingkup aplikasi.",
              "ServletConfig berada pada lingkup Servlet tertentu.",
              "Context dapat digunakan bersama oleh beberapa Servlet.",
              "Config menyimpan parameter inisialisasi khusus Servlet."
            ]
          },
          {
            "type": "callout",
            "title": "Cara mengingat",
            "text": "Context = konteks aplikasi; Config = konfigurasi Servlet tertentu."
          }
        ],
        "sourceSlides": "PPT Pertemuan 21 · slide 2",
        "playground": "Tidak ada.",
        "legacyIndex": null
      },
      {
        "id": "m21-page-centric-architecture",
        "component": "3 · Materi Dosen",
        "title": "Mengenali page-centric architecture",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Pada page-centric architecture, JSP menangani View dan Controller dalam satu halaman. PPT menjelaskan bahwa JSP pada dasarnya diproses menjadi Servlet, sedangkan Model dapat diimplementasikan sebagai JavaBean."
          },
          {
            "type": "list",
            "items": [
              "JSP menangani tampilan sekaligus alur kontrol pada pola ini.",
              "Model direpresentasikan sebagai JavaBean.",
              "Pemisahan View dan Controller tidak sejelas pada servlet-centric.",
              "PPT membandingkan pendekatan ini dengan pola pengembangan PHP."
            ]
          },
          {
            "type": "callout",
            "title": "Konsekuensi desain",
            "text": "Pendekatan page-centric lebih sederhana untuk contoh kecil, tetapi tanggung jawab tampilan dan kontrol dapat bercampur."
          }
        ],
        "sourceSlides": "PPT Pertemuan 21 · slide 2",
        "playground": "Tidak ada.",
        "legacyIndex": null
      },
      {
        "id": "m21-servlet-centric-architecture",
        "component": "3 · Materi Dosen",
        "title": "Mengenali servlet-centric architecture",
        "type": "CONCEPT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Pada servlet-centric architecture, Servlet menerima request, memproses Model, kemudian meminta JSP menampilkan data. JSP terutama digunakan untuk desain tampilan."
          },
          {
            "type": "list",
            "items": [
              "Browser mengirim request ke Servlet.",
              "Servlet memproses request dan menyiapkan data Model.",
              "Servlet meneruskan proses ke JSP untuk menyajikan View.",
              "JSP menghasilkan tampilan yang dikirim kembali ke browser."
            ]
          },
          {
            "type": "callout",
            "title": "Perbandingan",
            "text": "Servlet-centric memisahkan Controller dan View lebih jelas dibanding page-centric."
          }
        ],
        "sourceSlides": "PPT Pertemuan 21 · slide 3",
        "playground": "Tidak ada.",
        "legacyIndex": null
      },
      {
        "id": "m21-httpservletrequest",
        "component": "3 · Materi Dosen",
        "title": "Membaca informasi request dengan HttpServletRequest",
        "type": "CONCEPT",
        "duration": "6 menit",
        "blocks": [
          {
            "type": "p",
            "text": "HttpServletRequest menyediakan informasi mengenai request client. PPT mencantumkan method untuk membaca metode HTTP, URI, URL, protocol, alamat client, host server, path Servlet, content type, header, dan parameter."
          },
          {
            "type": "list",
            "items": [
              "getMethod() membaca metode HTTP.",
              "getRequestURI() dan getRequestURL() membaca alamat request.",
              "getProtocol() membaca versi protokol.",
              "getRemoteAddr() dan getRemotePort() membaca alamat serta port client.",
              "getServerName() dan getServerPort() membaca identitas server.",
              "getServletPath() membaca path pemanggilan Servlet.",
              "getHeader() membaca nilai header.",
              "getParameter() dan getParameterValues() membaca parameter request."
            ]
          },
          {
            "type": "multi-file",
            "entry": "RequestInfoServlet.java",
            "files": {
              "RequestInfoServlet.java": "import javax.servlet.ServletException;\nimport javax.servlet.http.HttpServlet;\nimport javax.servlet.http.HttpServletRequest;\nimport javax.servlet.http.HttpServletResponse;\nimport java.io.IOException;\n\npublic class RequestInfoServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest request, HttpServletResponse response)\n            throws ServletException, IOException {\n        response.setContentType(\"text/plain;charset=UTF-8\");\n        response.getWriter().println(\"Method: \" + request.getMethod());\n        response.getWriter().println(\"URI: \" + request.getRequestURI());\n        response.getWriter().println(\"Protocol: \" + request.getProtocol());\n        response.getWriter().println(\"Nama: \" + request.getParameter(\"nama\"));\n    }\n}",
              "README.txt": "Contoh rekonstruksi untuk menguji beberapa method HttpServletRequest yang tercantum dalam PPT. Sesuaikan pemetaan Servlet pada project NetBeans/Tomcat."
            },
            "task": "Periksa method request.getMethod(), getRequestURI(), getProtocol(), dan getParameter(). Salin ke project Java Web dan uji melalui request GET.",
            "note": "Contoh Servlet disusun untuk praktik berdasarkan daftar method pada PPT; bukan listing verbatim.",
            "mode": "external",
            "execution": "external",
            "runtimeNote": "Memerlukan JDK, Servlet API, dan Tomcat kompatibel. Jalankan melalui project Java Web di NetBeans."
          }
        ],
        "sourceSlides": "PPT Pertemuan 21 · slide 3–5; RPS JAVA WEB · halaman 15",
        "playground": "Java menggunakan Multi-File Source Workspace dan dijalankan melalui NetBeans + Tomcat.",
        "legacyIndex": null
      },
      {
        "id": "m21-httpservletresponse",
        "component": "3 · Materi Dosen",
        "title": "Membentuk response dengan HttpServletResponse",
        "type": "CONCEPT",
        "duration": "6 menit",
        "blocks": [
          {
            "type": "p",
            "text": "HttpServletResponse menyediakan method untuk membentuk response yang dikirim kembali kepada client. PPT membahas header response, cookie, redirect URL, status response, buffer, dan pengiriman error."
          },
          {
            "type": "list",
            "items": [
              "containsHeader() memeriksa apakah header sudah ditetapkan.",
              "addCookie() menambahkan cookie pada response.",
              "addDateHeader() menambahkan header bertipe tanggal.",
              "reset() membersihkan buffer, status, dan header sebelum response dikirim.",
              "resetBuffer() membersihkan isi buffer tanpa membersihkan status dan header.",
              "sendError() mengirim response error.",
              "isCommitted() memeriksa apakah response sudah dikirim/committed."
            ]
          },
          {
            "type": "callout",
            "title": "Urutan kerja",
            "text": "Header dan status perlu ditetapkan sebelum response committed. Setelah response dikirim, sebagian perubahan tidak dapat dilakukan lagi."
          }
        ],
        "sourceSlides": "PPT Pertemuan 21 · slide 5–6",
        "playground": "Tidak ada.",
        "legacyIndex": null
      },
      {
        "component": "5 · Demonstrasi",
        "title": "Demonstrasi project CRUD data buku",
        "type": "GUIDED",
        "duration": "10 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Workspace ini menyediakan contoh project CRUD sederhana dengan Servlet, JSP, model Book, dan repository. Data disimpan sementara di ArrayList agar alur CRUD dapat dipahami sebelum memakai database."
          },
          {
            "type": "multi-file",
            "entry": "README.txt",
            "files": {
              "README.txt": "LATIHAN CRUD JAVA WEB - DATA BUKU\n\nStatus: contoh rekonstruksi pembelajaran untuk melengkapi capaian RPS. PPT Pertemuan 21 membahas dasar Servlet dan API request/response; PPT tidak menyediakan listing CRUD lengkap.\n\nTempatkan file pada project NetBeans Web Application:\n- Book.java -> Source Packages/model/Book.java\n- BookRepository.java -> Source Packages/repository/BookRepository.java\n- BookServlet.java -> Source Packages/controller/BookServlet.java\n- books.jsp -> Web Pages/books.jsp\n- index.jsp -> Web Pages/index.jsp\n- web.xml -> Web Pages/WEB-INF/web.xml\n\nContoh memakai penyimpanan in-memory (ArrayList), bukan database. Data kembali ke awal saat aplikasi dimulai ulang. JDBC/database adalah pengembangan lanjutan.\nContoh memakai javax.servlet (Tomcat 8/9). Tomcat 10+ menggunakan jakarta.servlet dan perlu penyesuaian.\n",
              "Book.java": "package model;\n\npublic class Book {\n    private int id;\n    private String title;\n    private String author;\n\n    public Book(int id, String title, String author) {\n        this.id = id;\n        this.title = title;\n        this.author = author;\n    }\n    public int getId() { return id; }\n    public void setId(int id) { this.id = id; }\n    public String getTitle() { return title; }\n    public void setTitle(String title) { this.title = title; }\n    public String getAuthor() { return author; }\n    public void setAuthor(String author) { this.author = author; }\n}\n",
              "BookRepository.java": "package repository;\n\nimport java.util.ArrayList;\nimport java.util.List;\nimport model.Book;\n\npublic class BookRepository {\n    private static final BookRepository INSTANCE = new BookRepository();\n    private final List<Book> books = new ArrayList<Book>();\n    private int nextId = 1;\n\n    private BookRepository() {\n        create(\"Belajar HTML\", \"R. Abdullah\");\n        create(\"CSS Dasar\", \"Tim Web\");\n    }\n    public static BookRepository getInstance() { return INSTANCE; }\n    public synchronized List<Book> findAll() { return new ArrayList<Book>(books); }\n    public synchronized Book findById(int id) {\n        for (Book book : books) if (book.getId() == id) return book;\n        return null;\n    }\n    public synchronized void create(String title, String author) {\n        books.add(new Book(nextId++, title, author));\n    }\n    public synchronized boolean update(int id, String title, String author) {\n        Book book = findById(id);\n        if (book == null) return false;\n        book.setTitle(title); book.setAuthor(author); return true;\n    }\n    public synchronized boolean delete(int id) {\n        Book book = findById(id);\n        return book != null && books.remove(book);\n    }\n}\n",
              "BookServlet.java": "package controller;\n\nimport java.io.IOException;\nimport javax.servlet.ServletException;\nimport javax.servlet.http.HttpServlet;\nimport javax.servlet.http.HttpServletRequest;\nimport javax.servlet.http.HttpServletResponse;\nimport model.Book;\nimport repository.BookRepository;\n\npublic class BookServlet extends HttpServlet {\n    private final BookRepository repository = BookRepository.getInstance();\n\n    @Override\n    protected void doGet(HttpServletRequest request, HttpServletResponse response)\n            throws ServletException, IOException {\n        request.setCharacterEncoding(\"UTF-8\");\n        String action = request.getParameter(\"action\");\n        if (\"edit\".equals(action)) {\n            String rawId = request.getParameter(\"id\");\n            try {\n                Book selected = repository.findById(Integer.parseInt(rawId));\n                request.setAttribute(\"editBook\", selected);\n            } catch (Exception ignored) {\n                request.setAttribute(\"message\", \"ID buku tidak valid.\");\n            }\n        }\n        request.setAttribute(\"books\", repository.findAll());\n        request.getRequestDispatcher(\"/books.jsp\").forward(request, response);\n    }\n\n    @Override\n    protected void doPost(HttpServletRequest request, HttpServletResponse response)\n            throws ServletException, IOException {\n        request.setCharacterEncoding(\"UTF-8\");\n        String action = request.getParameter(\"action\");\n        String title = request.getParameter(\"title\");\n        String author = request.getParameter(\"author\");\n        try {\n            if (\"create\".equals(action)) {\n                if (title != null && !title.trim().isEmpty()) repository.create(title.trim(), author == null ? \"\" : author.trim());\n            } else if (\"update\".equals(action)) {\n                repository.update(Integer.parseInt(request.getParameter(\"id\")), title.trim(), author == null ? \"\" : author.trim());\n            } else if (\"delete\".equals(action)) {\n                repository.delete(Integer.parseInt(request.getParameter(\"id\")));\n            }\n        } catch (Exception ignored) {\n            // Contoh dasar: produksi perlu validasi dan logging yang lebih lengkap.\n        }\n        response.sendRedirect(request.getContextPath() + \"/books\");\n    }\n}\n",
              "books.jsp": "<%@ page contentType=\"text/html;charset=UTF-8\" language=\"java\" %>\n<%@ page import=\"java.util.List,model.Book\" %>\n<%!\n  private String esc(String value) {\n    if (value == null) return \"\";\n    return value.replace(\"&\", \"&amp;\").replace(\"<\", \"&lt;\").replace(\">\", \"&gt;\").replace(\"\\\"\", \"&quot;\").replace(\"'\", \"&#39;\");\n  }\n%>\n<%\n  List<Book> books = (List<Book>) request.getAttribute(\"books\");\n  Book editBook = (Book) request.getAttribute(\"editBook\");\n  String action = editBook == null ? \"create\" : \"update\";\n%>\n<!DOCTYPE html>\n<html lang=\"id\"><head><meta charset=\"UTF-8\"><title>CRUD Buku</title></head><body>\n<h1>CRUD Data Buku</h1>\n<form method=\"post\" action=\"${pageContext.request.contextPath}/books\">\n  <input type=\"hidden\" name=\"action\" value=\"<%= action %>\">\n  <% if (editBook != null) { %><input type=\"hidden\" name=\"id\" value=\"<%= editBook.getId() %>\"><% } %>\n  <label>Judul <input name=\"title\" required value=\"<%= editBook == null ? \"\" : esc(editBook.getTitle()) %>\"></label>\n  <label>Penulis <input name=\"author\" value=\"<%= editBook == null ? \"\" : esc(editBook.getAuthor()) %>\"></label>\n  <button type=\"submit\"><%= editBook == null ? \"Tambah\" : \"Simpan perubahan\" %></button>\n  <% if (editBook != null) { %><a href=\"${pageContext.request.contextPath}/books\">Batal</a><% } %>\n</form>\n<h2>Daftar Buku</h2>\n<table border=\"1\"><thead><tr><th>ID</th><th>Judul</th><th>Penulis</th><th>Aksi</th></tr></thead><tbody>\n<% if (books != null) for (Book book : books) { %>\n<tr><td><%= book.getId() %></td><td><%= esc(book.getTitle()) %></td><td><%= esc(book.getAuthor()) %></td><td>\n<a href=\"${pageContext.request.contextPath}/books?action=edit&id=<%= book.getId() %>\">Edit</a>\n<form method=\"post\" action=\"${pageContext.request.contextPath}/books\" style=\"display:inline\"><input type=\"hidden\" name=\"action\" value=\"delete\"><input type=\"hidden\" name=\"id\" value=\"<%= book.getId() %>\"><button type=\"submit\">Hapus</button></form>\n</td></tr>\n<% } %>\n</tbody></table>\n<p>Contoh ini menyimpan data di memori aplikasi, bukan database.</p>\n</body></html>\n",
              "web.xml": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<web-app xmlns=\"http://xmlns.jcp.org/xml/ns/javaee\" version=\"3.1\">\n  <display-name>BookCrudDemo</display-name>\n  <servlet><servlet-name>BookServlet</servlet-name><servlet-class>controller.BookServlet</servlet-class></servlet>\n  <servlet-mapping><servlet-name>BookServlet</servlet-name><url-pattern>/books</url-pattern></servlet-mapping>\n  <welcome-file-list><welcome-file>index.jsp</welcome-file></welcome-file-list>\n</web-app>\n",
              "index.jsp": "<%@ page contentType=\"text/html;charset=UTF-8\" language=\"java\" %>\n<% response.sendRedirect(request.getContextPath() + \"/books\"); %>\n"
            },
            "task": "Buka tab Book.java, BookRepository.java, BookServlet.java, books.jsp, web.xml, dan index.jsp. Pahami pemetaan file pada README, lalu salin ke project NetBeans sesuai package dan folder.",
            "note": "Contoh CRUD ini disusun sebagai rekonstruksi untuk memenuhi capaian RPS. PPT Pertemuan 21 tidak menyediakan listing CRUD lengkap. Penyimpanan menggunakan memori aplikasi, bukan database.",
            "mode": "external",
            "runtimeNote": "Runtime Java Web tidak dijalankan di browser Academic Hub. Jalankan project di NetBeans dengan JDK dan Tomcat yang sesuai. Contoh memakai javax.servlet untuk Tomcat 8/9; Tomcat 10+ memerlukan namespace jakarta.servlet."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 15; PPT Pertemuan 21 · slide 1–6",
        "playground": "Java Source Workspace · edit/copy di Academic Hub, jalankan di NetBeans + Tomcat",
        "id": "m21-s05",
        "legacyIndex": 4
      },
      {
        "component": "6 · Guided Practice",
        "title": "Latihan terbimbing: pahami alur Create dan Read",
        "type": "GUIDED",
        "duration": "8 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Mulai dengan dua operasi dasar. Create menambah data baru, sedangkan Read menampilkan daftar data yang tersimpan di repository."
          },
          {
            "type": "list",
            "items": [
              "Periksa constructor Book dan properti id, title, author.",
              "Periksa BookRepository.create() dan findAll().",
              "Periksa doPost() pada BookServlet untuk action create.",
              "Periksa doGet() yang mengambil daftar buku dan meneruskannya ke books.jsp.",
              "Jalankan project di NetBeans/Tomcat dan uji tambah buku serta membaca daftar."
            ]
          },
          {
            "type": "callout",
            "title": "Uji hasil",
            "text": "Data baru muncul pada tabel setelah redirect ke /books. Jika server dihentikan dan dijalankan kembali, data contoh kembali ke nilai awal karena penyimpanan masih in-memory."
          }
        ],
        "sourceSlides": "PPT Pertemuan 21 · slide 1–6; RPS JAVA WEB · halaman 15",
        "playground": "Java Source Workspace · jalankan di NetBeans/Tomcat",
        "id": "m21-s06",
        "legacyIndex": 5
      },
      {
        "component": "7 · Independent Practice",
        "title": "Tugas mandiri: uji Update dan Delete",
        "type": "CHALLENGE",
        "duration": "12 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Gunakan project yang tersedia untuk menguji dua operasi lainnya. Pastikan perubahan dilakukan berdasarkan ID dan daftar ditampilkan kembali setelah proses."
          },
          {
            "type": "list",
            "items": [
              "Klik Edit pada satu baris buku dan ubah judul atau penulis.",
              "Simpan perubahan dan pastikan tabel menampilkan nilai baru.",
              "Klik Hapus pada satu baris dan pastikan baris hilang.",
              "Tambahkan validasi agar judul tidak kosong.",
              "Tuliskan keterbatasan penyimpanan in-memory dan ide pengembangan ke JDBC/database."
            ]
          },
          {
            "type": "callout",
            "title": "Pengembangan berikutnya",
            "text": "Setelah CRUD in-memory dipahami, penyimpanan dapat dipindahkan ke database menggunakan JDBC. Bagian tersebut membutuhkan konfigurasi database dan tidak diklaim sebagai materi yang sudah disediakan PPT."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 15; PPT Pertemuan 21 · slide 3–6",
        "playground": "Java Source Workspace · jalankan di NetBeans/Tomcat",
        "id": "m21-s07",
        "legacyIndex": 6
      },
      {
        "component": "8 · Knowledge Check",
        "title": "Uji pemahaman Servlet dan CRUD",
        "type": "CHECKPOINT",
        "duration": "5 menit",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih jawaban yang paling tepat."
          },
          {
            "type": "quiz",
            "questions": [
              {
                "question": "Method lifecycle Servlet yang dipanggil untuk inisialisasi adalah ...",
                "options": [
                  "service()",
                  "init()",
                  "destroy()",
                  "getParameter()"
                ],
                "answer": 1,
                "explanation": "PPT menjelaskan init() dipanggil sekali sebelum Servlet melayani request."
              },
              {
                "question": "Method HttpServletRequest untuk membaca parameter dari client adalah ...",
                "options": [
                  "getParameter()",
                  "sendError()",
                  "addCookie()",
                  "resetBuffer()"
                ],
                "answer": 0,
                "explanation": "PPT mencantumkan getParameter() untuk mengambil nilai parameter yang dikirim client."
              },
              {
                "question": "Operasi CRUD untuk mengubah data yang sudah ada adalah ...",
                "options": [
                  "Create",
                  "Read",
                  "Update",
                  "Delete"
                ],
                "answer": 2,
                "explanation": "Update berarti memperbarui data yang sudah ada."
              },
              {
                "question": "Pada contoh workspace, data buku disimpan menggunakan ...",
                "options": [
                  "Database produksi",
                  "ArrayList di memori",
                  "File gambar",
                  "CSS"
                ],
                "answer": 1,
                "explanation": "Contoh tambahan menggunakan penyimpanan in-memory dan tidak mengklaim sebagai database."
              }
            ]
          }
        ],
        "sourceSlides": "PPT Pertemuan 21 · slide 1–6; RPS JAVA WEB · halaman 15",
        "playground": "Tidak ada.",
        "id": "m21-s08",
        "legacyIndex": 7
      },
      {
        "component": "9 · Summary & Completion",
        "title": "Ringkasan dan kriteria selesai",
        "type": "READING",
        "duration": "2 menit",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Servlet menerima request dan menghasilkan response.",
              "Lifecycle utama yang dibahas PPT adalah init(), service(), dan destroy().",
              "HttpServletRequest membaca informasi client dan parameter.",
              "HttpServletResponse membentuk response untuk client.",
              "CRUD terdiri atas Create, Read, Update, dan Delete.",
              "Contoh project tambahan menggunakan penyimpanan in-memory; aplikasi nyata memerlukan penyimpanan persisten."
            ]
          },
          {
            "type": "callout",
            "title": "Modul dinyatakan selesai jika",
            "text": "Kamu dapat menjelaskan dasar Servlet dan menguji operasi Create, Read, Update, serta Delete pada project Java Web."
          },
          {
            "type": "p",
            "text": "Dengan menyelesaikan modul ini, seluruh rangkaian materi Java Web pada 21 chapter telah memiliki jalur pembelajaran."
          }
        ],
        "sourceSlides": "RPS JAVA WEB · halaman 15; PPT Pertemuan 21 · slide 1–6",
        "playground": "Tidak ada.",
        "id": "m21-s09",
        "legacyIndex": 8
      }
    ],
    "complexityScore": 4,
    "pathRationale": "Servlet mencakup lifecycle, konfigurasi, dua arsitektur, API request/response, dan implementasi CRUD sesuai capaian RPS.",
    "estimatedMinutes": 95,
    "learningPathMode": "adaptive-structured"
  }
];
