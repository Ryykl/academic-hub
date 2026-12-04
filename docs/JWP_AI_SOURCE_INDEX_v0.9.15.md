# Java Web Academic Intelligence — Source Index v0.9.15

## Ringkasan indeks

| Jenis sumber | Jumlah sumber | Jumlah potongan / record |
|---|---:|---:|
| RPS JWP | 1 | Teks halaman PDF yang tersedia |
| PPT dosen editable | 21 | 278 potongan slide |
| OCR PPT | 13 file dengan OCR | 32 record OCR; 34 potongan indeks |
| Learning Steps | 21 | 227 langkah |
| Dokumentasi resmi | 24 | 24 ringkasan teknis |
| Code Knowledge Base | 20 indeks modul | 120 contoh/file |
| Peta konsep | 1 | 64 konsep; 205 relasi |
| Katalog diagnosis | 1 | 12 heuristik |
| Audit sumber | 4 | 4 dokumen audit |
| Peta kurikulum | 1 | Ringkasan 21 modul dan agenda |

## Metadata provenance

Setiap sumber menyimpan `source_type`, `source_status`, `trust_level`, URL bila ada, versi, metadata JSON, dan jumlah chunk. Setiap chunk menyimpan module IDs, topic tags, content kind, evidence status, confidence, dan URL bila ada.

### Nilai source type utama

- `RPS`
- `PPT dosen`
- `OCR PPT`
- `Learning Steps`
- `Dokumentasi resmi`
- `Contoh kode terstruktur`
- `Peta konsep`
- `Katalog diagnosis`
- `Audit sumber`
- `Materi dosen`

### Batas penggunaan

- RPS/PPT dosen tetap sumber utama untuk pertanyaan tentang apa yang diajarkan atau tertulis.
- Learning Steps adalah penjelasan dan praktik Academic Hub.
- Dokumentasi resmi diberi label versi dan URL; jangan menyamakannya dengan isi PPT.
- OCR berstatus `unverified_ocr` dan trust rendah.
- Code samples mempertahankan status seperti rekonstruksi/pelengkap; jangan mengklaim semuanya kode asli dosen.
- Benchmark tidak diindeks ke corpus student-facing agar prompt pengujian dan assertion tidak bocor sebagai jawaban.

## Dokumentasi resmi yang dirangkum

Daftar lengkap, ringkasan, modul terkait, versi, dan URL tersimpan pada `sources/ai_knowledge/jwp_official_references.json`.

Sumber utama yang digunakan mencakup MDN Web Docs (HTML forms, CSS selectors/box model/responsive design, JavaScript Guide, DOM, Event, HTTP methods, iframe/frame/marquee), PHP Manual (variables, operators, if, forms), Apache Tomcat 9 documentation/API, Tomcat migration guide, Jakarta Servlet 6.1, dan Spring Web MVC reference.

## File korpus

- `sources/ai_knowledge/jwp_ppt_ocr.json`
- `sources/ai_knowledge/jwp_official_references.json`
- `sources/ai_knowledge/jwp_concept_graph.json`
- `sources/ai_knowledge/jwp_code_examples.json`
- `sources/ai_knowledge/jwp_error_catalog.json`
- `sources/ai_knowledge/jwp_reasoning_benchmark_78.json`
- `sources/ai_knowledge/JWP_PPT_IMAGE_OCR_REPORT.md`
- `docs/JWP_PPT_IMAGE_OCR_REPORT.md` (release copy)
- `docs/JWP_CODE_STATIC_VERIFICATION_v0.9.15.md`
