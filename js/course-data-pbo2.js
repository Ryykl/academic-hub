window.PBO2_COURSE_DATA = [
  {
    "id": 501,
    "courseId": "PBO2",
    "group": "Pemrograman Berorientasi Obyek 2",
    "title": "Pengantar Object Oriented Programming",
    "description": "Bedakan kelas, obyek, atribut, dan metode, terapkan empat pilar OOP dalam Java, dan kaitkan dengan struktur aplikasi desktop yang akan dibangun.",
    "steps": [
      {
        "title": "Dari prosedural ke berorientasi obyek",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pada pemrograman prosedural, program disusun sebagai kumpulan fungsi yang mengolah data terpisah. Ketika aplikasi membesar, data dan fungsi yang mengubahnya mudah tercecer dan saling merusak. Pemrograman berorientasi obyek (OOP) menyatukan data dan perilaku yang berkaitan dalam satu unit bernama obyek, sehingga program mencerminkan entitas dunia nyata: mahasiswa, buku, transaksi, atau tombol di layar. Aplikasi desktop Java pada mata kuliah ini, yang memiliki jendela, tombol, tabel, dan akses basis data, hampir seluruhnya terbentuk dari obyek yang bekerja sama."
          }
        ],
        "id": "m501-s01"
      },
      {
        "title": "Kelas, obyek, atribut, dan metode",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Kelas (class) adalah cetak biru yang mendefinisikan atribut dan metode. Obyek (object) adalah wujud nyata yang dibuat dari kelas dengan kata kunci new. Dari satu kelas dapat dibuat banyak obyek, masing-masing memiliki nilai atribut sendiri."
          },
          {
            "type": "list",
            "items": [
              "Atribut (field): data milik obyek, misalnya nim, nama, dan ipk.",
              "Metode (method): perilaku yang dapat dilakukan obyek, misalnya tampilkan() atau hitungPredikat().",
              "Konstruktor: metode khusus bernama sama dengan kelas yang dipanggil saat obyek dibuat untuk mengisi keadaan awal.",
              "this: rujukan ke obyek yang sedang menjalankan metode, dipakai untuk membedakan atribut dari parameter bernama sama.",
              "static: anggota milik kelas, bukan milik obyek tertentu, misalnya penghitung jumlah obyek."
            ]
          },
          {
            "type": "snippet",
            "language": "java",
            "code": "public class Mahasiswa {\n    private final String nim;\n    private String nama;\n    private double ipk;\n    private static int jumlah = 0;\n\n    public Mahasiswa(String nim, String nama, double ipk) {\n        this.nim = nim;\n        this.nama = nama;\n        setIpk(ipk);\n        jumlah++;\n    }\n\n    public String getNim() { return nim; }\n    public String getNama() { return nama; }\n    public double getIpk() { return ipk; }\n\n    public void setIpk(double ipk) {\n        if (ipk < 0 || ipk > 4) throw new IllegalArgumentException(\"IPK harus 0 sampai 4\");\n        this.ipk = ipk;\n    }\n\n    public static int getJumlah() { return jumlah; }\n\n    public String tampilkan() {\n        return nim + \" - \" + nama + \" (IPK \" + ipk + \")\";\n    }\n\n    public static void main(String[] args) {\n        Mahasiswa a = new Mahasiswa(\"2024001\", \"Ayu\", 3.6);\n        Mahasiswa b = new Mahasiswa(\"2024002\", \"Budi\", 3.1);\n        System.out.println(a.tampilkan());\n        System.out.println(b.tampilkan());\n        System.out.println(\"Jumlah obyek: \" + Mahasiswa.getJumlah());\n    }\n}",
            "caption": "Kelas Mahasiswa dengan enkapsulasi dan penghitung static.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          }
        ],
        "id": "m501-s02"
      },
      {
        "title": "Empat pilar OOP",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Empat konsep inilah yang membuat OOP berguna ketika program makin besar."
          },
          {
            "type": "list",
            "items": [
              "Enkapsulasi: menyembunyikan atribut (private) dan hanya membuka akses lewat metode, sehingga nilai dapat divalidasi, seperti setIpk di atas.",
              "Pewarisan (inheritance): kelas turunan memakai ulang atribut dan metode kelas induk lewat extends, lalu menambah atau mengubahnya.",
              "Polimorfisme: obyek bertipe induk dapat berperilaku sesuai kelas turunannya karena metode yang dipanggil ditentukan saat program berjalan (overriding).",
              "Abstraksi: menyajikan hanya hal penting lewat kelas abstrak atau interface, dan menyembunyikan detail implementasi."
            ]
          }
        ],
        "id": "m501-s03"
      },
      {
        "title": "Pewarisan, polimorfisme, dan interface",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Contoh berikut memperlihatkan kelas induk Orang, dua kelas turunan, dan polimorfisme. Variabel bertipe Orang di dalam array dapat berisi Mahasiswa maupun Dosen. Pemanggilan info() otomatis memilih versi yang sesuai dengan jenis obyek sebenarnya. Interface (kontrak berisi metode tanpa isi) dipakai bila beberapa kelas yang tidak berhubungan perlu menyediakan kemampuan yang sama, misalnya Comparable atau ActionListener pada Swing."
          },
          {
            "type": "snippet",
            "language": "java",
            "code": "public class DemoPolimorfisme {\n    static class Orang {\n        protected String nama;\n        Orang(String nama) { this.nama = nama; }\n        String info() { return \"Orang: \" + nama; }\n    }\n\n    static class MahasiswaX extends Orang {\n        private final String nim;\n        MahasiswaX(String nama, String nim) { super(nama); this.nim = nim; }\n        @Override String info() { return \"Mahasiswa: \" + nama + \" (\" + nim + \")\"; }\n    }\n\n    static class Dosen extends Orang {\n        private final String nidn;\n        Dosen(String nama, String nidn) { super(nama); this.nidn = nidn; }\n        @Override String info() { return \"Dosen: \" + nama + \" [\" + nidn + \"]\"; }\n    }\n\n    public static void main(String[] args) {\n        Orang[] daftar = { new MahasiswaX(\"Ayu\", \"2024001\"), new Dosen(\"Pak Budi\", \"0412\"), new Orang(\"Tamu\") };\n        for (Orang o : daftar) System.out.println(o.info());\n    }\n}",
            "caption": "Pewarisan dan polimorfisme melalui overriding.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          }
        ],
        "id": "m501-s04"
      },
      {
        "title": "Mengapa ini penting untuk aplikasi desktop",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pada aplikasi Swing, JButton, JTextField, dan JTable adalah obyek dari kelas yang membentuk hierarki pewarisan (semuanya turunan JComponent). Penanganan klik dilakukan dengan obyek yang mengimplementasikan interface ActionListener. Struktur proyek yang baik juga memakai OOP: kelas model (Mahasiswa) menyimpan data, kelas akses data mengurus basis data, dan form hanya mengatur tampilan. Pemisahan tanggung jawab ini akan terus dipakai pada pertemuan GUI, JDBC, dan CRUD."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Kelas = cetak biru (atribut + metode);  Obyek = new Kelas(...);  Pilar: enkapsulasi, pewarisan, polimorfisme, abstraksi"
          }
        ],
        "id": "m501-s05"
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
                "question": "Apa hubungan kelas dan obyek?",
                "options": [
                  "Kelas hanya ada saat program tidak berjalan",
                  "Kelas adalah cetak biru, obyek adalah wujud nyata yang dibuat dari kelas dengan new",
                  "Obyek adalah cetak biru, kelas adalah salinannya",
                  "Keduanya sama persis"
                ],
                "answer": 1,
                "explanation": "Satu kelas dapat melahirkan banyak obyek, masing-masing memiliki nilai atribut sendiri."
              },
              {
                "question": "Atribut dibuat private dan diakses melalui getter dan setter. Konsep ini disebut...",
                "options": [
                  "overloading",
                  "kompilasi",
                  "enkapsulasi",
                  "pewarisan"
                ],
                "answer": 2,
                "explanation": "Enkapsulasi menyembunyikan data dan memberi akses terkendali sehingga nilai dapat divalidasi."
              },
              {
                "question": "Variabel bertipe Orang menyimpan obyek Dosen, lalu info() dipanggil dan yang berjalan adalah versi milik Dosen. Ini contoh...",
                "options": [
                  "enkapsulasi",
                  "overloading konstruktor",
                  "pengecualian",
                  "polimorfisme melalui overriding"
                ],
                "answer": 3,
                "explanation": "Metode yang dieksekusi ditentukan jenis obyek sebenarnya saat program berjalan, bukan tipe variabelnya."
              }
            ]
          }
        ],
        "id": "m501-s06"
      }
    ]
  },
  {
    "id": 502,
    "courseId": "PBO2",
    "group": "Pemrograman Berorientasi Obyek 2",
    "title": "Graphical User Interface (GUI)",
    "description": "Pahami karakteristik GUI: komponen, pemrograman berbasis event, prinsip desain antarmuka, dan pilihan toolkit GUI Java.",
    "steps": [
      {
        "title": "Apa itu GUI dan bedanya dengan CLI",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Antarmuka baris perintah (CLI) meminta pengguna mengetik perintah dan program mengendalikan alur: program bertanya, pengguna menjawab. Pada antarmuka grafis (GUI), pengguna berinteraksi dengan elemen visual (jendela, menu, tombol, kotak teks, tabel) memakai papan ketik dan penunjuk, dan pengguna yang mengendalikan alur. GUI lebih mudah dipelajari dan cocok untuk banyak tugas, tetapi pemrogramannya lebih kompleks karena program harus siap menerima aksi apa pun dari pengguna kapan saja. Aplikasi administrasi, kasir, dan inventaris adalah contoh aplikasi desktop yang hampir selalu memakai GUI."
          }
        ],
        "id": "m502-s01"
      },
      {
        "title": "Karakteristik GUI",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Beberapa ciri khas membedakan program GUI dari program konsol biasa."
          },
          {
            "type": "list",
            "items": [
              "Berbasis komponen: antarmuka dirakit dari komponen siap pakai yang dapat dikonfigurasi dan disusun.",
              "Berbasis event (event-driven): program menunggu kejadian seperti klik, ketikan, atau perubahan ukuran jendela, lalu menjalankan penangan (handler) yang sesuai.",
              "Responsif: antarmuka harus tetap tanggap meskipun ada proses di belakang layar.",
              "Hierarki kontainer: komponen diletakkan dalam kontainer (jendela, panel) yang dapat bersarang.",
              "Konsisten dengan platform: perilaku mengikuti kebiasaan pengguna, misalnya Ctrl+S untuk menyimpan."
            ]
          }
        ],
        "id": "m502-s02"
      },
      {
        "title": "Pemrograman berbasis event",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pada program konsol alurnya linear dari baris pertama ke terakhir. Pada GUI, setelah antarmuka ditampilkan, program masuk ke perulangan penerima event. Setiap aksi pengguna menghasilkan event yang diteruskan ke pendengar (listener) yang didaftarkan pada komponen. Tiga unsur selalu hadir: sumber event (misalnya tombol), obyek event (informasi kejadian), dan listener (kode yang bereaksi). Konsekuensi pentingnya, kode penangan harus singkat. Bila sebuah penangan melakukan pekerjaan lama, seluruh antarmuka membeku karena perulangan event tertahan. Topik ini diperdalam pada pertemuan 5."
          }
        ],
        "id": "m502-s03"
      },
      {
        "title": "Prinsip desain antarmuka yang baik",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Antarmuka yang baik membantu pengguna menyelesaikan tugas dengan sedikit usaha dan sedikit kesalahan."
          },
          {
            "type": "list",
            "items": [
              "Konsistensi: tata letak, istilah, dan warna sama di seluruh form.",
              "Umpan balik: setiap aksi mendapat respons yang terlihat, misalnya pesan berhasil disimpan atau indikator memuat.",
              "Pencegahan kesalahan: batasi input lewat komponen yang sesuai (kotak pilihan untuk nilai tetap, bukan kotak teks bebas).",
              "Pesan galat yang jelas: sebutkan apa yang salah dan cara memperbaikinya.",
              "Pengelompokan dan urutan: kolom terkait diletakkan berdekatan, urutan fokus mengikuti alur pengisian.",
              "Aksesibilitas: kontras cukup, ukuran huruf memadai, dan semua fungsi dapat dijalankan dengan papan ketik."
            ]
          }
        ],
        "id": "m502-s04"
      },
      {
        "title": "Toolkit GUI di Java dan struktur komponennya",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Java menyediakan beberapa toolkit. AWT adalah yang paling awal dan memakai komponen asli platform. Swing dibangun di atas AWT, digambar oleh Java sendiri sehingga tampilannya konsisten di berbagai sistem, dan menjadi fokus mata kuliah ini karena didukung penuh oleh perancang visual NetBeans. JavaFX adalah penerus yang lebih modern dengan dukungan CSS dan FXML. Pada Swing, komponen dikelompokkan menjadi kontainer tingkat atas (JFrame, JDialog), kontainer perantara (JPanel, JScrollPane), dan komponen dasar (JLabel, JButton, JTextField, JComboBox, JTable). Semua komponen Swing diturunkan dari JComponent."
          },
          {
            "type": "snippet",
            "language": "java",
            "code": "import javax.swing.*;\n\npublic class JendelaPertama {\n    public static void main(String[] args) {\n        SwingUtilities.invokeLater(() -> {\n            JFrame frame = new JFrame(\"Jendela Pertama\");\n            frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n            frame.add(new JLabel(\"Halo, Swing!\", SwingConstants.CENTER));\n            frame.setSize(320, 160);\n            frame.setLocationRelativeTo(null);   // di tengah layar\n            frame.setVisible(true);\n        });\n    }\n}",
            "caption": "Jendela Swing paling sederhana.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          },
          {
            "type": "callout",
            "title": "Event Dispatch Thread",
            "text": "Semua pembuatan dan perubahan komponen Swing harus dilakukan di Event Dispatch Thread (EDT). SwingUtilities.invokeLater memastikan hal itu. Pekerjaan lama sebaiknya dijalankan di thread lain, misalnya dengan SwingWorker, agar antarmuka tidak membeku."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "CLI: program mengendalikan alur;  GUI: pengguna mengendalikan alur lewat event;  sumber event -> event -> listener"
          }
        ],
        "id": "m502-s05"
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
                "question": "Perbedaan mendasar alur program GUI dibanding program konsol adalah...",
                "options": [
                  "GUI selalu berjalan lebih cepat",
                  "GUI menunggu event dari pengguna, sehingga alurnya digerakkan oleh event",
                  "GUI tidak memakai variabel",
                  "program konsol tidak dapat membaca input"
                ],
                "answer": 1,
                "explanation": "Pada GUI program masuk ke perulangan penerima event dan bereaksi terhadap aksi pengguna secara tidak berurutan."
              },
              {
                "question": "Mengapa penangan event sebaiknya tidak melakukan pekerjaan yang sangat lama?",
                "options": [
                  "Karena event akan hilang selamanya",
                  "Karena Java melarang perulangan di listener",
                  "Karena antarmuka membeku selama penangan masih berjalan di thread event",
                  "Karena listener hanya boleh memiliki satu baris"
                ],
                "answer": 2,
                "explanation": "Penangan berjalan di Event Dispatch Thread. Selama thread itu sibuk, antarmuka tidak dapat menggambar ulang atau menerima aksi baru."
              },
              {
                "question": "Komponen mana yang termasuk kontainer tingkat atas pada Swing?",
                "options": [
                  "JButton",
                  "JLabel",
                  "JTextField",
                  "JFrame"
                ],
                "answer": 3,
                "explanation": "JFrame dan JDialog adalah jendela tingkat atas. JButton, JLabel, dan JTextField adalah komponen yang diletakkan di dalam kontainer."
              }
            ]
          }
        ],
        "id": "m502-s06"
      }
    ]
  },
  {
    "id": 504,
    "courseId": "PBO2",
    "group": "Pemrograman Berorientasi Obyek 2",
    "title": "Java Swing: Window dan Swing Menu",
    "description": "Identifikasi dan gunakan komponen Swing Window (JFrame, JDialog, JPanel) serta Swing Menu (JMenuBar, JMenu, JMenuItem, JPopupMenu) beserta dialog bawaan JOptionPane.",
    "steps": [
      {
        "title": "Window: JFrame, JDialog, dan JPanel",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "JFrame adalah jendela utama aplikasi dengan bilah judul, tombol tutup, dan content pane tempat komponen ditambahkan. JDialog adalah jendela sekunder yang biasanya bergantung pada jendela lain dan dapat bersifat modal (menghalangi interaksi dengan jendela induk sampai ditutup). JPanel adalah kontainer tanpa bingkai untuk mengelompokkan komponen dan menyusunnya dengan layout sendiri, sehingga antarmuka kompleks dibangun dari panel bersarang."
          },
          {
            "type": "list",
            "items": [
              "setTitle, setSize, dan pack: mengatur judul dan ukuran. pack() menyesuaikan ukuran dengan isi.",
              "setLocationRelativeTo(null): menaruh jendela di tengah layar.",
              "setDefaultCloseOperation: EXIT_ON_CLOSE mengakhiri aplikasi, DISPOSE_ON_CLOSE hanya menutup jendela itu, HIDE_ON_CLOSE menyembunyikannya.",
              "setResizable(false): melarang pengguna mengubah ukuran jendela."
            ]
          }
        ],
        "id": "m504-s01"
      },
      {
        "title": "Struktur menu: bilah, menu, dan item",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Menu disusun dari tiga tingkat. JMenuBar dipasang pada jendela dengan setJMenuBar. Di dalamnya ada JMenu (misalnya Berkas, Edit, Bantuan), dan di dalam JMenu ada JMenuItem sebagai perintah. Jenis item lain: JCheckBoxMenuItem (pilihan hidup atau mati), JRadioButtonMenuItem (satu dari beberapa pilihan), dan JSeparator untuk garis pemisah. Dua kemudahan akses papan ketik penting bagi pengguna: mnemonic (huruf bergaris bawah yang dipakai bersama Alt) dan accelerator (pintasan langsung seperti Ctrl+S)."
          },
          {
            "type": "snippet",
            "language": "java",
            "code": "import javax.swing.*;\nimport java.awt.event.KeyEvent;\nimport java.awt.event.InputEvent;\n\npublic class AplikasiMenu {\n    public static void main(String[] args) {\n        SwingUtilities.invokeLater(() -> {\n            JFrame frame = new JFrame(\"Aplikasi Menu\");\n            frame.setDefaultCloseOperation(JFrame.DO_NOTHING_ON_CLOSE);\n            JTextArea area = new JTextArea();\n            frame.add(new JScrollPane(area));\n\n            JMenuBar bar = new JMenuBar();\n            JMenu berkas = new JMenu(\"Berkas\");\n            berkas.setMnemonic(KeyEvent.VK_B);\n\n            JMenuItem baru = new JMenuItem(\"Baru\");\n            baru.setAccelerator(KeyStroke.getKeyStroke(KeyEvent.VK_N, InputEvent.CTRL_DOWN_MASK));\n            baru.addActionListener(e -> area.setText(\"\"));\n\n            JCheckBoxMenuItem bungkus = new JCheckBoxMenuItem(\"Bungkus baris\");\n            bungkus.addActionListener(e -> area.setLineWrap(bungkus.isSelected()));\n\n            JMenuItem keluar = new JMenuItem(\"Keluar\");\n            keluar.addActionListener(e -> keluarAplikasi(frame));\n\n            berkas.add(baru);\n            berkas.add(bungkus);\n            berkas.addSeparator();\n            berkas.add(keluar);\n            bar.add(berkas);\n            frame.setJMenuBar(bar);\n\n            frame.addWindowListener(new java.awt.event.WindowAdapter() {\n                @Override public void windowClosing(java.awt.event.WindowEvent e) { keluarAplikasi(frame); }\n            });\n            frame.setSize(480, 320);\n            frame.setLocationRelativeTo(null);\n            frame.setVisible(true);\n        });\n    }\n\n    static void keluarAplikasi(JFrame frame) {\n        int pilih = JOptionPane.showConfirmDialog(frame, \"Keluar dari aplikasi?\", \"Konfirmasi\",\n                JOptionPane.YES_NO_OPTION);\n        if (pilih == JOptionPane.YES_OPTION) frame.dispose();\n    }\n}",
            "caption": "Jendela dengan menu Berkas, pilihan, pintasan, dan konfirmasi keluar.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          }
        ],
        "id": "m504-s02"
      },
      {
        "title": "Popup menu dan dialog bawaan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "JPopupMenu adalah menu konteks yang muncul saat klik kanan. Cara paling singkat memasangnya adalah setComponentPopupMenu pada komponen. JOptionPane menyediakan dialog siap pakai sehingga tidak perlu membuat JDialog sendiri untuk kebutuhan umum."
          },
          {
            "type": "list",
            "items": [
              "showMessageDialog: memberi tahu pengguna, dengan ikon informasi, peringatan, atau galat.",
              "showConfirmDialog: bertanya ya atau tidak dan mengembalikan pilihan.",
              "showInputDialog: meminta satu nilai teks dari pengguna.",
              "Argumen pertama adalah komponen induk (agar dialog tampil di atas jendela itu), atau null untuk di tengah layar."
            ]
          },
          {
            "type": "snippet",
            "language": "java",
            "code": "JPopupMenu popup = new JPopupMenu();\nJMenuItem salin = new JMenuItem(\"Salin semua\");\nsalin.addActionListener(e -> {\n    area.selectAll();\n    area.copy();\n});\npopup.add(salin);\narea.setComponentPopupMenu(popup);\n\nString nama = JOptionPane.showInputDialog(frame, \"Nama Anda:\");\nif (nama != null && !nama.isBlank())\n    JOptionPane.showMessageDialog(frame, \"Halo, \" + nama, \"Sapaan\", JOptionPane.INFORMATION_MESSAGE);",
            "caption": "Menu konteks pada area teks dan dialog masukan.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          },
          {
            "type": "callout",
            "title": "Fragmen",
            "text": "Potongan di atas melengkapi contoh AplikasiMenu dan memakai variabel area dan frame dari contoh tersebut."
          }
        ],
        "id": "m504-s03"
      },
      {
        "title": "Merancang menu yang baik",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Menu yang baik mengikuti kebiasaan pengguna. Letakkan Berkas di paling kiri dan Bantuan di paling kanan, kelompokkan perintah yang berhubungan dengan pemisah, dan beri pintasan standar (Ctrl+N, Ctrl+S, Ctrl+Q) pada perintah yang sering dipakai. Nama item harus berupa kata kerja yang jelas, dan perintah yang membutuhkan dialog lanjutan diakhiri tanda elipsis seperti \"Simpan sebagai...\". Nonaktifkan item yang tidak berlaku saat itu dengan setEnabled(false) alih-alih menyembunyikannya, agar pengguna tahu fitur itu ada. Untuk perubahan yang tidak dapat dibatalkan, selalu minta konfirmasi."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "JFrame -> setJMenuBar(JMenuBar) -> JMenu -> JMenuItem;  mnemonic = Alt + huruf,  accelerator = pintasan langsung"
          }
        ],
        "id": "m504-s04"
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
                "question": "Urutan hierarki komponen menu pada Swing yang benar adalah...",
                "options": [
                  "JMenuBar langsung berisi JMenuItem",
                  "JMenuBar berisi JMenu, dan JMenu berisi JMenuItem",
                  "JMenuItem berisi JMenuBar",
                  "JMenu berisi JFrame"
                ],
                "answer": 1,
                "explanation": "Bilah menu menampung menu, dan setiap menu menampung item perintah."
              },
              {
                "question": "Opsi setDefaultCloseOperation yang hanya menutup satu jendela tanpa mengakhiri aplikasi adalah...",
                "options": [
                  "DO_NOTHING_ON_CLOSE",
                  "Tidak ada, Java selalu mengakhiri aplikasi",
                  "DISPOSE_ON_CLOSE",
                  "EXIT_ON_CLOSE"
                ],
                "answer": 2,
                "explanation": "DISPOSE_ON_CLOSE melepas jendela itu saja. EXIT_ON_CLOSE mengakhiri seluruh aplikasi."
              },
              {
                "question": "Dialog modal berarti...",
                "options": [
                  "dapat dipindahkan ke layar lain secara otomatis",
                  "tidak dapat ditutup",
                  "berjalan di thread terpisah",
                  "menghalangi interaksi dengan jendela induk sampai dialog ditutup"
                ],
                "answer": 3,
                "explanation": "Dialog modal menahan input ke jendela induk, cocok untuk meminta keputusan yang harus diselesaikan dahulu."
              }
            ]
          }
        ],
        "id": "m504-s05"
      }
    ]
  },
  {
    "id": 505,
    "courseId": "PBO2",
    "group": "Pemrograman Berorientasi Obyek 2",
    "title": "Pengaturan Layout dan Penanganan Event",
    "description": "Rancang layout antarmuka dengan layout manager Swing dan tangani event aksi, papan ketik, dan tetikus dengan listener, adapter, dan lambda.",
    "steps": [
      {
        "title": "Mengapa memakai layout manager",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Meletakkan komponen dengan koordinat tetap (null layout) tampak mudah, tetapi rusak ketika ukuran jendela berubah, resolusi layar berbeda, atau teks diterjemahkan ke bahasa lain. Layout manager menyusun komponen secara otomatis berdasarkan aturan, sehingga antarmuka beradaptasi. Setiap kontainer memiliki satu layout manager, dan antarmuka kompleks dibuat dengan menyarangkan panel yang masing-masing memakai layout berbeda."
          }
        ],
        "id": "m505-s01"
      },
      {
        "title": "Layout manager yang umum",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pilih layout menurut bentuk susunan yang dikehendaki."
          },
          {
            "type": "list",
            "items": [
              "FlowLayout: komponen berderet ke kanan lalu turun baris, bawaan JPanel. Cocok untuk deretan tombol.",
              "BorderLayout: lima wilayah (NORTH, SOUTH, EAST, WEST, CENTER), bawaan content pane JFrame. Wilayah CENTER mengambil sisa ruang, ideal untuk area utama dengan bilah di tepi.",
              "GridLayout: kisi baris dan kolom dengan sel berukuran sama. Cocok untuk papan kalkulator atau pasangan label dan kolom isian.",
              "BoxLayout: menyusun satu arah, vertikal atau horizontal, dengan kendali perataan.",
              "GridBagLayout: kisi fleksibel dengan sel berukuran berbeda dan penggabungan sel, paling kuat tetapi paling rumit. Perancang visual NetBeans banyak memakainya.",
              "CardLayout: menumpuk beberapa panel dan hanya menampilkan satu, cocok untuk wizard atau perpindahan halaman."
            ]
          }
        ],
        "id": "m505-s02"
      },
      {
        "title": "Contoh formulir: layout bersarang dan penanganan aksi",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Contoh berikut mengubah suhu Celsius menjadi Fahrenheit. Layar utama memakai BorderLayout. Bagian tengah memakai GridLayout dua kolom untuk pasangan label dan kolom isian, dan bagian bawah memakai FlowLayout untuk tombol. Tombol mendaftarkan ActionListener berbentuk lambda. Perhatikan bahwa pengguna dapat salah mengetik, sehingga konversi dibungkus penanganan kesalahan (dibahas pada pertemuan 7)."
          },
          {
            "type": "snippet",
            "language": "java",
            "code": "import javax.swing.*;\nimport java.awt.*;\n\npublic class KonversiSuhu {\n    public static void main(String[] args) {\n        SwingUtilities.invokeLater(() -> {\n            JFrame frame = new JFrame(\"Konversi Suhu\");\n            frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n\n            JTextField celsius = new JTextField(8);\n            JTextField hasil = new JTextField(8);\n            hasil.setEditable(false);\n\n            JPanel isian = new JPanel(new GridLayout(2, 2, 8, 8));\n            isian.setBorder(BorderFactory.createEmptyBorder(12, 12, 4, 12));\n            isian.add(new JLabel(\"Celsius:\"));\n            isian.add(celsius);\n            isian.add(new JLabel(\"Fahrenheit:\"));\n            isian.add(hasil);\n\n            JButton hitung = new JButton(\"Hitung\");\n            JButton bersih = new JButton(\"Bersihkan\");\n            hitung.addActionListener(e -> {\n                try {\n                    double c = Double.parseDouble(celsius.getText().trim());\n                    hasil.setText(String.format(\"%.1f\", c * 9 / 5 + 32));\n                } catch (NumberFormatException ex) {\n                    JOptionPane.showMessageDialog(frame, \"Masukkan angka yang valid.\", \"Input salah\",\n                            JOptionPane.WARNING_MESSAGE);\n                }\n            });\n            bersih.addActionListener(e -> { celsius.setText(\"\"); hasil.setText(\"\"); celsius.requestFocus(); });\n\n            JPanel tombol = new JPanel(new FlowLayout(FlowLayout.RIGHT));\n            tombol.add(bersih);\n            tombol.add(hitung);\n\n            frame.setLayout(new BorderLayout());\n            frame.add(isian, BorderLayout.CENTER);\n            frame.add(tombol, BorderLayout.SOUTH);\n            frame.getRootPane().setDefaultButton(hitung);   // Enter menjalankan Hitung\n            frame.pack();\n            frame.setLocationRelativeTo(null);\n            frame.setVisible(true);\n        });\n    }\n}",
            "caption": "Konversi suhu dengan layout bersarang dan ActionListener.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          }
        ],
        "id": "m505-s03"
      },
      {
        "title": "Model event: sumber, event, dan listener",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Penanganan event di Java memakai model delegasi. Komponen sumber mendaftarkan listener dengan addXxxListener. Ketika kejadian terjadi, komponen membuat obyek event (ActionEvent, KeyEvent, MouseEvent) dan memanggil metode listener. Listener ditulis dengan tiga cara: kelas tersendiri yang mengimplementasikan interface, kelas anonim, atau lambda untuk interface dengan satu metode seperti ActionListener. Untuk interface dengan banyak metode (MouseListener memiliki lima), pakai kelas adapter (MouseAdapter, KeyAdapter, WindowAdapter) dan override hanya metode yang dibutuhkan."
          },
          {
            "type": "list",
            "items": [
              "ActionListener: aksi utama komponen (klik tombol, Enter pada kolom teks, pilihan item menu).",
              "KeyListener atau KeyAdapter: keyPressed, keyReleased, keyTyped untuk menangkap ketikan.",
              "MouseListener atau MouseAdapter: klik, tekan, lepas, masuk, dan keluar area komponen.",
              "DocumentListener: perubahan isi kolom teks secara langsung.",
              "WindowListener atau WindowAdapter: pembukaan, penutupan, dan pengaktifan jendela."
            ]
          },
          {
            "type": "snippet",
            "language": "java",
            "code": "import javax.swing.*;\nimport java.awt.event.*;\n\npublic class DemoEvent {\n    public static void main(String[] args) {\n        SwingUtilities.invokeLater(() -> {\n            JFrame frame = new JFrame(\"Demo Event\");\n            frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n            JLabel status = new JLabel(\"Gerakkan tetikus atau ketik di kolom\", SwingConstants.CENTER);\n            JTextField kolom = new JTextField();\n\n            status.addMouseListener(new MouseAdapter() {\n                @Override public void mouseEntered(MouseEvent e) { status.setText(\"Tetikus masuk\"); }\n                @Override public void mouseClicked(MouseEvent e) { status.setText(\"Klik di \" + e.getX() + \",\" + e.getY()); }\n            });\n            kolom.addKeyListener(new KeyAdapter() {\n                @Override public void keyPressed(KeyEvent e) {\n                    if (e.getKeyCode() == KeyEvent.VK_ESCAPE) kolom.setText(\"\");\n                }\n            });\n\n            frame.add(status, java.awt.BorderLayout.CENTER);\n            frame.add(kolom, java.awt.BorderLayout.SOUTH);\n            frame.setSize(360, 140);\n            frame.setLocationRelativeTo(null);\n            frame.setVisible(true);\n        });\n    }\n}",
            "caption": "Adapter untuk tetikus dan papan ketik pada satu label.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          }
        ],
        "id": "m505-s04"
      },
      {
        "title": "Praktik yang baik",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Beri nama komponen yang bermakna (tombolSimpan, bukan jButton1) karena nama bawaan perancang visual cepat membingungkan. Jaga penangan event tetap pendek: ambil input, panggil metode di kelas logika, lalu tampilkan hasilnya. Jangan menaruh kueri basis data atau perhitungan berat langsung di dalam penangan. Atur urutan fokus dan tombol bawaan (setDefaultButton) agar formulir nyaman dioperasikan dengan papan ketik. Hindari null layout kecuali untuk kebutuhan sangat khusus."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Sumber event --addXxxListener--> listener;  BorderLayout: 5 wilayah;  GridLayout: kisi sama besar;  adapter = listener dengan metode kosong"
          }
        ],
        "id": "m505-s05"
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
                "question": "Mengapa layout manager lebih baik daripada penempatan koordinat tetap (null layout)?",
                "options": [
                  "Layout manager mempercepat koneksi basis data",
                  "Komponen menyesuaikan diri saat ukuran jendela, resolusi, atau teks berubah",
                  "Layout manager membuat program tanpa event",
                  "Null layout tidak dapat dikompilasi"
                ],
                "answer": 1,
                "explanation": "Layout manager menyusun komponen berdasarkan aturan sehingga antarmuka tetap rapi di berbagai kondisi."
              },
              {
                "question": "Kelas adapter seperti MouseAdapter berguna karena...",
                "options": [
                  "ia menggantikan kebutuhan listener",
                  "ia menyembunyikan komponen",
                  "kita cukup mengoverride metode yang dibutuhkan, tanpa mengimplementasikan semua metode interface",
                  "ia membuat event terjadi lebih cepat"
                ],
                "answer": 2,
                "explanation": "MouseListener memiliki banyak metode. Adapter menyediakan implementasi kosong sehingga kode lebih ringkas."
              },
              {
                "question": "Layout manager bawaan content pane JFrame adalah...",
                "options": [
                  "FlowLayout",
                  "GridLayout",
                  "CardLayout",
                  "BorderLayout"
                ],
                "answer": 3,
                "explanation": "BorderLayout adalah bawaan content pane JFrame. FlowLayout adalah bawaan JPanel."
              }
            ]
          }
        ],
        "id": "m505-s06"
      }
    ]
  },
  {
    "id": 507,
    "courseId": "PBO2",
    "group": "Pemrograman Berorientasi Obyek 2",
    "title": "Exception Handling",
    "description": "Pahami langkah penanganan eksepsi di Java: jenis exception, try-catch-finally, throw dan throws, exception kustom, try-with-resources, dan menyampaikan galat ke pengguna aplikasi GUI.",
    "steps": [
      {
        "title": "Apa itu exception",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Exception adalah kejadian tak normal yang mengganggu alur program, misalnya pembagian dengan nol, mengubah teks \"abc\" menjadi angka, membuka berkas yang tidak ada, atau koneksi basis data yang terputus. Tanpa penanganan, exception menghentikan program dan mencetak jejak tumpukan (stack trace). Pada aplikasi desktop hal ini berarti jendela tiba-tiba hilang atau aksi tidak berhasil tanpa penjelasan. Penanganan exception memisahkan kode normal dari kode penanganan galat dan memungkinkan program pulih atau berhenti dengan sopan."
          }
        ],
        "id": "m507-s01"
      },
      {
        "title": "Hierarki dan jenis exception",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Semua exception adalah turunan Throwable. Throwable memiliki dua cabang: Error (masalah berat dari JVM seperti OutOfMemoryError, tidak untuk ditangkap) dan Exception. Di bawah Exception, Java membedakan dua kelompok."
          },
          {
            "type": "list",
            "items": [
              "Checked exception (turunan Exception selain RuntimeException): kompilator mewajibkan ditangani atau dideklarasikan dengan throws. Contoh: IOException, SQLException.",
              "Unchecked exception (turunan RuntimeException): tidak dipaksa oleh kompilator karena biasanya akibat bug. Contoh: NullPointerException, ArrayIndexOutOfBoundsException, NumberFormatException, ArithmeticException.",
              "Aturan praktis: kesalahan yang dapat terjadi walau program benar (berkas hilang, jaringan putus) cocok sebagai checked. Kesalahan karena pemrograman keliru (argumen null) cocok sebagai unchecked."
            ]
          }
        ],
        "id": "m507-s02"
      },
      {
        "title": "try, catch, finally, dan multi-catch",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Kode yang berisiko diletakkan di blok try. Bila terjadi exception, eksekusi lompat ke blok catch yang cocok. Blok finally selalu dijalankan, ada exception atau tidak, dan dipakai untuk membersihkan sumber daya. Urutan catch harus dari yang paling khusus ke yang paling umum, karena catch pertama yang cocok menang. Sejak Java 7, beberapa tipe dapat ditangkap bersama dengan tanda |."
          },
          {
            "type": "snippet",
            "language": "java",
            "code": "public class DemoTryCatch {\n    static int bagi(String a, String b) {\n        try {\n            int x = Integer.parseInt(a.trim());\n            int y = Integer.parseInt(b.trim());\n            return x / y;\n        } catch (NumberFormatException e) {\n            System.out.println(\"Bukan angka: \" + e.getMessage());\n            return 0;\n        } catch (ArithmeticException e) {\n            System.out.println(\"Tidak bisa membagi dengan nol\");\n            return 0;\n        } finally {\n            System.out.println(\"Selesai memproses \" + a + \" / \" + b);\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(bagi(\"10\", \"2\"));\n        System.out.println(bagi(\"10\", \"0\"));\n        System.out.println(bagi(\"sepuluh\", \"2\"));\n    }\n}",
            "caption": "Mengubah teks menjadi angka dengan penanganan berlapis.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          }
        ],
        "id": "m507-s03"
      },
      {
        "title": "throw, throws, dan exception kustom",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "throw melempar exception secara eksplisit, dan throws pada deklarasi metode memberi tahu pemanggil bahwa metode itu dapat melempar checked exception sehingga pemanggil wajib menanganinya. Exception kustom dibuat dengan mewarisi Exception atau RuntimeException, berguna untuk menyatakan kesalahan aturan bisnis, misalnya saldo tidak cukup. Nama dan pesan yang jelas membantu penanganan dan pelacakan. Jika menangkap exception lalu melemparkan jenis lain, sertakan exception asli sebagai penyebab agar jejaknya tidak hilang."
          },
          {
            "type": "snippet",
            "language": "java",
            "code": "public class DemoKustom {\n    static class SaldoKurangException extends Exception {\n        SaldoKurangException(String pesan) { super(pesan); }\n    }\n\n    static class Rekening {\n        private long saldo;\n        Rekening(long saldo) { this.saldo = saldo; }\n        void tarik(long jumlah) throws SaldoKurangException {\n            if (jumlah <= 0) throw new IllegalArgumentException(\"Jumlah harus positif\");\n            if (jumlah > saldo) throw new SaldoKurangException(\"Saldo \" + saldo + \" kurang dari \" + jumlah);\n            saldo -= jumlah;\n        }\n    }\n\n    public static void main(String[] args) {\n        Rekening r = new Rekening(100_000);\n        try {\n            r.tarik(150_000);\n        } catch (SaldoKurangException e) {\n            System.out.println(\"Gagal: \" + e.getMessage());\n        }\n    }\n}",
            "caption": "Exception kustom untuk aturan bisnis dan penyertaan penyebab.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          }
        ],
        "id": "m507-s04"
      },
      {
        "title": "try-with-resources dan praktik di aplikasi GUI",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Sumber daya seperti berkas, koneksi, dan statement harus ditutup walau terjadi exception. try-with-resources menutupnya otomatis untuk semua obyek yang mengimplementasikan AutoCloseable, dan lebih ringkas daripada menutup manual di finally. Pada aplikasi GUI, exception yang berasal dari tindakan pengguna harus diubah menjadi pesan yang dapat dipahami lewat JOptionPane, sedangkan rincian teknis (stack trace) dicatat ke log untuk pengembang."
          },
          {
            "type": "list",
            "items": [
              "Jangan menelan exception dengan blok catch kosong, karena kesalahan menjadi tak terlihat.",
              "Tangkap exception pada tingkat yang mampu menanganinya, bukan di semua tempat.",
              "Jangan menangkap Exception atau Throwable secara luas kecuali di batas terluar (misalnya penangan galat global).",
              "Tampilkan pesan ramah kepada pengguna dan simpan rinciannya di log.",
              "Gunakan finally atau try-with-resources untuk menutup sumber daya."
            ]
          },
          {
            "type": "snippet",
            "language": "java",
            "code": "import javax.swing.JOptionPane;\nimport java.io.BufferedReader;\nimport java.io.FileReader;\nimport java.io.IOException;\n\npublic class DemoBerkas {\n    static String bacaBaris(String path) throws IOException {\n        try (BufferedReader in = new BufferedReader(new FileReader(path))) {\n            return in.readLine();\n        }   // in ditutup otomatis, juga bila terjadi IOException\n    }\n\n    public static void main(String[] args) {\n        try {\n            System.out.println(bacaBaris(\"data.txt\"));\n        } catch (IOException e) {\n            System.err.println(\"Detail teknis: \" + e);   // untuk log\n            if (!java.awt.GraphicsEnvironment.isHeadless())\n                JOptionPane.showMessageDialog(null, \"Berkas data.txt tidak dapat dibaca.\", \"Galat\", JOptionPane.ERROR_MESSAGE);\n        }\n    }\n}",
            "caption": "try-with-resources membaca berkas dan menyampaikan galat ke pengguna.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "try { berisiko } catch (Khusus e) { ... } catch (Umum e) { ... } finally { selalu dijalankan };  checked = wajib ditangani;  unchecked = RuntimeException"
          }
        ],
        "id": "m507-s05"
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
                "question": "Exception mana yang termasuk checked exception?",
                "options": [
                  "NumberFormatException",
                  "IOException",
                  "NullPointerException",
                  "ArithmeticException"
                ],
                "answer": 1,
                "explanation": "IOException adalah checked sehingga wajib ditangani atau dideklarasikan. Ketiga lainnya turunan RuntimeException (unchecked)."
              },
              {
                "question": "Blok finally pada try-catch-finally...",
                "options": [
                  "hanya dijalankan bila tidak ada exception",
                  "tidak pernah dijalankan setelah return",
                  "selalu dijalankan, baik terjadi exception maupun tidak",
                  "hanya dijalankan bila terjadi exception"
                ],
                "answer": 2,
                "explanation": "finally dipakai untuk membersihkan sumber daya karena dijalankan pada kedua kondisi."
              },
              {
                "question": "Mengapa catch dengan Exception sebaiknya diletakkan setelah catch yang lebih khusus?",
                "options": [
                  "Karena Exception tidak boleh ditangkap",
                  "Karena urutan tidak berpengaruh",
                  "Karena Java mengurutkan catch secara abjad",
                  "Karena catch pertama yang cocok yang dijalankan, sehingga catch umum di depan menutupi yang khusus"
                ],
                "answer": 3,
                "explanation": "Kompilator bahkan menolak catch khusus yang tidak dapat dicapai karena sudah tertutup catch yang lebih umum di atasnya."
              }
            ]
          }
        ],
        "id": "m507-s06"
      }
    ]
  },
  {
    "id": 508,
    "courseId": "PBO2",
    "group": "Pemrograman Berorientasi Obyek 2",
    "title": "Validasi Input dengan Kontrol",
    "description": "Analisis permasalahan validasi input aplikasi dan terapkan validasi dengan pemilihan kontrol yang tepat, pemeriksaan format, serta pesan galat yang jelas.",
    "steps": [
      {
        "title": "Mengapa validasi diperlukan",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Data yang dimasukkan pengguna tidak boleh dipercaya begitu saja. Pengguna dapat salah ketik, melewatkan kolom wajib, atau memasukkan nilai yang mustahil seperti usia negatif. Data tidak valid yang lolos dapat menimbulkan exception, merusak perhitungan, atau mengotori basis data sehingga laporan akhir salah. Validasi yang baik berlapis: kontrol antarmuka mencegah kesalahan sejak awal, pemeriksaan di kode memverifikasi aturan, dan basis data menegakkan batasan sebagai pertahanan terakhir."
          }
        ],
        "id": "m508-s01"
      },
      {
        "title": "Jenis aturan validasi",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Sebelum menulis kode, daftar aturan setiap kolom. Daftar ini juga menjadi dasar kasus uji."
          },
          {
            "type": "list",
            "items": [
              "Wajib isi: kolom tidak boleh kosong setelah spasi di tepi dibuang.",
              "Tipe data: harus berupa angka bulat, desimal, atau tanggal.",
              "Rentang: nilai harus berada di antara batas bawah dan atas, misalnya nilai 0 sampai 100.",
              "Panjang: jumlah karakter minimum dan maksimum, misalnya NIM tepat 8 digit.",
              "Format: pola tertentu seperti alamat surel atau nomor telepon, diperiksa dengan ekspresi reguler.",
              "Keunikan dan keterkaitan: NIM tidak boleh ganda dan kode jurusan harus ada. Pemeriksaan ini memerlukan basis data."
            ]
          }
        ],
        "id": "m508-s02"
      },
      {
        "title": "Memilih kontrol yang membatasi input",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Cara terbaik mencegah input salah adalah tidak memberi kesempatan salah. Pilih kontrol menurut jenis data."
          },
          {
            "type": "list",
            "items": [
              "JComboBox atau JRadioButton untuk pilihan tetap (jenis kelamin, program studi) sehingga tidak ada salah ketik.",
              "JSpinner dengan SpinnerNumberModel untuk angka dalam rentang tertentu, dengan batas bawah, batas atas, dan langkah.",
              "JCheckBox untuk pilihan ya atau tidak.",
              "JFormattedTextField atau pemilih tanggal untuk format khusus.",
              "JPasswordField untuk kata sandi, dan ambil isinya sebagai char[] lewat getPassword.",
              "JTextField bebas hanya untuk teks yang memang tidak terbatas, lalu validasi dengan kode."
            ]
          }
        ],
        "id": "m508-s03"
      },
      {
        "title": "Validasi di kode: kumpulkan semua galat",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Untuk formulir dengan banyak kolom, jangan berhenti di galat pertama. Kumpulkan semua pesan galat lalu tampilkan sekaligus, sehingga pengguna memperbaiki semuanya dalam satu kali coba. Pisahkan logika validasi dari form: metode validasi menerima nilai teks dan mengembalikan daftar galat, sehingga dapat diuji tanpa membuka jendela."
          },
          {
            "type": "snippet",
            "language": "java",
            "code": "import java.util.ArrayList;\nimport java.util.List;\nimport java.util.regex.Pattern;\n\npublic class ValidasiMahasiswa {\n    private static final Pattern NIM = Pattern.compile(\"\\\\d{8}\");\n    private static final Pattern EMAIL = Pattern.compile(\"^[\\\\w.+-]+@[\\\\w-]+(\\\\.[\\\\w-]+)+$\");\n\n    public static List<String> validasi(String nim, String nama, String email, String ipkTeks) {\n        List<String> galat = new ArrayList<>();\n        if (!NIM.matcher(nim.trim()).matches()) galat.add(\"NIM harus 8 digit angka.\");\n        if (nama.trim().isEmpty()) galat.add(\"Nama wajib diisi.\");\n        if (!EMAIL.matcher(email.trim()).matches()) galat.add(\"Format surel tidak valid.\");\n        try {\n            double ipk = Double.parseDouble(ipkTeks.trim().replace(',', '.'));\n            if (ipk < 0 || ipk > 4) galat.add(\"IPK harus antara 0 dan 4.\");\n        } catch (NumberFormatException e) {\n            galat.add(\"IPK harus berupa angka.\");\n        }\n        return galat;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(validasi(\"2024001\", \" \", \"ayu@kampus\", \"4,5\"));\n        System.out.println(validasi(\"20240001\", \"Ayu\", \"ayu@kampus.ac.id\", \"3,6\"));\n    }\n}",
            "caption": "Metode validasi formulir mahasiswa yang mengembalikan daftar galat.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          },
          {
            "type": "callout",
            "title": "Catatan",
            "text": "Contoh memakai ekspresi reguler sederhana untuk surel. Ekspresi yang benar-benar mencakup semua alamat sah sangat rumit, jadi pemeriksaan format hanyalah penyaring awal, bukan bukti bahwa alamat itu aktif."
          }
        ],
        "id": "m508-s04"
      },
      {
        "title": "Validasi interaktif dan pesan galat",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Validasi dapat dilakukan saat tombol Simpan ditekan, atau saat pengguna meninggalkan kolom lewat InputVerifier, yang menahan fokus pada kolom hingga isinya valid. Gunakan InputVerifier hati-hati karena menahan fokus dapat membuat pengguna merasa terjebak. Pesan galat yang baik menyebut kolom yang salah, aturan yang dilanggar, dan cara memperbaikinya. \"Input salah\" tidak membantu, sedangkan \"NIM harus 8 digit angka\" jelas. Setelah galat ditampilkan, arahkan fokus ke kolom pertama yang bermasalah dengan requestFocus. Terakhir, jangan mengandalkan antarmuka saja: validasi yang sama harus diterapkan di lapisan data karena data juga dapat masuk dari sumber lain."
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "Validasi berlapis: kontrol yang membatasi -> pemeriksaan di kode -> batasan basis data;  kumpulkan semua galat, tampilkan sekaligus"
          }
        ],
        "id": "m508-s05"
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
                "question": "Kontrol mana yang paling tepat untuk kolom program studi dengan pilihan terbatas?",
                "options": [
                  "JPasswordField",
                  "JComboBox",
                  "JTextField bebas",
                  "JTextArea"
                ],
                "answer": 1,
                "explanation": "Kotak pilihan mencegah salah ketik karena pengguna hanya dapat memilih nilai yang tersedia."
              },
              {
                "question": "Mengapa mengumpulkan semua pesan galat lebih baik daripada berhenti di galat pertama?",
                "options": [
                  "Karena galat pertama selalu tidak penting",
                  "Agar program berjalan lebih lambat",
                  "Pengguna dapat memperbaiki semua kolom sekaligus dalam satu kali coba",
                  "Karena Java tidak mengizinkan return lebih dari sekali"
                ],
                "answer": 2,
                "explanation": "Menampilkan seluruh masalah sekaligus menghemat waktu dan membuat pengguna tidak berulang kali mengirim formulir."
              },
              {
                "question": "Apa yang terjadi bila Integer.parseInt(\"abc\") dipanggil tanpa penanganan?",
                "options": [
                  "Hasilnya 0",
                  "Hasilnya -1",
                  "Program otomatis meminta input ulang",
                  "NumberFormatException dilempar"
                ],
                "answer": 3,
                "explanation": "parseInt melempar NumberFormatException untuk teks yang bukan bilangan bulat, sehingga perlu dibungkus try-catch saat memvalidasi."
              }
            ]
          }
        ],
        "id": "m508-s06"
      }
    ]
  },
  {
    "id": 510,
    "courseId": "PBO2",
    "group": "Pemrograman Berorientasi Obyek 2",
    "title": "Pemrograman Aplikasi Multi-Form",
    "description": "Rancang aplikasi dengan banyak form: pilih antara JFrame, JDialog, dan CardLayout, kirim data antar form dengan aman, serta kelola siklus hidup jendela.",
    "steps": [
      {
        "title": "Mengapa aplikasi memerlukan banyak form",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Aplikasi nyata jarang cukup dengan satu layar. Aplikasi perpustakaan, misalnya, memiliki form login, menu utama, form data anggota, form peminjaman, dan dialog pemilihan buku. Memadatkan semuanya ke satu jendela membuatnya sesak dan sulit dirawat. Memecahnya menjadi beberapa form membuat tiap layar fokus pada satu tugas dan dapat dikembangkan terpisah. Tantangannya adalah bagaimana form saling membuka, bertukar data, dan ditutup dengan benar."
          }
        ],
        "id": "m510-s01"
      },
      {
        "title": "Memilih cara membangun banyak layar",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Ada tiga pendekatan, masing-masing cocok untuk situasi berbeda."
          },
          {
            "type": "list",
            "items": [
              "Beberapa JFrame: setiap layar berjendela utama sendiri. Mudah dipahami, tetapi banyak jendela sejajar membingungkan pengguna dan memperumit pengelolaan, sehingga sebaiknya dibatasi.",
              "JFrame utama dengan JDialog: form tambahan berupa dialog yang terikat pada jendela utama. Cocok untuk memasukkan atau memilih data, terutama bila dialog bersifat modal sehingga alurnya jelas.",
              "Satu JFrame dengan CardLayout: layar ditumpuk sebagai kartu dan ditukar sesuai kebutuhan. Cocok untuk aplikasi bergaya wizard atau navigasi halaman tanpa jendela baru."
            ]
          },
          {
            "type": "callout",
            "title": "Saran",
            "text": "Pakai satu JFrame utama. Untuk tugas sampingan pakai JDialog modal, dan untuk perpindahan halaman besar pakai CardLayout. Pengecualian biasanya hanya form login yang berdiri sendiri sebelum jendela utama dibuka."
          }
        ],
        "id": "m510-s02"
      },
      {
        "title": "Mengirim data antar form",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Form tidak boleh saling mengubah komponen internal form lain (misalnya mengakses kolom teks dari luar), karena membuat keduanya saling bergantung dan rapuh. Ada tiga cara yang lebih bersih. Pertama, kirim data lewat konstruktor atau setter ketika membuka form. Kedua, form kedua mengembalikan hasil lewat metode getter setelah dialog modal ditutup. Ketiga, form kedua memberi tahu pemanggil lewat callback (interface fungsional atau Consumer) sehingga pemanggil tidak perlu tahu isi form kedua. Contoh berikut memadukan dialog modal dan callback."
          },
          {
            "type": "snippet",
            "language": "java",
            "code": "import javax.swing.*;\nimport java.awt.*;\nimport java.util.function.Consumer;\n\npublic class FormUtama {\n    static class DialogPilihBuku extends JDialog {\n        DialogPilihBuku(JFrame induk, Consumer<String> saatDipilih) {\n            super(induk, \"Pilih Buku\", true);              // true = modal\n            JComboBox<String> daftar = new JComboBox<>(new String[] {\"Algoritma\", \"Basis Data\", \"Jaringan\"});\n            JButton ok = new JButton(\"Pilih\");\n            ok.addActionListener(e -> {\n                saatDipilih.accept((String) daftar.getSelectedItem());   // callback ke pemanggil\n                dispose();                                               // tutup dialog saja\n            });\n            setLayout(new FlowLayout());\n            add(daftar);\n            add(ok);\n            pack();\n            setLocationRelativeTo(induk);\n        }\n    }\n\n    public static void main(String[] args) {\n        SwingUtilities.invokeLater(() -> {\n            JFrame frame = new JFrame(\"Peminjaman\");\n            frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n            JLabel buku = new JLabel(\"Belum ada buku dipilih\", SwingConstants.CENTER);\n            JButton pilih = new JButton(\"Pilih buku...\");\n            pilih.addActionListener(e ->\n                    new DialogPilihBuku(frame, judul -> buku.setText(\"Dipilih: \" + judul)).setVisible(true));\n            frame.add(buku, BorderLayout.CENTER);\n            frame.add(pilih, BorderLayout.SOUTH);\n            frame.setSize(320, 140);\n            frame.setLocationRelativeTo(null);\n            frame.setVisible(true);\n        });\n    }\n}",
            "caption": "Form utama membuka dialog modal pemilihan buku dan menerima hasilnya.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          }
        ],
        "id": "m510-s03"
      },
      {
        "title": "Berpindah halaman dengan CardLayout",
        "type": "CONCEPT",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pada CardLayout, setiap layar adalah JPanel yang ditambahkan ke panel induk dengan sebuah nama, lalu show(panel, nama) menampilkan salah satunya. Semua kartu hidup dalam satu jendela sehingga data dapat dibagikan lewat obyek model yang sama, bukan lewat pengiriman antar jendela."
          },
          {
            "type": "snippet",
            "language": "java",
            "code": "import javax.swing.*;\nimport java.awt.*;\n\npublic class DemoKartu {\n    public static void main(String[] args) {\n        SwingUtilities.invokeLater(() -> {\n            JFrame frame = new JFrame(\"Kartu\");\n            frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n            CardLayout kartu = new CardLayout();\n            JPanel isi = new JPanel(kartu);\n\n            JPanel beranda = new JPanel();\n            JButton keData = new JButton(\"Ke data anggota\");\n            beranda.add(new JLabel(\"Beranda\"));\n            beranda.add(keData);\n\n            JPanel data = new JPanel();\n            JButton kembali = new JButton(\"Kembali\");\n            data.add(new JLabel(\"Data anggota\"));\n            data.add(kembali);\n\n            isi.add(beranda, \"beranda\");\n            isi.add(data, \"data\");\n            keData.addActionListener(e -> kartu.show(isi, \"data\"));\n            kembali.addActionListener(e -> kartu.show(isi, \"beranda\"));\n\n            frame.add(isi);\n            frame.setSize(300, 120);\n            frame.setLocationRelativeTo(null);\n            frame.setVisible(true);\n        });\n    }\n}",
            "caption": "Dua halaman bertukar dalam satu jendela dengan CardLayout.",
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only"
          }
        ],
        "id": "m510-s04"
      },
      {
        "title": "Siklus hidup jendela dan kesalahan umum",
        "type": "READING",
        "duration": "2 min read",
        "blocks": [
          {
            "type": "p",
            "text": "Pengelolaan penutupan jendela sering menjadi sumber bug. EXIT_ON_CLOSE di jendela sekunder mengakhiri seluruh aplikasi, padahal pengguna hanya ingin menutup satu form. Pakai DISPOSE_ON_CLOSE (atau dispose() pada dialog) agar hanya jendela itu yang ditutup dan sumber dayanya dilepas. Hal lain yang perlu diperhatikan adalah membuka form baru setiap kali tombol ditekan tanpa menutup yang lama sehingga menumpuk di memori, menyimpan referensi ke form yang sudah ditutup, dan mengubah komponen Swing dari thread selain EDT. Jika sebuah form sering dibuka, pertimbangkan membuatnya sekali lalu menampilkan dan menyembunyikannya, sambil memastikan keadaannya disegarkan setiap kali dibuka."
          },
          {
            "type": "list",
            "items": [
              "Satu form utama memegang referensi ke model data yang dibagikan.",
              "Form sekunder menerima data lewat konstruktor, mengembalikan hasil lewat getter atau callback.",
              "Gunakan dispose() untuk menutup jendela, System.exit hanya di satu tempat (keluar aplikasi).",
              "Segarkan data form saat dibuka kembali, jangan mengandalkan isi dari sesi sebelumnya."
            ]
          },
          {
            "type": "callout",
            "title": "Rumus",
            "text": "JFrame utama + JDialog modal (setVisible(true) menahan alur sampai dialog ditutup);  data antar form: konstruktor, getter, atau callback;  CardLayout.show(panel, nama)"
          }
        ],
        "id": "m510-s05"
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
                "question": "Sebuah dialog dibuat modal. Dampaknya adalah...",
                "options": [
                  "jendela induk otomatis tertutup",
                  "jendela induk tidak dapat dipakai sampai dialog ditutup",
                  "dialog tidak dapat berisi tombol",
                  "dialog berjalan di thread terpisah dari jendela induk"
                ],
                "answer": 1,
                "explanation": "Dialog modal menahan interaksi dengan jendela induk sehingga cocok untuk meminta keputusan yang harus diselesaikan."
              },
              {
                "question": "Cara yang lebih bersih untuk memberikan hasil dari form kedua ke form pertama adalah...",
                "options": [
                  "menyimpannya di variabel global tanpa batas",
                  "menutup form pertama",
                  "lewat getter atau callback, tanpa mengakses komponen internal form kedua",
                  "mengubah langsung kolom teks di form kedua dari luar"
                ],
                "answer": 2,
                "explanation": "Callback dan getter menjaga enkapsulasi sehingga perubahan tampilan di satu form tidak merusak form lainnya."
              },
              {
                "question": "Mengapa EXIT_ON_CLOSE sebaiknya tidak dipakai pada jendela sekunder?",
                "options": [
                  "Karena tidak dapat dikompilasi pada JDialog",
                  "Karena membuat jendela tidak dapat dibuka lagi",
                  "Karena menyembunyikan menu",
                  "Menutup satu form akan mengakhiri seluruh aplikasi"
                ],
                "answer": 3,
                "explanation": "EXIT_ON_CLOSE memanggil System.exit. Untuk jendela sekunder gunakan DISPOSE_ON_CLOSE atau dispose()."
              }
            ]
          }
        ],
        "id": "m510-s06"
      }
    ]
  },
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
