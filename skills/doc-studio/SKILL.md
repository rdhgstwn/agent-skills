---
name: doc-studio
description: >-
  Multi-format document production suite (LaTeX/PDF, LibreOffice CLI, DOCX, PPTX, XLSX, CSV)
  for academic writing (Indonesian thesis/skripsi, IEEE/Elsevier/Springer/SINTA), presentations,
  technical specs (SRS/PRD, SDD, audit/GIS/IT reports, proposals, CV), formal Indonesian documents
  (SK, Surat Dinas, Berita Acara, SOP, MoU/PKS), and formula-driven spreadsheets (RAB, BoQ, LPJ).
  Enforces template isolation, zero fabrication, numeric sync, and automated visual/formula QA.
---

# Doc Studio — LaTeX, LibreOffice CLI, DOCX & XLSX

Playbook penulisan dan produksi dokumen profesional lintas bidang (**Akademik, Teknologi/IT, Keuangan, GIS/Teknik, Bisnis, dan Administrasi Formal Indonesia**) dengan output multi-format (**PDF via LaTeX, ODF/Office via `cli-anything-libreoffice`, DOCX, PPTX, XLSX, CSV**). Dirancang **template-agnostic** untuk berbagai standar kampus, jurnal, perusahaan, dan instansi.

> **Komposisi dengan Skill Lain (Jangan Duplikat):**
> - **Gaya bahasa bebas klise AI (EN & ID):** selalu kombinasikan dengan `clean-copy` global.
> - **Otomasi LibreOffice headless:** gunakan `cli-anything-libreoffice` untuk membuat/mengedit Writer, Calc, Impress, dan render PDF langsung dari terminal.
> - **Verifikasi bukti sebelum klaim selesai:** patuhi `verification-before-completion` (build log bersih, render visual halaman, audit `.bib` & formula `.xlsx`).
> - **Aset spasial, peta & tabel GIS:** jika proyek memproduksi peta/statistik spasial, ikuti `gis-spatial` untuk kualitas peta ≥ 300 DPI & atribut bersih, lalu integrasikan ke dokumen lewat skill ini.
> - **Diagram arsitektur sistem/ERD/alur kerja:** kombinasikan dengan `archify` (atau TikZ/vector SVG→PDF untuk cetak LaTeX).

---

## Panduan Referensi Modular (Progressive Disclosure)

Jangan muat semua referensi sekaligus. Identifikasi jenis dokumen & format output di Fase 0, lalu baca **hanya** file yang relevan:

| Jenis Dokumen / Tugas | Referensi |
|---|---|
| Skripsi, Tesis, Disertasi, Artikel Jurnal (`IEEEtran`, `elsarticle`, `sn-jnl`, SINTA/OJS), Prosiding, Policy Brief, Slide `Beamer`, Overleaf | [latex-academic-templates.md](./references/latex-academic-templates.md) |
| **SK (Surat Keputusan)**, Surat Dinas/Tugas/Keterangan, Nota Dinas, Berita Acara (BAST/Notulensi/Pemeriksaan), KAK/ToR, MoU/PKS, LPJ Kegiatan, SOP | [formal-docs-indonesia.md](./references/formal-docs-indonesia.md) |
| **Dokumen Teknis & Bisnis Lintas Bidang:** SRS/PRD, SDD/Arsitektur, Runbook/Post-Mortem, User Manual/Modul, Laporan Uji/QA/Audit, Laporan Teknis (IT/Keuangan/GIS/Engineering), Feasibility Study, Proposal, Executive Summary, Whitepaper, CV ATS | [technical-and-business-docs.md](./references/technical-and-business-docs.md) |
| Output **DOCX (`.docx`)** via `python-docx` atau `pandoc --reference-doc`, kop surat, penomoran Romawi/Arab Word, sitasi `--citeproc`, & QA visual | [docx-authoring.md](./references/docx-authoring.md) |
| **Presentasi & Slide Deck (`.pptx`, `Beamer` PDF, & Interactive HTML `FrontendSlides`):** sidang skripsi, seminar, paparan klien, pitch interaktif beranimasi di browser + ekspor PDF, desain anti-slop & QA visual | [presentations-pptx-beamer.md](./references/presentations-pptx-beamer.md) |
| **RAB (Rencana Anggaran Biaya)**, BoQ, LPJ Keuangan, Invoice/Quotation, rekap data atribut & **CSV/XLSX** (`openpyxl` rumus dinamis + sinkronisasi angka ke PDF/DOCX) | [excel-rab-and-data.md](./references/excel-rab-and-data.md) |
| Tabel ilmiah (`booktabs`/`siunitx`/`longtable`), persamaan, aset vektor/300 DPI, manajemen `.bib` (Zotero/Mendeley/manual), `latexmk` & audit visual `pdftoppm` | [tables-figures-and-qa.md](./references/tables-figures-and-qa.md) |

### Skrip Otomatis Bawaan (`scripts/`)
- **Cek lingkungan lokal (1 detik):** `bash scripts/check_doc_env.sh`
- **Audit sitasi LaTeX vs `.bib`:** `python3 scripts/check_bib_keys.py path/to/project`
- **Audit formula & integritas Excel:** `python3 scripts/audit_xlsx.py path/to/file_or_dir`

---

## Alur Kerja Wajib (4 Fase)

### Fase 0 — Audit Lingkungan & Kontrak Dokumen (*Inspect Before Writing*)
1. Jalankan `bash scripts/check_doc_env.sh` (atau cek tool yang relevan) sebelum memilih engine agar tidak memakai paket/font yang tidak ada di mesin.
2. Kunci **Kontrak Dokumen** bersama user (atau baca dari file template/pedoman yang sudah ada di repo):
   - **Jenis & audiens dokumen** (skripsi, jurnal target, SK, RAB, laporan teknis, proposal, dll.)
   - **Format output yang diminta** (`PDF`, `DOCX`, `PPTX`, `XLSX`, `CSV`, atau kombinasi)
   - **Bahasa & gaya** (Indonesia baku/EYD, Inggris akademik/teknis, atau dwibahasa)
   - **Jalur Template:**
     - **Jalur A — Template Resmi Tersedia (`.cls`, `.sty`, `.docx`, `.xlsx`):** **DILARANG** menimpa margin, font, header/footer, atau style sitasi bawaan dengan paket/override liar. Baca kontrak template dulu, lalu isi konten bersih sesuai aturan template.
     - **Jalur B — Bangun dari Nol / Terjemahkan Pedoman PDF/Word:** Isolasi 100% aturan layout di `preamble/style.tex` (untuk LaTeX) atau modul `styles.py` (untuk `python-docx`/`openpyxl`). File bab/konten **wajib 100% bersih dari kode styling inline**.

### Fase 1 — Router Output & *Single Source of Truth*
Pilih format dan generator yang tepat — jangan memaksa satu alat untuk semua hal:

| Kebutuhan Utama | Format & Engine Utama | Catatan |
|---|---|---|
| Cetak presisi, skripsi, jurnal, rumus matematika, peta vektor, SK/laporan rapi | **LaTeX → `.pdf`** (`xelatex`/`pdflatex` + `latexmk`) | Wajib cek kompatibilitas Overleaf bila proyek disinkronkan ke Overleaf |
| Dokumen kolaborasi *Track Changes* Word, permintaan dosen/klien/SINTA Word | **`.docx`** (`python-docx` untuk layout presisi/kop surat; `pandoc --reference-doc` untuk konversi naskah panjang) | Jangan pakai Pandoc mentah untuk SK/kop surat yang butuh tata letak presisi |
| Presentasi sidang, seminar, paparan klien/instansi, pitch bisnis, paparan GIS | **`.pptx`** (`python-pptx` / `pandoc -t pptx`) atau **LaTeX `Beamer` → `.pdf`** | Wajib rasio 16:9, 1 pesan per slide, nol dinding teks, & audit visual render per slide |
| RAB, BoQ, LPJ keuangan, matriks evaluasi, rekap data atribut | **`.xlsx`** (`openpyxl` dengan **rumus Excel asli**) | Tambah ekspor **`.csv`** (UTF-8 / UTF-8-SIG untuk Excel Windows) bila dibutuhkan untuk pertukaran data/impor GIS/DB |
| **Dokumen Gabungan** (mis. Laporan/Proposal PDF/DOCX + RAB/Rekap XLSX) | **1 Sumber Data → Multi-Output** | Hitung semua angka di 1 sumber (skrip Python/JSON/CSV/XLSX), lalu generate otomatis tabel ringkasan ke `.tex` / `.docx`. **Dilarang mengetik ulang angka manual di dua file.** |

### Fase 2 — Penulisan & Produksi Modular
- **Struktur Proyek Modular (LaTeX):**
  ```text
  project/
  ├── main.tex              # Entry point tipis (hanya \input)
  ├── preamble/style.tex    # Khusus layout, font, margin, sitasi (Jalur B)
  ├── chapters/             # Konten bersih per bab (00-abstrak.tex, 01-pendahuluan.tex, ...)
  ├── tables/               # Tabel besar atau auto-generated dari data/Excel
  ├── figures/              # Aset vektor PDF / PNG ≥ 300 DPI
  ├── data/                 # Sumber data CSV/XLSX/script kalkulasi
  └── references.bib        # Basis data pustaka (Zotero/Mendeley/manual)
  ```
- **Kolaborasi Penulisan:** Agent boleh menyusun kerangka (*outline*), draf awal paragraf, memoles bahasa akademik/formal, dan merapikan typesetting — **dengan syarat tegas setiap klaim angka, fakta lapangan, dasar hukum, dan sitasi berasal dari data/sumber nyata atau ditandai eksplisit sebagai `[PERLU KONFIRMASI USER]`**.

### Fase 3 — Verifikasi Wajib Sebelum Selesai (*Definition of Done*)
Jangan pernah mengklaim dokumen "sudah rapi/selesai" sebelum bukti berikut lulus:
1. **LaTeX / PDF:**
   - Build sukses via `latexmk` tanpa error fatal (`exit 0`).
   - Jalankan `python3 scripts/check_bib_keys.py` → **0 undefined citation** dan **0 duplicate BibTeX key**.
   - Cek log kompilasi: nol `Undefined reference`, nol `Multiply-defined labels`, dan perbaiki `Overfull \hbox` yang nyata (> 5pt) agar teks/tabel tidak keluar margin.
   - Render halaman kritis (cover, halaman awal bab, halaman bertabel/berpeta, halaman tanda tangan) dengan `pdftoppm -png -r 150` dan inspeksi visualnya.
2. **DOCX & PPTX:**
   - Verifikasi struktur heading/slide, tabel, nomor halaman/slide, margin, dan gambar (anti teks terpotong/overlap). Jika `libreoffice` tersedia, konversi headless ke PDF lalu render `pdftoppm -png -r 150` untuk audit visual setiap halaman/slide kritis; jika tidak tersedia, informasikan ke user bahwa audit visual akhir perlu dicek di LibreOffice/Word/PowerPoint.
3. **XLSX / CSV:**
   - Jalankan `python3 scripts/audit_xlsx.py` → **0 formula error** (`#REF!`, `#DIV/0!`, `#VALUE!`, `#NAME?`, `#N/A`), **0 total hardcoded** di baris Subtotal/Total/Grand Total, lebar kolom aman (tidak muncul `###`), dan print area rapi.
   - Jika `libreoffice` tersedia, jalankan recalculation headless untuk memastikan cache nilai formula valid.

---

## 5 Guardrail Mutlak (Tidak Boleh Dilanggar)

1. **Zero Fabrication (Anti-Halusinasi):** Dilarang mengarang `\cite{key}`, DOI, nama penulis, angka survei/RAB, nomor SK, atau pasal/peraturan dasar hukum. Gunakan placeholder eksplisit `[ISI NOMOR SK]` / `[VERIFIKASI DASAR HUKUM]` jika user belum memberikan datanya.
2. **Do-Not-Override Official Templates:** Pada `.cls`/`.sty` jurnal atau `.docx` template resmi instansi, patuhi kelas/style aslinya; jangan menimpa margin/font/sitasi kecuali diminta eksplisit oleh user.
3. **Linux Font Safety:** Jangan hardcode font eksklusif Windows (`Times New Roman`, `Calibri`) tanpa cek `fc-list`. Gunakan deteksi/fallback metrik-identik (`TeX Gyre Termes` / `Liberation Serif` untuk Times; `Carlito` / `Liberation Sans` untuk Calibri/Arial) saat kompilasi lokal Linux.
4. **Formula-First Spreadsheets:** Di file `.xlsx` (terutama RAB & keuangan), seluruh perhitungan (`Jumlah`, `Subtotal`, `PPN`, `Grand Total`, persentase) **wajib** berupa rumus Excel dinamis — jangan pernah menulis angka hasil hitungan Python secara statis di sel total.
5. **Prosa Bersih (`clean-copy`):** Hilangkan pembuka dan penutup klise AI (*"Dalam era digital yang terus berkembang..."*, *"Secara keseluruhan dapat disimpulkan bahwa..."*), jaga konsistensi istilah teknis, dan ikuti PUEBI/EYD untuk dokumen berbahasa Indonesia (*italic* untuk istilah asing non-serapan).
