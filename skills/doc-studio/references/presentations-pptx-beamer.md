# Presentasi Profesional: PowerPoint (`.pptx`), LaTeX `Beamer` (`.pdf`) & Interactive HTML (`FrontendSlides`)

Panduan merancang dan memproduksi slide presentasi lintas kebutuhan (**Sidang Skripsi/Tesis, Seminar/Konferensi, Paparan Proyek/Klien/Instansi, Paparan Data/GIS, hingga Pitch Bisnis Interaktif**) yang bersih, tajam, bebas klise AI, dan terverifikasi secara visual.

---

## 1. Memilih Format & Engine Presentasi

| Kebutuhan | Format & Engine | Alasan |
|---|---|---|
| **Paparan bisnis, klien, instansi, laporan proyek, kuliah/seminar yang perlu diedit ulang di PowerPoint / LibreOffice Impress** | **`.pptx` via `python-pptx`** | Kontrol penuh atas posisi kotak, palet warna korporat, kartu KPI, grafik 300 DPI, tabel bersih, *speaker notes*, dan pengisian template `.pptx` resmi instansi. |
| **Draft cepat slide terstruktur dari Markdown + template `.pptx` eksisting** | **`.pptx` via `pandoc -t pptx --reference-doc`** | Cepat untuk dek sederhana berstruktur heading; hindari jika butuh layout multi-kolom/kartu kompleks. |
| **Sidang skripsi/tesis, konferensi ilmiah, presentasi penuh rumus matematika, sitasi `.bib`, atau peta vektor** | **`.pdf` via LaTeX `Beamer`** | Tipografi matematika & peta vektor tajam di proyektor 4K, sitasi langsung dari `references.bib`, nol risiko font bergeser antar komputer. |
| **Demo produk live, pitch startup, paparan WebGIS/arsitektur interaktif beranimasi halus yang bisa dibuka di browser mana pun & dicetak ke PDF** | **`.html` Self-Contained Web Deck (`FrontendSlides`)** | Mendukung animasi *spring* halus, diagram/peta interaktif hidup, pintasan keyboard (`←/→/Space/F/G`), berjalan *offline* dalam 1 file HTML tanpa ketergantungan Office, dan tetap bisa diekspor ke PDF `16:9` tajam. |

> **Jalur A (Template `.pptx` Resmi Tersedia):** Buka langsung `Presentation("template_resmi.pptx")` dan gunakan `slide_layouts` bawaan template tersebut — jangan menimpa logo/master slide instansi dengan gambar manual.

---

## 2. Prinsip Desain Slide Anti-Slop (Berlaku untuk PPTX & Beamer)

1. **Rasio Wajib 16:9 Widescreen:**
   - `python-pptx`: `prs.slide_width = Inches(13.333)` dan `prs.slide_height = Inches(7.5)`.
   - `Beamer`: `\documentclass[aspectratio=169,11pt]{beamer}`.
2. **Satu Pesan Utama (*Action Title*) per Slide:**
   - Judul slide bukan sekadar label pasif (*"Hasil Analisis"*), melainkan simpulan aktif (*"Deforestasi Meningkat 18% di Zona Hulu pada 2020–2025"*).
3. **Nol Paragraf Dinding (*Wall of Text*):**
   - Maksimal **3–5 poin pendek** (≤ 12 kata per poin) atau **1 visual utama + 2–3 callout angka**.
   - Pindahkan penjelasan naratif panjang ke **Speaker Notes** (`slide.notes_slide.notes_text_frame`), bukan memadatkan isi slide.
4. **Hierarki Tipografi & Ruang Kosong (*Whitespace* ≥ 30%):**
   - Judul slide: 24–30pt (tebal), subjudul/header kartu: 16–18pt, isi body: 14–16pt (jangan pernah di bawah 12pt di proyektor!), catatan sumber/kaki: 10–11pt.
   - Palet maksimal 1 warna utama + 1 warna aksen + latar terang/gelap ber-kontras tinggi (WCAG AA).
5. **Variasi Layout (Anti Monoton Bullet-Terus):**
   - Kombinasikan secara bergantian: *Title Slide* → *Agenda / Executive Summary* → *Split 2-Kolom (Visual Kiri, 3 Poin Kanan)* → *KPI Metric Cards (3–4 angka kunci)* → *Full-Bleed Map / Chart + Callout* → *Comparison Table* → *Timeline / Roadmap* → *Penutup & Q&A*.

---

## 3. Struktur Deck Standar per Skenario

- **Sidang Skripsi / Tesis / Seminar Riset (12–18 slide, ~10–15 menit):**
  1. Sampul (Judul, Nama/NIM, Pembimbing, Institusi, Tanggal)
  2. Latar Belakang & Rumusan Masalah (1 visual konteks + 3 poin tajam)
  3. Tujuan & Batasan Penelitian
  4. Kerangka Pikir / Metodologi (diagram alir bersih, bukan teks panjang)
  5. Data, Bahan & Lokasi Studi (peta lokasi / tabel ringkas sumber data)
  6. Hasil Utama 1–3 (1 temuan besar per slide: peta/grafik tajam + angka kunci)
  7. Pembahasan / Validasi / Perbandingan dengan Studi Terdahulu
  8. Kesimpulan & Saran (menjawab langsung tiap rumusan masalah)
  9. Referensi Utama (pilihan) & Slide Penutup / Terima Kasih.
- **Paparan Proyek / Proposal / Executive Pitch (8–12 slide):**
  Sampul → Ringkasan Masalah & Urgensi → Solusi yang Diusulkan → Ruang Lingkup & Deliverables → Arsitektur / Metodologi → Timeline Milestone → Ringkasan Anggaran/RAB (sinkron dengan `.xlsx`!) → Dampak/ROI → Langkah Selanjutnya.

---

## 4. Resep Teknis `python-pptx`, `pandoc`, & `Beamer`

### `python-pptx` Guardrails
- Selalu hitung bounding box eksplisit dalam `Inches`/`Cm` dengan margin aman minimal `0.6 in` dari keempat tepi slide.
- Aktifkan `text_frame.word_wrap = True` pada seluruh textbox agar teks tidak meluber keluar slide.
- Sisipkan grafik Matplotlib / peta QGIS beresolusi **300 DPI** (PNG latar transparan atau senada latar slide) dengan menjaga rasio aspek asli (atur hanya `width=` **atau** `height=`, jangan keduanya agar gambar tidak gepeng!).
- Sinkronkan angka KPI & tabel langsung dari sumber data (`data/*.csv` atau `.xlsx`) agar 100% cocok dengan laporan PDF/DOCX dan RAB.

### `pandoc` Cepat ke PPTX
```bash
pandoc slides.md \
  --reference-doc=template_resmi.pptx \
  --slide-level=2 \
  -o output/presentasi.pptx
```

### `Beamer` Modern 16:9 (XeLaTeX / LuaLaTeX)
```tex
\documentclass[aspectratio=169,11pt]{beamer}
\usetheme{metropolis} % atau default minimalis + warna kustom
\setbeamertemplate{navigation symbols}{}
\setbeamertemplate{footline}[frame number]
\usepackage{booktabs,graphicx,siunitx}
```

### `FrontendSlides` — Self-Contained Animated HTML Web Deck (`16:9` + Ekspor PDF)
Saat user menginginkan presentasi browser modern bergaya produk teknologi:
1. **Kanvas Skala Tetap `1600×900` (`16:9`) yang Menyesuaikan Layar Otomatis:** Hitung `scale = Math.min(window.innerWidth / 1600, window.innerHeight / 900)` pada stage pusat agar proporsi kartu, grafik SVG, dan tipografi tidak pernah bergeser atau memunculkan *scrollbar* di proyektor resolusi berapa pun.
2. **Kontrol Navigasi Standar Presenter:** Dukung `ArrowRight` / `Space` / `PageDown` (maju), `ArrowLeft` / `PageUp` (mundur), `Home` / `End`, tombol `F` (*Fullscreen*), tombol `G` (*Grid Overview* semua slide), *progress bar* `2px` halus di tepi bawah, dan indikator `03 / 12` memakai `tabular-nums`.
3. **Animasi Stagger Halus & Print-to-PDF 1 Klik:** Gunakan kurva `cubic-bezier(0.19, 1, 0.22, 1)` (`260ms–420ms`, hormati `prefers-reduced-motion`) dan wajib sertakan aturan cetak agar `Ctrl+P -> Save as PDF` mencetak seluruh slide secara utuh tanpa terpotong:
   ```css
   @media print {
     @page { size: 16in 9in; margin: 0; }
     body { background: #fff !important; overflow: visible !important; }
     .slide { position: relative !important; opacity: 1 !important; transform: none !important;
              width: 16in !important; height: 9in !important; page-break-after: always; display: flex !important; }
     .deck-hud { display: none !important; }
   }
   ```
4. **Audit Visual Firefox per Slide:** Buka file `.html` di `playwright-cli --browser=firefox` pada resolusi `1600×900`, tekan `ArrowRight` melintasi slide `1..N`, dan pastikan `scrollHeight <= 900` serta nol elemen bertumpuk pada setiap slide.

---

## 5. Audit Visual Wajib (Anti Teks Tabrakan & Overflow)

**Jangan pernah menyerahkan `.pptx` tanpa melihat hasil rendernya:**

```bash
# Konversi .pptx -> .pdf -> .png tiap slide untuk inspeksi visual
mkdir -p /tmp/pptx_qa
libreoffice --headless --convert-to pdf output/presentasi.pptx --outdir /tmp/pptx_qa
pdftoppm -png -r 150 /tmp/pptx_qa/presentasi.pdf /tmp/pptx_qa/slide
```

Periksa setiap gambar `/tmp/pptx_qa/slide-*.png`:
- [ ] Tidak ada teks yang terpotong, meluber keluar kotak, atau menimpa gambar/footer.
- [ ] Seluruh grafik, tabel, dan peta terbaca jelas tanpa harus zoom (font ≥ 12–14pt).
- [ ] Nomor slide, konsistensi warna, margin, dan *alignment* rapi di semua halaman.
- [ ] Semua angka KPI/RAB/luas identik 100% dengan dokumen sumber (`.xlsx` / `.pdf`).
