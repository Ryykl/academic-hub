window.ADS_COURSE_DATA = [
  {
    "id": 101,
    "courseId": "ADS",
    "group": "Algoritma dan Struktur Data",
    "title": "Pengantar Struktur Data",
    "description": "Jelaskan peranan algoritma dan struktur data dalam pemrograman, kelompokkan jenis struktur data, dan bandingkan efisiensi dua pendekatan sederhana dengan notasi Big-O.",
    "steps": [
      {
        "title": "Algoritma dan struktur data saling melengkapi",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Algoritma adalah urutan langkah terhingga untuk menyelesaikan suatu masalah. Struktur data adalah cara menyimpan dan mengatur data di memori agar algoritma bisa bekerja dengan efisien. Keduanya tidak bisa dipisahkan: algoritma pengurutan yang cepat tetap lambat jika datanya disimpan di struktur yang sulit diakses, dan struktur yang rapi tidak berguna tanpa algoritma yang memanfaatkannya. Ungkapan klasik dari Niklaus Wirth merangkum hubungan ini: program adalah algoritma ditambah struktur data."
          },
          {
            "type": "list",
            "items": [
              "Algoritma menjawab pertanyaan \"langkah apa yang dilakukan\".",
              "Struktur data menjawab pertanyaan \"data disimpan dan diakses dengan cara apa\".",
              "Pilihan struktur data menentukan operasi mana yang murah (misalnya akses acak) dan mana yang mahal (misalnya menyisip di tengah)."
            ]
          },
          {
            "type": "callout",
            "title": "Ukuran baik-buruk",
            "text": "Sebuah solusi dinilai dari kebenaran, waktu eksekusi (jumlah langkah), dan pemakaian memori. Ketiganya sering saling menukar: algoritma yang lebih cepat kadang memerlukan memori tambahan."
          }
        ],
        "id": "m101-s01"
      },
      {
        "title": "Klasifikasi struktur data",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Struktur data dapat dikelompokkan dengan beberapa sudut pandang. Pengelompokan ini membantu memilih struktur yang tepat sebelum menulis kode."
          },
          {
            "type": "list",
            "items": [
              "Primitif dan non-primitif: int, double, char, dan bool adalah tipe primitif; array, list, stack, queue, tree, dan map dibangun dari tipe primitif.",
              "Linear dan non-linear: pada struktur linear (array, linked list, stack, queue) elemen tersusun berurutan, sedangkan pada non-linear (tree, graph) satu elemen dapat terhubung ke banyak elemen.",
              "Statis dan dinamis: array biasa berukuran tetap sejak dideklarasikan, sedangkan vector dan linked list dapat tumbuh atau menyusut saat program berjalan.",
              "Homogen dan heterogen: array menyimpan tipe yang sama, sedangkan struct atau class dapat menggabungkan tipe berbeda dalam satu rekaman, misalnya NIM, nama, dan IPK mahasiswa."
            ]
          },
          {
            "type": "callout",
            "title": "Peta mata kuliah",
            "text": "Pertemuan berikutnya membahas array (pertemuan 2), pencarian dan pengurutan (pertemuan 4 sampai 8), tipe data abstrak (pertemuan 10), lalu List, Stack, Queue, dan Map."
          }
        ],
        "id": "m101-s02"
      },
      {
        "title": "Tipe data abstrak (ADT)",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Tipe data abstrak mendefinisikan sekumpulan nilai beserta operasi yang boleh dilakukan padanya, tanpa menentukan bagaimana nilai itu disimpan. Stack, misalnya, didefinisikan oleh operasi push, pop, dan peek yang berprinsip last in first out. Stack boleh diimplementasikan dengan array atau linked list tanpa mengubah cara pemakainya menulis program. Pemisahan antara apa yang dilakukan (antarmuka) dan bagaimana melakukannya (implementasi) membuat program mudah diubah dan diuji. Topik ini diperdalam pada pertemuan 10."
          }
        ],
        "id": "m101-s03"
      },
      {
        "title": "Mengapa pilihan struktur data penting: contoh pencarian",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Bayangkan mencari satu NIM di antara satu juta data. Jika data tidak terurut, satu-satunya cara adalah memeriksa dari awal sampai ketemu, yaitu paling banyak satu juta langkah. Jika data sudah terurut dalam array, pencarian biner cukup membelah rentang menjadi dua pada tiap langkah, sehingga hanya sekitar 20 langkah (karena 2 pangkat 20 kira-kira satu juta). Selisih satu juta berbanding dua puluh inilah alasan mempelajari struktur data. Program di bawah menghitung jumlah langkah kedua pendekatan."
          },
          {
            "type": "snippet",
            "language": "cpp",
            "code": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    const int n = 1000000;\n    vector<int> data(n);\n    for (int i = 0; i < n; i++) data[i] = i * 2;   // data terurut naik\n    int target = 1999998;                           // elemen terakhir\n\n    int langkahLinear = 0;\n    for (int i = 0; i < n; i++) {\n        langkahLinear++;\n        if (data[i] == target) break;\n    }\n\n    int langkahBiner = 0, low = 0, high = n - 1;\n    while (low <= high) {\n        langkahBiner++;\n        int mid = low + (high - low) / 2;\n        if (data[mid] == target) break;\n        if (data[mid] < target) low = mid + 1; else high = mid - 1;\n    }\n    cout << \"Linear: \" << langkahLinear << \" langkah\\n\";\n    cout << \"Biner : \" << langkahBiner << \" langkah\\n\";\n    return 0;\n}",
            "caption": "Membandingkan jumlah langkah pencarian linear dan biner (hitungan sederhana).",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          }
        ],
        "id": "m101-s04"
      },
      {
        "title": "Notasi Big-O untuk membandingkan algoritma",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Big-O menyatakan bagaimana jumlah langkah tumbuh ketika ukuran data n membesar, dengan mengabaikan konstanta dan suku yang kecil. Kita tidak menghitung detik, karena detik bergantung pada komputer, melainkan laju pertumbuhannya. Memahami urutan pertumbuhan ini adalah modal untuk membaca pertemuan pencarian dan pengurutan."
          },
          {
            "type": "list",
            "items": [
              "O(1) konstan: akses elemen array lewat indeks.",
              "O(log n) logaritmik: pencarian biner pada data terurut.",
              "O(n) linear: menelusuri semua elemen, misalnya pencarian sekuensial atau menghitung total.",
              "O(n log n): pengurutan efisien seperti merge sort dan quick sort rata-rata.",
              "O(n^2) kuadratik: dua perulangan bersarang, misalnya bubble sort. Untuk n = 100.000 sudah sekitar sepuluh miliar langkah."
            ]
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Program = Algoritma + Struktur Data;  O(1) < O(log n) < O(n) < O(n log n) < O(n^2)"
          }
        ],
        "id": "m101-s05"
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
                "question": "Mana pernyataan yang paling tepat tentang hubungan algoritma dan struktur data?",
                "options": [
                  "Struktur data adalah bahasa pemrograman untuk menulis algoritma",
                  "Keduanya saling bergantung: struktur data menentukan operasi mana yang murah bagi algoritma",
                  "Struktur data hanya penting untuk basis data, bukan program biasa",
                  "Algoritma yang benar selalu cepat, apa pun struktur datanya"
                ],
                "answer": 1,
                "explanation": "Algoritma bekerja pada data. Struktur yang dipilih menentukan biaya tiap operasi, sehingga keduanya harus dirancang bersama."
              },
              {
                "question": "Array berukuran tetap, sedangkan linked list dapat bertambah saat program berjalan. Perbedaan ini termasuk pengelompokan...",
                "options": [
                  "linear dan non-linear",
                  "homogen dan heterogen",
                  "statis dan dinamis",
                  "primitif dan non-primitif"
                ],
                "answer": 2,
                "explanation": "Ukuran yang tetap sejak deklarasi disebut statis, ukuran yang dapat berubah saat eksekusi disebut dinamis."
              },
              {
                "question": "Pencarian biner pada satu juta elemen terurut memerlukan sekitar berapa langkah paling banyak?",
                "options": [
                  "sekitar 1.000 langkah",
                  "sekitar 500.000 langkah",
                  "satu juta langkah",
                  "sekitar 20 langkah"
                ],
                "answer": 3,
                "explanation": "Setiap langkah membuang separuh rentang, sehingga banyak langkah kira-kira log2(1.000.000), yaitu sekitar 20."
              }
            ]
          }
        ],
        "id": "m101-s06"
      }
    ]
  },
  {
    "id": 102,
    "courseId": "ADS",
    "group": "Algoritma dan Struktur Data",
    "title": "Variabel dan Array",
    "description": "Buat program C++ yang menyimpan kumpulan data bertipe sama dalam array satu dan dua dimensi, menelusurinya dengan perulangan, dan menghindari kesalahan batas indeks.",
    "steps": [
      {
        "title": "Variabel dan tipe data dasar",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Variabel adalah nama untuk sebuah lokasi memori yang menyimpan satu nilai. Di C++, tipe harus dinyatakan saat deklarasi, dan tipe itu menentukan ukuran memori serta operasi yang valid. Variabel lokal yang tidak diinisialisasi berisi nilai sampah, sehingga biasakan memberi nilai awal saat mendeklarasikan."
          },
          {
            "type": "list",
            "items": [
              "int untuk bilangan bulat (umumnya 4 byte), double untuk bilangan desimal presisi ganda, char untuk satu karakter, bool untuk benar atau salah.",
              "string (dari header string) menyimpan teks dan dapat tumbuh sesuai isinya.",
              "const menandai nilai yang tidak boleh diubah, misalnya const int MAKS = 100."
            ]
          }
        ],
        "id": "m102-s01"
      },
      {
        "title": "Array satu dimensi",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Array menyimpan sejumlah elemen bertipe sama di lokasi memori yang berurutan. Elemen diakses dengan indeks yang dimulai dari 0, sehingga array berukuran n memiliki indeks valid 0 sampai n-1. Karena elemen berurutan dan berukuran sama, alamat elemen ke-i dapat dihitung langsung (alamat dasar ditambah i kali ukuran tipe), itulah sebabnya akses lewat indeks berlangsung O(1)."
          },
          {
            "type": "snippet",
            "language": "cpp",
            "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    const int N = 5;\n    int nilai[N] = {80, 65, 90, 72, 85};\n\n    int total = 0;\n    for (int i = 0; i < N; i++) {\n        cout << \"nilai[\" << i << \"] = \" << nilai[i] << endl;\n        total += nilai[i];\n    }\n    cout << \"Rata-rata: \" << (double) total / N << endl;\n    return 0;\n}",
            "caption": "Mengisi, menampilkan, dan menjumlahkan array nilai.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          }
        ],
        "id": "m102-s02"
      },
      {
        "title": "Pola penelusuran: total, maksimum, dan penghitungan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Sebagian besar soal array berpola sama: telusuri semua elemen satu kali sambil memperbarui sebuah penampung. Untuk total, penampungnya dimulai dari 0. Untuk maksimum, mulai dari elemen pertama (bukan dari 0, karena data bisa bernilai negatif) lalu bandingkan dengan elemen berikutnya. Untuk menghitung banyak elemen yang memenuhi syarat, naikkan penghitung setiap kali syarat terpenuhi."
          },
          {
            "type": "snippet",
            "language": "cpp",
            "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int nilai[] = {80, 65, 90, 72, 85};\n    int n = sizeof(nilai) / sizeof(nilai[0]);\n\n    int maks = nilai[0], idxMaks = 0, lulus = 0;\n    for (int i = 0; i < n; i++) {\n        if (nilai[i] > maks) { maks = nilai[i]; idxMaks = i; }\n        if (nilai[i] >= 70) lulus++;\n    }\n    cout << \"Maks \" << maks << \" di indeks \" << idxMaks << \", lulus \" << lulus << endl;\n    return 0;\n}",
            "caption": "Mencari nilai maksimum beserta indeksnya dan menghitung yang lulus.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          },
          {
            "type": "callout",
            "title": "sizeof",
            "text": "sizeof(nilai) / sizeof(nilai[0]) hanya benar di blok tempat array dideklarasikan. Setelah array dikirim ke fungsi, ia menjadi pointer dan ukurannya harus dikirim sebagai parameter terpisah."
          }
        ],
        "id": "m102-s03"
      },
      {
        "title": "Array dua dimensi (matriks)",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Array dua dimensi dipakai untuk data berbentuk tabel, misalnya nilai beberapa mahasiswa pada beberapa mata kuliah. Deklarasinya int m[baris][kolom], dan elemennya diakses dengan dua indeks. Di memori, C++ menyimpan baris demi baris (row-major), sehingga menelusuri dengan perulangan luar untuk baris dan perulangan dalam untuk kolom lebih ramah cache daripada sebaliknya."
          },
          {
            "type": "snippet",
            "language": "cpp",
            "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int nilai[3][4] = {\n        {80, 70, 90, 85},\n        {60, 75, 65, 70},\n        {95, 90, 88, 92}\n    };\n    for (int i = 0; i < 3; i++) {\n        int jumlah = 0;\n        for (int j = 0; j < 4; j++) jumlah += nilai[i][j];\n        cout << \"Mahasiswa \" << i + 1 << \": \" << jumlah << endl;\n    }\n    return 0;\n}",
            "caption": "Menjumlahkan tiap baris pada matriks nilai 3 mahasiswa x 4 tugas.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          }
        ],
        "id": "m102-s04"
      },
      {
        "title": "Kesalahan umum dan alternatifnya",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Kesalahan paling sering adalah mengakses indeks di luar batas, misalnya nilai[5] pada array berukuran 5. C++ tidak menghentikan program dengan pesan jelas; perilakunya tidak terdefinisi, sehingga bisa tampak berjalan namun merusak data lain. Kesalahan lain adalah lupa menginisialisasi, memakai kondisi i <= n alih-alih i < n pada perulangan, dan mengira ukuran array bisa diubah setelah dideklarasikan."
          },
          {
            "type": "list",
            "items": [
              "Gunakan i < n untuk batas atas perulangan.",
              "Bila jumlah data tidak diketahui sebelum program berjalan, gunakan std::vector yang ukurannya dapat berubah dan menyediakan at(i) dengan pemeriksaan batas.",
              "Inisialisasi array dengan = {0} agar semua elemen bernilai nol."
            ]
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "int a[n]; indeks valid 0 .. n-1;  alamat a[i] = alamat dasar + i * ukuran tipe  (akses O(1))"
          }
        ],
        "id": "m102-s05"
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
                "question": "Array int nilai[5] dideklarasikan. Indeks mana yang valid?",
                "options": [
                  "1 sampai 4",
                  "0 sampai 4",
                  "1 sampai 5",
                  "0 sampai 5"
                ],
                "answer": 1,
                "explanation": "Indeks array C++ dimulai dari 0, sehingga array berukuran 5 memiliki indeks 0, 1, 2, 3, dan 4."
              },
              {
                "question": "Mengapa mencari nilai maksimum sebaiknya dimulai dengan maks = nilai[0] dan bukan maks = 0?",
                "options": [
                  "Karena maks = 0 menyebabkan galat kompilasi",
                  "Karena array tidak boleh bernilai 0",
                  "Karena semua elemen mungkin bernilai negatif sehingga 0 akan salah dianggap maksimum",
                  "Karena nilai[0] selalu yang terbesar"
                ],
                "answer": 2,
                "explanation": "Jika seluruh data negatif, penampung yang dimulai dari 0 tidak pernah tergantikan sehingga hasilnya keliru."
              },
              {
                "question": "Apa yang terjadi bila program menulis ke nilai[5] pada array berukuran 5 di C++?",
                "options": [
                  "Array otomatis membesar menjadi 6 elemen",
                  "Kompilator selalu menolak kode itu",
                  "Nilai ditulis ke indeks 0",
                  "Perilaku tidak terdefinisi: dapat merusak data lain tanpa pesan galat yang jelas"
                ],
                "answer": 3,
                "explanation": "C++ tidak memeriksa batas array biasa. Penulisan di luar batas menimpa memori lain dan hasilnya tidak dapat diprediksi."
              }
            ]
          }
        ],
        "id": "m102-s06"
      }
    ]
  },
  {
    "id": 104,
    "courseId": "ADS",
    "group": "Algoritma dan Struktur Data",
    "title": "Program Pencarian Data",
    "description": "Susun dan implementasikan algoritma pencarian sekuensial dan biner, tentukan kapan masing-masing dipakai, dan analisis kompleksitasnya.",
    "steps": [
      {
        "title": "Masalah pencarian",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pencarian (searching) adalah proses menemukan elemen yang memenuhi kunci tertentu di dalam kumpulan data. Hasilnya biasanya berupa indeks tempat elemen ditemukan, atau nilai khusus seperti -1 bila tidak ada. Sebelum memilih algoritma, tanyakan dua hal: apakah data sudah terurut, dan seberapa sering pencarian dilakukan dibanding perubahan data."
          }
        ],
        "id": "m104-s01"
      },
      {
        "title": "Pencarian sekuensial (linear search)",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Periksa elemen satu per satu dari indeks 0 sampai ketemu atau data habis. Algoritma ini tidak memerlukan data terurut, sederhana, dan benar untuk struktur apa pun yang bisa ditelusuri. Kasus terbaik adalah elemen di posisi pertama (1 langkah), kasus terburuk elemen di posisi terakhir atau tidak ada (n langkah), sehingga kompleksitasnya O(n)."
          },
          {
            "type": "snippet",
            "language": "cpp",
            "code": "#include <iostream>\nusing namespace std;\n\nint cariSekuensial(const int a[], int n, int kunci) {\n    for (int i = 0; i < n; i++)\n        if (a[i] == kunci) return i;\n    return -1;\n}\n\nint main() {\n    int data[] = {42, 17, 8, 93, 25, 61};\n    int n = sizeof(data) / sizeof(data[0]);\n    int idx = cariSekuensial(data, n, 93);\n    if (idx != -1) cout << \"Ditemukan di indeks \" << idx << endl;\n    else cout << \"Tidak ditemukan\" << endl;\n    return 0;\n}",
            "caption": "Pencarian sekuensial mengembalikan indeks atau -1.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          },
          {
            "type": "callout",
            "title": "Varian",
            "text": "Untuk mencari semua kemunculan, jangan berhenti pada kecocokan pertama: simpan setiap indeks yang cocok lalu teruskan sampai akhir array."
          }
        ],
        "id": "m104-s02"
      },
      {
        "title": "Pencarian biner (binary search)",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pencarian biner mensyaratkan data sudah terurut. Bandingkan kunci dengan elemen tengah. Jika sama, selesai. Jika kunci lebih kecil, lanjutkan di separuh kiri; jika lebih besar, di separuh kanan. Rentang pencarian setengahnya pada tiap langkah, sehingga kompleksitasnya O(log n). Untuk 1.000 elemen cukup sekitar 10 langkah, untuk satu juta elemen sekitar 20 langkah."
          },
          {
            "type": "snippet",
            "language": "cpp",
            "code": "#include <iostream>\nusing namespace std;\n\nint cariBiner(const int a[], int n, int kunci) {\n    int low = 0, high = n - 1;\n    while (low <= high) {\n        int mid = low + (high - low) / 2;     // aman dari overflow\n        if (a[mid] == kunci) return mid;\n        if (a[mid] < kunci) low = mid + 1;\n        else high = mid - 1;\n    }\n    return -1;\n}\n\nint main() {\n    int data[] = {8, 17, 25, 42, 61, 93};\n    cout << cariBiner(data, 6, 61) << endl;   // 4\n    cout << cariBiner(data, 6, 50) << endl;   // -1\n    return 0;\n}",
            "caption": "Pencarian biner iteratif pada array terurut naik.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          },
          {
            "type": "callout",
            "title": "Jebakan",
            "text": "Menulis mid = (low + high) / 2 dapat meluap (overflow) pada array yang sangat besar. Bentuk low + (high - low) / 2 selalu aman. Kesalahan lain yang sering terjadi adalah memakai while (low < high) atau mengubah batas menjadi mid alih-alih mid + 1 atau mid - 1, yang bisa membuat perulangan tidak berhenti."
          }
        ],
        "id": "m104-s03"
      },
      {
        "title": "Menelusuri pencarian biner langkah demi langkah",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Misalkan data {8, 17, 25, 42, 61, 93} dan kunci 61. Langkah 1: low = 0, high = 5, mid = 2, elemen 25 lebih kecil dari 61 sehingga low menjadi 3. Langkah 2: low = 3, high = 5, mid = 4, elemen 61 sama dengan kunci, ditemukan di indeks 4. Hanya dua perbandingan, dibanding lima pada pencarian sekuensial. Untuk kunci 50: setelah mid = 2 low menjadi 3, mid = 4 (61 lebih besar) high menjadi 3, mid = 3 (42 lebih kecil) low menjadi 4, dan low > high sehingga hasilnya tidak ditemukan."
          }
        ],
        "id": "m104-s04"
      },
      {
        "title": "Memilih metode pencarian",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pencarian biner lebih cepat, tetapi hanya untuk data terurut, dan mengurutkan data memerlukan biaya O(n log n). Maka aturan praktisnya mengikuti pola penggunaan."
          },
          {
            "type": "list",
            "items": [
              "Data kecil atau hanya dicari sekali: pencarian sekuensial lebih sederhana dan cukup cepat.",
              "Data tidak terurut dan sering berubah: sekuensial, atau pertimbangkan struktur lain seperti hash map.",
              "Data besar, jarang berubah, sering dicari: urutkan sekali lalu pakai pencarian biner berulang kali.",
              "Pencarian biner pada linked list tidak efektif karena menjangkau elemen tengah memerlukan penelusuran O(n)."
            ]
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Sekuensial: O(n);  Biner: O(log n) dengan syarat data terurut;  mid = low + (high - low) / 2"
          }
        ],
        "id": "m104-s05"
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
                "question": "Syarat utama agar pencarian biner dapat dipakai adalah...",
                "options": [
                  "data bertipe string",
                  "data sudah terurut",
                  "data berukuran genap",
                  "data tidak memiliki duplikat"
                ],
                "answer": 1,
                "explanation": "Pencarian biner membuang separuh rentang berdasarkan perbandingan dengan elemen tengah, sehingga hanya benar bila data terurut."
              },
              {
                "question": "Array terurut berisi 1.000 elemen. Berapa kira-kira perbandingan paling banyak pada pencarian biner?",
                "options": [
                  "sekitar 100",
                  "1.000",
                  "sekitar 10",
                  "sekitar 500"
                ],
                "answer": 2,
                "explanation": "log2(1.000) kira-kira 10, karena tiap langkah membagi rentang menjadi dua."
              },
              {
                "question": "Pada data {8, 17, 25, 42, 61, 93} kunci 93 dicari dengan pencarian sekuensial. Berapa perbandingan yang dilakukan?",
                "options": [
                  "1",
                  "3",
                  "5",
                  "6"
                ],
                "answer": 3,
                "explanation": "Kunci berada di posisi terakhir sehingga seluruh enam elemen diperiksa, ini kasus terburuk O(n)."
              }
            ]
          }
        ],
        "id": "m104-s06"
      }
    ]
  },
  {
    "id": 105,
    "courseId": "ADS",
    "group": "Algoritma dan Struktur Data",
    "title": "Pengurutan Data dalam Array dengan Basic Sorting Algorithm",
    "description": "Implementasikan bubble sort, selection sort, dan insertion sort, telusuri tiap langkahnya pada contoh kecil, dan bandingkan kompleksitas serta sifatnya.",
    "steps": [
      {
        "title": "Konsep pengurutan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pengurutan menyusun elemen berdasarkan kunci tertentu, naik (ascending) atau turun (descending). Dua sifat penting dipakai untuk membandingkan algoritma. Pertama, stabil: elemen berkunci sama tetap berada pada urutan relatif semula, penting saat mengurutkan rekaman berdasarkan satu kolom lalu kolom lain. Kedua, in-place: pengurutan dilakukan di array yang sama tanpa memori tambahan sebanding n. Tiga algoritma dasar di pertemuan ini sama-sama in-place dan berkompleksitas O(n^2) pada kasus umum, sehingga cocok untuk data kecil dan untuk belajar."
          }
        ],
        "id": "m105-s01"
      },
      {
        "title": "Bubble sort",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Bubble sort berulang kali membandingkan dua elemen bersebelahan dan menukarnya bila urutannya salah. Setelah satu putaran, elemen terbesar \"menggelembung\" ke posisi akhir. Putaran diulang pada bagian yang tersisa. Untuk {5, 1, 4, 2}: putaran 1 menghasilkan {1, 4, 2, 5}, putaran 2 menghasilkan {1, 2, 4, 5}, putaran 3 tidak ada pertukaran sehingga selesai. Penanda swapped membuat algoritma berhenti lebih awal pada data yang sudah terurut (kasus terbaik O(n))."
          },
          {
            "type": "snippet",
            "language": "cpp",
            "code": "#include <iostream>\n#include <utility>\nusing namespace std;\n\nvoid bubbleSort(int a[], int n) {\n    for (int i = 0; i < n - 1; i++) {\n        bool swapped = false;\n        for (int j = 0; j < n - 1 - i; j++) {\n            if (a[j] > a[j + 1]) {\n                swap(a[j], a[j + 1]);\n                swapped = true;\n            }\n        }\n        if (!swapped) break;\n    }\n}\n\nint main() {\n    int a[] = {5, 1, 4, 2};\n    bubbleSort(a, 4);\n    for (int x : a) cout << x << \" \";\n    cout << endl;\n    return 0;\n}",
            "caption": "Bubble sort dengan penanda pertukaran.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          }
        ],
        "id": "m105-s02"
      },
      {
        "title": "Selection sort",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Selection sort membagi array menjadi bagian terurut di kiri dan bagian belum terurut di kanan. Pada tiap putaran, ia mencari elemen terkecil di bagian belum terurut lalu menukarnya ke posisi pertama bagian itu. Jumlah perbandingan selalu sekitar n^2/2 apa pun kondisi datanya, tetapi jumlah pertukaran paling banyak n-1. Karena itu ia berguna ketika operasi menukar sangat mahal. Kelemahannya, ia tidak stabil karena pertukaran jarak jauh dapat melewati elemen berkunci sama."
          },
          {
            "type": "snippet",
            "language": "cpp",
            "code": "#include <iostream>\n#include <utility>\nusing namespace std;\n\nvoid selectionSort(int a[], int n) {\n    for (int i = 0; i < n - 1; i++) {\n        int minIdx = i;\n        for (int j = i + 1; j < n; j++)\n            if (a[j] < a[minIdx]) minIdx = j;\n        if (minIdx != i) swap(a[i], a[minIdx]);\n    }\n}\n\nint main() {\n    int a[] = {29, 10, 14, 37, 13};\n    selectionSort(a, 5);\n    for (int x : a) cout << x << \" \";\n    cout << endl;\n    return 0;\n}",
            "caption": "Selection sort.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          }
        ],
        "id": "m105-s03"
      },
      {
        "title": "Insertion sort",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Insertion sort bekerja seperti menyusun kartu di tangan. Elemen pertama dianggap sudah terurut. Untuk tiap elemen berikutnya (disebut key), geser elemen yang lebih besar di bagian terurut satu langkah ke kanan, lalu sisipkan key pada celah yang terbentuk. Algoritma ini stabil, in-place, dan sangat cepat pada data yang hampir terurut (mendekati O(n)), sehingga dipakai sebagai tahap akhir pada beberapa pengurutan hibrida di pustaka standar."
          },
          {
            "type": "snippet",
            "language": "cpp",
            "code": "#include <iostream>\nusing namespace std;\n\nvoid insertionSort(int a[], int n) {\n    for (int i = 1; i < n; i++) {\n        int key = a[i];\n        int j = i - 1;\n        while (j >= 0 && a[j] > key) {\n            a[j + 1] = a[j];\n            j--;\n        }\n        a[j + 1] = key;\n    }\n}\n\nint main() {\n    int a[] = {12, 11, 13, 5, 6};\n    insertionSort(a, 5);\n    for (int x : a) cout << x << \" \";\n    cout << endl;\n    return 0;\n}",
            "caption": "Insertion sort dengan penggeseran.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          }
        ],
        "id": "m105-s04"
      },
      {
        "title": "Perbandingan dan cara memilih",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Ketiga algoritma berprinsip sederhana dan mudah dibuktikan benar, namun kuadratik. Untuk ribuan data masih nyaman, untuk ratusan ribu data sudah terlalu lambat sehingga perlu algoritma lanjutan pada pertemuan berikutnya."
          },
          {
            "type": "list",
            "items": [
              "Bubble sort: terbaik O(n) (dengan penanda), terburuk O(n^2), stabil, banyak pertukaran.",
              "Selection sort: selalu O(n^2) perbandingan, pertukaran paling sedikit (maksimum n-1), tidak stabil.",
              "Insertion sort: terbaik O(n), terburuk O(n^2), stabil, unggul pada data hampir terurut atau berukuran kecil.",
              "Ketiganya in-place dengan memori tambahan O(1)."
            ]
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Bubble / Selection / Insertion: O(n^2) kasus umum;  Bubble dan Insertion terbaik O(n);  Selection pertukaran <= n-1"
          }
        ],
        "id": "m105-s05"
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
                "question": "Algoritma pengurutan dasar mana yang paling cepat pada data yang hampir terurut?",
                "options": [
                  "Ketiganya sama persis",
                  "Insertion sort",
                  "Selection sort",
                  "Bubble sort tanpa penanda pertukaran"
                ],
                "answer": 1,
                "explanation": "Insertion sort hanya menggeser sedikit elemen bila data hampir terurut sehingga mendekati O(n). Selection sort tetap O(n^2) perbandingan."
              },
              {
                "question": "Setelah putaran pertama bubble sort pada {5, 1, 4, 2} (naik), isi array menjadi...",
                "options": [
                  "{1, 5, 4, 2}",
                  "{2, 1, 4, 5}",
                  "{1, 4, 2, 5}",
                  "{1, 2, 4, 5}"
                ],
                "answer": 2,
                "explanation": "5 ditukar maju melewati 1, 4, dan 2 sehingga berhenti di posisi akhir; elemen lain bergeser satu langkah ke kiri."
              },
              {
                "question": "Apa arti algoritma pengurutan \"stabil\"?",
                "options": [
                  "Algoritma tidak pernah menghasilkan galat",
                  "Waktu eksekusinya selalu sama untuk semua data",
                  "Algoritma tidak memakai memori tambahan",
                  "Elemen berkunci sama mempertahankan urutan relatif semula"
                ],
                "answer": 3,
                "explanation": "Stabilitas menyangkut urutan elemen berkunci sama. Sifat tidak memakai memori tambahan disebut in-place."
              }
            ]
          }
        ],
        "id": "m105-s06"
      }
    ]
  },
  {
    "id": 107,
    "courseId": "ADS",
    "group": "Algoritma dan Struktur Data",
    "title": "Pengurutan Data dalam Array dengan Advanced Sorting",
    "description": "Terapkan algoritma pengurutan lanjutan merge sort dan quick sort, jelaskan strategi divide and conquer, dan tentukan algoritma yang tepat menurut ukuran dan sifat data.",
    "steps": [
      {
        "title": "Mengapa perlu algoritma O(n log n)",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Algoritma kuadratik menjadi tidak praktis pada data besar. Untuk n = 1.000.000, n kuadrat adalah sekitar satu triliun langkah, sedangkan n log n hanya sekitar dua puluh juta. Algoritma pengurutan lanjutan mencapai O(n log n) dengan strategi divide and conquer: pecah masalah menjadi bagian lebih kecil, selesaikan tiap bagian (biasanya secara rekursif), lalu gabungkan hasilnya."
          }
        ],
        "id": "m107-s01"
      },
      {
        "title": "Merge sort",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Merge sort membelah array menjadi dua bagian di tengah, mengurutkan masing-masing secara rekursif, lalu menggabungkan dua bagian terurut menjadi satu dengan membandingkan elemen terdepan keduanya. Pembelahan menghasilkan sekitar log n tingkat, dan tiap tingkat melakukan penggabungan total n langkah, sehingga kompleksitasnya O(n log n) pada semua kasus. Merge sort stabil, tetapi memerlukan memori tambahan O(n) untuk array sementara."
          },
          {
            "type": "snippet",
            "language": "cpp",
            "code": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nvoid gabung(vector<int>& a, int kiri, int tengah, int kanan) {\n    vector<int> temp;\n    int i = kiri, j = tengah + 1;\n    while (i <= tengah && j <= kanan)\n        temp.push_back(a[i] <= a[j] ? a[i++] : a[j++]);   // <= menjaga stabilitas\n    while (i <= tengah) temp.push_back(a[i++]);\n    while (j <= kanan) temp.push_back(a[j++]);\n    for (int k = 0; k < (int) temp.size(); k++) a[kiri + k] = temp[k];\n}\n\nvoid mergeSort(vector<int>& a, int kiri, int kanan) {\n    if (kiri >= kanan) return;\n    int tengah = kiri + (kanan - kiri) / 2;\n    mergeSort(a, kiri, tengah);\n    mergeSort(a, tengah + 1, kanan);\n    gabung(a, kiri, tengah, kanan);\n}\n\nint main() {\n    vector<int> a = {38, 27, 43, 3, 9, 82, 10};\n    mergeSort(a, 0, (int) a.size() - 1);\n    for (int x : a) cout << x << \" \";\n    cout << endl;\n    return 0;\n}",
            "caption": "Merge sort rekursif dengan array sementara.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          }
        ],
        "id": "m107-s02"
      },
      {
        "title": "Quick sort",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Quick sort memilih satu elemen sebagai pivot, lalu menyusun ulang array (partisi) sehingga semua elemen yang lebih kecil dari pivot berada di kirinya dan yang lebih besar di kanannya. Pivot kemudian berada di posisi akhirnya, dan dua bagian diurutkan secara rekursif. Rata-rata O(n log n) dengan konstanta kecil dan in-place, sehingga sering paling cepat dalam praktik. Namun bila pivot selalu elemen terkecil atau terbesar (misalnya memilih elemen pertama pada data yang sudah terurut), rekursi menjadi tidak seimbang dan jatuh ke O(n^2)."
          },
          {
            "type": "snippet",
            "language": "cpp",
            "code": "#include <iostream>\n#include <utility>\nusing namespace std;\n\nint partisi(int a[], int low, int high) {\n    int pivot = a[high];\n    int i = low - 1;\n    for (int j = low; j < high; j++) {\n        if (a[j] < pivot) {\n            i++;\n            swap(a[i], a[j]);\n        }\n    }\n    swap(a[i + 1], a[high]);\n    return i + 1;\n}\n\nvoid quickSort(int a[], int low, int high) {\n    if (low < high) {\n        int p = partisi(a, low, high);\n        quickSort(a, low, p - 1);\n        quickSort(a, p + 1, high);\n    }\n}\n\nint main() {\n    int a[] = {10, 7, 8, 9, 1, 5};\n    quickSort(a, 0, 5);\n    for (int x : a) cout << x << \" \";\n    cout << endl;\n    return 0;\n}",
            "caption": "Quick sort dengan partisi Lomuto dan pivot elemen terakhir.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          },
          {
            "type": "callout",
            "title": "Mengurangi kasus terburuk",
            "text": "Pilih pivot secara acak atau gunakan median dari tiga elemen (awal, tengah, akhir). Cara ini membuat kasus O(n^2) sangat jarang terjadi pada data nyata."
          }
        ],
        "id": "m107-s03"
      },
      {
        "title": "Heap sort dan shell sort secara ringkas",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Dua algoritma lain sering disebut bersama. Heap sort membangun struktur heap lalu mengambil elemen terbesar berulang kali; ia O(n log n) pada semua kasus dan in-place, tetapi tidak stabil dan kurang ramah cache. Shell sort adalah perbaikan insertion sort yang membandingkan elemen berjarak (gap) lalu mengecilkan gap sampai 1; kompleksitasnya bergantung pada urutan gap, dan praktis untuk data menengah tanpa rekursi."
          }
        ],
        "id": "m107-s04"
      },
      {
        "title": "Memilih algoritma",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Tidak ada algoritma terbaik untuk semua situasi. Pertimbangkan ukuran data, kondisi awal, kebutuhan stabilitas, dan batas memori."
          },
          {
            "type": "list",
            "items": [
              "Data kecil (puluhan elemen) atau hampir terurut: insertion sort sudah cukup.",
              "Butuh kepastian O(n log n) dan stabilitas, memori tambahan diperbolehkan: merge sort.",
              "Butuh kecepatan rata-rata dan memori terbatas: quick sort dengan pivot acak.",
              "Butuh jaminan O(n log n) tanpa memori tambahan: heap sort.",
              "Pustaka standar C++ memakai kombinasi (introsort), yang dibahas pada pertemuan 8."
            ]
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Merge sort: T(n) = 2T(n/2) + O(n) = O(n log n);  Quick sort: rata-rata O(n log n), terburuk O(n^2)"
          }
        ],
        "id": "m107-s05"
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
                "question": "Apa kelemahan utama merge sort dibanding quick sort?",
                "options": [
                  "Tidak dapat dipakai untuk bilangan bulat",
                  "Memerlukan memori tambahan sebanding n",
                  "Kompleksitas terburuknya O(n^2)",
                  "Tidak stabil"
                ],
                "answer": 1,
                "explanation": "Merge sort selalu O(n log n) dan stabil, namun penggabungan memakai array sementara berukuran O(n)."
              },
              {
                "question": "Kondisi apa yang membuat quick sort jatuh ke O(n^2)?",
                "options": [
                  "Array berisi bilangan negatif",
                  "Rekursi berhenti di dua elemen",
                  "Pivot selalu elemen terkecil atau terbesar sehingga partisi sangat tidak seimbang",
                  "Array berukuran genap"
                ],
                "answer": 2,
                "explanation": "Bila partisi selalu memisahkan satu elemen dari sisanya, kedalaman rekursi menjadi n dan total langkah kuadratik."
              },
              {
                "question": "Strategi divide and conquer pada merge sort terdiri dari...",
                "options": [
                  "mencari elemen terkecil berulang kali",
                  "menukar elemen bersebelahan sampai terurut",
                  "menyisipkan elemen ke bagian terurut",
                  "membelah, mengurutkan tiap bagian secara rekursif, lalu menggabungkan hasilnya"
                ],
                "answer": 3,
                "explanation": "Membelah, menyelesaikan bagian, dan menggabungkan adalah tiga tahap divide and conquer. Pilihan lain menjelaskan selection, bubble, dan insertion sort."
              }
            ]
          }
        ],
        "id": "m107-s06"
      }
    ]
  },
  {
    "id": 108,
    "courseId": "ADS",
    "group": "Algoritma dan Struktur Data",
    "title": "Pengurutan dengan Library C++",
    "description": "Gunakan std::sort dan std::stable_sort dari header algorithm, tulis comparator untuk urutan kustom, dan kombinasikan dengan pencarian biner pustaka standar.",
    "steps": [
      {
        "title": "Mengapa memakai pustaka standar",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Menulis algoritma pengurutan sendiri bagus untuk belajar, tetapi untuk aplikasi nyata pustaka standar hampir selalu lebih baik: sudah teruji, dioptimalkan, dan menghindari bug halus pada batas indeks. Fungsi std::sort di header algorithm umumnya diimplementasikan sebagai introsort, yaitu quick sort yang beralih ke heap sort bila rekursi terlalu dalam dan ke insertion sort untuk bagian kecil, sehingga terjamin O(n log n)."
          }
        ],
        "id": "m108-s01"
      },
      {
        "title": "std::sort pada array dan vector",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "std::sort menerima dua iterator: awal dan satu posisi setelah akhir. Untuk array biasa, awalnya adalah nama array dan akhirnya nama array ditambah jumlah elemen. Untuk vector, pakai begin() dan end(). Urutan bawaan adalah naik. Untuk urutan turun, tambahkan argumen ketiga greater<int>()."
          },
          {
            "type": "snippet",
            "language": "cpp",
            "code": "#include <algorithm>\n#include <functional>\n#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int a[] = {42, 7, 19, 3, 25};\n    sort(a, a + 5);                              // naik\n    for (int x : a) cout << x << \" \";\n    cout << endl;\n\n    vector<int> v = {42, 7, 19, 3, 25};\n    sort(v.begin(), v.end(), greater<int>());    // turun\n    for (int x : v) cout << x << \" \";\n    cout << endl;\n    return 0;\n}",
            "caption": "Mengurutkan array dan vector, naik dan turun.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          }
        ],
        "id": "m108-s02"
      },
      {
        "title": "Comparator kustom dan lambda",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Untuk rekaman seperti buku, urutan tidak bisa ditentukan oleh operator < bawaan. Berikan comparator: fungsi atau lambda yang menerima dua elemen dan mengembalikan true jika elemen pertama harus berada sebelum elemen kedua. Comparator boleh membandingkan beberapa kunci sekaligus, misalnya urutkan berdasarkan tahun terbit turun, dan bila sama berdasarkan judul naik. Contoh ini relevan untuk proyek pengelolaan buku pada pertemuan 19."
          },
          {
            "type": "snippet",
            "language": "cpp",
            "code": "#include <algorithm>\n#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\nstruct Buku {\n    string judul;\n    int tahun;\n};\n\nint main() {\n    vector<Buku> daftar = {\n        {\"Struktur Data\", 2019}, {\"Algoritma\", 2021},\n        {\"Basis Data\", 2019}, {\"Jaringan\", 2021}\n    };\n    sort(daftar.begin(), daftar.end(), [](const Buku& x, const Buku& y) {\n        if (x.tahun != y.tahun) return x.tahun > y.tahun;   // tahun turun\n        return x.judul < y.judul;                           // judul naik\n    });\n    for (const Buku& b : daftar) cout << b.tahun << \" \" << b.judul << endl;\n    return 0;\n}",
            "caption": "Mengurutkan daftar buku dengan lambda dua kunci.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          },
          {
            "type": "callout",
            "title": "Aturan comparator",
            "text": "Comparator harus berupa strict weak ordering. Pakai < atau >, jangan pernah <= atau >=. Comparator yang mengembalikan true untuk dua elemen sama dapat membuat std::sort melampaui batas array dan membuat program crash."
          }
        ],
        "id": "m108-s03"
      },
      {
        "title": "std::stable_sort dan pengurutan sebagian",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "std::sort tidak menjamin urutan elemen berkunci sama. Bila urutan relatif itu harus dipertahankan, gunakan std::stable_sort (umumnya merge sort, O(n log n) dengan memori tambahan). Jika hanya perlu k elemen teratas dari data besar, std::partial_sort(awal, awal + k, akhir) lebih hemat daripada mengurutkan semuanya. Untuk memeriksa apakah data sudah terurut, tersedia std::is_sorted."
          },
          {
            "type": "list",
            "items": [
              "sort: cepat, tidak stabil, in-place.",
              "stable_sort: stabil, bisa memakai memori tambahan.",
              "partial_sort: hanya k elemen pertama yang dijamin terurut.",
              "nth_element: menempatkan elemen ke-k pada posisinya, berguna untuk median."
            ]
          }
        ],
        "id": "m108-s04"
      },
      {
        "title": "Memadukan pengurutan dan pencarian biner pustaka",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Setelah data terurut, pencarian biner tersedia sebagai binary_search (mengembalikan true atau false), lower_bound (iterator ke elemen pertama yang tidak lebih kecil dari kunci), dan upper_bound. Selisih iterator dengan begin() memberi indeks. Pola urutkan sekali lalu cari berulang kali ini sesuai dengan pembahasan pertemuan 4."
          },
          {
            "type": "snippet",
            "language": "cpp",
            "code": "#include <algorithm>\n#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> v = {42, 7, 19, 3, 25};\n    sort(v.begin(), v.end());\n    auto it = lower_bound(v.begin(), v.end(), 19);\n    if (it != v.end() && *it == 19)\n        cout << \"Ditemukan di indeks \" << (it - v.begin()) << endl;\n    else\n        cout << \"Tidak ada\" << endl;\n    return 0;\n}",
            "caption": "Mengurutkan lalu mencari dengan lower_bound.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "sort(awal, akhir, comp) = O(n log n);  comp(x, y) true berarti x sebelum y;  gunakan < atau >, bukan <= atau >="
          }
        ],
        "id": "m108-s05"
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
                "question": "Cara yang benar mengurutkan vector<int> v secara menurun dengan pustaka standar adalah...",
                "options": [
                  "sort(v.end(), v.begin());",
                  "sort(v.begin(), v.end(), greater<int>());",
                  "sort(v, greater);",
                  "v.sort(desc);"
                ],
                "answer": 1,
                "explanation": "sort menerima dua iterator dan comparator opsional. greater<int>() membuat urutan turun."
              },
              {
                "question": "Mengapa comparator dengan operator <= berbahaya pada std::sort?",
                "options": [
                  "Hanya lebih lambat sedikit",
                  "Tidak dapat dikompilasi",
                  "Melanggar strict weak ordering sehingga perilaku tidak terdefinisi dan dapat crash",
                  "Membuat urutan selalu menurun"
                ],
                "answer": 2,
                "explanation": "Untuk dua elemen sama, comparator harus mengembalikan false. <= mengembalikan true sehingga syarat strict weak ordering dilanggar."
              },
              {
                "question": "Fungsi pustaka mana yang tepat bila urutan relatif elemen berkunci sama harus dipertahankan?",
                "options": [
                  "std::sort",
                  "std::partial_sort",
                  "std::nth_element",
                  "std::stable_sort"
                ],
                "answer": 3,
                "explanation": "stable_sort menjamin kestabilan, sedangkan sort tidak."
              }
            ]
          }
        ],
        "id": "m108-s06"
      }
    ]
  },
  {
    "id": 110,
    "courseId": "ADS",
    "group": "Algoritma dan Struktur Data",
    "title": "Perancangan Aplikasi dengan Tipe Data Abstrak",
    "description": "Rancang aplikasi sederhana dengan tipe data abstrak: tentukan operasi, sembunyikan representasi internal dalam class, dan uji operasi tanpa bergantung pada implementasinya.",
    "steps": [
      {
        "title": "Tipe data abstrak: nilai dan operasi",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Tipe data abstrak (ADT) mendefinisikan himpunan nilai dan operasi yang sah, bukan cara menyimpannya. Pemakai ADT hanya memanggil operasi, sedangkan penyusun ADT bebas mengganti representasi internal selama operasi tetap berperilaku sama. Contoh: ADT DaftarMahasiswa memiliki operasi tambah, cari, hapus, dan jumlah. Di dalamnya boleh array statis, vector, atau linked list. Pemakainya tidak perlu berubah ketika representasi diganti."
          },
          {
            "type": "list",
            "items": [
              "Konstruktor: membuat ADT dalam keadaan awal yang valid.",
              "Selektor: mengambil informasi tanpa mengubah (jumlah, cari).",
              "Pengubah: mengubah isi (tambah, hapus).",
              "Predikat: pertanyaan ya atau tidak (penuh, kosong)."
            ]
          }
        ],
        "id": "m110-s01"
      },
      {
        "title": "Langkah merancang aplikasi berbasis ADT",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Rancangan dimulai dari kebutuhan, bukan dari kode. Tulis lebih dulu apa yang harus dapat dilakukan aplikasi, kelompokkan menjadi data dan operasi, tetapkan prasyarat serta hasil tiap operasi, baru kemudian pilih struktur data dan tulis implementasinya."
          },
          {
            "type": "list",
            "items": [
              "Identifikasi entitas: misalnya Buku (judul, pengarang, tahun) dan Koleksi (kumpulan Buku).",
              "Tetapkan operasi per entitas beserta masukan dan keluaran.",
              "Tentukan kasus batas: koleksi penuh, kosong, atau buku tidak ditemukan.",
              "Pilih representasi internal yang paling cocok dengan operasi yang sering dipakai.",
              "Tulis pengujian untuk tiap operasi sebelum menyambungkannya ke menu aplikasi."
            ]
          }
        ],
        "id": "m110-s02"
      },
      {
        "title": "Implementasi ADT dengan class di C++",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Class C++ cocok untuk ADT karena data dapat dibuat private (enkapsulasi) dan operasi dipublikasikan lewat fungsi anggota. Di bawah ini ADT Koleksi menyimpan buku di vector. Bagian private tidak dapat disentuh dari luar, sehingga pemakai tidak bisa merusak invarian class, misalnya dengan menambah buku tanpa judul."
          },
          {
            "type": "snippet",
            "language": "cpp",
            "code": "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\nstruct Buku {\n    string judul;\n    int tahun;\n};\n\nclass KoleksiBuku {\nprivate:\n    vector<Buku> isi;\npublic:\n    bool tambah(const string& judul, int tahun) {\n        if (judul.empty()) return false;         // menjaga invarian\n        isi.push_back({judul, tahun});\n        return true;\n    }\n    int cari(const string& judul) const {\n        for (size_t i = 0; i < isi.size(); i++)\n            if (isi[i].judul == judul) return (int) i;\n        return -1;\n    }\n    bool hapus(const string& judul) {\n        int i = cari(judul);\n        if (i < 0) return false;\n        isi.erase(isi.begin() + i);\n        return true;\n    }\n    int jumlah() const { return (int) isi.size(); }\n};\n\nint main() {\n    KoleksiBuku k;\n    k.tambah(\"Algoritma\", 2021);\n    k.tambah(\"Basis Data\", 2019);\n    cout << k.jumlah() << \" buku, Basis Data di indeks \" << k.cari(\"Basis Data\") << endl;\n    k.hapus(\"Algoritma\");\n    cout << k.jumlah() << \" buku\" << endl;\n    return 0;\n}",
            "caption": "ADT KoleksiBuku dengan operasi tambah, cari, dan hapus.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          }
        ],
        "id": "m110-s03"
      },
      {
        "title": "Mengganti representasi tanpa mengubah pemakai",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Keuntungan ADT terlihat saat kebutuhan berubah. Misalkan koleksi menjadi besar dan pencarian perlu cepat. Penyusun dapat mengganti vector menjadi vector yang selalu terurut dan memakai pencarian biner di dalam cari(), atau memakai map. Kode menu dan seluruh pemakai KoleksiBuku tidak perlu diubah karena antarmukanya sama. Ini juga menjelaskan mengapa fungsi anggota yang tidak mengubah isi ditandai const: ia menjadi bagian dari kontrak yang dapat diperiksa kompilator."
          }
        ],
        "id": "m110-s04"
      },
      {
        "title": "Menguji ADT dan menyiapkan proyek",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Uji setiap operasi pada kasus normal dan kasus batas. Untuk KoleksiBuku: tambah judul kosong harus ditolak, cari judul yang tidak ada mengembalikan -1, hapus pada koleksi kosong mengembalikan false, dan jumlah berkurang tepat satu setelah hapus yang berhasil. Rancangan ADT yang rapi pada pertemuan ini adalah dasar proyek aplikasi pengelolaan buku (fitur pengurutan, pencarian, dan dokumentasi) pada pertemuan 19 sampai 21."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "ADT = himpunan nilai + operasi;  pemakai bergantung pada operasi, bukan representasi;  data private, operasi public"
          }
        ],
        "id": "m110-s05"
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
                "question": "Apa keuntungan utama memisahkan antarmuka dan implementasi pada ADT?",
                "options": [
                  "Memori yang dipakai selalu lebih kecil",
                  "Representasi internal dapat diganti tanpa mengubah kode pemakai",
                  "Program otomatis berjalan lebih cepat",
                  "Tidak perlu menguji operasi"
                ],
                "answer": 1,
                "explanation": "Selama operasi berperilaku sama, pemakai tidak terpengaruh perubahan representasi."
              },
              {
                "question": "Dalam class KoleksiBuku, mengapa data isi dibuat private?",
                "options": [
                  "Agar kompilasi lebih cepat",
                  "Agar fungsi anggota tidak perlu mengembalikan nilai",
                  "Agar pemakai tidak dapat merusak invarian class dan hanya mengubah data lewat operasi",
                  "Karena vector tidak boleh public"
                ],
                "answer": 2,
                "explanation": "Enkapsulasi menjaga data tetap valid karena semua perubahan melewati operasi yang memeriksa aturan."
              },
              {
                "question": "Operasi cari(judul) pada KoleksiBuku dikelompokkan sebagai...",
                "options": [
                  "konstruktor",
                  "pengubah",
                  "destruktor",
                  "selektor, karena hanya membaca dan tidak mengubah isi"
                ],
                "answer": 3,
                "explanation": "Selektor mengambil informasi tanpa mengubah keadaan, itulah sebabnya cari ditandai const."
              }
            ]
          }
        ],
        "id": "m110-s06"
      }
    ]
  },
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
