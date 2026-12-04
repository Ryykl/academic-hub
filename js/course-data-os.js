window.OS_COURSE_DATA = [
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
