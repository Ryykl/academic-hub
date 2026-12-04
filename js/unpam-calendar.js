(() => {
  'use strict';

  const christmasNote = 'Poster mencetak 2025 pada baris ini. Tanggal di sini mengikuti kisi Desember 2026 pada poster.';
  const semesterEndTitle = 'Batas akhir Semester Gasal 2026/2027';
  const semesterEndNote = 'Poster mencantumkan batas akhir semester pada 5 dan 6 Februari 2027.';

  const events = [
    // Agustus dan September 2026
    { date: '2026-08-31', category: 'Perkuliahan', title: 'Awal perkuliahan Semester Gasal 2026/2027', detail: 'Reg. A & B' },
    { date: '2026-08-31', category: 'Perkuliahan', title: 'Awal perkuliahan Semester Gasal 2026/2027', detail: 'Reg. CK & CS, kelompok MK 2' },
    { date: '2026-08-31', endDate: '2026-09-19', category: 'Administrasi kampus', title: 'Masa unggah proposal penelitian dan pengabdian kepada masyarakat Semester Gasal 2026/2027' },
    { date: '2026-08-31', category: 'Penerimaan mahasiswa', title: 'Awal pendaftaran calon mahasiswa baru gelombang 1' },
    { date: '2026-09-02', category: 'Administrasi kampus', title: 'Batas akhir input dan validasi nilai Semester Antara TA 2025/2026' },
    { date: '2026-09-03', category: 'Perkuliahan', title: 'Awal perkuliahan Semester Gasal 2026/2027', detail: 'Reg. CK, kelompok MK 1' },
    { date: '2026-09-05', category: 'Perkuliahan', title: 'Awal perkuliahan Semester Gasal 2026/2027', detail: 'Reg. CS, kelompok MK 1' },

    // Oktober 2026
    { date: '2026-10-13', category: 'Pembayaran & registrasi', title: 'Batas akhir pelunasan biaya kuliah sampai angsuran ke-3 dan UTS', detail: 'Reg. A & B' },
    { date: '2026-10-15', category: 'Pembayaran & registrasi', title: 'Batas akhir pelunasan biaya kuliah sampai angsuran ke-3 dan UTS', detail: 'Reg. CK & CS' },
    { date: '2026-10-19', endDate: '2026-10-24', category: 'Ujian', title: 'Pekan UTS' },
    { date: '2026-10-19', endDate: '2026-10-27', category: 'Ujian', title: 'Pendaftaran UTS susulan' },
    { date: '2026-10-29', category: 'Ujian', title: 'Pelaksanaan UTS susulan' },
    { date: '2026-10-31', category: 'Ujian', title: 'Pelaksanaan UTS susulan' },

    // November 2026
    { date: '2026-11-02', category: 'Administrasi kampus', title: 'Batas akhir input nilai UTS' },
    { date: '2026-11-09', endDate: '2026-11-14', category: 'Administrasi kampus', title: 'Pengajuan kolektif dokumen pendukung ralat atau pengganti ijazah, periode 1' },
    { date: '2026-11-14', category: 'Administrasi kampus', title: 'Batas akhir validasi Checkpoint 1' },
    { date: '2026-11-17', category: 'Penerimaan mahasiswa', title: 'Akhir pendaftaran calon mahasiswa baru gelombang 1' },
    { date: '2026-11-18', category: 'Penerimaan mahasiswa', title: 'Pembukaan penerimaan calon mahasiswa baru gelombang 2' },
    { date: '2026-11-20', endDate: '2026-11-23', category: 'Penerimaan mahasiswa', title: 'SPMB gelombang 1' },
    { date: '2026-11-26', category: 'Penerimaan mahasiswa', title: 'Pengumuman hasil SPMB dan awal registrasi mahasiswa baru gelombang 1' },

    // Desember 2026
    { date: '2026-12-08', category: 'Pembayaran & registrasi', title: 'Batas akhir pelunasan biaya kuliah dan pembayaran UAS', detail: 'Reg. A & B' },
    { date: '2026-12-10', category: 'Pembayaran & registrasi', title: 'Batas akhir pelunasan biaya kuliah dan pembayaran UAS', detail: 'Reg. CK & CS' },
    { date: '2026-12-14', endDate: '2026-12-19', category: 'Ujian', title: 'Pekan UAS' },
    { date: '2026-12-14', endDate: '2027-01-02', category: 'Ujian', title: 'Pendaftaran UTS revisi dan UAS susulan atau revisi' },
    { date: '2026-12-14', category: 'Penerimaan mahasiswa', title: 'Batas akhir registrasi mahasiswa baru gelombang 1' },
    { date: '2026-12-23', category: 'Administrasi kampus', title: 'Batas akhir input dan validasi nilai mahasiswa' },
    { date: '2026-12-24', category: 'Libur', title: 'Cuti bersama Kelahiran Yesus Kristus', detail: christmasNote },
    { date: '2026-12-25', category: 'Libur', title: 'Kelahiran Yesus Kristus', detail: christmasNote },
    { date: '2026-12-26', endDate: '2026-12-31', category: 'Libur', title: 'Libur akhir tahun' },

    // Januari 2027
    { date: '2027-01-01', category: 'Libur', title: 'Libur Tahun Baru Masehi' },
    { date: '2027-01-01', endDate: '2027-01-15', category: 'Administrasi kampus', title: 'Laporan akhir pengabdian kepada masyarakat' },
    { date: '2027-01-04', endDate: '2027-01-09', category: 'Administrasi kampus', title: 'Input nilai rekognisi kegiatan ilmiah' },
    { date: '2027-01-05', category: 'Libur', title: 'Isra Mikraj Nabi Muhammad SAW' },
    { date: '2027-01-07', category: 'Ujian', title: 'Pelaksanaan UTS revisi dan UAS susulan atau revisi' },
    { date: '2027-01-09', category: 'Ujian', title: 'Pelaksanaan UTS revisi dan UAS susulan atau revisi' },
    { date: '2027-01-11', category: 'Administrasi kampus', title: 'Batas akhir perubahan nilai' },
    { date: '2027-01-11', endDate: '2027-01-16', category: 'Administrasi kampus', title: 'Pembaruan dan pemetaan rumpun ilmu dosen' },
    { date: '2027-01-12', category: 'Penerimaan mahasiswa', title: 'Akhir pendaftaran calon mahasiswa baru gelombang 2' },
    { date: '2027-01-14', category: 'Administrasi kampus', title: 'Batas akhir validasi perubahan nilai program studi' },
    { date: '2027-01-15', endDate: '2027-01-18', category: 'Penerimaan mahasiswa', title: 'SPMB gelombang 2' },
    { date: '2027-01-16', category: 'Administrasi kampus', title: 'Batas akhir unggah dokumen PAK' },
    { date: '2027-01-16', endDate: '2027-01-22', category: 'Administrasi kampus', title: 'Pelaporan SISKEMU' },
    { date: '2027-01-18', endDate: '2027-01-23', category: 'Administrasi kampus', title: 'Pengisian kesediaan mengajar dosen' },
    { date: '2027-01-18', endDate: '2027-01-26', category: 'Pembayaran & registrasi', title: 'Heregistrasi mahasiswa lama' },
    { date: '2027-01-21', category: 'Penerimaan mahasiswa', title: 'Pengumuman hasil SPMB dan awal registrasi mahasiswa baru gelombang 2' },
    { date: '2027-01-25', category: 'Administrasi kampus', title: 'Batas akhir pengumpulan data kebutuhan ASC System' },
    { date: '2027-01-25', category: 'Administrasi kampus', title: 'Batas akhir pengumpulan data batas BKD dosen level 1 sampai 4' },
    { date: '2027-01-27', category: 'Administrasi kampus', title: 'Rapat pleno pemeringkatan' },
    { date: '2027-01-27', endDate: '2027-01-28', category: 'Administrasi kampus', title: 'Pembuatan dan/atau penggabungan kelas' },
    { date: '2027-01-29', category: 'Penerimaan mahasiswa', title: 'Batas akhir registrasi mahasiswa baru gelombang 2' },
    { date: '2027-01-29', category: 'Administrasi kampus', title: 'Generate ASC System', detail: 'Hingga PMB gelombang 1' },
    { date: '2027-01-30', endDate: '2027-02-03', category: 'Administrasi kampus', title: 'Pengisian jadwal kosong di ASC System' },
    { date: '2027-01-30', endDate: '2027-02-09', category: 'Administrasi kampus', title: 'Penyusunan jadwal mahasiswa baru gelombang 2' },
    { date: '2027-01-30', category: 'Penerimaan mahasiswa', title: 'PKKMB UNPAM Kota Tangsel', detail: 'Reg. B & CS' },

    // Februari 2027
    { date: '2027-02-01', endDate: '2027-02-05', category: 'Administrasi kampus', title: 'Pengajuan kolektif dokumen pendukung ralat atau pengganti ijazah, periode 2' },
    { date: '2027-02-02', category: 'Penerimaan mahasiswa', title: 'PKKMB UNPAM Kota Serang' },
    { date: '2027-02-03', category: 'Administrasi kampus', title: 'Rapat pimpinan dan dosen UNPAM Kota Serang' },
    { date: '2027-02-04', category: 'Penerimaan mahasiswa', title: 'PKKMB UNPAM Kota Tangsel', detail: 'Reg. A & CK' },
    { date: '2027-02-04', category: 'Ujian', title: 'Batas akhir Ujian Akhir Program Studi (UAPS)' },
    { date: '2027-02-04', category: 'Administrasi kampus', title: 'Unggah jadwal ASC System ke SIA' },
    { date: '2027-02-04', endDate: '2027-02-09', category: 'Administrasi kampus', title: 'Edit jadwal di SIA' },
    { date: '2027-02-05', category: 'Administrasi kampus', title: 'Batas akhir input nilai UAPS' },
    { date: '2027-02-05', category: 'Perkuliahan', title: semesterEndTitle, detail: semesterEndNote },
    { date: '2027-02-05', category: 'Administrasi kampus', title: 'Batas akhir validasi Checkpoint 2' },
    { date: '2027-02-06', category: 'Perkuliahan', title: semesterEndTitle, detail: semesterEndNote },
    { date: '2027-02-06', category: 'Libur', title: 'Tahun Baru Imlek' },
    { date: '2027-02-08', endDate: '2027-02-09', category: 'Libur', title: 'Libur awal puasa' },
    { date: '2027-02-10', category: 'Administrasi kampus', title: 'Sinkronisasi jadwal ke My Unpam' },
    { date: '2027-02-10', endDate: '2027-02-13', category: 'Pembayaran & registrasi', title: 'Revisi KRS' },
    { date: '2027-02-11', category: 'Administrasi kampus', title: 'Rapat pimpinan dan dosen UNPAM Kota Tangsel' },
    { date: '2027-02-12', endDate: '2027-02-13', category: 'Administrasi kampus', title: 'Sinkronisasi mentari.unpam.ac.id' },
    { date: '2027-02-13', category: 'Perkuliahan', title: 'Matrikulasi Program Pascasarjana' },
    { date: '2027-02-15', category: 'Perkuliahan', title: 'Awal perkuliahan Semester Genap 2026/2027', detail: 'Reg. A & B' },
    { date: '2027-02-15', category: 'Perkuliahan', title: 'Awal perkuliahan Semester Genap 2026/2027', detail: 'Reg. CK & CS, kelompok MK 2' },
    { date: '2027-02-18', category: 'Perkuliahan', title: 'Awal perkuliahan Semester Genap 2026/2027', detail: 'Reg. CK, kelompok MK 1' },
    { date: '2027-02-20', category: 'Perkuliahan', title: 'Awal perkuliahan Semester Genap 2026/2027', detail: 'Reg. CS, kelompok MK 1' }
  ];

  window.AH_UNPAM_CALENDAR = Object.freeze({
    campus: 'UNPAM',
    semester: 'Semester Gasal 2026/2027',
    startDate: '2026-08-31',
    endDate: '2027-02-28',
    poster: 'assets/kalender-akademik-unpam-gasal-2026-2027.png',
    events
  });
})();
