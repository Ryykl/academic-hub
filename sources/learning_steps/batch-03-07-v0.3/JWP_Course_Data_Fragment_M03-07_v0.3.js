/* JWP Learning Steps Batch 03–07 v0.3
   Content fragment for integration into js/course-data.js.
   PHP snippets are display-only until an isolated PHP runtime is implemented.
*/
window.JWL_COURSE_DATA_BATCH_03_07 = [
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
        "playground": "PHP runtime diperlukan untuk praktik eksekusi."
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
        "playground": "Belum ada."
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
        "playground": "PHP runtime diperlukan; browser preview saja tidak menjalankan PHP."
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
        "playground": "PHP runtime diperlukan untuk menjalankan contoh."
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
        "playground": "PHP runtime diperlukan untuk mencoba variabel."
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
        "playground": "PHP runtime diperlukan."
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
        "playground": "Tidak ada; catatan untuk pembacaan sumber."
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
            "runtimeRequirement": "isolated-php-runtime"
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
        "playground": "PHP runtime terisolasi dibutuhkan sebelum kode dapat dijalankan di dalam modul."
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
          }
        ],
        "sourceSlides": "PPT Pertemuan 3 · slide 6",
        "playground": "PHP runtime terisolasi diperlukan; belum dijalankan oleh HTML iframe."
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
        "playground": "PHP runtime terisolasi diperlukan."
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
        "playground": "PHP runtime dibutuhkan untuk verifikasi praktik."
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
        "playground": "PHP runtime untuk demonstrasi."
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
        "playground": "Belum ada."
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
        "playground": "PHP runtime diperlukan untuk mencoba contoh."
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
        "playground": "PHP runtime diperlukan."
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
        "playground": "Tidak ada."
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
            "runtimeRequirement": "isolated-php-runtime"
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
        "playground": "PHP runtime terisolasi diperlukan."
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
          }
        ],
        "sourceSlides": "PPT Pertemuan 4 · slide 5–6",
        "playground": "PHP runtime terisolasi diperlukan."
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
        "playground": "PHP runtime terisolasi diperlukan."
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
        "playground": "PHP runtime diperlukan untuk praktik."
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
        "playground": "HTML form + PHP runtime."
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
        "playground": "Belum ada."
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
        "playground": "HTML preview dapat memperlihatkan form; pemrosesan memerlukan PHP runtime."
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
        "playground": "PHP runtime diperlukan untuk membaca nilai GET/POST."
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
        "playground": "Tidak ada."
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
          }
        ],
        "sourceSlides": "PPT Pertemuan 5 · slide 2–4",
        "playground": "PHP runtime terisolasi diperlukan untuk menjalankan dua file dan memproses request."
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
        "playground": "PHP runtime diperlukan; HTML form dapat dipreview, pemrosesan POST membutuhkan endpoint PHP."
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
        "playground": "PHP runtime terisolasi diperlukan."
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
        "playground": "PHP runtime diperlukan."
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
        "playground": "PHP runtime untuk PHP; browser sandbox untuk JavaScript."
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
        "playground": "Belum ada."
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
        "playground": "PHP runtime diperlukan untuk mencoba percabangan PHP."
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
        "playground": "JavaScript dapat dijalankan di browser sandbox."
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
        "playground": "Tidak ada."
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
        "playground": "PHP runtime untuk bagian A; browser sandbox untuk bagian B."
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
        "playground": "PHP runtime dan browser sandbox JavaScript."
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
        "playground": "JavaScript browser sandbox atau PHP runtime sesuai bahasa yang dipilih; pilih satu dan konsisten."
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
        "playground": "PHP runtime dan JavaScript sandbox."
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
        "playground": "PHP runtime diperlukan."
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
        "playground": "Belum ada."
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
        "playground": "PHP runtime diperlukan."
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
        "playground": "PHP runtime diperlukan."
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
        "playground": "Tidak ada."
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
            "runtimeRequirement": "isolated-php-runtime"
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
        "playground": "PHP runtime terisolasi diperlukan."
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
          }
        ],
        "sourceSlides": "PPT Pertemuan 7 · slide 8–9",
        "playground": "PHP runtime diperlukan."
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
        "playground": "PHP runtime terisolasi diperlukan."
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
        "playground": "PHP runtime diperlukan untuk praktik."
      }
    ]
  }
];
