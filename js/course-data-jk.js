window.JK_COURSE_DATA = [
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
  }
];
