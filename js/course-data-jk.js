window.JK_COURSE_DATA = [
  {
    "id": 201,
    "courseId": "JK",
    "group": "Jaringan Komputer",
    "title": "Konsep Dasar Jaringan Komputer",
    "description": "Jelaskan pengertian jaringan komputer, bedakan topologi dan jenis jaringan berdasarkan jangkauan, serta kenali protokol dan perangkat dasar jaringan.",
    "steps": [
      {
        "title": "Pengertian jaringan komputer",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Jaringan komputer adalah sistem yang menghubungkan dua atau lebih perangkat komputer agar dapat berkomunikasi dan berbagi sumber daya seperti data, perangkat lunak, dan perangkat keras (misalnya printer dan scanner). Tujuan utamanya adalah pertukaran informasi yang cepat dan pemakaian sumber daya bersama yang lebih hemat."
          }
        ],
        "id": "m201-s01"
      },
      {
        "title": "Topologi jaringan",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Topologi adalah struktur atau cara perangkat dihubungkan dalam jaringan. Topologi bus menghubungkan semua komputer pada satu jalur komunikasi utama. Topologi star menghubungkan setiap perangkat ke hub atau switch pusat, sehingga gangguan satu perangkat tidak mematikan seluruh jaringan. Topologi ring menghubungkan setiap perangkat ke perangkat di sebelahnya sehingga membentuk lingkaran."
          }
        ],
        "id": "m201-s02"
      },
      {
        "title": "Jenis jaringan menurut jangkauan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "LAN (Local Area Network) mencakup area kecil seperti kantor atau kampus. MAN (Metropolitan Area Network) mencakup wilayah kota. WAN (Wide Area Network) mencakup area yang jauh lebih luas, misalnya antarkota atau antarnegara. Semakin luas jangkauan, semakin kompleks media dan biaya pembangunannya."
          }
        ],
        "id": "m201-s03"
      },
      {
        "title": "Protokol dan perangkat jaringan",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Protokol adalah aturan yang mengatur komunikasi antarperangkat. TCP/IP menjadi protokol dasar internet, HTTP/HTTPS dipakai untuk web, dan FTP untuk transfer file. Perangkat dasarnya adalah router yang menghubungkan jaringan berbeda, switch yang menghubungkan perangkat dalam LAN, dan modem yang mengubah sinyal digital menjadi analog dan sebaliknya untuk koneksi internet."
          }
        ],
        "id": "m201-s04"
      },
      {
        "title": "Model OSI dan keamanan jaringan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Model OSI membagi komunikasi jaringan menjadi tujuh lapisan: Physical, Data Link, Network, Transport, Session, Presentation, dan Application. Keamanan jaringan melindungi jaringan dari serangan, penyusupan, dan kerusakan dengan firewall, enkripsi, dan sistem deteksi intrusi (IDS). Kedua topik ini dibahas lebih dalam pada pertemuan berikutnya."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Jangkauan: LAN < MAN < WAN | Topologi dasar: Bus, Star, Ring"
          }
        ],
        "id": "m201-s05"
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
                "question": "Mengapa topologi star dianggap lebih andal daripada topologi bus?",
                "options": [
                  "Topologi star hanya dipakai pada jaringan WAN",
                  "Kegagalan satu perangkat tidak menghentikan seluruh jaringan karena tiap perangkat terhubung ke switch atau hub pusat",
                  "Topologi star tidak memerlukan perangkat tambahan",
                  "Topologi star memakai satu kabel utama untuk semua komputer"
                ],
                "answer": 1,
                "explanation": "Pada topologi star tiap perangkat punya jalur sendiri ke titik pusat, sehingga satu kabel atau komputer yang bermasalah tidak memutus perangkat lain."
              },
              {
                "question": "Jaringan yang menghubungkan beberapa kantor cabang antarnegara paling tepat disebut?",
                "options": [
                  "WAN",
                  "Topologi bus",
                  "LAN",
                  "MAN"
                ],
                "answer": 0,
                "explanation": "WAN mencakup area yang sangat luas seperti antarkota atau antarnegara, berbeda dengan LAN yang terbatas pada satu gedung atau kampus."
              },
              {
                "question": "Apa fungsi utama modem dalam jaringan?",
                "options": [
                  "Mengubah sinyal digital menjadi sinyal analog dan sebaliknya agar perangkat dapat terhubung ke internet",
                  "Memilih jalur terbaik antarjaringan",
                  "Memblokir akses yang tidak sah",
                  "Menghubungkan perangkat dalam satu LAN berdasarkan MAC address"
                ],
                "answer": 0,
                "explanation": "Modem memodulasi dan mendemodulasi sinyal untuk transmisi lewat kabel atau gelombang radio. Penghubung LAN adalah tugas switch, dan pemilihan jalur adalah tugas router."
              }
            ]
          }
        ],
        "id": "m201-s06"
      }
    ]
  },
  {
    "id": 202,
    "courseId": "JK",
    "group": "Jaringan Komputer",
    "title": "Model OSI (Open Systems Interconnection)",
    "description": "Sebutkan tujuh lapisan model OSI beserta fungsinya dan jelaskan bagaimana data bergerak melalui lapisan-lapisan itu dalam komunikasi jaringan.",
    "steps": [
      {
        "title": "Pengertian dan tujuan model OSI",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Model OSI adalah model konseptual yang menggambarkan standar komunikasi antarsistem komputer dalam jaringan. Dengan tujuh lapisan, proses transmisi data dipahami secara terstruktur dan modular: tiap lapisan punya tanggung jawab sendiri dan hanya berinteraksi dengan lapisan di atas dan di bawahnya."
          }
        ],
        "id": "m202-s01"
      },
      {
        "title": "Lapisan 1 sampai 4",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Physical Layer mengurus transmisi sinyal fisik melalui media seperti kabel, sinyal listrik, frekuensi, dan konektor. Data Link Layer mengatur transmisi antarnode, memakai alamat fisik (MAC address), serta mendeteksi dan memperbaiki kesalahan. Network Layer menangani pengalamatan logis (IP) dan routing dari sumber ke tujuan. Transport Layer menjamin pengiriman andal antarhost lewat segmentasi, kontrol kesalahan, dan pengiriman ulang."
          }
        ],
        "id": "m202-s02"
      },
      {
        "title": "Lapisan 5 sampai 7",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Session Layer membuka, mengelola, dan menutup sesi komunikasi antaraplikasi. Presentation Layer mengubah format data agar dapat dipahami lapisan aplikasi, termasuk enkripsi, dekripsi, dan kompresi. Application Layer berinteraksi langsung dengan perangkat lunak aplikasi untuk layanan seperti email, transfer file, dan web browsing."
          }
        ],
        "id": "m202-s03"
      },
      {
        "title": "Cara kerja OSI: dari pengirim ke penerima",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Data dibuat di Application Layer, diubah formatnya di Presentation Layer, lalu Session Layer membentuk sesi. Transport Layer memecah data menjadi bagian kecil, Network Layer menambahkan alamat tujuan, Data Link Layer membentuk frame, dan Physical Layer mengirimkannya sebagai sinyal. Di sisi penerima prosesnya dibalik dari lapisan 1 ke 7, dan bagian data dirakit kembali di Transport Layer."
          }
        ],
        "id": "m202-s04"
      },
      {
        "title": "Pentingnya model OSI",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pertama, standarisasi: perangkat dan protokol dari vendor berbeda dapat saling bekerja (interoperabilitas). Kedua, pemecahan masalah: teknisi dapat menelusuri gangguan lapisan demi lapisan. Ketiga, modularitas: teknologi jaringan dapat dikembangkan secara fleksibel karena fungsi komunikasi dipisah menjadi lapisan independen."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "7 Application | 6 Presentation | 5 Session | 4 Transport | 3 Network | 2 Data Link | 1 Physical"
          }
        ],
        "id": "m202-s05"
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
                "question": "Pada lapisan OSI manakah MAC address dan deteksi kesalahan frame bekerja?",
                "options": [
                  "Session",
                  "Network",
                  "Data Link",
                  "Transport"
                ],
                "answer": 2,
                "explanation": "Data Link Layer menyediakan alamat fisik (MAC) serta deteksi dan koreksi kesalahan antarnode. Alamat IP dan routing berada di Network Layer."
              },
              {
                "question": "Lapisan mana yang bertugas mengubah format data, termasuk enkripsi dan kompresi?",
                "options": [
                  "Application",
                  "Network",
                  "Presentation",
                  "Physical"
                ],
                "answer": 2,
                "explanation": "Presentation Layer menerjemahkan dan mengubah format data sehingga dapat dipahami lapisan aplikasi, termasuk enkripsi dan kompresi."
              },
              {
                "question": "Apa keuntungan modularitas pada model OSI?",
                "options": [
                  "Fungsi komunikasi dipisah per lapisan sehingga teknologi dapat dikembangkan dan didiagnosis secara independen",
                  "Model OSI menghilangkan kebutuhan protokol",
                  "Hanya satu vendor yang boleh membuat perangkat",
                  "Semua fungsi digabung dalam satu lapisan agar cepat"
                ],
                "answer": 0,
                "explanation": "Pemisahan tanggung jawab per lapisan memudahkan pengembangan, penggantian teknologi, dan penelusuran masalah tanpa mengubah seluruh sistem."
              }
            ]
          }
        ],
        "id": "m202-s06"
      }
    ]
  },
  {
    "id": 203,
    "courseId": "JK",
    "group": "Jaringan Komputer",
    "title": "Model TCP/IP",
    "description": "Jelaskan empat lapisan model TCP/IP beserta protokol utamanya, serta bedakan model TCP/IP dengan model OSI.",
    "steps": [
      {
        "title": "Pengertian TCP/IP",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "TCP/IP (Transmission Control Protocol/Internet Protocol) adalah standar komunikasi untuk menghubungkan perangkat di jaringan, khususnya internet. Ia memfasilitasi pertukaran data yang andal dan efisien antarperangkat dari vendor dan sistem operasi yang berbeda."
          }
        ],
        "id": "m203-s01"
      },
      {
        "title": "Empat lapisan TCP/IP",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Network Interface (Link) Layer mengurus komunikasi data pada jaringan fisik seperti Ethernet atau Wi-Fi dan memakai MAC address. Internet Layer mengarahkan paket ke jaringan tujuan memakai alamat IP, dengan protokol IPv4, IPv6, dan ICMP. Transport Layer menyediakan komunikasi end-to-end lewat TCP atau UDP. Application Layer menjadi antarmuka layanan seperti HTTP, FTP, SMTP, dan DNS."
          }
        ],
        "id": "m203-s02"
      },
      {
        "title": "TCP dan UDP",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "TCP menjamin pengiriman andal: ia mengurutkan paket, mengendalikan aliran data, dan mengirim ulang paket yang hilang, dengan konsekuensi tambahan waktu. UDP mengirim data cepat tanpa jaminan pengiriman ulang sehingga cocok untuk layanan yang mengutamakan kecepatan, seperti streaming atau panggilan suara."
          }
        ],
        "id": "m203-s03"
      },
      {
        "title": "Cara kerja pengiriman dan penerimaan",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Saat mengirim, Application Layer menyiapkan data lewat protokol seperti HTTP atau SMTP, Transport Layer membagi data menjadi segmen dan menambah informasi kontrol, Internet Layer menambah alamat IP, dan Network Interface Layer mengirim bit lewat media fisik. Saat menerima, urutannya dibalik dari Network Interface sampai Application sehingga aplikasi menerima data yang utuh."
          }
        ],
        "id": "m203-s04"
      },
      {
        "title": "Perbandingan dengan OSI, manfaat, dan tantangan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Empat lapisan TCP/IP memadatkan tujuh lapisan OSI: Application, Presentation, dan Session OSI menjadi Application TCP/IP, Transport menjadi Transport, Network menjadi Internet, serta Data Link dan Physical menjadi Network Interface. Manfaatnya interoperabilitas global, skalabilitas, kemudahan implementasi, dan fleksibilitas protokol. Tantangannya keamanan yang awalnya bukan prioritas, keterbatasan ruang alamat IPv4 (diatasi IPv6), dan tambahan waktu akibat kontrol aliran TCP."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "OSI 7 lapisan -> TCP/IP 4 lapisan: Application | Transport | Internet | Network Interface"
          }
        ],
        "id": "m203-s05"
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
                "question": "Protokol Transport Layer mana yang mengirim data cepat tanpa jaminan pengiriman ulang?",
                "options": [
                  "SMTP",
                  "TCP",
                  "UDP",
                  "ICMP"
                ],
                "answer": 2,
                "explanation": "UDP bersifat connectionless dan tidak mengirim ulang paket yang hilang, sehingga lebih cepat tetapi tanpa jaminan. TCP justru menjamin keandalan."
              },
              {
                "question": "Lapisan TCP/IP yang menggunakan alamat IP untuk mengarahkan paket antarjaringan adalah?",
                "options": [
                  "Internet",
                  "Network Interface",
                  "Application",
                  "Transport"
                ],
                "answer": 0,
                "explanation": "Internet Layer bertugas mengarahkan paket ke jaringan tujuan memakai alamat IP (IPv4, IPv6) dan ICMP."
              },
              {
                "question": "Lapisan OSI Data Link dan Physical setara dengan lapisan TCP/IP yang mana?",
                "options": [
                  "Transport",
                  "Application",
                  "Network Interface",
                  "Internet"
                ],
                "answer": 2,
                "explanation": "Network Interface (Link) Layer pada TCP/IP mencakup fungsi Data Link dan Physical pada model OSI."
              }
            ]
          }
        ],
        "id": "m203-s06"
      }
    ]
  },
  {
    "id": 204,
    "courseId": "JK",
    "group": "Jaringan Komputer",
    "title": "Perangkat Lunak Jaringan",
    "description": "Jelaskan fungsi perangkat lunak jaringan dan kenali kegunaan Wireshark, Packet Tracer, dan Nagios dalam pengelolaan dan pemantauan jaringan.",
    "steps": [
      {
        "title": "Apa itu perangkat lunak jaringan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Perangkat lunak jaringan adalah perangkat lunak yang mengelola, memantau, dan memfasilitasi komunikasi antarperangkat dalam jaringan komputer. Tanpa perangkat lunak ini, perangkat keras jaringan hanya menjadi kumpulan alat yang sulit dikendalikan dan diawasi."
          }
        ],
        "id": "m204-s01"
      },
      {
        "title": "Fungsi utama",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Ada empat fungsi utama. Pengelolaan jaringan mengontrol lalu lintas data agar efisien. Keamanan mengelola firewall dan enkripsi. Pemantauan menyediakan alat untuk melihat performa jaringan. Troubleshooting membantu mengidentifikasi sumber masalah jaringan."
          }
        ],
        "id": "m204-s02"
      },
      {
        "title": "Wireshark",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Wireshark adalah perangkat lunak analisis jaringan yang merekam dan menganalisis lalu lintas jaringan secara real time. Hasil rekaman (packet capture) menunjukkan protokol, alamat sumber dan tujuan, serta isi paket, sehingga berguna untuk mencari penyebab koneksi lambat atau kegagalan komunikasi."
          }
        ],
        "id": "m204-s03"
      },
      {
        "title": "Packet Tracer dan Nagios",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Cisco Packet Tracer adalah simulator jaringan untuk pembelajaran, pelatihan, dan penelitian: pengguna menambahkan router, switch, dan komputer lalu menghubungkannya dengan berbagai kabel tanpa perangkat fisik. Nagios adalah sistem pemantauan open source untuk server, switch, aplikasi, dan layanan, lengkap dengan peringatan (alert) ketika ada masalah. RPS juga menyebut PRTG dan Network Monitor sebagai contoh alat pemantau lain."
          }
        ],
        "id": "m204-s04"
      },
      {
        "title": "Manfaat perangkat lunak jaringan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Manfaatnya meningkatkan efisiensi operasional lewat otomatisasi pemantauan dan pemeliharaan, skalabilitas dari jaringan kecil sampai besar, dan keamanan yang lebih baik terhadap serangan dari luar maupun dalam."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Wireshark = analisis paket | Packet Tracer = simulasi | Nagios = pemantauan dan peringatan"
          }
        ],
        "id": "m204-s05"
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
                "question": "Alat mana yang dipakai untuk merekam dan menganalisis lalu lintas jaringan secara real time?",
                "options": [
                  "Hub",
                  "Packet Tracer",
                  "Wireshark",
                  "Modem"
                ],
                "answer": 2,
                "explanation": "Wireshark adalah packet analyzer yang menangkap paket dan menampilkannya untuk dianalisis."
              },
              {
                "question": "Mahasiswa ingin berlatih membangun topologi router dan switch tanpa perangkat fisik. Alat yang paling sesuai adalah?",
                "options": [
                  "Cisco Packet Tracer",
                  "Firewall",
                  "Nagios",
                  "Wireshark"
                ],
                "answer": 0,
                "explanation": "Packet Tracer adalah simulator jaringan Cisco untuk pembelajaran dan pelatihan."
              },
              {
                "question": "Nagios paling tepat digambarkan sebagai?",
                "options": [
                  "Sistem pemantauan jaringan dan infrastruktur open source dengan layanan peringatan",
                  "Protokol routing dinamis",
                  "Kabel jaringan berkecepatan tinggi",
                  "Simulator jaringan untuk latihan"
                ],
                "answer": 0,
                "explanation": "Nagios memantau server, switch, aplikasi, dan layanan serta mengirim peringatan ketika terjadi masalah."
              }
            ]
          }
        ],
        "id": "m204-s06"
      }
    ]
  },
  {
    "id": 205,
    "courseId": "JK",
    "group": "Jaringan Komputer",
    "title": "Perangkat Keras Jaringan Komputer",
    "description": "Identifikasi jenis dan fungsi perangkat keras jaringan seperti router, switch, modem, dan access point, serta perannya dalam membangun infrastruktur jaringan.",
    "steps": [
      {
        "title": "Peran perangkat keras jaringan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Perangkat keras jaringan adalah komponen fisik yang memungkinkan komunikasi antarperangkat. Fungsi utamanya menyediakan komunikasi antarperangkat, mengelola distribusi data, dan menjaga keamanan data yang melewati jaringan."
          }
        ],
        "id": "m205-s01"
      },
      {
        "title": "Router",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Router mengarahkan lalu lintas data antarjaringan yang berbeda dan menyediakan konektivitas antara jaringan lokal dengan internet. Router mengambil keputusan jalur berdasarkan alamat IP tujuan, sehingga bekerja pada Network Layer."
          }
        ],
        "id": "m205-s02"
      },
      {
        "title": "Switch",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Switch menghubungkan beberapa perangkat dalam satu jaringan lokal (LAN) dan meneruskan data hanya ke perangkat yang sesuai berdasarkan MAC address. Berbeda dengan hub yang menyiarkan data ke semua port, switch lebih efisien dan lebih aman."
          }
        ],
        "id": "m205-s03"
      },
      {
        "title": "Modem dan access point",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Modem mengonversi sinyal digital dari komputer menjadi sinyal analog untuk transmisi lewat kabel atau radio, dan sebaliknya. Access point memungkinkan perangkat nirkabel seperti laptop dan ponsel terhubung ke jaringan, misalnya di sekolah atau kampus. RPS juga menyebut NIC, hub, dan kabel sebagai perangkat pendukung."
          }
        ],
        "id": "m205-s04"
      },
      {
        "title": "Implementasi dan simulasi",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Di perusahaan, router menghubungkan jaringan lokal kantor cabang ke internet. Di kampus, access point menyebarkan akses internet ke seluruh area. Sebelum membangun jaringan nyata, desain dapat diuji di Cisco Packet Tracer dengan menambahkan perangkat dan menyambungkannya memakai berbagai jenis kabel."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Router: antarjaringan (IP) | Switch: dalam LAN (MAC) | Modem: digital <-> analog | Access point: akses nirkabel"
          }
        ],
        "id": "m205-s05"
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
                "question": "Perangkat yang meneruskan data ke port tujuan berdasarkan MAC address dalam LAN adalah?",
                "options": [
                  "Antena",
                  "Router",
                  "Modem",
                  "Switch"
                ],
                "answer": 3,
                "explanation": "Switch memakai tabel MAC address untuk meneruskan frame hanya ke port perangkat tujuan."
              },
              {
                "question": "Router paling tepat dipakai untuk?",
                "options": [
                  "Menyimpan file pengguna",
                  "Mengganti kata sandi pengguna",
                  "Menghubungkan jaringan lokal ke jaringan lain atau internet",
                  "Mengubah ukuran kabel"
                ],
                "answer": 2,
                "explanation": "Router mengarahkan lalu lintas antarjaringan, termasuk dari LAN ke internet."
              },
              {
                "question": "Alat yang membuat laptop dan ponsel dapat terhubung ke jaringan kampus tanpa kabel adalah?",
                "options": [
                  "Access point",
                  "Modem dial-up",
                  "Kabel crossover",
                  "Switch layer 2"
                ],
                "answer": 0,
                "explanation": "Access point menyediakan antarmuka nirkabel yang menghubungkan perangkat Wi-Fi ke jaringan kabel."
              }
            ]
          }
        ],
        "id": "m205-s06"
      }
    ]
  },
  {
    "id": 206,
    "courseId": "JK",
    "group": "Jaringan Komputer",
    "title": "Routing dalam Jaringan Komputer",
    "description": "Jelaskan konsep routing, bedakan routing statis dan dinamis, dan kenali protokol RIP, OSPF, serta BGP.",
    "steps": [
      {
        "title": "Pengertian routing",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Routing adalah proses memilih jalur terbaik dalam jaringan untuk mengirim data dari satu perangkat ke perangkat lain. Router adalah perangkat yang menjalankannya, dengan tiga fungsi: menghubungkan berbagai jaringan, menentukan jalur terbaik, dan memastikan paket sampai ke alamat tujuan dengan benar."
          }
        ],
        "id": "m206-s01"
      },
      {
        "title": "Routing statis dan dinamis",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Routing statis ditetapkan manual oleh administrator, cocok untuk jaringan kecil dan stabil karena sederhana dan hemat sumber daya router. Routing dinamis disesuaikan otomatis oleh router memakai protokol routing, cocok untuk jaringan besar dengan topologi yang sering berubah. Kelemahan statis adalah harus diubah manual saat jalur gagal."
          }
        ],
        "id": "m206-s02"
      },
      {
        "title": "Protokol routing",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "RIP (Routing Information Protocol) menentukan jalur terbaik berdasarkan hop count. OSPF (Open Shortest Path First) memakai algoritma Shortest Path First dengan metrik cost. BGP (Border Gateway Protocol) mempertukarkan informasi routing antar autonomous system (AS) dan menjadi protokol utama di internet."
          }
        ],
        "id": "m206-s03"
      },
      {
        "title": "Langkah-langkah routing",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pertama, router mengumpulkan informasi jalur dari router tetangga lewat protokol routing. Kedua, router memilih jalur terbaik dengan kriteria seperti hop count, bandwidth, dan latensi. Ketiga, paket data diteruskan melalui jalur terpilih."
          }
        ],
        "id": "m206-s04"
      },
      {
        "title": "Tantangan routing",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Jalur yang dipilih harus andal agar paket sampai ke tujuan, aman dari serangan yang mencoba mengubah rute atau mencuri data, dan efisien untuk menghindari kemacetan serta keterlambatan data."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "RIP: metrik hop count | OSPF: metrik cost, algoritma SPF | BGP: antar-AS"
          }
        ],
        "id": "m206-s05"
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
                "question": "Jenis routing mana yang cocok untuk jaringan kecil dan stabil serta dikonfigurasi manual?",
                "options": [
                  "OSPF",
                  "Routing dinamis",
                  "Routing statis",
                  "BGP"
                ],
                "answer": 2,
                "explanation": "Routing statis ditentukan manual oleh administrator dan sesuai untuk jaringan kecil yang jarang berubah."
              },
              {
                "question": "Protokol routing yang menentukan jalur terbaik berdasarkan jumlah hop adalah?",
                "options": [
                  "BGP",
                  "DHCP",
                  "RIP",
                  "OSPF"
                ],
                "answer": 2,
                "explanation": "RIP memakai hop count sebagai metrik, sedangkan OSPF memakai cost."
              },
              {
                "question": "Protokol yang dipakai untuk pertukaran routing antar autonomous system di internet adalah?",
                "options": [
                  "OSPF",
                  "BGP",
                  "ARP",
                  "RIP"
                ],
                "answer": 1,
                "explanation": "BGP (Border Gateway Protocol) menghubungkan autonomous system satu dengan lainnya di skala internet."
              }
            ]
          }
        ],
        "id": "m206-s06"
      }
    ]
  },
  {
    "id": 207,
    "courseId": "JK",
    "group": "Jaringan Komputer",
    "title": "Prinsip Switching pada Jaringan Telekomunikasi",
    "description": "Jelaskan prinsip switching, bedakan circuit switching dengan packet switching, dan bandingkan datagram dengan virtual circuit.",
    "steps": [
      {
        "title": "Klasifikasi jaringan komunikasi dan node",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Jaringan komunikasi digambarkan sebagai node (terminal atau perangkat jaringan seperti router, switch, dan multiplexer) dan link (hubungan antarnode). Menurut cara node bertukar informasi, jaringan dibagi menjadi jaringan switched dan jaringan broadcast. Menurut jangkauan, jaringan berupa LAN (hingga sekitar 1 km), MAN (satu kota), atau WAN (antarnegara, memakai satelit atau kabel bawah laut)."
          }
        ],
        "id": "m207-s01"
      },
      {
        "title": "Apa itu switching dan mengapa diperlukan",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Switching berarti pensaklaran: pengalihan jalur secara elektronik. Tanpa switching, saluran akan terus terhubung walaupun tidak dipakai dan biaya komunikasi menjadi sangat mahal karena saluran dimonopoli. Dalam jaringan switching, data melewati beberapa node yang masing-masing memilih rute tanpa memperhatikan isi data. Ada dua teknik: circuit switching dan packet switching."
          }
        ],
        "id": "m207-s02"
      },
      {
        "title": "Circuit switching",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Circuit switching membangun jalur komunikasi dedicated antara dua node (connection oriented) lewat tiga tahap: circuit establishment, signal transfer, dan circuit disconnect. Kualitas layanan terjamin (bandwidth, latency, jitter) dan tidak ada data hilang selama sirkit tersambung. Contohnya jaringan telepon publik dan PBX. Multiplexing memakai TDM, yaitu waktu dibagi menjadi frame dan slot, dan slot yang diduduki tidak dapat dipakai pihak lain selama percakapan."
          }
        ],
        "id": "m207-s03"
      },
      {
        "title": "Kelebihan dan kelemahan circuit switching",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Kelebihannya jaringan terasa transparan seperti koneksi langsung, data rate tetap tanpa delay, dan sangat baik untuk komunikasi real time. Kelemahannya tidak efisien karena slot tetap diduduki saat tidak ada data (periode silence), dan ada delay sebelum hubungan terbentuk (call set up delay). Jika sirkit tidak tersedia, terjadi blocking berupa nada sibuk."
          }
        ],
        "id": "m207-s04"
      },
      {
        "title": "Packet switching",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pada packet switching, data dipecah menjadi paket kecil (kurang dari sekitar 1500 byte). Tiap paket membawa data dan header berisi alamat sumber, alamat tujuan, ukuran paket, nomor urut, dan informasi pemeriksaan kesalahan. Paket dikirim independen (connectionless), dapat melewati rute berbeda, dan disusun ulang di penerima. Bandwidth dipakai bersama sehingga efisien, tetapi tidak ada jaminan kualitas layanan karena ada kemungkinan delay antrian, jitter, dan paket hilang."
          }
        ],
        "id": "m207-s05"
      },
      {
        "title": "Datagram dan virtual circuit",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pada datagram (connectionless) tiap paket membawa alamat tujuan lengkap dan routing diputuskan per paket di tiap node, sehingga urutan kedatangan bisa berbeda tetapi adaptasi terhadap kemacetan dan node gagal cepat. Pada virtual circuit (connection oriented) rute dibangun dulu sekali lewat tiga fase (penetapan, transfer, pemutusan), semua paket lewat rute yang sama, urutan terjamin dan ada kontrol kesalahan, tetapi ada delay setup dan adaptasi terhadap node gagal kurang baik."
          }
        ],
        "id": "m207-s06"
      },
      {
        "title": "Perbandingan circuit switching dan packet switching",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Circuit switching memakai jalur dedicated, bandwidth tetap, tanpa overhead bit setelah setup, tetapi rawan blocking saat overload. Packet switching tidak memakai jalur dedicated, bandwidth dipakai dinamis, ada overhead header pada tiap paket, dan saat overload paket hanya tertunda lebih lama. Performa keduanya dibandingkan lewat propagation delay, transmission time, dan node delay."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Circuit: establishment -> transfer -> disconnect | Packet: datagram (connectionless) atau virtual circuit (connection oriented)"
          }
        ],
        "id": "m207-s07"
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
                "question": "Apa kelemahan utama circuit switching?",
                "options": [
                  "Setiap paket harus membawa alamat tujuan lengkap",
                  "Paket dapat tiba tidak berurutan",
                  "Saluran tetap diduduki walaupun tidak ada data yang dikirim, dan ada delay pembentukan hubungan",
                  "Tidak ada jaminan kualitas layanan sama sekali"
                ],
                "answer": 2,
                "explanation": "Sumber daya dialokasikan penuh selama hubungan berlangsung, termasuk saat silence, dan butuh waktu setup sebelum data dikirim."
              },
              {
                "question": "Teknik packet switching mana yang mengirim tiap paket dengan alamat tujuan lengkap dan routing dipilih per paket?",
                "options": [
                  "Datagram",
                  "TDM",
                  "Virtual circuit",
                  "Circuit switching"
                ],
                "answer": 0,
                "explanation": "Datagram bersifat connectionless: tiap paket diperlakukan independen sehingga bisa melewati rute berbeda."
              },
              {
                "question": "Contoh nyata circuit switching adalah?",
                "options": [
                  "Pengiriman email lewat internet",
                  "Browsing web memakai HTTP",
                  "Transfer file lewat FTP",
                  "Jaringan telepon publik (PSTN) dan PBX"
                ],
                "answer": 3,
                "explanation": "Jaringan telepon publik membangun sirkit dedicated selama percakapan. Layanan internet umumnya berbasis packet switching."
              }
            ]
          }
        ],
        "id": "m207-s08"
      }
    ]
  },
  {
    "id": 208,
    "courseId": "JK",
    "group": "Jaringan Komputer",
    "title": "Subnetting dan CIDR",
    "description": "Hitung pembagian subnet dari satu blok alamat IP kelas C, tentukan netmask, network address, rentang host, dan broadcast address, serta jelaskan VLSM dan CIDR.",
    "steps": [
      {
        "title": "Masalah dan ide dasar subnetting",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Sebuah organisasi sering memiliki beberapa jaringan yang dikelola terpisah. Memberi satu blok alamat kelas C untuk tiap jaringan sulit dikelola. Solusinya menambah satu tingkat hierarki pada alamat IP: bagian host dipecah menjadi subnet number dan host number yang lebih kecil, sehingga alamat menjadi tiga lapis (network, subnet, host). Struktur subnet tidak terlihat dari luar organisasi."
          }
        ],
        "id": "m208-s01"
      },
      {
        "title": "Subnet mask dan keuntungan subnetting",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Router dan host memakai subnet mask (extended network prefix) untuk mengetahui di mana host number dimulai. Keuntungannya efisiensi alamat IP karena tidak menghabiskan satu blok kelas B atau C untuk tiap jaringan fisik, serta router eksternal hanya mengetahui satu jaringan sehingga tabel routing lebih sederhana. Panjang subnet mask tidak harus sama pada tiap subjaringan."
          }
        ],
        "id": "m208-s02"
      },
      {
        "title": "Studi kasus kelas C: kebutuhan alamat",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Perusahaan memiliki blok 192.179.220.0 sampai 192.179.220.255. Divisi A butuh sekitar 40 host, divisi B sekitar 38 host, divisi C sekitar 5 host, ditambah satu mail server. Tiap LAN memakai router sehingga kebutuhan bertambah 2 per divisi: A = 42, B = 40, C = 7, mail server = 1, total sekitar 90 alamat dan masih muat dalam 256 alamat yang tersedia. Setiap LAN harus berada di subnet berbeda."
          }
        ],
        "id": "m208-s03"
      },
      {
        "title": "Menghitung bit host dan netmask baru",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Mulai dari subnet dengan kebutuhan terbesar. Cari n terkecil sehingga 2^n lebih besar atau sama dengan kebutuhan alamat: untuk 42 alamat n = 6 karena 2^6 = 64. Berarti 6 bit untuk host dan 2 bit dipinjam untuk subnet (8 - 6 = 2). Netmask lama 255.255.255.0 menjadi 255.255.255.192 atau /26, dan dihasilkan 2^2 = 4 subnet. Jumlah host valid per subnet = 2^6 - 2 = 62."
          }
        ],
        "id": "m208-s04"
      },
      {
        "title": "Network address, rentang host, dan broadcast",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Network address dibentuk dengan mengisi semua bit host dengan 0, broadcast address dengan mengisi semua bit host dengan 1. Hasilnya: subnet A 192.179.220.0 (host .1 sampai .62, broadcast .63), subnet B .64 (host .65 sampai .126, broadcast .127), subnet C .128 (host .129 sampai .190, broadcast .191), subnet D .192 (host .193 sampai .254, broadcast .255)."
          }
        ],
        "id": "m208-s05"
      },
      {
        "title": "VLSM dan routing dengan subnet mask",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Subnet C hanya butuh 7 alamat dan D hanya 1 sehingga puluhan alamat terbuang dan tidak bisa dipindah ke subnet A atau B. Solusinya variable subnetting (VLSM): pecah lagi subnet C dan D menjadi sub-subnet dengan netmask lebih panjang. Tabel routing dengan subnet mask berisi (subnet mask, network address, next hop); router meng-AND alamat tujuan dengan mask lalu membandingkannya dengan network address."
          }
        ],
        "id": "m208-s06"
      },
      {
        "title": "Supernetting dan CIDR",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pembagian kelas tidak merata: kelas B kurang dari 17 ribu blok sedangkan kelas C lebih dari 2 juta, sehingga kelas B cepat habis. Sejak 1993 dipakai classless addressing (CIDR/supernetting) dengan notasi slash, misalnya 128.211.168.0/21 untuk 2048 alamat. Satu entry blok ditulis (network address, count), misalnya (192.5.48.0, 3) untuk tiga jaringan 192.5.48.0, 192.5.49.0, dan 192.5.50.0. Contoh: klien yang butuh 800 host cukup diberi blok /22 (1024 alamat), tidak perlu kelas B penuh."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Host valid per subnet = 2^n - 2 (n = bit host) | Jumlah subnet = 2^s (s = bit pinjaman) | Network: bit host semua 0 | Broadcast: bit host semua 1"
          }
        ],
        "id": "m208-s07"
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
                "question": "Pada netmask /26 (255.255.255.192), berapa jumlah host valid per subnet?",
                "options": [
                  "126",
                  "64",
                  "62",
                  "30"
                ],
                "answer": 2,
                "explanation": "Sisa 6 bit host sehingga 2^6 = 64 alamat. Dikurangi network address dan broadcast address, tersisa 62 host valid."
              },
              {
                "question": "Berapa broadcast address untuk subnet 192.179.220.64/26?",
                "options": [
                  "192.179.220.127",
                  "192.179.220.128",
                  "192.179.220.63",
                  "192.179.220.126"
                ],
                "answer": 0,
                "explanation": "Subnet ini mencakup .64 sampai .127. Alamat terakhir (semua bit host bernilai 1) adalah broadcast, yaitu .127, sedangkan .126 adalah host valid terakhir."
              },
              {
                "question": "Berapa jumlah alamat dalam blok CIDR /22?",
                "options": [
                  "512",
                  "1024",
                  "2048",
                  "256"
                ],
                "answer": 1,
                "explanation": "Sisa bit host = 32 - 22 = 10 sehingga 2^10 = 1024 alamat, setara empat blok kelas C."
              }
            ]
          }
        ],
        "id": "m208-s08"
      }
    ]
  },
  {
    "id": 209,
    "courseId": "JK",
    "group": "Jaringan Komputer",
    "title": "VLAN (Virtual LAN)",
    "description": "Jelaskan konsep dan manfaat VLAN, konfigurasikan VLAN dan port akses pada switch, serta pahami trunking, VLAN tagging, dan inter-VLAN routing.",
    "steps": [
      {
        "title": "Definisi dan tujuan VLAN",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "VLAN adalah pemisahan jaringan secara logis yang dilakukan pada switch. Pada switch tradisional, satu switch berarti satu segmen LAN dengan satu broadcast domain. Dengan VLAN, satu switch dapat dibangun menjadi beberapa segmen jaringan dengan beberapa broadcast domain yang dibentuk lewat perangkat lunak di switch."
          }
        ],
        "id": "m209-s01"
      },
      {
        "title": "Manfaat VLAN dan kontrol broadcast",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Tanpa VLAN, membangun tiga jaringan terpisah membutuhkan tiga switch. Dengan VLAN, satu switch cukup. Tanpa VLAN pula, sebuah ARP request akan dilihat semua host sehingga menghabiskan bandwidth dan proses host. Dengan dua VLAN, broadcast dibatasi di VLAN masing-masing, dan tiap VLAN biasanya berpadanan dengan satu subnet. Anggota satu VLAN tetap dapat berhubungan walaupun terpisah secara fisik."
          }
        ],
        "id": "m209-s02"
      },
      {
        "title": "Membuat VLAN dan menetapkan port",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "VLAN ditetapkan pada port switch, bukan pada host. Langkahnya: definisikan VLAN pada tiap switch, misalnya vlan 10 dengan nama faculty-staff dan vlan 20 dengan nama student, lalu tetapkan tiap interface ke VLAN tertentu dengan switchport mode access dan switchport access vlan 10. Beberapa port sekaligus dapat diatur memakai perintah interface range."
          }
        ],
        "id": "m209-s03"
      },
      {
        "title": "Verifikasi dan menghapus VLAN",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Gunakan perintah show vlan untuk memeriksa VLAN beserta port anggotanya. Untuk mengeluarkan port dari VLAN gunakan perintah no switchport access vlan pada interface. Pastikan nomor VLAN yang dipakai pada port benar-benar sudah didefinisikan di switch."
          }
        ],
        "id": "m209-s04"
      },
      {
        "title": "VLAN tagging dan trunk",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Agar beberapa VLAN dapat melintasi satu link antarswitch, frame diberi penanda VLAN (tagging). Metode yang dikenal adalah ISL (milik Cisco, membungkus frame dengan header tambahan) dan IEEE 802.1Q (standar terbuka yang menyisipkan VLAN ID pada frame). Link antarswitch diatur dengan switchport mode trunk, misalnya pada interface range fa0/1-5."
          }
        ],
        "id": "m209-s05"
      },
      {
        "title": "Inter-VLAN routing dan VTP",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Host pada VLAN berbeda hanya dapat berkomunikasi lewat perangkat layer 3. Pada konsep router on a stick, router memakai satu interface fisik yang dibagi menjadi sub-interface (misalnya fa0/0.10) dengan encapsulation dot1q nomor VLAN dan alamat IP sebagai default gateway tiap VLAN, sedangkan sisi switch diatur trunk. VTP (VLAN Trunking Protocol) menyebarkan definisi VLAN dari satu switch berperan server ke switch lain dalam satu domain VTP."
          }
        ],
        "id": "m209-s06"
      },
      {
        "title": "Perbedaan LAN dan VLAN",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "LAN sangat bergantung pada letak fisik workstation dan pada perangkat seperti hub dan repeater yang punya banyak kelemahan. VLAN mengubah batas fisik tersebut: anggota satu VLAN tetap terhubung walaupun berada di tempat berbeda, sehingga pengelolaan dan pengelompokan pengguna (misalnya per departemen) menjadi lebih fleksibel."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Port akses: switchport mode access + switchport access vlan N | Antarswitch: switchport mode trunk | Router: interface fa0/0.N + encapsulation dot1q N"
          }
        ],
        "id": "m209-s07"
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
                "question": "Apa dampak utama VLAN terhadap broadcast domain?",
                "options": [
                  "Broadcast hanya berlaku pada port trunk",
                  "Seluruh switch menjadi satu broadcast domain",
                  "Satu switch dapat dibagi menjadi beberapa broadcast domain terpisah",
                  "Broadcast dihapus sepenuhnya dari jaringan"
                ],
                "answer": 2,
                "explanation": "VLAN memisahkan jaringan secara logis sehingga broadcast satu VLAN tidak sampai ke VLAN lain."
              },
              {
                "question": "Perintah apa yang menetapkan sebuah port akses ke VLAN 10 pada switch Cisco?",
                "options": [
                  "encapsulation dot1q 10",
                  "vtp domain 10",
                  "switchport mode trunk",
                  "switchport access vlan 10"
                ],
                "answer": 3,
                "explanation": "Setelah switchport mode access, perintah switchport access vlan 10 memasukkan port ke VLAN 10."
              },
              {
                "question": "Agar host di VLAN 10 dapat berkomunikasi dengan host di VLAN 20, apa yang dibutuhkan?",
                "options": [
                  "Perangkat layer 3 seperti router (inter-VLAN routing)",
                  "Mengganti kabel menjadi crossover",
                  "Menghapus semua VLAN",
                  "Cukup menyambung kabel antar host"
                ],
                "answer": 0,
                "explanation": "Setiap VLAN adalah subnet terpisah sehingga lalu lintas antar-VLAN harus dirutekan, misalnya dengan router yang memakai sub-interface dot1q."
              }
            ]
          }
        ],
        "id": "m209-s08"
      }
    ]
  },
  {
    "id": 210,
    "courseId": "JK",
    "group": "Jaringan Komputer",
    "title": "IP Address",
    "description": "Jelaskan fungsi IP address, konversikan alamat desimal ke biner, tentukan kelas dan subnet mask default, dan kenali alamat privat serta loopback.",
    "steps": [
      {
        "title": "Pengertian IP address",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "IP address adalah identitas komputer berupa deretan angka biner (32 bit untuk IPv4 dan 128 bit untuk IPv6) yang dipakai untuk bertukar data di jaringan. IP berarti Internet Protocol, prosedur pertukaran data antarhost sehingga aliran data dapat dikenali pengirim dan penerimanya. Host dapat berupa komputer server maupun perangkat yang mengakses situs, misalnya ponsel."
          }
        ],
        "id": "m210-s01"
      },
      {
        "title": "Oktet dan biner",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Alamat IPv4 ditulis dalam empat oktet desimal dan setiap oktet terdiri dari 8 bit. Nilai tiap posisi bit dari kiri ke kanan adalah 128, 64, 32, 16, 8, 4, 2, 1. Contoh: 192.168.10.1 dalam biner adalah 11000000.10101000.00001010.00000001."
          }
        ],
        "id": "m210-s02"
      },
      {
        "title": "Kelas alamat IPv4",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Alamat IP terdiri dari network ID dan host ID. Kelas A memakai oktet pertama 1 sampai 126 (8 bit network, 24 bit host). Kelas B memakai 128 sampai 191 (16 bit network). Kelas C memakai 192 sampai 223 (24 bit network, 8 bit host). Kelas D 224 sampai 239 untuk multicast, dan kelas E 240 sampai 255 dicadangkan untuk eksperimen. Blok 127.x.x.x dicadangkan sebagai loopback."
          }
        ],
        "id": "m210-s03"
      },
      {
        "title": "Subnet mask default dan notasi prefix",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Kelas A memakai mask 255.0.0.0 (/8), kelas B 255.255.0.0 (/16), dan kelas C 255.255.255.0 (/24). Angka setelah garis miring menyatakan jumlah bit 1 pada mask. Misalnya /24 = 11111111.11111111.11111111.00000000 dan /26 = 11111111.11111111.11111111.11000000 yang berarti 255.255.255.192."
          }
        ],
        "id": "m210-s04"
      },
      {
        "title": "Alamat privat dan loopback",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Alamat privat tidak diroutekan di internet dan dipakai di jaringan internal: 10.0.0.0/8, 172.16.0.0/12, dan 192.168.0.0/16. Agar dapat mengakses internet, alamat ini perlu NAT. Alamat 127.0.0.1 adalah loopback untuk menguji tumpukan TCP/IP di komputer sendiri."
          }
        ],
        "id": "m210-s05"
      },
      {
        "title": "Latihan menentukan kelas",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Contoh: 192.168.30.213 berada di kelas C (oktet pertama 192) dan merupakan alamat privat. 192.144.35.103 juga kelas C tetapi alamat publik. 127.100.122.15 adalah alamat loopback (blok 127). 10.10.55.122 adalah kelas A dan alamat privat. Kunci jawabannya selalu: lihat oktet pertama, cocokkan dengan rentang kelas, lalu cek apakah masuk blok privat atau khusus."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "A: 1-126 (/8) | B: 128-191 (/16) | C: 192-223 (/24) | D: 224-239 multicast | E: 240-255 cadangan | Bit: 128 64 32 16 8 4 2 1"
          }
        ],
        "id": "m210-s06"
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
                "question": "Alamat 192.168.30.213 termasuk kelas apa dan jenis alamat apa?",
                "options": [
                  "Kelas D, multicast",
                  "Kelas B, publik",
                  "Kelas C, privat",
                  "Kelas A, privat"
                ],
                "answer": 2,
                "explanation": "Oktet pertama 192 masuk rentang kelas C (192 sampai 223), dan blok 192.168.0.0/16 adalah ruang alamat privat."
              },
              {
                "question": "Representasi biner oktet pertama dari 192.168.10.1 adalah?",
                "options": [
                  "00001010",
                  "11111111",
                  "10101000",
                  "11000000"
                ],
                "answer": 3,
                "explanation": "192 = 128 + 64 sehingga bit pertama dan kedua bernilai 1: 11000000."
              },
              {
                "question": "Alamat 127.100.122.15 berada pada blok yang dipakai untuk?",
                "options": [
                  "Alamat publik kelas A biasa",
                  "Loopback",
                  "Alamat broadcast jaringan",
                  "Multicast"
                ],
                "answer": 1,
                "explanation": "Seluruh blok 127.0.0.0/8 dicadangkan sebagai loopback, bukan untuk host di jaringan."
              }
            ]
          }
        ],
        "id": "m210-s07"
      }
    ]
  },
  {
    "id": 211,
    "courseId": "JK",
    "group": "Jaringan Komputer",
    "title": "NAT dan PAT",
    "description": "Bedakan Static NAT, Dynamic NAT, dan PAT (NAT Overload) serta konfigurasikan translasi alamat privat ke publik.",
    "steps": [
      {
        "title": "Fungsi Network Address Translation (NAT)",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "NAT menerjemahkan alamat IP privat jaringan lokal (RFC 1918 seperti 192.168.x.x atau 10.x.x.x) menjadi alamat IP publik agar paket dapat dirutekan di internet. Ini menghemat pemakaian alamat IPv4 publik."
          }
        ],
        "id": "m211-s01"
      },
      {
        "title": "Static NAT, Dynamic NAT, dan PAT",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Static NAT memetakan satu IP privat ke satu IP publik secara tetap, umum dipakai untuk server internal yang perlu diakses dari luar. Dynamic NAT meminjam IP publik dari pool. PAT (Port Address Translation) memetakan banyak IP privat ke satu IP publik dengan membedakan nomor port sumber."
          }
        ],
        "id": "m211-s02"
      },
      {
        "title": "Verifikasi tabel translasi",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pada router, batas inside (LAN) dan outside (WAN) harus ditentukan dengan benar pada tiap antarmuka. Jika internet gagal diakses, periksa apakah ACL sumber cocok dengan subnet LAN dan apakah tabel translasi mencatat pasangan inside local ke inside global."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "PAT: banyak (IP_privat:port) -> satu IP_publik:port_unik | Inside Local <-> Inside Global"
          }
        ],
        "id": "m211-s03"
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
                "question": "Bagaimana PAT (NAT Overload) memungkinkan puluhan perangkat LAN berbagi satu alamat IPv4 publik secara bersamaan?",
                "options": [
                  "Dengan membagi satu IP publik menjadi subnet /32",
                  "Dengan membedakan nomor port sumber tiap sesi pada tabel translasi",
                  "Dengan mengganti protokol TCP menjadi ICMP",
                  "Dengan menonaktifkan gateway default"
                ],
                "answer": 1,
                "explanation": "PAT melacak setiap koneksi berdasarkan kombinasi alamat IP dan nomor port sumber yang unik."
              },
              {
                "question": "Jenis NAT mana yang paling cocok untuk web server lokal agar selalu dapat diakses dari internet melalui satu IP publik tetap?",
                "options": [
                  "PAT acak",
                  "ARP Proxy",
                  "Dynamic NAT",
                  "Static NAT"
                ],
                "answer": 3,
                "explanation": "Static NAT menyediakan pemetaan satu-ke-satu yang tetap antara IP privat server dan IP publik."
              },
              {
                "question": "Apa penyebab umum translasi NAT tidak terjadi meskipun pool IP publik sudah dibuat?",
                "options": [
                  "Kabel LAN terlalu pendek",
                  "DNS server memakai port 53",
                  "Browser memakai protokol HTTPS",
                  "Antarmuka inside dan outside belum ditandai atau ACL sumber tidak mencakup subnet LAN"
                ],
                "answer": 3,
                "explanation": "Router hanya menjalankan translasi untuk lalu lintas yang melintas dari interface inside ke outside dan cocok dengan ACL."
              }
            ]
          }
        ],
        "id": "m211-s04"
      }
    ]
  },
  {
    "id": 212,
    "courseId": "JK",
    "group": "Jaringan Komputer",
    "title": "DHCP Server",
    "description": "Jelaskan fungsi DHCP, urutkan proses DISCOVER, OFFER, REQUEST, ACK, dan jelaskan lease serta peran DHCP relay agent.",
    "steps": [
      {
        "title": "IP statis, IP dinamis, dan DHCP",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Alamat IP dapat diatur secara statis (manual pada tiap komputer) atau dinamis (diberikan server lewat jaringan). DHCP (Dynamic Host Configuration Protocol) adalah protokol untuk mengalokasikan alamat IP dalam satu jaringan. Dengan DHCP seluruh komputer mendapat alamat IP otomatis, bersama parameter lain seperti default gateway dan DNS server. Host statis dan dinamis dapat berdampingan."
          }
        ],
        "id": "m212-s01"
      },
      {
        "title": "Mengapa DHCP diperlukan dan sejarahnya",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Jaringan yang semakin besar tidak praktis dikonfigurasi satu per satu, apalagi bila ada 100 komputer atau lebih. DHCP memusatkan pengendalian parameter klien (IP, gateway, name server, dan lain-lain) tanpa konfigurasi manual di klien. Pendahulunya adalah RARP (sampai 1985) dan BOOTP (1985 sampai 1993). DHCP dikembangkan tahun 1993, distandarkan IETF dalam RFC 2131 dan RFC 2132, dan kini satu-satunya yang dipakai luas."
          }
        ],
        "id": "m212-s02"
      },
      {
        "title": "Proses DORA",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Klien yang baru bergabung menyiarkan (broadcast) pesan DHCPDISCOVER. Server DHCP menjawab dengan DHCPOFFER berisi tawaran parameter. Klien memilih satu tawaran dan mengirim DHCPREQUEST ke server terpilih, yang juga memberi tahu server lain bahwa tawarannya ditolak. Server menutup dengan DHCPACK berisi konfigurasi lengkap dan mencatatnya di database lease. Ringkasannya Discover, Offer, Request, Acknowledge."
          }
        ],
        "id": "m212-s03"
      },
      {
        "title": "Pesan DHCP lainnya",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "DHCPNAK dikirim server bila klien meminta alamat yang salah atau kedaluwarsa. DHCPDECLINE dikirim klien bila alamat yang ditawarkan ternyata sudah dipakai di jaringan. DHCPRELEASE dikirim klien yang tidak lagi memerlukan alamatnya. DHCPINFORM dipakai klien yang sudah punya IP tetapi masih perlu informasi konfigurasi tambahan."
          }
        ],
        "id": "m212-s04"
      },
      {
        "title": "Lease dan timer",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Alamat IP dari DHCP disewa (lease) dalam waktu tertentu dan harus diperbarui sebelum habis. Ada dua timer: T1 (renewing) pada sekitar separuh masa sewa, saat klien meminta perpanjangan ke server yang sama, dan T2 (rebinding) pada sekitar 87,5 persen masa sewa, saat klien menyiarkan permintaan ke server mana pun. Jika sewa habis tanpa perpanjangan, klien harus berhenti memakai alamat itu."
          }
        ],
        "id": "m212-s05"
      },
      {
        "title": "DHCP relay agent",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Seluruh pesan DHCP awal memakai broadcast sehingga tidak melewati router ke jaringan lain. Agar satu server DHCP dapat melayani banyak jaringan, dipasang DHCP relay agent yang meneruskan pesan DHCP antarjaringan. Router Cisco maupun server Windows yang berfungsi sebagai router sudah menyediakan fitur relay."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "DORA: Discover -> Offer -> Request -> Acknowledge | T1 = 50% masa sewa (renew), T2 = 87,5% masa sewa (rebind)"
          }
        ],
        "id": "m212-s06"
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
                "question": "Pesan DHCP pertama yang dikirim klien untuk mencari server adalah?",
                "options": [
                  "DHCPRELEASE",
                  "DHCPOFFER",
                  "DHCPDISCOVER",
                  "DHCPACK"
                ],
                "answer": 2,
                "explanation": "Klien menyiarkan DHCPDISCOVER untuk menemukan server DHCP lokal. Pesan OFFER adalah balasan server."
              },
              {
                "question": "Mengapa DHCP relay agent diperlukan?",
                "options": [
                  "Karena klien tidak boleh memakai lease",
                  "Karena server DHCP harus berada di internet",
                  "Karena pesan DHCP awal memakai broadcast yang tidak melewati router ke jaringan lain",
                  "Karena DHCP tidak mendukung alamat IP"
                ],
                "answer": 2,
                "explanation": "Broadcast dibatasi pada satu jaringan, sehingga relay agent meneruskan pesan DHCP antarjaringan ke server pusat."
              },
              {
                "question": "Klien mengirim DHCPDECLINE ketika?",
                "options": [
                  "Alamat yang ditawarkan ternyata sudah dipakai perangkat lain",
                  "Klien ingin berpindah gateway",
                  "Server mengirim DHCPACK pertama kali",
                  "Lease baru saja diperpanjang"
                ],
                "answer": 0,
                "explanation": "DHCPDECLINE memberi tahu server bahwa alamat yang diberikan konflik karena sudah dipakai di jaringan."
              }
            ]
          }
        ],
        "id": "m212-s07"
      }
    ]
  },
  {
    "id": 213,
    "courseId": "JK",
    "group": "Jaringan Komputer",
    "title": "DNS (Domain Name System)",
    "description": "Jelaskan alur resolusi nama domain hierarkis, tipe record DNS utama, dan langkah verifikasi konfigurasi DNS.",
    "steps": [
      {
        "title": "Hierarki resolusi nama domain",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "DNS menerjemahkan nama domain yang mudah dibaca manusia menjadi alamat IP. Saat cache lokal kosong, resolver menanyakan secara bertahap dari Root Server, TLD Server (.id, .com), hingga Authoritative Name Server milik domain tujuan."
          }
        ],
        "id": "m213-s01"
      },
      {
        "title": "Tipe record DNS yang paling sering dipakai",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Record A memetakan nama domain ke alamat IPv4, AAAA ke IPv6, CNAME membuat alias ke nama domain lain, MX menentukan server surat elektronik, dan PTR memetakan balik alamat IP ke nama domain."
          }
        ],
        "id": "m213-s02"
      },
      {
        "title": "Cache, TTL, dan pemeriksaan gangguan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Nilai TTL (Time To Live) menentukan berapa lama jawaban DNS disimpan di cache sebelum ditanyakan ulang. Untuk mendiagnosis gangguan, gunakan perintah nslookup atau dig untuk membedakan masalah resolusi DNS dari masalah konektivitas IP."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Record inti: A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail), NS (nameserver) | Port 53 UDP/TCP"
          }
        ],
        "id": "m213-s03"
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
                "question": "Tipe record DNS mana yang memetakan nama domain langsung ke alamat IPv4?",
                "options": [
                  "TXT",
                  "MX",
                  "A",
                  "CNAME"
                ],
                "answer": 2,
                "explanation": "Record A (Address) menyimpan pemetaan nama host ke alamat IPv4."
              },
              {
                "question": "Apa fungsi nilai TTL (Time To Live) pada sebuah record DNS?",
                "options": [
                  "Menentukan kecepatan transfer file HTTP",
                  "Mengenkripsi permintaan DNS secara otomatis",
                  "Menentukan jumlah hop maksimum router",
                  "Menentukan durasi penyimpanan hasil resolusi DNS di cache sebelum diminta ulang"
                ],
                "answer": 3,
                "explanation": "TTL memberi tahu resolver berapa detik jawaban DNS boleh disimpan dalam cache."
              },
              {
                "question": "Jika ping ke alamat IP server berhasil tetapi membuka nama domainnya gagal, sumber masalah yang paling mungkin adalah?",
                "options": [
                  "Konfigurasi atau layanan DNS bermasalah",
                  "Kartu jaringan (NIC) rusak",
                  "Switch mengalami loop",
                  "Kabel jaringan putus"
                ],
                "answer": 0,
                "explanation": "Konektivitas IP sudah berjalan; kegagalan hanya pada nama domain menandakan masalah resolusi DNS."
              }
            ]
          }
        ],
        "id": "m213-s04"
      }
    ]
  },
  {
    "id": 214,
    "courseId": "JK",
    "group": "Jaringan Komputer",
    "title": "Firewall dan Keamanan Jaringan",
    "description": "Rancang aturan penyaringan lalu lintas memakai firewall stateful dan prinsip least privilege untuk mengamankan jaringan.",
    "steps": [
      {
        "title": "Packet filtering vs Stateful firewall",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Firewall packet filtering memeriksa tiap paket secara terpisah berdasarkan IP sumber/tujuan, protokol, dan port. Stateful firewall juga mencatat status koneksi aktif sehingga paket balasan dari sesi sah otomatis diizinkan tanpa membuka port lebar-lebar."
          }
        ],
        "id": "m214-s01"
      },
      {
        "title": "Urutan aturan dan prinsip default deny",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Firewall mengevaluasi aturan dari atas ke bawah dan berhenti pada aturan pertama yang cocok. Praktik aman memakai kebijakan default deny di baris terakhir, lalu hanya mengizinkan layanan yang benar-benar diperlukan di atasnya."
          }
        ],
        "id": "m214-s02"
      },
      {
        "title": "Segmentasi dengan DMZ",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Server yang diakses publik seperti web server sebaiknya ditempatkan di zona DMZ yang terpisah dari jaringan internal. Jika server publik diretas, penyerang tidak langsung mendapat akses bebas ke jaringan lokal."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Evaluasi aturan: Top-down first match -> Explicit Allow layanan perlu -> Implicit/Default Deny"
          }
        ],
        "id": "m214-s03"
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
                "question": "Mengapa urutan baris aturan (rule order) pada firewall sangat menentukan hasil penyaringan?",
                "options": [
                  "Urutan hanya memengaruhi tampilan log",
                  "Firewall memproses aturan dari atas ke bawah dan menerapkan aturan pertama yang cocok",
                  "Firewall selalu memilih aturan dengan nomor baris terbesar",
                  "Firewall menggabungkan semua aturan menjadi satu"
                ],
                "answer": 1,
                "explanation": "Karena prinsip first match, aturan allow atau deny yang terlalu umum di baris atas akan menutupi aturan spesifik di bawahnya."
              },
              {
                "question": "Apa kelebihan Stateful Firewall dibanding Stateless Packet Filtering biasa?",
                "options": [
                  "Menghapus kebutuhan enkripsi TLS",
                  "Menggantikan fungsi router sepenuhnya",
                  "Tidak memerlukan alamat IP",
                  "Melacak status sesi koneksi aktif sehingga dapat memvalidasi paket balasan secara kontekstual"
                ],
                "answer": 3,
                "explanation": "Stateful inspection memeriksa tabel sesi untuk memastikan paket merupakan bagian dari koneksi yang sah."
              },
              {
                "question": "Apa tujuan menempatkan server publik di dalam zona DMZ?",
                "options": [
                  "Mengisolasi server yang terbuka ke internet agar tidak langsung terhubung ke jaringan internal",
                  "Menghilangkan kebutuhan alamat IP publik",
                  "Mengizinkan semua port masuk ke komputer karyawan",
                  "Mempercepat kecepatan Wi-Fi kantor"
                ],
                "answer": 0,
                "explanation": "DMZ membatasi dampak serangan jika server publik berhasil disusupi."
              }
            ]
          }
        ],
        "id": "m214-s04"
      }
    ]
  },
  {
    "id": 215,
    "courseId": "JK",
    "group": "Jaringan Komputer",
    "title": "Wireless Network",
    "description": "Jelaskan dasar jaringan nirkabel, standar IEEE 802.11, mode konfigurasi BSS, ESS, dan IBSS, serta jenis antena dan perangkat pendukung.",
    "steps": [
      {
        "title": "Gambaran umum wireless",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Teknologi wireless berasal dari kalangan militer Amerika Serikat dan memakai teknologi spread spectrum. Harga perangkat terus turun dengan kualitas yang makin baik. Keuntungannya hemat waktu pemasangan dan fleksibel karena pengguna bebas berpindah tempat."
          }
        ],
        "id": "m215-s01"
      },
      {
        "title": "Organisasi dan standar",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "FCC (Federal Communications Commission, berdiri 1934) adalah badan pemerintah Amerika Serikat yang mengatur spektrum dan daya frekuensi radio, termasuk pita ISM dan UNII. IEEE membuat standar teknologi informasi, termasuk Ethernet (802.3) dan wireless LAN (802.11), dengan batas aturan FCC."
          }
        ],
        "id": "m215-s02"
      },
      {
        "title": "Standar IEEE 802.11",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "IEEE 802.11 awal berkecepatan 1 dan 2 Mbps pada 2,4 GHz. 802.11b berkecepatan sampai 11 Mbps pada 2,4 GHz. 802.11a berkecepatan sampai 54 Mbps pada 5 GHz. 802.11g berkecepatan sampai 54 Mbps pada 2,4 GHz. Standar yang lebih baru seperti 802.11n dan 802.11ac menambah kecepatan, tetapi materi pertemuan ini berfokus pada empat standar awal."
          }
        ],
        "id": "m215-s03"
      },
      {
        "title": "Aplikasi dan peralatan",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Aplikasi wireless LAN meliputi akses jaringan, perluasan jaringan, konektivitas antargedung, last mile data delivery, mobilitas, serta kantor kecil dan kantor bergerak. Peralatan utamanya wireless client device (misalnya kartu jaringan nirkabel), access point, dan antena."
          }
        ],
        "id": "m215-s04"
      },
      {
        "title": "Tiga mode konfigurasi",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Basic Service Set (BSS) adalah satu access point beserta kliennya. Extended Service Set (ESS) adalah beberapa BSS yang dihubungkan sehingga cakupan lebih luas dan klien dapat berpindah antar-AP. Independent Basic Service Set (IBSS) adalah mode ad hoc tanpa access point, yaitu klien langsung berhubungan satu sama lain."
          }
        ],
        "id": "m215-s05"
      },
      {
        "title": "Jenis antena dan aksesori",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Antena mengubah sinyal frekuensi tinggi menjadi gelombang di udara. Omni-directional (dipole) memancar ke segala arah dan paling banyak dipakai. Semi-directional (patch, panel, Yagi) memancar hemispherical dan umumnya dipasang di dinding. Highly-directional (parabolic dish, grid) memiliki beam tersempit dan gain tertinggi untuk jarak jauh, point-to-point bisa mencapai sekitar 42 km. Aksesorinya antara lain RF amplifier, attenuator, lightning arrestor, konektor, kabel, dan splitter."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "802.11b: 11 Mbps, 2,4 GHz | 802.11a: 54 Mbps, 5 GHz | 802.11g: 54 Mbps, 2,4 GHz | Mode: BSS, ESS, IBSS"
          }
        ],
        "id": "m215-s06"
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
                "question": "Standar IEEE 802.11 mana yang bekerja pada frekuensi 5 GHz dengan kecepatan sampai 54 Mbps?",
                "options": [
                  "802.11 awal",
                  "802.11b",
                  "802.11a",
                  "802.11g"
                ],
                "answer": 2,
                "explanation": "802.11a memakai pita 5 GHz, sedangkan 802.11b dan 802.11g memakai 2,4 GHz."
              },
              {
                "question": "Mode konfigurasi wireless tanpa access point, saat klien langsung berhubungan satu sama lain, disebut?",
                "options": [
                  "IBSS",
                  "UNII",
                  "BSS",
                  "ESS"
                ],
                "answer": 0,
                "explanation": "IBSS (Independent Basic Service Set) adalah mode ad hoc tanpa access point."
              },
              {
                "question": "Jenis antena yang paling cocok untuk koneksi point-to-point jarak jauh adalah?",
                "options": [
                  "Dipole",
                  "Highly-directional seperti parabolic dish",
                  "Antena internal laptop",
                  "Omni-directional"
                ],
                "answer": 1,
                "explanation": "Antena highly-directional memiliki beam sempit dan gain tinggi sehingga ideal untuk jarak jauh."
              }
            ]
          }
        ],
        "id": "m215-s07"
      }
    ]
  },
  {
    "id": 216,
    "courseId": "JK",
    "group": "Jaringan Komputer",
    "title": "VPN (Virtual Private Network)",
    "description": "Jelaskan mekanisme tunneling dan enkripsi pada VPN serta bedakan Site-to-Site VPN dan Remote Access VPN.",
    "steps": [
      {
        "title": "Tunneling dan enkripsi di jaringan publik",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "VPN membangun jalur terenkripsi (tunnel) di atas jaringan publik seperti internet. Paket privat dibungkus (enkapsulasi) dan dienkripsi sehingga pihak di jalur publik tidak dapat membaca maupun mengubah isinya."
          }
        ],
        "id": "m216-s01"
      },
      {
        "title": "Site-to-Site vs Remote Access VPN",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Site-to-Site VPN menghubungkan dua jaringan kantor tetap melalui gateway/router (misalnya kantor pusat dan cabang). Remote Access VPN menghubungkan perangkat pengguna individu (laptop atau ponsel) ke jaringan internal organisasi dari lokasi mana saja."
          }
        ],
        "id": "m216-s02"
      },
      {
        "title": "Protokol VPN umum",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "IPsec sering dipakai untuk Site-to-Site karena bekerja di lapisan jaringan (Layer 3). OpenVPN dan WireGuard banyak dipakai untuk Remote Access maupun antarsitus karena konfigurasi fleksibel, enkripsi kuat, dan kinerja efisien."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "VPN = Enkapsulasi (Tunneling) + Enkripsi (Kerahasiaan) + Autentikasi + Integritas Paket"
          }
        ],
        "id": "m216-s03"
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
                "question": "Jenis VPN mana yang paling tepat untuk menghubungkan jaringan kantor pusat dan kantor cabang secara permanen lewat router?",
                "options": [
                  "VLAN lokal tanpa routing",
                  "Site-to-Site VPN",
                  "Remote Access VPN berbasis browser",
                  "Proxy HTTP tanpa enkripsi"
                ],
                "answer": 1,
                "explanation": "Site-to-Site VPN menghubungkan dua gateway jaringan sehingga perangkat di kedua kantor bisa saling berkomunikasi transparan."
              },
              {
                "question": "Apa peran enkapsulasi (tunneling) dalam cara kerja VPN?",
                "options": [
                  "Memperbesar ukuran MTU fisik kabel",
                  "Mengubah alamat MAC pengirim menjadi alamat publik",
                  "Menghapus header IP tujuan",
                  "Membungkus paket jaringan privat di dalam paket baru agar dapat melintasi jaringan publik"
                ],
                "answer": 3,
                "explanation": "Tunneling membungkus paket internal (yang sudah dienkripsi) dalam header publik agar bisa dirutekan lewat internet."
              },
              {
                "question": "Selain kerahasiaan data lewat enkripsi, jaminan keamanan apa lagi yang diberikan VPN modern seperti IPsec atau WireGuard?",
                "options": [
                  "Penghapusan seluruh virus pada laptop pengguna",
                  "Penambahan kapasitas bandwidth ISP",
                  "Penggantian sistem operasi server",
                  "Autentikasi pihak yang terhubung dan pemeriksaan integritas paket"
                ],
                "answer": 3,
                "explanation": "VPN memverifikasi identitas rekan koneksi dan memastikan paket tidak dimodifikasi selama transit."
              }
            ]
          }
        ],
        "id": "m216-s04"
      }
    ]
  },
  {
    "id": 217,
    "courseId": "JK",
    "group": "Jaringan Komputer",
    "title": "QoS (Quality of Service)",
    "description": "Terapkan klasifikasi, penandaan, dan penjadwalan antrean QoS untuk menjaga kinerja lalu lintas sensitif latensi.",
    "steps": [
      {
        "title": "Parameter utama kualitas layanan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "QoS mengelola empat metrik utama: bandwidth (kapasitas), delay/latensi (waktu tempuh), jitter (variasi latensi antar paket), dan packet loss (persentase paket hilang). Layanan suara dan video real-time sangat sensitif terhadap delay dan jitter."
          }
        ],
        "id": "m217-s01"
      },
      {
        "title": "Tahapan kerja QoS",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Lalu lintas terlebih dulu diklasifikasikan berdasarkan aplikasi, port, atau subnet, lalu ditandai (misalnya nilai DSCP pada header IP). Router kemudian menerapkan antrean prioritas, traffic shaping (menahan ledakan paket), atau policing (membuang paket berlebih)."
          }
        ],
        "id": "m217-s02"
      },
      {
        "title": "Perbedaan Policing dan Shaping",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Traffic policing membuang atau menurunkan prioritas paket segera saat melampaui batas laju. Traffic shaping menampung paket berlebih di buffer sementara agar keluar dengan laju lebih rata, sehingga mengurangi packet loss tetapi sedikit menambah delay."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Alur QoS: Classification -> Marking (DSCP/CoS) -> Queuing / Shaping / Policing"
          }
        ],
        "id": "m217-s03"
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
                "question": "Metrik QoS mana yang menggambarkan variasi waktu kedatangan antar paket dan sangat mengganggu panggilan suara (VoIP)?",
                "options": [
                  "MAC table",
                  "Jitter",
                  "Subnet mask",
                  "MTU"
                ],
                "answer": 1,
                "explanation": "Jitter yang tinggi membuat paket suara datang tidak beraturan sehingga audio terputus-putus."
              },
              {
                "question": "Apa perbedaan utama antara Traffic Shaping dan Traffic Policing?",
                "options": [
                  "Shaping hanya bekerja pada jaringan tanpa IP",
                  "Keduanya selalu membuang semua paket UDP",
                  "Shaping menahan paket berlebih di buffer agar keluar rata, sedangkan Policing langsung membuang atau menandai ulang paket berlebih",
                  "Policing menambah bandwidth fisik kabel"
                ],
                "answer": 2,
                "explanation": "Shaping meratakan laju dengan antrean buffer, sementara policing memotong langsung lalu lintas di atas ambang."
              },
              {
                "question": "Mengapa lalu lintas konferensi video dan VoIP diberi prioritas antrean lebih tinggi daripada unduhan berkas besar?",
                "options": [
                  "VoIP selalu membutuhkan bandwidth lebih besar dari semua layanan lain",
                  "Unduhan berkas tidak bisa melewati router",
                  "TCP tidak mendukung mekanisme QoS",
                  "Unduhan berkas memakai TCP yang toleran terhadap sedikit penundaan, sedangkan VoIP sensitif terhadap latensi real-time"
                ],
                "answer": 3,
                "explanation": "Layanan real-time rusak bila tertunda, sedangkan transfer berkas tetap tuntas dengan baik meski sedikit melambat."
              }
            ]
          }
        ],
        "id": "m217-s04"
      }
    ]
  },
  {
    "id": 218,
    "courseId": "JK",
    "group": "Jaringan Komputer",
    "title": "Troubleshooting Jaringan Komputer",
    "description": "Terapkan langkah sistematis troubleshooting jaringan, mulai dari identifikasi masalah, pemeriksaan fisik, uji konektivitas, sampai dokumentasi, serta bedakan kabel straight-through dan crossover.",
    "steps": [
      {
        "title": "Dasar yang perlu dipahami dan langkah umum",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Memahami topologi (bus, star, ring, mesh) dan model OSI membantu menemukan sumber masalah, misalnya topologi star lebih andal karena kegagalan satu perangkat tidak memengaruhi seluruh jaringan. Langkah umum troubleshooting ada lima: identifikasi masalah, pemeriksaan fisik, uji konektivitas, tinjau konfigurasi perangkat, dan analisis log."
          }
        ],
        "id": "m218-s01"
      },
      {
        "title": "Identifikasi masalah",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Tentukan dulu apa yang tidak berfungsi: internet putus, koneksi ke server lambat, atau satu perangkat tidak bisa bergabung. Kumpulkan informasi seperti gejala, waktu kejadian, dan perubahan konfigurasi terbaru. Deskripsikan masalah dengan jelas (lokasi, perangkat terdampak, perilaku tidak normal) dan catat perangkat yang terlibat, seperti komputer, router, switch, atau kabel."
          }
        ],
        "id": "m218-s02"
      },
      {
        "title": "Pemeriksaan fisik dan jenis kabel",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Periksa kabel dari sobek, patah, atau terlipat, pastikan konektor terpasang kencang, dan pastikan router atau switch menyala. Kabel straight-through (urutan sama di kedua ujung, T568A-T568A atau T568B-T568B) dipakai untuk perangkat berbeda jenis, misalnya komputer ke switch atau router ke switch. Kabel crossover (satu ujung T568A, ujung lain T568B) dipakai untuk perangkat sejenis, misalnya komputer ke komputer atau switch ke switch."
          }
        ],
        "id": "m218-s03"
      },
      {
        "title": "Uji konektivitas dan konfigurasi",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Gunakan ping dan traceroute untuk menguji koneksi ke perangkat lain dan perhatikan latency serta packet loss. Verifikasi alamat IP, subnet mask, default gateway, dan DNS, serta pastikan alamat IP valid. Gunakan Wireshark untuk menganalisis lalu lintas dan iPerf untuk mengukur kecepatan transfer, latensi, dan throughput."
          }
        ],
        "id": "m218-s04"
      },
      {
        "title": "Masalah kecepatan dan keamanan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Kecepatan lambat dapat disebabkan perangkat usang, koneksi internet lemah, atau lalu lintas tinggi. Tindakannya memastikan router dan switch berkapasitas cukup, mempertimbangkan peningkatan layanan atau provider, dan memeriksa apakah firewall atau antivirus memperlambat jaringan. Untuk keamanan, aktifkan firewall, pakai kata sandi kuat dan unik, pasang antivirus dan anti-malware, serta pantau aktivitas jaringan."
          }
        ],
        "id": "m218-s05"
      },
      {
        "title": "Optimalisasi, dokumentasi, dan pencegahan",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Optimalkan kinerja dengan analisis lalu lintas, pengaturan bandwidth yang memprioritaskan lalu lintas penting, konfigurasi router yang efisien, dan pembaruan perangkat lunak. Setelah perbaikan konfigurasi (identifikasi, ubah, uji, dokumentasikan), catat semua tindakan, konfigurasi yang diubah, dan hasilnya dalam laporan yang jelas. Pencegahan meliputi pemeliharaan rutin, cadangan data, pemantauan jaringan, dan pelatihan pengguna."
          }
        ],
        "id": "m218-s06"
      },
      {
        "title": "Studi kasus Citra Digital",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Perusahaan Citra Digital mengalami masalah konektivitas yang menurunkan produktivitas karyawan. Tim IT memeriksa koneksi fisik, memeriksa perangkat jaringan, dan menganalisis lalu lintas jaringan. Setelah penyebab ditemukan, masalah konektivitas teratasi dan kinerja jaringan meningkat. Pelajarannya: bekerja berurutan dari lapisan fisik ke atas lebih efektif daripada menebak."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Alur: Identifikasi -> Cek fisik -> Uji konektivitas -> Cek konfigurasi -> Analisis log | Straight-through: perangkat berbeda jenis | Crossover: perangkat sejenis"
          }
        ],
        "id": "m218-s07"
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
                "question": "Langkah pertama troubleshooting jaringan yang tepat adalah?",
                "options": [
                  "Menaikkan bandwidth langganan",
                  "Mengganti semua perangkat",
                  "Mengidentifikasi dan mendeskripsikan masalah secara jelas",
                  "Menginstal ulang sistem operasi"
                ],
                "answer": 2,
                "explanation": "Tanpa mengetahui gejala, lokasi, dan perangkat terdampak, perbaikan hanya berupa tebakan."
              },
              {
                "question": "Menurut materi, kabel apa yang dipakai untuk menghubungkan dua switch (perangkat sejenis)?",
                "options": [
                  "Kabel koaksial",
                  "Kabel serial",
                  "Straight-through",
                  "Crossover"
                ],
                "answer": 3,
                "explanation": "Perangkat sejenis memakai crossover (T568A di satu ujung, T568B di ujung lain). Perangkat modern sering mendeteksi otomatis (Auto-MDIX), tetapi aturan dasar ini tetap menjadi acuan."
              },
              {
                "question": "Alat sederhana apa yang dipakai untuk menguji apakah perangkat lain dapat dijangkau dan mengukur latency serta packet loss?",
                "options": [
                  "Crimping tool",
                  "Lightning arrestor",
                  "Parabolic dish",
                  "Ping"
                ],
                "answer": 3,
                "explanation": "Ping mengirim paket ICMP echo dan melaporkan waktu tempuh serta paket yang hilang. Traceroute melengkapinya dengan menunjukkan jalur."
              }
            ]
          }
        ],
        "id": "m218-s08"
      }
    ]
  },
  {
    "id": 219,
    "courseId": "JK",
    "group": "Jaringan Komputer",
    "title": "Redundansi dan High Availability",
    "description": "Rancang topologi jaringan tanpa titik kegagalan tunggal memakai redundansi jalur, STP, dan FHRP (HSRP/VRRP).",
    "steps": [
      {
        "title": "Menghilangkan Single Point of Failure (SPOF)",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "High Availability (HA) menjaga layanan tetap berjalan meski satu perangkat atau tautan rusak. Caranya dengan menyediakan perangkat, jalur kabel, atau catu daya cadangan sehingga tidak ada satu komponen tunggal yang melumpuhkan seluruh jaringan."
          }
        ],
        "id": "m219-s01"
      },
      {
        "title": "Redundansi Layer 2 dan Layer 3",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pada Layer 2 (switch), tautan ganda memerlukan Spanning Tree Protocol (STP/RSTP) untuk mencegah broadcast storm akibat loop, atau Link Aggregation (LACP) untuk menggabungkan beberapa tautan fisik. Pada Layer 3, protokol seperti HSRP atau VRRP menyediakan satu IP gateway virtual yang dibagi dua router."
          }
        ],
        "id": "m219-s02"
      },
      {
        "title": "Uji failover secara berkala",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Redundansi hanya efektif jika mekanisme perpindahan (failover) benar-benar diuji. Simulasikan pemutusan jalur utama untuk memastikan lalu lintas berpindah otomatis dalam batas waktu yang dapat diterima."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Availability = MTBF / (MTBF + MTTR) | Layer 2: RSTP/LACP | Layer 3: VRRP/HSRP"
          }
        ],
        "id": "m219-s03"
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
                "question": "Apa tujuan utama protokol FHRP seperti HSRP atau VRRP pada jaringan kantor?",
                "options": [
                  "Menghapus kebutuhan tabel routing",
                  "Menyediakan alamat IP gateway default virtual yang tetap aktif bila router utama gagal",
                  "Mengenkripsi seluruh lalu lintas LAN",
                  "Menggantikan server DNS lokal"
                ],
                "answer": 1,
                "explanation": "FHRP membuat router cadangan mengambil alih IP gateway virtual secara otomatis tanpa mengubah konfigurasi host."
              },
              {
                "question": "Mengapa menambahkan kabel redundan antar switch tanpa STP atau Link Aggregation berbahaya?",
                "options": [
                  "Router tidak bisa terhubung ke internet",
                  "Switch otomatis menghapus VLAN",
                  "Dapat memicu loop Layer 2 dan broadcast storm yang melumpuhkan jaringan",
                  "Alamat IP semua komputer berubah otomatis"
                ],
                "answer": 2,
                "explanation": "Frame broadcast pada loop Layer 2 tidak punya TTL sehingga terus berputar dan menghabiskan kapasitas switch."
              },
              {
                "question": "Istilah untuk satu komponen jaringan yang jika rusak langsung menghentikan seluruh layanan disebut?",
                "options": [
                  "Load Balancer",
                  "Default Gateway",
                  "Access Control List",
                  "Single Point of Failure (SPOF)"
                ],
                "answer": 3,
                "explanation": "SPOF adalah komponen tanpa cadangan yang kegagalannya langsung memutus ketersediaan sistem."
              }
            ]
          }
        ],
        "id": "m219-s04"
      }
    ]
  },
  {
    "id": 220,
    "courseId": "JK",
    "group": "Jaringan Komputer",
    "title": "Virtualisasi Jaringan",
    "description": "Jelaskan konsep virtualisasi jaringan (VLAN, vSwitch, NFV, dan SDN) serta manfaatnya bagi fleksibilitas infrastruktur.",
    "steps": [
      {
        "title": "Memisahkan jaringan logis dari perangkat fisik",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Virtualisasi jaringan memungkinkan beberapa jaringan logis yang terisolasi berjalan di atas satu infrastruktur fisik yang sama. Contoh paling dasar adalah VLAN di Layer 2 dan VRF di Layer 3, hingga virtual switch (vSwitch) di dalam hypervisor."
          }
        ],
        "id": "m220-s01"
      },
      {
        "title": "SDN dan NFV",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Software-Defined Networking (SDN) memisahkan control plane (pengambil keputusan rute) dari data plane (penerus paket) sehingga kebijakan jaringan dikelola terpusat lewat controller. Network Functions Virtualization (NFV) menjalankan fungsi seperti firewall, router, dan load balancer sebagai perangkat lunak di server standar."
          }
        ],
        "id": "m220-s02"
      },
      {
        "title": "Keuntungan operasional dan hal yang perlu dijaga",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Provisioning jaringan baru menjadi jauh lebih cepat tanpa menarik kabel fisik baru. Meski begitu, pengelola tetap wajib memantau kapasitas host fisik dan keamanan controller karena satu celah pada lapisan virtualisasi dapat berdampak ke banyak segmen sekaligus."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "SDN: Control Plane (terpusat) dipisah dari Data Plane (perangkat) | NFV: fungsi jaringan berbasis perangkat lunak"
          }
        ],
        "id": "m220-s03"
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
                "question": "Apa gagasan utama di balik arsitektur Software-Defined Networking (SDN)?",
                "options": [
                  "Menonaktifkan protokol IP pada server",
                  "Memisahkan control plane dari data plane agar pengelolaan jaringan terpusat dan dapat diprogram",
                  "Menghapus seluruh switch fisik dari pusat data",
                  "Mengganti kabel serat optik dengan Wi-Fi"
                ],
                "answer": 1,
                "explanation": "SDN memusatkan logika kontrol di controller sementara perangkat jaringan fokus meneruskan paket."
              },
              {
                "question": "Apa perbedaan utama antara NFV dan perangkat jaringan tradisional?",
                "options": [
                  "NFV melarang penggunaan VLAN",
                  "NFV tidak memerlukan konfigurasi keamanan",
                  "NFV menjalankan fungsi seperti firewall dan load balancer sebagai perangkat lunak virtual di server standar",
                  "NFV hanya bekerja tanpa sistem operasi"
                ],
                "answer": 2,
                "explanation": "NFV menggantikan appliance perangkat keras khusus dengan fungsi jaringan tervirtualisasi."
              },
              {
                "question": "Komponen apa di dalam hypervisor yang menghubungkan lalu lintas antar mesin virtual (VM) pada satu server fisik?",
                "options": [
                  "DNS Resolver",
                  "Modem DSL",
                  "Repeater analog",
                  "Virtual Switch (vSwitch)"
                ],
                "answer": 3,
                "explanation": "vSwitch bekerja di dalam hypervisor untuk meneruskan frame antar VM maupun ke antarmuka fisik host."
              }
            ]
          }
        ],
        "id": "m220-s04"
      }
    ]
  },
  {
    "id": 221,
    "courseId": "JK",
    "group": "Jaringan Komputer",
    "title": "Praktik Terbaik Keamanan Jaringan",
    "description": "Terapkan praktik terbaik keamanan jaringan: pengendalian akses dan autentikasi, kebijakan dan konfigurasi aman, perlindungan dari malware, kriptografi, pemantauan, serta respon insiden.",
    "steps": [
      {
        "title": "Mengelola akses dan autentikasi",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Mengelola akses dengan benar adalah kunci melindungi jaringan, dan penyalahgunaan akses dapat menyebabkan kerugian besar. Solusinya kontrol akses berbasis peran (RBAC) dan autentikasi kuat. Autentikasi mengonfirmasi identitas pengguna sebelum memberi akses, memakai password, token, biometrik, atau multi-factor authentication (MFA), sehingga risiko akses tidak sah dan pencurian data berkurang."
          }
        ],
        "id": "m221-s01"
      },
      {
        "title": "Manajemen hak akses dan kata sandi",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Hak akses menentukan aktivitas yang diizinkan bagi pengguna dan harus ditinjau berkala. Prinsip yang baik adalah memberi hak seminimal yang dibutuhkan. Untuk kata sandi, gunakan kombinasi huruf, angka, dan simbol, hindari kata sandi yang mudah ditebak, dan jangan memakai kata sandi yang sama untuk banyak akun."
          }
        ],
        "id": "m221-s02"
      },
      {
        "title": "Mengidentifikasi ancaman dan memantau jaringan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Ancaman diidentifikasi lewat analisis perilaku jaringan (pola abnormal, misalnya banyak permintaan dari IP tak dikenal), audit keamanan, dan deteksi malware. Pemantauan aktivitas jaringan mencakup deteksi anomali, identifikasi aktivitas berbahaya, analisis lalu lintas, analisis log, pemantauan pengguna, dan deteksi intrusi dengan IDS secara real time."
          }
        ],
        "id": "m221-s03"
      },
      {
        "title": "Analisis kerentanan, kebijakan, dan konfigurasi aman",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pemindai kerentanan menemukan kelemahan sistem, lalu perbaikannya lewat pembaruan sistem operasi dan perangkat lunak. Kebijakan keamanan adalah dokumen yang menjelaskan cara jaringan dilindungi (akses data, sistem, perangkat) dan harus ditinjau berkala. Konfigurasi aman berarti mengaktifkan firewall, membatasi akses, memakai autentikasi kuat, dan memperbarui firmware router, switch, serta firewall."
          }
        ],
        "id": "m221-s04"
      },
      {
        "title": "Perlindungan malware dan kriptografi",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Malware dapat merusak data, mencuri informasi, dan mengganggu layanan, sehingga perlu antivirus yang selalu diperbarui dan pembaruan sistem. Kriptografi mengubah data menjadi kode yang tidak terbaca tanpa kunci. Kriptografi simetris memakai kunci yang sama untuk enkripsi dan dekripsi, sedangkan kriptografi asimetris memakai kunci publik untuk enkripsi dan kunci privat untuk dekripsi."
          }
        ],
        "id": "m221-s05"
      },
      {
        "title": "Deteksi dan respon insiden, backup",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "IDS/IPS memantau lalu lintas dan mengenali aktivitas mencurigakan. Siklus respon insiden: deteksi, analisis, respon (tindakan segera untuk mengurangi dampak), dan pemulihan. Backup melindungi data dari kehilangan: tentukan frekuensi, media, dan metode penyimpanan, serta uji pemulihan secara berkala agar benar-benar berfungsi."
          }
        ],
        "id": "m221-s06"
      },
      {
        "title": "Pelatihan, mitigasi, dan perbaikan berkelanjutan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pelatihan kesadaran keamanan membantu pengguna mengenali phishing dan rekayasa sosial. Mitigasi serangan mencakup deteksi dini, memblokir sumber serangan, memperbaiki kerentanan, dan memulihkan data. Karena ancaman terus berubah, tinjauan berkelanjutan dilakukan lewat analisis log, evaluasi kebijakan, pembaruan keamanan, dan pelatihan."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Autentikasi: password, token, biometrik, MFA | Simetris: satu kunci | Asimetris: kunci publik + privat | Insiden: Deteksi -> Analisis -> Respon -> Pemulihan"
          }
        ],
        "id": "m221-s07"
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
                "question": "Apa keunggulan multi-factor authentication (MFA)?",
                "options": [
                  "Mengganti fungsi firewall",
                  "Menghilangkan kebutuhan kata sandi sama sekali",
                  "Menambah lapisan verifikasi sehingga akses tidak sah lebih sulit meskipun satu faktor bocor",
                  "Mempercepat koneksi internet"
                ],
                "answer": 2,
                "explanation": "MFA menggabungkan beberapa faktor (misalnya password dan token), sehingga pencurian satu faktor saja tidak cukup untuk masuk."
              },
              {
                "question": "Pada kriptografi asimetris, kunci mana yang dipakai untuk mengenkripsi dan mendekripsi?",
                "options": [
                  "Kunci privat untuk enkripsi dan kunci publik untuk dekripsi",
                  "Tidak memakai kunci",
                  "Kunci yang sama untuk keduanya",
                  "Kunci publik untuk enkripsi dan kunci privat untuk dekripsi"
                ],
                "answer": 3,
                "explanation": "Menurut materi, kunci publik mengenkripsi dan kunci privat mendekripsi. Kriptografi simetris memakai satu kunci yang sama."
              },
              {
                "question": "Urutan tahap respon insiden yang benar adalah?",
                "options": [
                  "Deteksi, analisis, respon, pemulihan",
                  "Respon, deteksi, pemulihan, analisis",
                  "Analisis, pemulihan, deteksi, respon",
                  "Pemulihan, respon, analisis, deteksi"
                ],
                "answer": 0,
                "explanation": "Insiden dideteksi, dianalisis untuk menentukan ancaman, ditangani segera untuk mengurangi dampak, lalu sistem dipulihkan ke keadaan normal."
              }
            ]
          }
        ],
        "id": "m221-s08"
      }
    ]
  }
];
