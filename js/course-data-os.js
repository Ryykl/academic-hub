window.OS_COURSE_DATA = [
  {
    "id": 301,
    "courseId": "OS",
    "group": "Sistem Operasi",
    "title": "Pendahuluan Sistem Operasi",
    "description": "Jelaskan fungsi dan peran sistem operasi sebagai pengelola sumber daya, bedakan jenis-jenisnya, dan terangkan perbedaan mode user dan mode kernel beserta system call.",
    "steps": [
      {
        "title": "Apa itu sistem operasi",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Sistem operasi (SO) adalah perangkat lunak yang berada di antara pengguna atau aplikasi dan perangkat keras. Ia memiliki dua peran yang saling melengkapi. Sebagai mesin yang diperluas (extended machine), SO menyembunyikan kerumitan perangkat keras: aplikasi cukup meminta \"baca berkas ini\" tanpa tahu merek disk atau cara kerja kontrolernya. Sebagai pengelola sumber daya (resource manager), SO membagi CPU, memori, penyimpanan, perangkat I/O, dan jaringan di antara banyak program secara adil, aman, dan efisien. Tanpa SO, setiap program harus mengurus perangkat keras sendiri dan dua program yang berjalan bersamaan akan saling merusak."
          }
        ],
        "id": "m301-s01"
      },
      {
        "title": "Fungsi utama sistem operasi",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Tugas SO dapat dikelompokkan menjadi beberapa bidang yang menjadi kerangka mata kuliah ini."
          },
          {
            "type": "list",
            "items": [
              "Manajemen proses: membuat, menjadwalkan, menyinkronkan, dan mengakhiri proses (deadlock, concurrency, dan scheduling CPU pada pertemuan 11, 13, dan 14).",
              "Manajemen memori: mengalokasikan dan melindungi ruang memori, termasuk memori virtual (pertemuan 4).",
              "Manajemen berkas dan penyimpanan: struktur direktori, izin akses, dan penyimpanan permanen.",
              "Manajemen perangkat I/O: driver, buffering, dan penjadwalan akses (pertemuan 5).",
              "Proteksi dan keamanan: memisahkan pengguna dan proses serta mengendalikan akses (pertemuan 7).",
              "Antarmuka pengguna: antarmuka baris perintah (CLI) dan grafis (GUI), serta antarmuka program berupa system call."
            ]
          }
        ],
        "id": "m301-s02"
      },
      {
        "title": "Perkembangan dan jenis sistem operasi",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Sistem operasi berkembang mengikuti perangkat keras. Generasi awal memproses pekerjaan secara batch tanpa interaksi. Multiprogramming menjaga CPU tetap sibuk dengan menyimpan beberapa pekerjaan di memori. Time-sharing memberi tiap pengguna irisan waktu CPU sehingga tampak interaktif. Munculnya komputer pribadi, ponsel, dan komputasi awan membawa SO ke bentuk yang kita pakai sekarang."
          },
          {
            "type": "list",
            "items": [
              "Batch: pekerjaan dikumpulkan lalu dijalankan berurutan tanpa interaksi.",
              "Time-sharing atau multitasking: banyak proses bergantian memakai CPU dengan irisan waktu pendek.",
              "Real-time: menjamin respons dalam batas waktu tertentu. Hard real-time (misalnya kendali pesawat) tidak boleh terlambat sama sekali, soft real-time (misalnya pemutar video) menoleransi keterlambatan kecil.",
              "Terdistribusi: banyak komputer bekerja sebagai satu sistem, dibahas pada pertemuan 17.",
              "Embedded dan mobile: dirancang untuk sumber daya terbatas dan perangkat khusus, misalnya Android dan RTOS pada mikrokontroler."
            ]
          }
        ],
        "id": "m301-s03"
      },
      {
        "title": "Mode user, mode kernel, dan system call",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Agar program yang salah atau jahat tidak merusak sistem, prosesor menyediakan setidaknya dua mode. Pada mode kernel, kode boleh menjalankan semua instruksi, termasuk mengakses perangkat dan mengatur memori. Pada mode user, instruksi berbahaya itu dilarang. Aplikasi berjalan di mode user. Ketika aplikasi memerlukan layanan yang hanya boleh dikerjakan kernel, misalnya membuka berkas, ia melakukan system call. Instruksi khusus (trap) memindahkan eksekusi ke kernel, kernel memeriksa permintaan dan menjalankannya, lalu mengembalikan kendali ke mode user. Dengan cara ini kernel menjadi satu-satunya pintu resmi menuju perangkat keras."
          },
          {
            "type": "snippet",
            "language": "bash",
            "code": "# membuat berkas contoh lalu menelusuri system call yang dipanggil cat\necho \"halo\" > catatan.txt\nstrace -e trace=openat,read,write cat catatan.txt\n\n# keluaran (disingkat) menunjukkan rangkaian system call:\n# openat(AT_FDCWD, \"catatan.txt\", O_RDONLY) = 3\n# read(3, \"halo\\n\", 131072)                  = 5\n# write(1, \"halo\\n\", 5)                      = 5",
            "caption": "Melihat system call yang dipakai perintah cat pada Linux.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          },
          {
            "type": "callout",
            "title": "Dua mode, satu aturan",
            "text": "Setiap system call mengubah mode dari user ke kernel dan kembali. Perpindahan ini memerlukan biaya, itulah sebabnya program yang sering melakukan system call kecil lebih lambat daripada yang membaca data dalam potongan besar."
          }
        ],
        "id": "m301-s04"
      },
      {
        "title": "Proses menyalakan komputer dan contoh sistem operasi",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Saat komputer dinyalakan, firmware (BIOS atau UEFI) menguji perangkat keras lalu memuat bootloader dari penyimpanan. Bootloader memuat kernel ke memori, kernel menginisialisasi perangkat dan memori, lalu menjalankan proses pertama pada ruang user (misalnya systemd pada Linux). Proses pertama itu memulai layanan lain sampai layar login muncul. Contoh SO yang banyak dipakai adalah Linux (server, Android, embedded), Windows, macOS, dan iOS. Ketika membandingkannya, bedakan kernel (inti yang berjalan di mode kernel) dari sistem operasi secara keseluruhan (kernel ditambah pustaka, utilitas, dan antarmuka pengguna)."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Sistem operasi = mesin yang diperluas (abstraksi) + pengelola sumber daya;  aplikasi (mode user) -> system call -> kernel (mode kernel) -> perangkat keras"
          }
        ],
        "id": "m301-s05"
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
                "question": "Mengapa aplikasi harus memakai system call untuk mengakses perangkat keras?",
                "options": [
                  "Karena perangkat keras hanya dapat dipakai satu program seumur hidup",
                  "Karena instruksi akses perangkat hanya boleh dijalankan pada mode kernel demi proteksi sistem",
                  "Karena aplikasi tidak memiliki memori",
                  "Karena system call lebih cepat daripada instruksi biasa"
                ],
                "answer": 1,
                "explanation": "Mode user membatasi instruksi berbahaya. System call adalah pintu resmi ke kernel yang memeriksa permintaan lebih dulu."
              },
              {
                "question": "Sistem kendali rem pesawat harus merespons dalam batas waktu mutlak. Jenis sistem operasinya adalah...",
                "options": [
                  "time-sharing",
                  "soft real-time",
                  "hard real-time",
                  "batch"
                ],
                "answer": 2,
                "explanation": "Pada hard real-time keterlambatan satu kali pun dianggap kegagalan. Soft real-time menoleransi keterlambatan kecil."
              },
              {
                "question": "Peran sistem operasi sebagai resource manager berarti...",
                "options": [
                  "menyediakan bahasa pemrograman bagi pengguna",
                  "menggantikan peran perangkat keras",
                  "menyimpan seluruh program di BIOS",
                  "membagi CPU, memori, dan perangkat I/O di antara banyak program secara adil dan aman"
                ],
                "answer": 3,
                "explanation": "Pengelolaan sumber daya bersama adalah fungsi inti SO. Menyembunyikan kerumitan perangkat keras adalah peran sebagai mesin yang diperluas."
              }
            ]
          }
        ],
        "id": "m301-s06"
      }
    ]
  },
  {
    "id": 302,
    "courseId": "OS",
    "group": "Sistem Operasi",
    "title": "Arsitektur dan Struktur Sistem Operasi",
    "description": "Bandingkan struktur monolitik, berlapis, microkernel, modular, dan hybrid beserta contoh dan trade-off-nya, serta jelaskan hubungan API dan system call.",
    "steps": [
      {
        "title": "Komponen dan tujuan perancangan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Sistem operasi modern terdiri dari kernel, pustaka sistem, program utilitas, dan antarmuka pengguna. Perancang SO menghadapi dua pertanyaan besar. Pertama, mekanisme dan kebijakan: mekanisme adalah cara melakukan sesuatu (misalnya pewaktu yang memotong proses), kebijakan adalah keputusan apa yang dilakukan (misalnya berapa lama irisan waktu). Memisahkan keduanya membuat kebijakan dapat diubah tanpa menulis ulang mekanisme. Kedua, seberapa banyak fungsi ditaruh di dalam kernel, karena kode kernel cepat tetapi berisiko: satu bug dapat menjatuhkan seluruh sistem."
          }
        ],
        "id": "m302-s01"
      },
      {
        "title": "Struktur monolitik dan berlapis",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pada struktur monolitik, seluruh layanan (penjadwalan, memori, sistem berkas, driver) dijalankan sebagai satu program besar di kernel space. Pemanggilan antarkomponen berupa pemanggilan fungsi biasa sehingga sangat cepat, tetapi sulit dirawat dan satu kesalahan driver dapat merusak seluruh kernel. UNIX klasik dan kernel Linux berakar pada pendekatan ini. Pada struktur berlapis, SO dibagi menjadi lapisan bernomor, lapisan atas hanya boleh memakai lapisan di bawahnya. Verifikasi dan pelacakan bug menjadi mudah karena tiap lapisan diuji bertahap, namun mendefinisikan urutan lapisan yang sempurna sulit dan tiap lapisan menambah beban pemanggilan. Contoh historisnya adalah sistem THE."
          }
        ],
        "id": "m302-s02"
      },
      {
        "title": "Microkernel, modular, dan hybrid",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Microkernel menyisakan di kernel hanya fungsi minimum: komunikasi antarproses (IPC), penjadwalan dasar, dan pengelolaan memori tingkat rendah. Driver, sistem berkas, dan protokol jaringan berjalan sebagai proses biasa di ruang user. Hasilnya lebih aman dan andal karena driver yang rusak tidak menjatuhkan kernel, tetapi komunikasi lewat pesan menambah overhead. Contoh: Minix, QNX, dan Mach. Pendekatan modular memuat komponen kernel sebagai modul yang dapat dipasang saat berjalan, misalnya Linux dengan loadable kernel module. Pendekatan hybrid menggabungkan keduanya: Windows NT dan XNU pada macOS memiliki desain microkernel tetapi memindahkan banyak layanan kembali ke kernel demi kinerja."
          },
          {
            "type": "list",
            "items": [
              "Monolitik: cepat, sederhana secara konsep, sulit diisolasi dari kegagalan.",
              "Berlapis: mudah diverifikasi, overhead antarlapisan, urutan lapisan sulit ditentukan.",
              "Microkernel: modular dan aman, overhead IPC.",
              "Modular: fleksibel (memuat driver saat dibutuhkan) dengan kecepatan mendekati monolitik.",
              "Hybrid: kompromi praktis yang dipakai sebagian besar SO komersial."
            ]
          },
          {
            "type": "snippet",
            "language": "bash",
            "code": "lsmod | head -5            # daftar modul kernel yang sedang dimuat\nmodinfo e1000e             # informasi sebuah modul (jika tersedia)\nsudo modprobe loop         # memuat modul bernama loop\nsudo modprobe -r loop      # melepas modul tersebut",
            "caption": "Melihat dan mengelola modul kernel pada Linux.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          }
        ],
        "id": "m302-s03"
      },
      {
        "title": "API dan system call",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Programmer jarang memanggil system call secara langsung. Mereka memakai API (application programming interface), misalnya pustaka C pada sistem POSIX atau Win32 API pada Windows. Fungsi API seperti fopen atau CreateFile membungkus satu atau beberapa system call, menyiapkan parameter, lalu memicu trap ke kernel. Manfaatnya portabilitas: program yang memakai API standar dapat dikompilasi ulang di SO lain, sedangkan nomor dan detail system call berbeda tiap SO."
          },
          {
            "type": "list",
            "items": [
              "Kontrol proses: membuat proses baru (fork), menjalankan program (exec), menunggu, mengakhiri.",
              "Manajemen berkas: open, read, write, close, dan operasi direktori.",
              "Manajemen perangkat: meminta dan melepas perangkat, membaca atau menulis.",
              "Pemeliharaan informasi: mengambil waktu, atribut proses.",
              "Komunikasi: pipe, socket, dan memori bersama.",
              "Proteksi: mengatur izin akses."
            ]
          }
        ],
        "id": "m302-s04"
      },
      {
        "title": "Memilih struktur: ringkasan trade-off",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Tidak ada struktur yang menang dalam segala hal. Sistem kendali industri yang menuntut keandalan tinggi cenderung memilih microkernel, sedangkan server serbaguna yang mengutamakan throughput dan dukungan driver yang luas cenderung memilih kernel monolitik modular seperti Linux. Mesin virtual (dibahas pada pertemuan 8) dapat dilihat sebagai pendekatan lain: satu mesin fisik menyediakan banyak mesin tiruan sehingga beberapa SO berjalan bersamaan. Ketika menganalisis sebuah SO, jawab empat pertanyaan: apa yang berjalan di mode kernel, bagaimana komponen berkomunikasi, bagaimana driver dimuat, dan apa dampak kegagalan satu komponen."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Mekanisme (bagaimana) dipisahkan dari kebijakan (apa);  monolitik: cepat tetapi rapuh;  microkernel: aman tetapi overhead IPC"
          }
        ],
        "id": "m302-s05"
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
                "question": "Pada arsitektur microkernel, di mana driver perangkat umumnya dijalankan?",
                "options": [
                  "Di dalam perangkat keras secara permanen",
                  "Sebagai proses di ruang user",
                  "Di dalam kernel sebagai satu program besar",
                  "Di BIOS"
                ],
                "answer": 1,
                "explanation": "Microkernel hanya menyimpan fungsi minimum di kernel. Driver yang crash tidak menjatuhkan kernel."
              },
              {
                "question": "Kelemahan utama microkernel dibandingkan kernel monolitik adalah...",
                "options": [
                  "tidak mendukung multitasking",
                  "selalu memerlukan lebih banyak CPU inti",
                  "overhead komunikasi antarproses karena layanan saling mengirim pesan",
                  "tidak dapat memuat driver"
                ],
                "answer": 2,
                "explanation": "Layanan yang terpisah harus berkomunikasi lewat IPC, yang lebih mahal daripada pemanggilan fungsi dalam satu kernel."
              },
              {
                "question": "Hubungan antara fungsi API seperti fopen dan system call adalah...",
                "options": [
                  "API menggantikan kernel",
                  "system call dipanggil setelah proses berakhir",
                  "keduanya sama persis pada semua SO",
                  "API membungkus system call sehingga program lebih portabel"
                ],
                "answer": 3,
                "explanation": "Fungsi API menyiapkan parameter lalu memicu system call. Nomor dan detail system call berbeda antar SO, sedangkan API standar memberi portabilitas."
              }
            ]
          }
        ],
        "id": "m302-s06"
      }
    ]
  },
  {
    "id": 304,
    "courseId": "OS",
    "group": "Sistem Operasi",
    "title": "Manajemen Memori",
    "description": "Terapkan konsep manajemen memori: alokasi kontigu, paging dengan perhitungan alamat, memori virtual, algoritma penggantian halaman, dan thrashing.",
    "steps": [
      {
        "title": "Tujuan dan alamat logis versus fisik",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Memori utama terbatas dan dipakai bersama banyak proses, sehingga SO perlu mengalokasikan, melindungi, dan memanfaatkannya secara efisien. Program tidak menulis alamat fisik secara langsung. Ia memakai alamat logis (virtual), dan perangkat keras Memory Management Unit (MMU) menerjemahkannya menjadi alamat fisik pada saat program berjalan. Dengan penerjemahan ini setiap proses merasa memiliki ruang alamat sendiri yang dimulai dari nol, SO dapat memindahkan proses di memori, dan proses tidak dapat membaca memori proses lain."
          }
        ],
        "id": "m304-s01"
      },
      {
        "title": "Alokasi kontigu dan fragmentasi",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pada alokasi kontigu, setiap proses menempati satu blok memori yang berurutan. Ketika memilih lubang kosong untuk proses baru dikenal tiga strategi: first fit (lubang pertama yang cukup), best fit (lubang terkecil yang cukup), dan worst fit (lubang terbesar). Contoh: lubang berukuran 100, 500, 200, 300, dan 600 KB menerima proses 212, 417, 112, dan 426 KB berurutan. First fit menempatkan 212 di 500 (sisa 288), 417 di 600 (sisa 183), 112 di sisa 288, dan 426 tidak muat. Best fit menempatkan 212 di 300, 417 di 500, 112 di 200, dan 426 di 600, sehingga semua proses tertampung. Worst fit gagal menampung 426 seperti first fit."
          },
          {
            "type": "list",
            "items": [
              "Fragmentasi eksternal: total memori kosong cukup, tetapi terpecah menjadi lubang kecil yang tidak berurutan. Solusinya pemadatan (compaction) atau paging.",
              "Fragmentasi internal: blok yang diberikan lebih besar daripada permintaan, selisihnya terbuang di dalam blok."
            ]
          }
        ],
        "id": "m304-s02"
      },
      {
        "title": "Paging dan perhitungan alamat",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Paging memecah ruang alamat logis menjadi halaman (page) berukuran tetap dan memori fisik menjadi bingkai (frame) berukuran sama. Halaman dapat ditempatkan di bingkai mana pun, sehingga fragmentasi eksternal hilang. Tabel halaman mencatat halaman mana berada di bingkai mana. Alamat logis dipecah menjadi nomor halaman dan offset."
          },
          {
            "type": "list",
            "items": [
              "Ukuran halaman 1 KB (1.024 byte), alamat logis 5.000. Nomor halaman = 5.000 div 1.024 = 4, offset = 5.000 mod 1.024 = 904.",
              "Bila tabel halaman menyatakan halaman 4 berada di bingkai 7, alamat fisik = 7 x 1.024 + 904 = 8.072.",
              "Proses 3.000 byte pada halaman 1.024 byte memerlukan 3 halaman. Ruang terbuang di halaman terakhir (fragmentasi internal) = 3 x 1.024 - 3.000 = 72 byte."
            ]
          },
          {
            "type": "callout",
            "title": "TLB",
            "text": "Mengakses tabel halaman di memori menambah satu akses memori pada setiap referensi. Translation Lookaside Buffer (TLB) adalah cache perangkat keras berisi terjemahan terbaru. Contoh: waktu akses TLB 10 ns, memori 100 ns, rasio hit TLB 80 persen. Waktu akses efektif = 0,8 x (10 + 100) + 0,2 x (10 + 100 + 100) = 88 + 42 = 130 ns."
          }
        ],
        "id": "m304-s03"
      },
      {
        "title": "Memori virtual dan demand paging",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Memori virtual memungkinkan program lebih besar daripada memori fisik karena hanya halaman yang dipakai yang dimuat. Pada demand paging, halaman dibawa dari disk ke memori hanya ketika diakses. Jika program mengakses halaman yang belum ada di memori, terjadi page fault: perangkat keras memicu trap ke SO, SO mencari bingkai kosong, membaca halaman dari disk, memperbarui tabel halaman, lalu mengulang instruksi yang gagal. Karena akses disk ribuan kali lebih lambat daripada memori, laju page fault yang tinggi sangat memperlambat sistem."
          }
        ],
        "id": "m304-s04"
      },
      {
        "title": "Algoritma penggantian halaman",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Ketika tidak ada bingkai kosong, SO memilih halaman korban untuk diganti. Pada string referensi 7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1 dengan tiga bingkai, algoritma berikut menghasilkan jumlah page fault yang berbeda."
          },
          {
            "type": "list",
            "items": [
              "FIFO (halaman tertua diganti): 15 page fault. Sederhana, tetapi dapat membuang halaman yang sering dipakai.",
              "LRU (halaman paling lama tidak dipakai diganti): 12 page fault. Mendekati optimal pada praktik, namun perlu catatan waktu akses.",
              "Optimal (halaman yang baru dipakai paling akhir di masa depan diganti): 9 page fault. Tidak dapat diterapkan karena memerlukan pengetahuan masa depan, dipakai sebagai pembanding.",
              "Anomali Belady: pada FIFO, menambah bingkai dapat menambah page fault. String 1,2,3,4,1,2,5,1,2,3,4,5 menghasilkan 9 fault dengan 3 bingkai tetapi 10 fault dengan 4 bingkai."
            ]
          }
        ],
        "id": "m304-s05"
      },
      {
        "title": "Thrashing dan cara mengatasinya",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Thrashing terjadi ketika sistem lebih sibuk memindahkan halaman daripada menjalankan program. Penyebabnya, jumlah bingkai yang dimiliki proses lebih kecil daripada kumpulan halaman yang aktif dipakai (working set), sehingga hampir setiap akses menghasilkan page fault. Pemanfaatan CPU turun, lalu penjadwal yang melihat CPU menganggur menambah lebih banyak proses, memperparah keadaan. Penanggulangannya meliputi menjaga derajat multiprogramming sesuai memori yang ada, memberi tiap proses bingkai sebanyak working set-nya, memantau frekuensi page fault, dan menambah memori fisik."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Alamat fisik = nomor bingkai x ukuran halaman + offset;  waktu akses efektif = h x (t_TLB + t_mem) + (1 - h) x (t_TLB + 2 x t_mem)"
          }
        ],
        "id": "m304-s06"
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
                "question": "Ukuran halaman 1.024 byte. Alamat logis 5.000 berada pada halaman nomor berapa dan berapa offsetnya?",
                "options": [
                  "halaman 3, offset 904",
                  "halaman 4, offset 904",
                  "halaman 5, offset 0",
                  "halaman 4, offset 1.000"
                ],
                "answer": 1,
                "explanation": "5.000 div 1.024 = 4 dan 5.000 mod 1.024 = 904."
              },
              {
                "question": "Apa yang dimaksud fragmentasi internal pada paging?",
                "options": [
                  "Kerusakan tabel halaman",
                  "Halaman yang tersimpan di disk",
                  "Ruang yang terbuang di halaman terakhir karena ukuran proses tidak habis dibagi ukuran halaman",
                  "Lubang memori kosong yang terpisah-pisah di antara proses"
                ],
                "answer": 2,
                "explanation": "Fragmentasi internal adalah sisa ruang di dalam blok yang dialokasikan. Lubang antar proses disebut fragmentasi eksternal."
              },
              {
                "question": "Gejala thrashing adalah...",
                "options": [
                  "CPU selalu 100 persen digunakan untuk perhitungan",
                  "memori fisik tidak terpakai sama sekali",
                  "proses tidak pernah mengalami page fault",
                  "laju page fault sangat tinggi sehingga CPU lebih banyak menunggu disk daripada mengeksekusi program"
                ],
                "answer": 3,
                "explanation": "Thrashing terjadi saat bingkai tidak cukup untuk working set, sehingga hampir setiap akses menimbulkan page fault."
              }
            ]
          }
        ],
        "id": "m304-s07"
      }
    ]
  },
  {
    "id": 305,
    "courseId": "OS",
    "group": "Sistem Operasi",
    "title": "Manajemen Perangkat Input/Output",
    "description": "Pahami teknik manajemen perangkat I/O: controller dan driver, polling, interrupt, dan DMA, lapisan perangkat lunak I/O, buffering, serta penjadwalan disk.",
    "steps": [
      {
        "title": "Jenis perangkat dan controller",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Perangkat I/O sangat beragam, dari papan ketik sampai disk dan kartu jaringan. SO mengelompokkannya agar penanganannya seragam. Perangkat blok (block device), misalnya disk, menyimpan data dalam blok berukuran tetap dan dapat diakses acak. Perangkat karakter, misalnya papan ketik dan port serial, mengirim aliran byte tanpa dapat dicari ke posisi tertentu. Perangkat jaringan memakai antarmuka soket. Setiap perangkat memiliki controller, yaitu elektronik yang mengendalikan perangkat dan menyediakan register untuk dibaca atau ditulis CPU. Register dapat diakses lewat ruang alamat I/O terpisah (port-mapped) atau diperlakukan seperti alamat memori (memory-mapped I/O)."
          }
        ],
        "id": "m305-s01"
      },
      {
        "title": "Teknik transfer data: polling, interrupt, dan DMA",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Ada tiga cara CPU berkomunikasi dengan perangkat, dengan beban CPU yang makin ringan."
          },
          {
            "type": "list",
            "items": [
              "Polling (programmed I/O): CPU berulang kali memeriksa status perangkat sampai siap. Sederhana tetapi memboroskan CPU saat perangkat lambat.",
              "Interrupt-driven I/O: CPU memerintahkan perangkat lalu mengerjakan hal lain. Ketika selesai, perangkat mengirim interrupt dan CPU menjalankan interrupt handler. Efisien, tetapi setiap interrupt tetap mengganggu CPU.",
              "Direct Memory Access (DMA): untuk transfer besar, DMA controller memindahkan data langsung antara perangkat dan memori tanpa melibatkan CPU per byte. CPU hanya menerima satu interrupt di akhir transfer."
            ]
          },
          {
            "type": "callout",
            "title": "Kapan memilih apa",
            "text": "Perangkat cepat yang mengirim data dalam blok besar (disk, jaringan) memakai DMA. Perangkat lambat dan jarang aktif (papan ketik) memakai interrupt. Polling dapat unggul pada perangkat yang hampir selalu siap karena menghindari biaya interrupt."
          }
        ],
        "id": "m305-s02"
      },
      {
        "title": "Lapisan perangkat lunak I/O",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Perangkat lunak I/O disusun berlapis agar aplikasi tidak perlu mengenal perangkat tertentu. Lapisan paling bawah adalah interrupt handler yang menangani sinyal dari perangkat. Di atasnya device driver, kode khusus perangkat yang menerjemahkan perintah umum menjadi perintah controller. Lalu perangkat lunak independen perangkat yang menyediakan antarmuka seragam, penamaan, proteksi, buffering, dan pelaporan galat. Paling atas adalah pustaka dan program di ruang user. Pada Unix, perangkat tampil sebagai berkas khusus di direktori /dev sehingga perintah baca dan tulis yang sama dapat dipakai untuk berkas biasa maupun perangkat."
          }
        ],
        "id": "m305-s03"
      },
      {
        "title": "Buffering, caching, dan spooling",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Tiga teknik perangkat lunak meningkatkan kinerja I/O. Buffering menyimpan data sementara di memori untuk menutup perbedaan kecepatan antara produsen dan konsumen data, misalnya antara jaringan yang cepat dan proses yang lambat. Caching menyimpan salinan data yang sering dipakai di memori yang lebih cepat, misalnya cache blok disk. Spooling menampung keluaran untuk perangkat yang tidak dapat dipakai bersama, seperti printer: tiap proses menulis ke antrian (spool) lalu daemon pencetak mengambil pekerjaan satu per satu, sehingga proses tidak menunggu printer bebas."
          }
        ],
        "id": "m305-s04"
      },
      {
        "title": "Penjadwalan disk",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pada disk magnetik, waktu akses didominasi seek time, yaitu waktu menggerakkan kepala ke silinder tujuan. Algoritma penjadwalan mengurutkan permintaan untuk meminimalkan gerakan kepala. Contoh klasik: antrean permintaan silinder 98, 183, 37, 122, 14, 124, 65, 67, kepala di silinder 53, disk berkapasitas silinder 0 sampai 199."
          },
          {
            "type": "list",
            "items": [
              "FCFS (first come first served): dilayani sesuai urutan datang. Total gerakan 640 silinder. Adil tetapi kepala bolak-balik jauh.",
              "SSTF (shortest seek time first): pilih permintaan terdekat dari posisi kepala. Total 236 silinder dengan urutan 65, 67, 37, 14, 98, 122, 124, 183. Dapat membuat permintaan yang jauh menunggu terlalu lama (starvation).",
              "SCAN (elevator): kepala bergerak ke satu ujung sambil melayani, lalu berbalik. Bergerak ke arah 0 dulu: total 236 silinder. Tidak menimbulkan starvation.",
              "C-SCAN: melayani hanya pada satu arah lalu melompat kembali ke awal tanpa melayani. Bergerak ke arah 199: total 382 silinder, termasuk lompatan, dengan waktu tunggu lebih merata.",
              "Pada SSD tidak ada kepala yang bergerak, sehingga penjadwalan ini kurang relevan dan SO lebih mengatur antrean dan penulisan."
            ]
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Polling (CPU menunggu) -> Interrupt (perangkat memberi tahu) -> DMA (transfer tanpa CPU);  total gerakan kepala = jumlah selisih antar silinder yang dikunjungi"
          }
        ],
        "id": "m305-s05"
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
                "question": "Teknik apa yang paling cocok untuk memindahkan blok data besar dari disk ke memori dengan beban CPU paling kecil?",
                "options": [
                  "Memuat data lewat papan ketik",
                  "DMA",
                  "Polling",
                  "Interrupt untuk setiap byte"
                ],
                "answer": 1,
                "explanation": "DMA controller memindahkan data langsung ke memori dan hanya memicu satu interrupt saat transfer selesai."
              },
              {
                "question": "Mengapa printer biasanya memakai spooling?",
                "options": [
                  "Karena printer tidak memerlukan driver",
                  "Agar data langsung tersimpan permanen",
                  "Printer tidak dapat dipakai bersama, sehingga pekerjaan ditampung di antrean agar proses tidak menunggu",
                  "Agar printer mencetak lebih cepat dari kecepatan fisiknya"
                ],
                "answer": 2,
                "explanation": "Spooling menampung keluaran sehingga banyak proses dapat menyerahkan pekerjaan cetak tanpa menunggu printer bebas."
              },
              {
                "question": "Pada penjadwalan disk SSTF, risiko utamanya adalah...",
                "options": [
                  "total gerakan kepala selalu terbesar",
                  "tidak dapat dipakai pada disk magnetik",
                  "kepala tidak pernah bergerak",
                  "starvation bagi permintaan yang jauh dari posisi kepala"
                ],
                "answer": 3,
                "explanation": "SSTF terus memilih permintaan terdekat, sehingga permintaan yang jauh dapat tertunda lama jika permintaan baru di dekat kepala terus berdatangan."
              }
            ]
          }
        ],
        "id": "m305-s06"
      }
    ]
  },
  {
    "id": 307,
    "courseId": "OS",
    "group": "Sistem Operasi",
    "title": "Keamanan Sistem Operasi",
    "description": "Pahami dan terapkan mekanisme keamanan sistem operasi: tujuan keamanan, autentikasi, kontrol akses, ancaman umum dan mitigasinya, serta audit.",
    "steps": [
      {
        "title": "Tujuan keamanan dan jenis ancaman",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Keamanan SO berpijak pada tiga tujuan yang disebut segitiga CIA: kerahasiaan (confidentiality) yaitu data hanya dapat dibaca pihak berwenang, integritas (integrity) yaitu data tidak diubah tanpa izin, dan ketersediaan (availability) yaitu layanan tetap dapat dipakai. Ancaman terhadap tujuan itu antara lain malware (virus, worm, ransomware), pencurian kredensial, eskalasi hak istimewa (privilege escalation), eksploitasi kerentanan perangkat lunak seperti buffer overflow, dan serangan penolakan layanan. Selain ancaman dari luar, kesalahan konfigurasi dan pengguna yang diberi hak berlebihan adalah penyebab insiden yang sangat sering."
          }
        ],
        "id": "m307-s01"
      },
      {
        "title": "Autentikasi: membuktikan identitas",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Autentikasi memverifikasi bahwa pengguna benar-benar orang yang diklaim. Faktornya ada tiga: sesuatu yang diketahui (kata sandi), sesuatu yang dimiliki (token, ponsel), dan sesuatu yang melekat (sidik jari). Autentikasi multifaktor menggabungkan lebih dari satu faktor sehingga pencurian satu faktor saja tidak cukup. SO tidak boleh menyimpan kata sandi dalam bentuk asli. Yang disimpan adalah hasil hash dengan salt acak per pengguna, menggunakan fungsi hash yang sengaja lambat (misalnya bcrypt, scrypt, atau yescrypt). Salt membuat dua pengguna dengan kata sandi sama memiliki hash berbeda dan menggagalkan tabel hash yang sudah dihitung sebelumnya."
          }
        ],
        "id": "m307-s02"
      },
      {
        "title": "Otorisasi dan kontrol akses",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Setelah identitas terbukti, otorisasi menentukan apa yang boleh dilakukan. Model yang umum adalah kontrol akses diskresioner: pemilik sumber daya menentukan izinnya. Unix memberi tiga set izin (pemilik, grup, lainnya) berupa r (baca, bernilai 4), w (tulis, 2), dan x (eksekusi, 1). Izin 640 berarti pemilik 6 (rw-), grup 4 (r--), lainnya 0 (---). Sistem yang lebih rinci memakai access control list (ACL) per pengguna, atau kontrol akses wajib seperti SELinux dan AppArmor yang menerapkan kebijakan sistem walau pemilik berkehendak lain. Prinsip pedomannya adalah hak istimewa minimum: setiap pengguna dan proses hanya diberi hak yang benar-benar dibutuhkan."
          },
          {
            "type": "snippet",
            "language": "bash",
            "code": "touch laporan.txt\nchmod 640 laporan.txt          # pemilik rw-, grup r--, lainnya ---\nls -l laporan.txt              # -rw-r----- 1 budi staf ... laporan.txt\nchmod o+r laporan.txt          # menambah izin baca untuk lainnya (hati-hati)\nsudo chown budi:staf laporan.txt\nsudo -l                        # melihat perintah apa yang boleh dijalankan dengan sudo",
            "caption": "Mengatur izin berkas di Linux.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          }
        ],
        "id": "m307-s03"
      },
      {
        "title": "Mekanisme proteksi di dalam sistem operasi",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Selain izin berkas, SO memakai beberapa lapisan pertahanan."
          },
          {
            "type": "list",
            "items": [
              "Isolasi proses: setiap proses memiliki ruang alamat virtual sendiri sehingga tidak dapat membaca memori proses lain (pertemuan 4).",
              "Mode user dan kernel: instruksi sensitif hanya boleh dijalankan kernel.",
              "Address Space Layout Randomization (ASLR): menempatkan area memori pada alamat acak sehingga eksploit sulit menebak lokasi kode.",
              "No-execute (NX atau DEP): menandai area data sebagai tidak dapat dieksekusi sehingga kode yang disuntikkan ke stack atau heap tidak berjalan.",
              "Sandbox dan kontainer: membatasi akses sebuah aplikasi ke berkas, jaringan, dan system call.",
              "Pembaruan keamanan: menutup kerentanan yang sudah diketahui secepat mungkin."
            ]
          },
          {
            "type": "callout",
            "title": "Buffer overflow",
            "text": "Program yang menyalin data ke penyangga tanpa memeriksa panjangnya dapat menimpa memori di sebelahnya, termasuk alamat kembali fungsi. Penyerang memanfaatkannya untuk mengalihkan eksekusi. ASLR, NX, dan canary stack mempersulit eksploitasi, tetapi perbaikan sebenarnya adalah kode yang memeriksa batas."
          }
        ],
        "id": "m307-s04"
      },
      {
        "title": "Audit, log, dan pengerasan sistem",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pencegahan tidak pernah sempurna, sehingga SO perlu mencatat kejadian penting: login berhasil dan gagal, penggunaan hak istimewa, perubahan konfigurasi, dan akses ke berkas sensitif. Log ini dipakai untuk mendeteksi serangan dan menelusuri insiden (pertemuan 20 membahas audit lebih jauh). Pengerasan (hardening) sistem mencakup mematikan layanan yang tidak dipakai, menutup port yang tidak perlu, mengganti kata sandi bawaan, mewajibkan autentikasi kuat, memisahkan akun administrator dari akun harian, dan mengaktifkan enkripsi disk. Cadangan data yang teruji adalah pertahanan terakhir terhadap ransomware."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Keamanan = kerahasiaan + integritas + ketersediaan;  autentikasi (siapa) -> otorisasi (boleh apa) -> audit (apa yang terjadi);  chmod: r=4, w=2, x=1"
          }
        ],
        "id": "m307-s05"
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
                "question": "Izin berkas Unix 640 berarti...",
                "options": [
                  "hanya grup yang memiliki akses penuh",
                  "pemilik baca dan tulis, grup baca, lainnya tidak punya akses",
                  "pemilik baca saja, grup tulis, lainnya eksekusi",
                  "semua pengguna dapat membaca dan menulis"
                ],
                "answer": 1,
                "explanation": "6 = 4 + 2 (rw), 4 = r, 0 = tidak ada izin untuk kelompok lainnya."
              },
              {
                "question": "Mengapa SO menyimpan kata sandi sebagai hash dengan salt, bukan teks asli?",
                "options": [
                  "Agar proses login lebih cepat",
                  "Karena hash tidak mungkin diserang sama sekali",
                  "Agar kebocoran basis data tidak langsung membuka kata sandi dan hash yang sama tidak muncul untuk dua pengguna",
                  "Agar kata sandi dapat dipulihkan jika pengguna lupa"
                ],
                "answer": 2,
                "explanation": "Hash satu arah menyulitkan pemulihan kata sandi, dan salt acak membuat hash berbeda serta menggagalkan tabel hash yang dihitung sebelumnya."
              },
              {
                "question": "Prinsip hak istimewa minimum (least privilege) berarti...",
                "options": [
                  "semua pengguna diberi hak administrator agar tidak terhambat",
                  "hak akses tidak pernah dicabut",
                  "hanya administrator yang boleh membuka berkas",
                  "setiap pengguna dan proses hanya diberi hak yang diperlukan untuk tugasnya"
                ],
                "answer": 3,
                "explanation": "Membatasi hak memperkecil kerusakan bila akun atau proses disusupi."
              }
            ]
          }
        ],
        "id": "m307-s06"
      }
    ]
  },
  {
    "id": 308,
    "courseId": "OS",
    "group": "Sistem Operasi",
    "title": "Virtualisasi Sistem Operasi",
    "description": "Pahami konsep virtualisasi dan implementasi mesin virtual: jenis hypervisor, teknik virtualisasi, perbedaan mesin virtual dan kontainer, serta langkah membuat mesin virtual.",
    "steps": [
      {
        "title": "Konsep virtualisasi",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Virtualisasi menciptakan versi tiruan dari sumber daya fisik sehingga satu mesin fisik dapat menjalankan beberapa lingkungan terpisah. Pada virtualisasi sistem operasi, satu komputer (host) menjalankan beberapa mesin virtual (virtual machine, VM), masing-masing berisi SO tamu (guest) lengkap yang merasa memiliki CPU, memori, disk, dan jaringan sendiri. Lapisan perangkat lunak yang membuat dan mengelola VM disebut hypervisor atau virtual machine monitor. Manfaatnya antara lain pemakaian perangkat keras yang lebih efisien, isolasi antar-aplikasi, kemudahan membuat dan memindahkan lingkungan, serta lingkungan uji yang aman untuk mencoba konfigurasi atau perangkat lunak berisiko."
          }
        ],
        "id": "m308-s01"
      },
      {
        "title": "Hypervisor tipe 1 dan tipe 2",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Hypervisor dibedakan menurut letaknya."
          },
          {
            "type": "list",
            "items": [
              "Tipe 1 (bare-metal): berjalan langsung di atas perangkat keras tanpa SO host. Kinerja dan isolasinya baik sehingga dipakai di pusat data. Contoh: VMware ESXi, Microsoft Hyper-V, Xen, dan KVM yang berbasis kernel Linux.",
              "Tipe 2 (hosted): berjalan sebagai aplikasi biasa di atas SO host. Mudah dipasang di laptop untuk belajar dan pengujian, tetapi ada lapisan tambahan sehingga lebih lambat. Contoh: Oracle VirtualBox dan VMware Workstation."
            ]
          },
          {
            "type": "callout",
            "title": "Catatan KVM",
            "text": "KVM mengubah kernel Linux menjadi hypervisor sehingga sering digolongkan tipe 1, walau Linux tetap berfungsi sebagai SO host biasa. Pembagian tipe 1 dan 2 adalah alat bantu, bukan batas yang kaku."
          }
        ],
        "id": "m308-s02"
      },
      {
        "title": "Teknik virtualisasi",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Tantangan utama virtualisasi adalah instruksi sensitif milik SO tamu yang seharusnya hanya boleh dijalankan pada mode paling berhak. Tiga pendekatan telah dipakai."
          },
          {
            "type": "list",
            "items": [
              "Full virtualization dengan binary translation: hypervisor menerjemahkan instruksi sensitif saat berjalan sehingga SO tamu tidak perlu diubah.",
              "Paravirtualization: SO tamu dimodifikasi agar memanggil hypervisor (hypercall) alih-alih instruksi sensitif. Lebih efisien, tetapi memerlukan SO tamu yang dikenal.",
              "Virtualisasi berbantuan perangkat keras: prosesor menyediakan mode khusus (Intel VT-x, AMD-V) sehingga SO tamu tidak diubah dan kinerja baik. Ini yang dipakai saat ini. Pemetaan memori tamu ke memori fisik dibantu juga oleh fitur seperti EPT atau NPT."
            ]
          }
        ],
        "id": "m308-s03"
      },
      {
        "title": "Mesin virtual dibanding kontainer",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Kontainer adalah alternatif yang lebih ringan. Alih-alih menjalankan SO tamu lengkap, kontainer berbagi kernel host dan diisolasi memakai fitur kernel: namespace membatasi apa yang dapat dilihat proses (proses, jaringan, sistem berkas) dan cgroup membatasi sumber daya yang dapat dipakai. Kontainer dimulai dalam hitungan detik dan hemat memori, tetapi isolasinya lebih tipis karena kernel yang sama dipakai bersama. Kerentanan kernel dapat memengaruhi semua kontainer. Mesin virtual memberi isolasi lebih kuat dan memungkinkan SO tamu berbeda dari host."
          },
          {
            "type": "list",
            "items": [
              "Mesin virtual: SO tamu sendiri, isolasi kuat, boot lebih lama, memori lebih besar.",
              "Kontainer: berbagi kernel host, ringan dan cepat, isolasi lebih lemah, SO tamu harus sejenis kernel host."
            ]
          },
          {
            "type": "snippet",
            "language": "bash",
            "code": "docker run --rm -it --memory=256m --cpus=0.5 alpine:3 sh\n# di dalam kontainer: proses hanya melihat dirinya sendiri\nps aux\nexit",
            "caption": "Menjalankan kontainer sederhana dengan batas sumber daya (Docker).",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          }
        ],
        "id": "m308-s04"
      },
      {
        "title": "Praktik membuat mesin virtual dan hal yang perlu diperhatikan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Langkah umum membuat mesin virtual di hypervisor tipe 2 seperti VirtualBox adalah berikut. Aktifkan fitur virtualisasi (VT-x atau AMD-V) di BIOS atau UEFI. Buat VM baru dan pilih jenis SO tamu. Tetapkan jumlah inti CPU, memori, dan ukuran disk virtual. Hubungkan berkas ISO pemasang SO sebagai media boot, lalu pasang SO seperti pada komputer biasa. Pilih mode jaringan sesuai kebutuhan: NAT untuk akses keluar saja, bridged agar VM tampil sebagai perangkat sendiri di jaringan, atau host-only untuk jaringan terisolasi. Setelah selesai, buat snapshot sebagai titik pulih sebelum eksperimen."
          },
          {
            "type": "list",
            "items": [
              "Jangan mengalokasikan memori atau inti melebihi kemampuan host agar host dan VM tidak saling melambat.",
              "Snapshot bukan pengganti cadangan karena bergantung pada disk virtual yang sama.",
              "VM yang tidak diperbarui tetap rentan, sama seperti komputer fisik.",
              "Banyak VM yang berebut disk atau jaringan yang sama dapat menurunkan kinerja semuanya."
            ]
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Satu mesin fisik -> hypervisor -> banyak VM (SO tamu sendiri);  kontainer berbagi kernel host (namespace + cgroup)"
          }
        ],
        "id": "m308-s05"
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
                "question": "Hypervisor yang berjalan langsung di atas perangkat keras tanpa SO host disebut...",
                "options": [
                  "kontainer",
                  "hypervisor tipe 1 (bare-metal)",
                  "hypervisor tipe 2 (hosted)",
                  "emulator"
                ],
                "answer": 1,
                "explanation": "Tipe 1 berjalan di atas perangkat keras. Tipe 2 berjalan sebagai aplikasi di atas SO host."
              },
              {
                "question": "Perbedaan utama kontainer dan mesin virtual adalah...",
                "options": [
                  "mesin virtual tidak dapat diisolasi",
                  "kontainer selalu lebih aman",
                  "kontainer berbagi kernel host sedangkan mesin virtual menjalankan SO tamu sendiri",
                  "kontainer memerlukan hypervisor tipe 1"
                ],
                "answer": 2,
                "explanation": "Berbagi kernel membuat kontainer ringan namun isolasinya lebih tipis dibanding VM dengan SO tamu sendiri."
              },
              {
                "question": "Fitur prosesor apa yang membantu virtualisasi tanpa mengubah SO tamu?",
                "options": [
                  "Hyper-Threading saja",
                  "Cache L3",
                  "Mode sleep",
                  "Intel VT-x atau AMD-V"
                ],
                "answer": 3,
                "explanation": "VT-x dan AMD-V menyediakan mode eksekusi khusus untuk hypervisor sehingga instruksi sensitif SO tamu ditangani tanpa terjemahan perangkat lunak."
              }
            ]
          }
        ],
        "id": "m308-s06"
      }
    ]
  },
  {
    "id": 310,
    "courseId": "OS",
    "group": "Sistem Operasi",
    "title": "Pengelolaan Sistem Operasi pada Jaringan",
    "description": "Kelola sistem operasi untuk mendukung layanan jaringan: konfigurasi dan diagnosis dasar, pengelolaan layanan, berbagi berkas, keamanan melalui firewall dan SSH, serta pemantauan.",
    "steps": [
      {
        "title": "Peran sistem operasi dalam jaringan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Sistem operasi jaringan menyediakan kemampuan berkomunikasi dan berbagi sumber daya. Di tingkat dasar, SO menjalankan tumpukan protokol (TCP/IP), mengelola kartu jaringan lewat driver, dan menyediakan soket sebagai antarmuka bagi aplikasi. Di atasnya SO dapat berfungsi sebagai server untuk berbagai layanan."
          },
          {
            "type": "list",
            "items": [
              "DHCP: memberi alamat IP otomatis kepada klien.",
              "DNS: menerjemahkan nama domain menjadi alamat IP.",
              "Berbagi berkas: SMB atau Samba (umum untuk Windows), NFS (umum untuk Unix).",
              "Akses jarak jauh: SSH untuk terminal, RDP untuk desktop Windows.",
              "Web dan basis data: server HTTP dan DBMS yang diakses lewat jaringan."
            ]
          }
        ],
        "id": "m310-s01"
      },
      {
        "title": "Konfigurasi dan diagnosis dasar",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pengelolaan jaringan dimulai dari memastikan konfigurasi benar dan menelusuri masalah secara berlapis, dari bawah ke atas. Periksa antarmuka dan alamat IP, rute ke gateway, resolusi nama, baru kemudian layanan di port tertentu. Perintah Linux memakai paket iproute2, sedangkan Windows memakai ipconfig dan perintah sejenis."
          },
          {
            "type": "snippet",
            "language": "bash",
            "code": "ip addr show                 # alamat IP dan status antarmuka\nip route                     # tabel rute, termasuk default gateway\nping -c 3 192.168.1.1        # uji ke gateway (lapisan jaringan)\nping -c 3 8.8.8.8            # uji ke internet tanpa DNS\nnslookup unpam.ac.id         # uji resolusi nama (DNS)\nss -tulpn                    # port yang sedang didengarkan beserta prosesnya\n# Windows: ipconfig /all, route print, tracert, netstat -ano",
            "caption": "Rangkaian diagnosis jaringan dasar di Linux.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          },
          {
            "type": "callout",
            "title": "Urutan menelusuri masalah",
            "text": "Jika ping ke gateway gagal, periksa kabel, antarmuka, atau IP. Jika ping ke 8.8.8.8 berhasil tetapi nama domain gagal, masalahnya di DNS. Jika keduanya berhasil tetapi layanan tidak terbuka, periksa proses layanan dan firewall."
          }
        ],
        "id": "m310-s02"
      },
      {
        "title": "Mengelola layanan jaringan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Layanan jaringan berjalan sebagai daemon yang dikelola oleh init system. Pada Linux modern perintahnya systemctl: mulai, hentikan, muat ulang konfigurasi, dan aktifkan saat boot. Praktik yang baik adalah memasang hanya layanan yang dibutuhkan, karena setiap layanan yang berjalan adalah satu pintu masuk tambahan bagi penyerang."
          },
          {
            "type": "snippet",
            "language": "bash",
            "code": "sudo systemctl status ssh        # status layanan\nsudo systemctl enable --now ssh   # aktifkan sekarang dan saat boot\nsudo systemctl restart ssh        # muat ulang setelah mengubah konfigurasi\nsudo journalctl -u ssh -n 20      # 20 baris log terakhir layanan",
            "caption": "Mengelola layanan SSH dengan systemctl.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          }
        ],
        "id": "m310-s03"
      },
      {
        "title": "Berbagi berkas dan manajemen akses",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Berbagi berkas melibatkan dua lapis izin yang keduanya harus mengizinkan. Pertama izin berbagi (share) yang menentukan siapa yang boleh mengakses folder lewat jaringan. Kedua izin sistem berkas (NTFS atau izin Unix) pada folder itu sendiri. Hak yang berlaku adalah irisan keduanya, yakni yang paling ketat. Kelola akses lewat grup, bukan pengguna satu per satu: tambahkan pengguna ke grup, lalu beri grup izin ke folder. Cara ini memudahkan perubahan saat ada pegawai atau mahasiswa baru dan menghindari izin yang berserakan. Untuk lingkungan yang banyak pengguna, akun terpusat (misalnya Active Directory atau LDAP) menghindari pengelolaan akun di tiap komputer."
          }
        ],
        "id": "m310-s04"
      },
      {
        "title": "Keamanan jaringan di tingkat sistem operasi",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Firewall bawaan SO menyaring lalu lintas masuk dan keluar berdasarkan aturan. Kebijakan dasar yang baik adalah tolak semua yang masuk kecuali yang secara eksplisit diizinkan. Akses jarak jauh sebaiknya memakai SSH dengan kunci publik dan menonaktifkan login kata sandi serta login root langsung."
          },
          {
            "type": "snippet",
            "language": "bash",
            "code": "sudo ufw default deny incoming\nsudo ufw default allow outgoing\nsudo ufw allow 22/tcp          # SSH\nsudo ufw allow 80/tcp          # HTTP, hanya jika server web dipakai\nsudo ufw enable\nsudo ufw status verbose\n\n# /etc/ssh/sshd_config (lalu restart layanan ssh)\n# PermitRootLogin no\n# PasswordAuthentication no",
            "caption": "Firewall sederhana dengan ufw dan pengerasan SSH.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          },
          {
            "type": "callout",
            "title": "Peringatan",
            "text": "Aktifkan aturan izin untuk SSH sebelum mengaktifkan firewall pada server jarak jauh. Jika tidak, sesi Anda sendiri dapat terputus dan Anda kehilangan akses."
          }
        ],
        "id": "m310-s05"
      },
      {
        "title": "Pemantauan, log, dan pencadangan",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Sistem yang melayani jaringan perlu dipantau agar masalah terdeteksi sebelum pengguna mengeluh. Pantau penggunaan CPU, memori, disk, dan bandwidth, serta ketersediaan layanan. Kumpulkan dan baca log (journalctl, /var/log, atau Event Viewer pada Windows), terutama percobaan login gagal berulang. Jadwalkan pencadangan data dan konfigurasi secara berkala, simpan salinan di lokasi terpisah, dan uji pemulihan secara rutin karena cadangan yang tidak pernah diuji belum dapat dipercaya. Dokumentasikan konfigurasi sehingga pengelola lain dapat memulihkan layanan."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Diagnosis berlapis: antarmuka -> IP -> gateway -> DNS -> layanan -> firewall;  izin berlaku = irisan izin berbagi dan izin sistem berkas"
          }
        ],
        "id": "m310-s06"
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
                "question": "Ping ke 8.8.8.8 berhasil, tetapi ping ke nama domain gagal. Penyebab yang paling mungkin adalah...",
                "options": [
                  "gateway mati",
                  "masalah resolusi nama (DNS)",
                  "kabel jaringan putus",
                  "alamat IP komputer salah"
                ],
                "answer": 1,
                "explanation": "Konektivitas IP berfungsi (alamat tujuan dijangkau), sehingga yang gagal adalah penerjemahan nama menjadi alamat oleh DNS."
              },
              {
                "question": "Sebuah folder dibagikan lewat jaringan dengan izin share \"baca saja\", sementara izin sistem berkas mengizinkan \"tulis\". Hak efektif pengguna lewat jaringan adalah...",
                "options": [
                  "tulis saja",
                  "tidak ada akses sama sekali",
                  "hanya baca, karena yang berlaku adalah izin yang paling ketat",
                  "baca dan tulis"
                ],
                "answer": 2,
                "explanation": "Hak efektif adalah irisan izin share dan izin sistem berkas, sehingga yang paling membatasi menang."
              },
              {
                "question": "Praktik pengerasan SSH yang tepat adalah...",
                "options": [
                  "membuka SSH untuk semua orang dengan kata sandi sederhana",
                  "menonaktifkan firewall agar SSH lancar",
                  "menyimpan kunci privat di server publik",
                  "memakai kunci publik serta menonaktifkan login root dan login kata sandi"
                ],
                "answer": 3,
                "explanation": "Kunci publik jauh lebih sulit ditebak daripada kata sandi, dan menonaktifkan login root mengurangi permukaan serangan."
              }
            ]
          }
        ],
        "id": "m310-s07"
      }
    ]
  },
  {
    "id": 311,
    "courseId": "OS",
    "group": "Sistem Operasi",
    "title": "Manajemen Deadlock",
    "description": "Identifikasi empat syarat Coffman penyebab deadlock dan bedakan strategi pencegahan, penghindaran, deteksi, serta pemulihan.",
    "steps": [
      {
        "title": "Empat syarat terjadinya deadlock (Coffman)",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Deadlock hanya terjadi jika keempat syarat terpenuhi bersamaan: Mutual Exclusion (sumber daya tidak dapat dibagi), Hold and Wait (proses menahan sumber daya sambil menunggu yang lain), No Preemption (sumber daya tidak bisa direbut paksa), dan Circular Wait (rantai saling tunggu melingkar)."
          }
        ],
        "id": "m311-s01"
      },
      {
        "title": "Pencegahan vs Penghindaran (Avoidance)",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pencegahan (prevention) meniadakan minimal satu dari empat syarat Coffman secara struktural, misalnya mewajibkan urutan penguncian sumber daya untuk memutus Circular Wait. Penghindaran (avoidance) seperti Algoritma Banker memeriksa setiap permintaan sumber daya agar sistem selalu berada di safe state."
          }
        ],
        "id": "m311-s02"
      },
      {
        "title": "Deteksi dan pemulihan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Beberapa sistem operasi membiarkan deadlock terjadi lalu mendeteksinya dengan memeriksa siklus pada resource allocation graph. Pemulihan dilakukan dengan menghentikan satu atau beberapa proses dalam siklus atau merebut sumber daya (rollback)."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Deadlock = Mutual Exclusion + Hold & Wait + No Preemption + Circular Wait (semua aktif bersamaan)"
          }
        ],
        "id": "m311-s03"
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
                "question": "Jika setiap proses diwajibkan meminta lock dalam urutan nomor ID yang menaik (misalnya Lock 1 dulu baru Lock 2), syarat deadlock mana yang diputus?",
                "options": [
                  "Virtual Memory",
                  "Circular Wait",
                  "Mutual Exclusion",
                  "Context Switch"
                ],
                "answer": 1,
                "explanation": "Pengurutan permintaan sumber daya membuat rantai tunggu melingkar secara matematis mustahil terbentuk."
              },
              {
                "question": "Algoritma Banker termasuk kategori penanganan deadlock yang mana?",
                "options": [
                  "CPU Round Robin",
                  "Paging replacement",
                  "Deadlock Avoidance (penghindaran dengan memeriksa safe state)",
                  "Deadlock Ignorance"
                ],
                "answer": 2,
                "explanation": "Algoritma Banker hanya mengabulkan alokasi sumber daya jika sistem tetap memiliki urutan eksekusi aman (safe state)."
              },
              {
                "question": "Apa yang terjadi jika salah satu dari empat syarat Coffman tidak terpenuhi?",
                "options": [
                  "Deadlock tetap terjadi tetapi lebih lambat",
                  "Sistem operasi langsung mati",
                  "Semua proses otomatis berjalan paralel",
                  "Deadlock tidak dapat terjadi"
                ],
                "answer": 3,
                "explanation": "Keempat syarat Coffman bersifat perlu secara bersamaan; meniadakan satu syarat cukup untuk mencegah deadlock."
              }
            ]
          }
        ],
        "id": "m311-s04"
      }
    ]
  },
  {
    "id": 313,
    "courseId": "OS",
    "group": "Sistem Operasi",
    "title": "Concurrency dan Paralelisme",
    "description": "Bedakan concurrency dan paralelisme, kenali race condition pada critical section, dan terapkan sinkronisasi dengan mutex atau semaphore.",
    "steps": [
      {
        "title": "Perbedaan Concurrency dan Paralelisme",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Concurrency adalah kemampuan sistem mengelola beberapa tugas yang sedang berjalan dalam rentang waktu tumpang tindih (bisa terjadi bahkan di satu core CPU lewat pergantian konteks cepat). Paralelisme adalah eksekusi beberapa tugas benar-benar bersamaan di beberapa core CPU fisik."
          }
        ],
        "id": "m313-s01"
      },
      {
        "title": "Race condition dan Critical Section",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Ketika dua thread membaca dan mengubah variabel bersama tanpa koordinasi, hasil akhir bergantung pada urutan penjadwalan (race condition). Potongan kode yang mengakses data bersama disebut critical section dan harus dilindungi."
          }
        ],
        "id": "m313-s02"
      },
      {
        "title": "Alat sinkronisasi: Mutex dan Semaphore",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Mutex (mutual exclusion lock) memastikan hanya satu thread masuk critical section pada satu waktu dan hanya pemilik lock yang boleh membukanya. Semaphore memakai penghitung untuk membatasi jumlah thread yang mengakses sejumlah slot sumber daya."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Concurrency = struktur pengelolaan banyak tugas | Paralelisme = eksekusi fisik serentak multi-core"
          }
        ],
        "id": "m313-s03"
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
                "question": "Pernyataan mana yang paling tepat membedakan concurrency dan paralelisme?",
                "options": [
                  "Keduanya memiliki arti yang identik",
                  "Concurrency dapat berjalan pada satu core melalui interleaving, sedangkan paralelisme memerlukan lebih dari satu core untuk eksekusi serentak",
                  "Paralelisme tidak membutuhkan sistem operasi",
                  "Concurrency selalu lebih lambat daripada eksekusi tunggal"
                ],
                "answer": 1,
                "explanation": "Concurrency menyangkut pengelolaan banyak tugas tumpang tindih; paralelisme menyangkut eksekusi fisik bersamaan."
              },
              {
                "question": "Situasi ketika hasil operasi pada variabel bersama berubah-ubah tergantung urutan giliran thread disebut?",
                "options": [
                  "Fragmentasi internal",
                  "Spooling",
                  "Race condition",
                  "Cache hit"
                ],
                "answer": 2,
                "explanation": "Race condition muncul saat akses baca-ubah-tulis pada data bersama tidak disinkronkan."
              },
              {
                "question": "Mekanisme sinkronisasi apa yang memastikan hanya satu thread berada di dalam critical section pada saat bersamaan?",
                "options": [
                  "Page Table",
                  "DMA Controller",
                  "File Descriptor",
                  "Mutex (Mutual Exclusion Lock)"
                ],
                "answer": 3,
                "explanation": "Mutex mengunci critical section agar thread lain menunggu sampai pemilik lock melepaskannya."
              }
            ]
          }
        ],
        "id": "m313-s04"
      }
    ]
  },
  {
    "id": 314,
    "courseId": "OS",
    "group": "Sistem Operasi",
    "title": "Scheduling CPU",
    "description": "Bandingkan algoritma penjadwalan CPU (FCFS, SJF, Priority, Round Robin) dan hitung metrik waiting time serta turnaround time.",
    "steps": [
      {
        "title": "Metrik evaluasi penjadwalan CPU",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Kinerja penjadwal diukur dari CPU utilization, throughput, turnaround time (waktu selesai dikurangi waktu datang), waiting time (total waktu menunggu di antrean siap), dan response time (waktu hingga proses pertama kali mendapat CPU)."
          }
        ],
        "id": "m314-s01"
      },
      {
        "title": "Karakteristik algoritma utama",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "FCFS (First-Come First-Served) sederhana tetapi rentan convoy effect bila proses panjang datang lebih dulu. SJF (Shortest Job First) meminimalkan rata-rata waiting time tetapi berisiko starvation bagi proses panjang. Round Robin memberi jatah waktu tetap (time quantum) sehingga adil dan responsif untuk sistem interaktif."
          }
        ],
        "id": "m314-s02"
      },
      {
        "title": "Memilih ukuran Time Quantum pada Round Robin",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Jika time quantum terlalu besar, Round Robin berperilaku seperti FCFS dan response time memburuk. Jika terlalu kecil, CPU habis untuk overhead context switching."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Turnaround Time = Completion - Arrival | Waiting Time = Turnaround - Burst Time"
          }
        ],
        "id": "m314-s03"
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
                "question": "Algoritma penjadwalan CPU mana yang secara teori menghasilkan rata-rata waiting time paling kecil bila burst time diketahui?",
                "options": [
                  "Random Scheduling",
                  "FCFS",
                  "Shortest Job First (SJF)",
                  "Round Robin dengan quantum besar"
                ],
                "answer": 2,
                "explanation": "SJF mendahulukan proses dengan burst time terpendek sehingga akumulasi waktu tunggu proses lain paling rendah."
              },
              {
                "question": "Apa dampak jika nilai time quantum pada Round Robin diatur terlalu kecil?",
                "options": [
                  "Proses panjang langsung selesai pertama",
                  "Tidak pernah terjadi context switch",
                  "Overhead context switching meningkat tajam sehingga efisiensi CPU turun",
                  "Round Robin berubah menjadi FCFS"
                ],
                "answer": 2,
                "explanation": "Quantum terlalu kecil memaksa CPU terlalu sering menyimpan dan memuat konteks proses dibanding menjalankan instruksi berguna."
              },
              {
                "question": "Bagaimana cara mengatasi masalah starvation pada Priority Scheduling?",
                "options": [
                  "Menghapus semua proses berprioritas rendah",
                  "Menonaktifkan interrupt timer",
                  "Mengurangi jumlah RAM",
                  "Aging, yaitu menaikkan prioritas proses secara bertahap semakin lama ia menunggu"
                ],
                "answer": 3,
                "explanation": "Aging memastikan proses yang menunggu lama akhirnya mencapai prioritas cukup tinggi untuk dieksekusi."
              }
            ]
          }
        ],
        "id": "m314-s04"
      }
    ]
  },
  {
    "id": 316,
    "courseId": "OS",
    "group": "Sistem Operasi",
    "title": "Optimisasi Sistem Operasi",
    "description": "Identifikasi bottleneck CPU, memori, dan I/O disk memakai alat pemantauan lalu terapkan langkah optimisasi yang terukur.",
    "steps": [
      {
        "title": "Ukur sebelum mengoptimalkan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Optimisasi tanpa pengukuran sering salah sasaran. Pantau empat sumber daya utama: penggunaan CPU dan load average, pemakaian RAM dan aktivitas swap, antrean I/O disk (iowait), serta throughput jaringan."
          }
        ],
        "id": "m316-s01"
      },
      {
        "title": "Mengenali thrashing pada memori",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Ketika RAM tidak cukup menampung working set proses aktif, sistem terus-menerus memindahkan halaman antara RAM dan disk (paging/swapping berat). Gejalanya adalah penggunaan disk tinggi sementara produktivitas CPU anjlok."
          }
        ],
        "id": "m316-s02"
      },
      {
        "title": "Tindakan optimisasi praktis",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Matikan layanan latar belakang (daemon) yang tidak terpakai, manfaatkan page cache dan buffer I/O dengan ukuran memori memadai, gunakan SSD untuk beban baca-tulis acak tinggi, serta setel batas sumber daya (cgroup/ulimit) agar satu proses tidak menghabiskan sistem."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Siklus tuning: Baseline -> Identifikasi Bottleneck (CPU/RAM/IO) -> Ubah Satu Parameter -> Ukur Ulang"
          }
        ],
        "id": "m316-s03"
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
                "question": "Kondisi ketika sistem operasi menghabiskan sebagian besar waktunya untuk swapping halaman memori ke disk daripada menjalankan proses disebut?",
                "options": [
                  "Caching",
                  "Thrashing",
                  "Pipelining",
                  "Multiplexing"
                ],
                "answer": 1,
                "explanation": "Thrashing terjadi saat RAM kekurangan ruang untuk working set aktif sehingga page fault terjadi terus-menerus."
              },
              {
                "question": "Mengapa optimisasi sistem operasi sebaiknya mengubah satu parameter per iterasi lalu mengukur ulang?",
                "options": [
                  "Supaya log sistem tidak tercatat",
                  "Untuk menghapus semua file cache secara permanen",
                  "Agar dampak tiap perubahan terhadap metrik kinerja dapat diketahui dengan pasti",
                  "Karena sistem operasi hanya mengizinkan satu pengaturan diubah per hari"
                ],
                "answer": 2,
                "explanation": "Mengubah banyak hal sekaligus menyulitkan identifikasi pengaturan mana yang memperbaiki atau justru memperburuk kinerja."
              },
              {
                "question": "Jika CPU idle rendah bukan karena komputasi melainkan nilai iowait sangat tinggi, bottleneck kemungkinan besar berada di mana?",
                "options": [
                  "Resolusi monitor",
                  "Keyboard input",
                  "Warna terminal",
                  "Subsistem penyimpanan (disk I/O)"
                ],
                "answer": 3,
                "explanation": "Nilai iowait tinggi menandakan CPU sering menunggu operasi baca/tulis disk selesai."
              }
            ]
          }
        ],
        "id": "m316-s04"
      }
    ]
  },
  {
    "id": 317,
    "courseId": "OS",
    "group": "Sistem Operasi",
    "title": "Manajemen Sistem Terdistribusi",
    "description": "Analisis tantangan utama sistem terdistribusi: sinkronisasi waktu, replikasi data, toleransi kesalahan, dan trade-off teorema CAP.",
    "steps": [
      {
        "title": "Karakteristik sistem terdistribusi",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Sistem terdistribusi terdiri atas beberapa node independen yang berkomunikasi lewat jaringan namun tampak seperti satu sistem terpadu bagi pengguna. Tidak ada jam global yang persis sama dan kegagalan parsial (sebagian node mati) adalah hal normal."
          }
        ],
        "id": "m317-s01"
      },
      {
        "title": "Sinkronisasi waktu dan urutan kejadian",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Jam fisik antar server dapat meleset sehingga sinkronisasi memakai NTP penting untuk log. Untuk menentukan urutan sebab-akibat antarkejadian tanpa bergantung pada jam fisik semata, dipakai logical clock (seperti Lamport clock)."
          }
        ],
        "id": "m317-s02"
      },
      {
        "title": "Replikasi dan trade-off CAP",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Replikasi meningkatkan ketersediaan dan toleransi gagal. Saat partisi jaringan terjadi (Partition Tolerance), sistem harus memilih memprioritaskan konsistensi ketat (Consistency) atau tetap melayani semua permintaan (Availability)."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "CAP saat partisi jaringan: pilih Consistency (CP) atau Availability (AP) | NTP / Logical Clock"
          }
        ],
        "id": "m317-s03"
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
                "question": "Menurut teorema CAP, ketika terjadi partisi jaringan antar node, pilihan trade-off utama sistem terdistribusi adalah antara?",
                "options": [
                  "Stack dan Queue",
                  "Consistency dan Availability",
                  "CPU dan RAM",
                  "TCP dan UDP"
                ],
                "answer": 1,
                "explanation": "Saat jaringan terbelah, sistem harus memilih menolak tulisan demi menjaga data konsisten (CP) atau tetap menerima permintaan dengan risiko data sementara berbeda (AP)."
              },
              {
                "question": "Apa yang dimaksud kegagalan parsial (partial failure) pada sistem terdistribusi?",
                "options": [
                  "Satu program berhenti karena salah ketik sintaks",
                  "Monitor gagal menampilkan warna",
                  "Sebagian node atau tautan jaringan gagal sementara node lain tetap berjalan",
                  "Seluruh listrik gedung padam bersamaan"
                ],
                "answer": 2,
                "explanation": "Berbeda dari komputer tunggal, pada sistem terdistribusi satu komponen bisa rusak sementara bagian lain tetap aktif."
              },
              {
                "question": "Mengapa jam fisik lokal masing-masing server saja tidak selalu cukup untuk menentukan urutan sebab-akibat pesan terdistribusi?",
                "options": [
                  "Server tidak memiliki jam sistem",
                  "Jaringan selalu mengirim paket dalam nol milidetik",
                  "Sistem terdistribusi tidak mencatat waktu",
                  "Jam fisik antar server bisa mengalami selisih (clock skew/drift)"
                ],
                "answer": 3,
                "explanation": "Perbedaan tipis jam fisik dapat membuat peristiwa yang terjadi belakangan tercatat memiliki stempel waktu lebih awal."
              }
            ]
          }
        ],
        "id": "m317-s04"
      }
    ]
  },
  {
    "id": 319,
    "courseId": "OS",
    "group": "Sistem Operasi",
    "title": "Penanganan Kesalahan (Error Handling)",
    "description": "Bedakan jenis kesalahan di level sistem operasi (hardware trap, kernel panic, galat aplikasi) serta rancang mekanisme pemulihan dan pencatatan log.",
    "steps": [
      {
        "title": "Isolasi galat antara user space dan kernel space",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Sistem operasi modern memisahkan mode pengguna (user mode) dan mode kernel. Jika aplikasi mengalami pelanggaran akses memori (segmentation fault), OS menghentikan proses tersebut saja tanpa menjatuhkan seluruh sistem. Galat fatal di kernel memicu kernel panic atau BSOD demi mencegah kerusakan data lebih jauh."
          }
        ],
        "id": "m319-s01"
      },
      {
        "title": "Kode kembali, sinyal, dan logging terstruktur",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "System call mengembalikan kode galat terstandar (seperti errno di POSIX: ENOENT, EACCES, ENOMEM). Layanan sistem mencatat galat penting ke syslog/journald beserta stempel waktu, tingkat keparahan, dan konteks proses agar mudah ditelusuri."
          }
        ],
        "id": "m319-s02"
      },
      {
        "title": "Pemulihan otomatis dan batas percobaan ulang",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Manajer layanan (seperti systemd) dapat memulai ulang daemon yang crash secara otomatis. Namun restart tanpa batas saat konfigurasi rusak hanya membebani CPU; gunakan jeda backoff dan batas percobaan ulang."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Isolasi: User-space crash -> terminasi proses + log | Kernel fatal -> panic + crash dump"
          }
        ],
        "id": "m319-s03"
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
                "question": "Mengapa pelanggaran akses memori pada satu aplikasi pengguna biasanya tidak membuat seluruh sistem operasi ikut mati?",
                "options": [
                  "CPU otomatis memperbaiki bug kode sumber",
                  "Proteksi memori dan pemisahan user mode dari kernel mode mengisolasi dampak ke proses tersebut saja",
                  "Aplikasi pengguna tidak memakai RAM",
                  "Sistem operasi mengabaikan semua kesalahan memori"
                ],
                "answer": 1,
                "explanation": "Isolasi ruang alamat virtual membuat proses yang salah dihentikan oleh OS tanpa merusak kernel atau proses lain."
              },
              {
                "question": "Mengapa mekanisme auto-restart layanan yang crash sebaiknya memakai jeda (backoff) dan batas percobaan?",
                "options": [
                  "Agar file log tidak perlu ditulis",
                  "Untuk menghapus konfigurasi layanan",
                  "Mencegah crash loop terus-menerus yang menghabiskan CPU dan memenuhi log saat penyebabnya permanen",
                  "Supaya layanan tidak pernah berjalan lagi setelah satu kali galat"
                ],
                "answer": 2,
                "explanation": "Backoff memberi ruang stabilitas dan mencegah siklus restart berulang tanpa henti."
              },
              {
                "question": "Informasi minimal apa yang membuat catatan log kesalahan berguna untuk diagnosis?",
                "options": [
                  "Hanya kata 'Error' tanpa rincian lain",
                  "Daftar seluruh file di hard disk",
                  "Sandi akun administrator dalam teks polos",
                  "Waktu kejadian, nama layanan/proses, tingkat keparahan, dan kode atau penyebab galat"
                ],
                "answer": 3,
                "explanation": "Konteks waktu, proses, dan penyebab memungkinkan admin merekonstruksi akar masalah dengan cepat."
              }
            ]
          }
        ],
        "id": "m319-s04"
      }
    ]
  },
  {
    "id": 320,
    "courseId": "OS",
    "group": "Sistem Operasi",
    "title": "Audit Sistem Operasi",
    "description": "Susun prosedur audit sistem operasi mencakup hak akses pengguna, integritas berkas sistem, patch keamanan, dan jejak audit log.",
    "steps": [
      {
        "title": "Cakupan utama audit sistem operasi",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Audit OS memeriksa apakah konfigurasi nyata sesuai kebijakan keamanan: daftar akun aktif dan hak sudo/admin, layanan port yang terbuka, status pembaruan keamanan (patch), serta izin baca-tulis berkas sensitif."
          }
        ],
        "id": "m320-s01"
      },
      {
        "title": "Jejak audit (Audit Trail) yang tidak mudah diubah",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Subsistem seperti auditd di Linux atau Event Viewer di Windows mencatat login, perubahan izin, dan eksekusi perintah istimewa. Log audit sebaiknya dikirim juga ke server log terpusat agar penyerang tidak bisa menghapus jejak di mesin lokal."
          }
        ],
        "id": "m320-s02"
      },
      {
        "title": "Tindak lanjut temuan audit",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Setiap temuan dikelompokkan berdasarkan tingkat risiko (kritis, tinggi, sedang, rendah), diberi penanggung jawab, dan diverifikasi ulang setelah perbaikan. Audit tanpa verifikasi ulang tidak menutup celah secara nyata."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Cek Audit OS: Akun & Hak Akses -> Port/Layanan -> Patch -> Integritas Berkas -> Audit Log Terpusat"
          }
        ],
        "id": "m320-s03"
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
                "question": "Mengapa log audit sistem operasi sebaiknya ikut dikirim ke server log terpusat yang terpisah?",
                "options": [
                  "Untuk mempercepat waktu booting BIOS",
                  "Mencegah pihak yang menyusupi server lokal menghapus atau memalsukan jejak aktivitasnya",
                  "Agar server lokal tidak perlu menyimpan sistem operasi",
                  "Supaya semua pengguna biasa bisa mengedit log"
                ],
                "answer": 1,
                "explanation": "Pengiriman log ke server terpusat menjaga integritas bukti audit meskipun host lokal berhasil dikompromikan."
              },
              {
                "question": "Manakah contoh temuan audit keamanan hak akses yang perlu segera ditindaklanjuti?",
                "options": [
                  "Layanan yang tidak dipakai sudah dinonaktifkan",
                  "Patch keamanan terbaru sudah terpasang",
                  "Akun mantan karyawan masih aktif dan memiliki hak akses administrator",
                  "Sistem operasi memakai zona waktu WIB"
                ],
                "answer": 2,
                "explanation": "Akun tak terpakai dengan hak tinggi melanggar prinsip least privilege dan membuka risiko penyalahgunaan."
              },
              {
                "question": "Langkah terakhir yang memastikan temuan audit benar-benar terselesaikan adalah?",
                "options": [
                  "Menghapus laporan audit lama",
                  "Mematikan subsistem auditd",
                  "Membagikan sandi root ke semua tim",
                  "Verifikasi ulang (re-audit) setelah perbaikan diterapkan"
                ],
                "answer": 3,
                "explanation": "Verifikasi ulang membuktikan perbaikan sudah efektif dan tidak menimbulkan celah baru."
              }
            ]
          }
        ],
        "id": "m320-s04"
      }
    ]
  }
];
