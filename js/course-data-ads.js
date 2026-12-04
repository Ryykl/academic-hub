window.ADS_COURSE_DATA = [
  {
    "id": 111,
    "courseId": "ADS",
    "group": "Algoritma dan Struktur Data",
    "title": "Perancangan Struktur Data Berorientasi Obyek",
    "description": "Rancang struktur data menggunakan kelas, enkapsulasi atribut, dan metode akses sehingga operasi data tetap konsisten.",
    "steps": [
      {
        "title": "Pisahkan representasi data dari antarmuka",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Dalam pendekatan berorientasi obyek, kelas membungkus struktur penyimpanan internal (seperti array atau node) sebagai atribut privat. Kode pemanggil hanya berinteraksi lewat metode publik seperti tambah, hapus, dan cari."
          }
        ],
        "id": "m111-s01"
      },
      {
        "title": "Jaga invarian lewat konstruktor dan metode",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Setiap operasi mutasi harus mempertahankan kondisi sah struktur data, misalnya ukuran elemen tidak pernah negatif dan kapasitas tidak terlampaui. Validasi diletakkan di dalam metode agar tidak tersebar di banyak tempat."
          }
        ],
        "id": "m111-s02"
      },
      {
        "title": "Hindari kebocoran referensi internal",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Mengembalikan referensi langsung ke array internal membuat pemanggil bisa mengubah isi data tanpa melewati aturan kelas. Kembalikan salinan atau nilai baca-saja bila pemanggil hanya perlu membaca isi."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "class KoleksiData { private: elemen[]; int ukuran; public: tambah(x); hapus(x); cari(x); }"
          }
        ],
        "id": "m111-s03"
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
                "question": "Apa manfaat utama menjadikan atribut penyimpanan internal bersifat private pada kelas struktur data?",
                "options": [
                  "Mengurangi ukuran berkas kompilasi secara otomatis",
                  "Mencegah perubahan langsung yang merusak aturan internal struktur data",
                  "Menghapus kebutuhan konstruktor pada kelas",
                  "Membuat program selalu berjalan dalam waktu O(1)"
                ],
                "answer": 1,
                "explanation": "Enkapsulasi memaksa semua perubahan melewati metode publik yang menjaga konsistensi data."
              },
              {
                "question": "Mengapa mengembalikan pointer atau referensi langsung ke array internal berisiko?",
                "options": [
                  "Kompilator selalu menolak tipe kembalian pointer",
                  "Array otomatis terhapus saat metode selesai",
                  "Kode pemanggil tidak bisa membaca panjang array",
                  "Kode pemanggil dapat memodifikasi isi array tanpa memperbarui variabel ukuran"
                ],
                "answer": 3,
                "explanation": "Modifikasi langsung dari luar kelas dapat membuat variabel ukuran dan isi array tidak lagi sinkron."
              },
              {
                "question": "Di mana validasi batas kapasitas paling tepat diletakkan pada struktur data berbasis kelas?",
                "options": [
                  "Hanya di fungsi main sebelum memanggil kelas",
                  "Di dalam komentar dokumentasi kelas",
                  "Di file konfigurasi terpisah",
                  "Di dalam metode tambah pada kelas struktur data"
                ],
                "answer": 3,
                "explanation": "Meletakkan validasi di dalam metode kelas memastikan setiap pemanggil mendapat perlindungan yang sama."
              }
            ]
          }
        ],
        "id": "m111-s04"
      }
    ]
  },
  {
    "id": 113,
    "courseId": "ADS",
    "group": "Algoritma dan Struktur Data",
    "title": "Pengelolaan Data dalam List",
    "description": "Kelola penambahan, penghapusan, dan penelusuran data pada struktur List serta bandingkan Linked List dengan array dinamis.",
    "steps": [
      {
        "title": "Perbedaan Array List dan Linked List",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Array dinamis menyimpan elemen berurutan di memori sehingga akses berdasarkan indeks berlangsung O(1). Linked List menyimpan node yang saling menunjuk lewat pointer sehingga penyisipan di awal berlangsung O(1) tanpa menggeser elemen lain."
          }
        ],
        "id": "m113-s01"
      },
      {
        "title": "Operasi dasar pada Linked List",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Penelusuran selalu dimulai dari pointer head hingga mencapai null. Saat menghapus node di tengah, sambungkan pointer next milik node sebelumnya ke node sesudahnya sebelum membebaskan memori node yang dihapus."
          }
        ],
        "id": "m113-s02"
      },
      {
        "title": "Pilih struktur sesuai pola akses",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Gunakan array dinamis ketika program sering membaca elemen lewat indeks. Gunakan Linked List ketika program sering menyisip atau menghapus elemen di bagian depan atau tengah melalui iterator."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Node: [data | next] -> sisip depan O(1), cari nilai O(n), akses indeks array O(1)"
          }
        ],
        "id": "m113-s03"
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
                "question": "Berapa kompleksitas waktu penyisipan elemen baru di posisi depan (head) pada Singly Linked List?",
                "options": [
                  "O(n log n)",
                  "O(1)",
                  "O(log n)",
                  "O(n)"
                ],
                "answer": 1,
                "explanation": "Penyisipan di head hanya mengubah pointer next node baru dan memperbarui head tanpa menggeser elemen lain."
              },
              {
                "question": "Apa yang terjadi jika pointer head langsung dipindah tanpa menyimpan referensi node lama saat menghapus node pertama?",
                "options": [
                  "Daftar berubah menjadi array statis",
                  "Kompleksitas pencarian menjadi O(1)",
                  "Node lama otomatis pindah ke posisi tail",
                  "Akses ke node lama hilang sehingga memicu kebocoran memori pada bahasa manual seperti C++"
                ],
                "answer": 3,
                "explanation": "Referensi node lama perlu disimpan sementara agar memorinya bisa dibebaskan sebelum pointer dipindah."
              },
              {
                "question": "Struktur mana yang lebih efisien jika aplikasi sangat sering mengakses elemen berdasarkan nomor indeks acak?",
                "options": [
                  "Circular Linked List",
                  "Array dinamis (Vector/ArrayList)",
                  "Stack berbasis Linked List",
                  "Singly Linked List"
                ],
                "answer": 1,
                "explanation": "Array dinamis mendukung akses langsung ke indeks tertentu dalam waktu konstan O(1)."
              }
            ]
          }
        ],
        "id": "m113-s04"
      }
    ]
  },
  {
    "id": 114,
    "courseId": "ADS",
    "group": "Algoritma dan Struktur Data",
    "title": "Struktur Data Stack",
    "description": "Analisis prinsip LIFO pada Stack, operasi push/pop/peek, serta kelebihan dan batas penggunaannya.",
    "steps": [
      {
        "title": "Prinsip Last In First Out (LIFO)",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Stack hanya mengizinkan penambahan (push) dan pengambilan (pop) dari satu ujung yang disebut top. Elemen terakhir yang masuk selalu keluar pertama kali, mirip tumpukan piring."
          }
        ],
        "id": "m114-s01"
      },
      {
        "title": "Operasi inti dan kondisi batas",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Operasi push menambah elemen ke puncak, pop mengambil elemen puncak, dan peek melihat elemen puncak tanpa menghapusnya. Dua galat klasik yang wajib dicegah adalah stack overflow (push saat penuh pada array statis) dan stack underflow (pop saat kosong)."
          }
        ],
        "id": "m114-s02"
      },
      {
        "title": "Penerapan nyata dan keterbatasan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Stack cocok untuk fitur undo/redo, pengecekan tanda kurung seimbang, evaluasi ekspresi postfix, dan call stack fungsi. Stack tidak cocok untuk pencarian elemen acak karena elemen di bawah hanya bisa diakses setelah membongkar elemen di atasnya."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "LIFO: push(x) O(1), pop() O(1), peek() O(1), isEmpty() O(1)"
          }
        ],
        "id": "m114-s03"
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
                "question": "Jika urutan push ke Stack kosong adalah A, B, C, lalu dilakukan pop satu kali dan push D, elemen apa yang berada di puncak (top)?",
                "options": [
                  "D",
                  "A",
                  "B",
                  "C"
                ],
                "answer": 0,
                "explanation": "Setelah push A, B, C, pop mengeluarkan C sehingga top adalah B; lalu push D menempatkan D di puncak."
              },
              {
                "question": "Kondisi ketika program memanggil pop pada Stack yang kosong disebut apa?",
                "options": [
                  "Deadlock",
                  "Hash collision",
                  "Stack overflow",
                  "Stack underflow"
                ],
                "answer": 3,
                "explanation": "Stack underflow terjadi saat operasi pengambilan dipanggil pada tumpukan yang tidak memiliki elemen."
              },
              {
                "question": "Kasus mana yang paling tepat diselesaikan dengan Stack?",
                "options": [
                  "Pencarian kata kunci pada kamus terurut",
                  "Pemeriksaan pasangan tanda kurung buka dan tutup pada ekspresi",
                  "Penjadwalan Round Robin pada CPU",
                  "Antrean cetak dokumen berdasarkan urutan kedatangan"
                ],
                "answer": 1,
                "explanation": "Tanda kurung buka terakhir harus ditutup lebih dulu, sesuai pola LIFO milik Stack."
              }
            ]
          }
        ],
        "id": "m114-s04"
      }
    ]
  },
  {
    "id": 116,
    "courseId": "ADS",
    "group": "Algoritma dan Struktur Data",
    "title": "Pengelolaan Data menggunakan Stack dan Queue",
    "description": "Terapkan Stack (LIFO) dan Queue (FIFO) secara tepat dalam program pengelolaan data, termasuk circular queue.",
    "steps": [
      {
        "title": "Prinsip FIFO pada Queue",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Queue memproses data berdasarkan urutan kedatangan (First In First Out). Penambahan elemen (enqueue) dilakukan di ujung belakang (rear), sedangkan pengambilan (dequeue) dilakukan di ujung depan (front)."
          }
        ],
        "id": "m116-s01"
      },
      {
        "title": "Mengatasi ruang terbuang dengan Circular Queue",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pada queue berbasis array biasa, indeks front terus maju setelah dequeue sehingga ruang di depan tidak terpakai lagi. Circular Queue memutar indeks kembali ke awal memakai operasi modulo: (rear + 1) % kapasitas."
          }
        ],
        "id": "m116-s02"
      },
      {
        "title": "Memilih antara Stack dan Queue",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Gunakan Queue untuk antrean layanan, buffer paket jaringan, dan penelusuran Breadth-First Search (BFS). Gunakan Stack untuk riwayat kembali (back/undo) dan Depth-First Search (DFS)."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Circular Queue: nextIndex = (index + 1) % capacity; enqueue O(1), dequeue O(1)"
          }
        ],
        "id": "m116-s03"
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
                "question": "Pada Queue kosong dilakukan enqueue(10), enqueue(20), dequeue(), enqueue(30). Elemen mana yang berada di front?",
                "options": [
                  "Kosong",
                  "10",
                  "20",
                  "30"
                ],
                "answer": 2,
                "explanation": "Dequeue mengeluarkan 10 (elemen pertama masuk), sehingga 20 menjadi elemen terdepan (front)."
              },
              {
                "question": "Mengapa Circular Queue memakai operasi modulo saat memajukan indeks rear?",
                "options": [
                  "Untuk menggandakan ukuran array secara permanen",
                  "Agar Queue berubah sifat menjadi LIFO",
                  "Untuk mengurutkan isi antrean secara otomatis",
                  "Agar ruang kosong di awal array dapat dipakai ulang saat rear mencapai ujung array"
                ],
                "answer": 3,
                "explanation": "Operasi modulo membungkus indeks kembali ke 0 sehingga slot array yang sudah di-dequeue tetap termanfaatkan."
              },
              {
                "question": "Kombinasi struktur data yang tepat untuk BFS dan DFS berturut-turut adalah?",
                "options": [
                  "Queue untuk BFS, Stack untuk DFS",
                  "Keduanya wajib memakai Array statis",
                  "Keduanya wajib memakai Queue",
                  "Stack untuk BFS, Queue untuk DFS"
                ],
                "answer": 0,
                "explanation": "BFS menelusuri level demi level memakai Queue (FIFO), sedangkan DFS menelusuri sedalam mungkin memakai Stack (LIFO)."
              }
            ]
          }
        ],
        "id": "m116-s04"
      }
    ]
  },
  {
    "id": 117,
    "courseId": "ADS",
    "group": "Algoritma dan Struktur Data",
    "title": "Struktur Data Map",
    "description": "Analisis struktur pasangan kunci-nilai pada Map (Hash Map dan Tree Map) beserta penanganan tabrakan kunci.",
    "steps": [
      {
        "title": "Pasangan kunci unik dan nilai",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Map memetakan setiap kunci unik (key) ke satu nilai (value), misalnya kode buku ke obyek buku. Memasukkan kunci yang sudah ada akan memperbarui nilainya tanpa menggandakan entri."
          }
        ],
        "id": "m117-s01"
      },
      {
        "title": "Perbedaan Hash Map dan Tree Map",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Hash Map memakai fungsi hash sehingga pencarian, penyisipan, dan penghapusan rata-rata berjalan O(1), tetapi urutan kuncinya tidak terurut. Tree Map (seperti std::map di C++ berbasis Red-Black Tree) menjaga kunci tetap terurut dengan waktu operasi O(log n)."
          }
        ],
        "id": "m117-s02"
      },
      {
        "title": "Penanganan collision pada Hash Map",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Dua kunci berbeda bisa menghasilkan indeks hash yang sama (collision). Dua teknik penanganannya adalah separate chaining (menyimpan daftar elemen di bucket yang sama) dan open addressing (mencari slot kosong berikutnya)."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Hash Map rata-rata O(1) | Tree Map (ordered) O(log n) | key unik -> value"
          }
        ],
        "id": "m117-s03"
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
                "question": "Apa yang terjadi jika kita memasukkan pasangan key-value dengan key yang sudah ada di dalam Map?",
                "options": [
                  "Program selalu menghasilkan syntax error",
                  "Map menyimpan dua entri dengan key yang sama",
                  "Nilai lama untuk key tersebut diganti dengan nilai baru",
                  "Seluruh isi Map otomatis terhapus"
                ],
                "answer": 2,
                "explanation": "Kunci pada Map bersifat unik sehingga penyisipan kunci yang sama memperbarui nilainya."
              },
              {
                "question": "Kapan Tree Map (ordered map) lebih dipilih dibanding Hash Map?",
                "options": [
                  "Saat ingin selalu mendapat akses O(1) pada semua kasus",
                  "Saat jumlah data selalu kurang dari dua elemen",
                  "Saat butuh menampilkan seluruh kunci dalam urutan menaik atau mencari rentang kunci",
                  "Saat kunci tidak bisa dibandingkan lebih besar atau lebih kecil"
                ],
                "answer": 2,
                "explanation": "Tree Map menjaga kunci selalu terurut sehingga mendukung iterasi berurutan dan pencarian rentang."
              },
              {
                "question": "Apa arti hash collision pada Hash Map?",
                "options": [
                  "Dua kunci berbeda dipetakan ke indeks bucket yang sama oleh fungsi hash",
                  "Ukuran memori RAM habis",
                  "Nilai value sama untuk dua kunci berbeda",
                  "Kunci bernilai null"
                ],
                "answer": 0,
                "explanation": "Collision terjadi saat fungsi hash menghasilkan alamat bucket yang sama untuk dua kunci berbeda."
              }
            ]
          }
        ],
        "id": "m117-s04"
      }
    ]
  },
  {
    "id": 119,
    "courseId": "ADS",
    "group": "Algoritma dan Struktur Data",
    "title": "Proyek Aplikasi Pengelolaan Buku: Fitur Pengurutan",
    "description": "Rancang fitur pengurutan daftar buku berdasarkan judul, penulis, atau tahun terbit dengan algoritma yang efisien dan komparator yang jelas.",
    "steps": [
      {
        "title": "Menentukan kunci urut dan komparator",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Obyek buku memiliki banyak atribut seperti ISBN, judul, penulis, dan tahun terbit. Pisahkan logika perbandingan ke fungsi komparator agar satu algoritma urut dapat dipakai untuk mengurutkan berdasarkan judul maupun tahun."
          }
        ],
        "id": "m119-s01"
      },
      {
        "title": "Pemilihan algoritma dan kompleksitas",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Untuk koleksi ratusan hingga ribuan buku, gunakan algoritma O(n log n) seperti Merge Sort, Quick Sort, atau std::sort. Hindari Bubble Sort O(n^2) saat data berkembang karena waktu proses melonjak drastis."
          }
        ],
        "id": "m119-s02"
      },
      {
        "title": "Stabilitas urutan pada multi-kriteria",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Algoritma stabil (seperti Merge Sort atau std::stable_sort) mempertahankan urutan relatif buku yang punya tahun terbit sama. Ini berguna saat pengguna mengurutkan berdasarkan judul dulu lalu mengurutkan lagi berdasarkan tahun."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Komparator: cmp(a, b) -> a.tahun < b.tahun | Merge Sort O(n log n) stabil"
          }
        ],
        "id": "m119-s03"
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
                "question": "Mengapa fungsi komparator sebaiknya dipisahkan dari algoritma pengurutan pada aplikasi pengelolaan buku?",
                "options": [
                  "Supaya buku tidak perlu memiliki atribut ISBN",
                  "Agar satu algoritma bisa mengurutkan berdasarkan judul, penulis, atau tahun tanpa menulis ulang logika sort",
                  "Agar kompleksitas waktu turun menjadi O(1)",
                  "Karena array buku tidak bisa disimpan di memori"
                ],
                "answer": 1,
                "explanation": "Komparator memisahkan kriteria perbandingan dari mekanisme pengurutan sehingga kode mudah digunakan ulang."
              },
              {
                "question": "Apa keunggulan algoritma pengurutan yang bersifat stabil (stable sort)?",
                "options": [
                  "Selalu lebih cepat daripada semua algoritma lain",
                  "Hanya bekerja untuk angka bulat",
                  "Tidak pernah memakai memori tambahan",
                  "Mempertahankan urutan awal elemen yang memiliki nilai kunci urut sama"
                ],
                "answer": 3,
                "explanation": "Stabilitas menjaga urutan relatif data yang bernilai kunci sama, penting pada pengurutan bertingkat."
              },
              {
                "question": "Algoritma mana yang memiliki kompleksitas waktu terburuk O(n log n) untuk mengurutkan daftar buku?",
                "options": [
                  "Insertion Sort",
                  "Merge Sort",
                  "Selection Sort",
                  "Bubble Sort"
                ],
                "answer": 1,
                "explanation": "Merge Sort membagi dan menggabungkan data secara rekursif dengan jaminan O(n log n) bahkan pada kasus terburuk."
              }
            ]
          }
        ],
        "id": "m119-s04"
      }
    ]
  },
  {
    "id": 120,
    "courseId": "ADS",
    "group": "Algoritma dan Struktur Data",
    "title": "Proyek Aplikasi Pengelolaan Buku: Fitur Pencarian",
    "description": "Rancang fitur pencarian buku memakai Linear Search, Binary Search, atau indeks Map sesuai kebutuhan pencarian persis dan parsial.",
    "steps": [
      {
        "title": "Syarat Binary Search",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Binary Search mempercepat pencarian dari O(n) menjadi O(log n) dengan membagi rentang pencarian menjadi dua di setiap langkah. Syarat mutlaknya: daftar buku harus sudah terurut berdasarkan kunci yang dicari."
          }
        ],
        "id": "m120-s01"
      },
      {
        "title": "Pencarian persis (ISBN) vs parsial (kata pada judul)",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Untuk pencarian persis berdasarkan ISBN, indeks Hash Map memberi akses rata-rata O(1). Untuk pencarian potongan kata pada judul (substring case-insensitive), program perlu memindai daftar judul atau memakai indeks kata."
          }
        ],
        "id": "m120-s02"
      },
      {
        "title": "Normalisasi input pencarian",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Ubah kata kunci dan teks target ke huruf kecil serta pangkas spasi berlebih di awal/akhir sebelum membandingkan. Tangani juga kasus data tidak ditemukan dengan pesan yang jelas agar aplikasi tidak berhenti tiba-tiba."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Linear Search O(n) | Binary Search O(log n, data terurut) | Hash Map lookup rata-rata O(1)"
          }
        ],
        "id": "m120-s03"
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
                "question": "Syarat wajib sebelum menjalankan Binary Search pada daftar buku adalah?",
                "options": [
                  "Data harus disimpan dalam Linked List",
                  "Jumlah buku harus bilangan genap",
                  "Daftar buku sudah terurut berdasarkan atribut kunci pencarian",
                  "Semua judul buku memiliki panjang karakter sama"
                ],
                "answer": 2,
                "explanation": "Binary Search mengandalkan sifat urutan untuk membuang separuh ruang pencarian di setiap iterasi."
              },
              {
                "question": "Struktur mana yang paling cepat untuk mencari buku berdasarkan kode ISBN persis?",
                "options": [
                  "Hash Map dengan ISBN sebagai key",
                  "Linear Search pada Linked List",
                  "Stack",
                  "Queue"
                ],
                "answer": 0,
                "explanation": "Hash Map memetakan ISBN langsung ke entri buku dengan waktu pencarian rata-rata O(1)."
              },
              {
                "question": "Mengapa pencarian judul sebaiknya melakukan normalisasi huruf besar-kecil (case folding)?",
                "options": [
                  "Supaya ukuran file database berkurang separuh",
                  "Karena C++ tidak bisa membandingkan huruf kapital",
                  "Untuk mengubah kompleksitas menjadi O(1)",
                  "Agar pencarian 'algoritma' tetap cocok dengan judul 'Algoritma Dasar'"
                ],
                "answer": 3,
                "explanation": "Normalisasi huruf mencegah kegagalan kecocokan hanya karena perbedaan kapitalisasi ketikan pengguna."
              }
            ]
          }
        ],
        "id": "m120-s04"
      }
    ]
  },
  {
    "id": 121,
    "courseId": "ADS",
    "group": "Algoritma dan Struktur Data",
    "title": "Proyek Aplikasi Pengelolaan Buku: Dokumentasi Aplikasi",
    "description": "Susun dokumentasi teknis proyek aplikasi pengelolaan buku yang memuat arsitektur struktur data, alur fitur, hasil uji, dan panduan menjalankan program.",
    "steps": [
      {
        "title": "Komponen inti dokumentasi teknis",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Dokumentasi proyek yang baik menjelaskan tujuan aplikasi, struktur data yang dipilih beserta alasannya, diagram alur atau kelas, serta cara kompilasi dan menjalankan program dari awal."
          }
        ],
        "id": "m121-s01"
      },
      {
        "title": "Catat hasil pengujian dan kasus tepi",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Sertakan tabel uji yang mencakup kasus normal dan kasus tepi: menambah buku duplikat, mencari buku yang tidak ada, mengurutkan daftar kosong, dan menangani input tidak valid."
          }
        ],
        "id": "m121-s02"
      },
      {
        "title": "Keterbatasan dan rencana perbaikan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Tuliskan keterbatasan nyata aplikasi, misalnya data masih tersimpan di memori sementara atau belum memakai basis data persisten. Pengakuan batas yang jujur memudahkan pengembangan versi berikutnya."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Struktur Laporan: Gambaran Umum -> Struktur Data & Kompleksitas -> Alur Fitur -> Tabel Uji -> Cara Jalankan"
          }
        ],
        "id": "m121-s03"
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
                "question": "Bagian mana yang paling penting agar orang lain bisa mencoba ulang proyek aplikasi pengelolaan buku di komputernya?",
                "options": [
                  "Tangkapan layar kode tanpa teks",
                  "Daftar warna tema editor kode",
                  "Panduan prasyarat, perintah kompilasi, dan cara menjalankan program",
                  "Riwayat jam tidur pengembang"
                ],
                "answer": 2,
                "explanation": "Panduan prasyarat dan perintah jalankan memastikan proyek dapat direproduksi tanpa menebak konfigurasi."
              },
              {
                "question": "Mengapa tabel pengujian perlu menyertakan kasus tepi seperti daftar buku kosong atau pencarian tidak ditemukan?",
                "options": [
                  "Karena kasus normal tidak perlu diuji",
                  "Agar ukuran kode sumber bertambah",
                  "Untuk membuktikan aplikasi menangani kondisi gagal dengan aman tanpa crash",
                  "Hanya untuk menambah jumlah halaman laporan"
                ],
                "answer": 2,
                "explanation": "Pengujian kasus tepi memverifikasi ketahanan program di luar skenario ideal."
              },
              {
                "question": "Informasi apa yang sebaiknya dijelaskan saat mendokumentasikan pilihan struktur data?",
                "options": [
                  "Merek laptop yang dipakai menulis kode",
                  "Jumlah spasi di setiap baris kode",
                  "Nama semua variabel lokal sementara",
                  "Alasan pemilihan struktur data dan kompleksitas operasi utamanya (tambah, cari, urut)"
                ],
                "answer": 3,
                "explanation": "Alasan pemilihan dan analisis kompleksitas menjelaskan dasar teknis di balik desain aplikasi."
              }
            ]
          }
        ],
        "id": "m121-s04"
      }
    ]
  }
];
