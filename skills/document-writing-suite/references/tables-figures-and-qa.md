# Tabel Ilmiah, Gambar/Aset GIS, Manajemen `.bib`, dan Checklist QA

Referensi teknis untuk menjaga kualitas tipografi tabel, gambar beresolusi tinggi, keabsahan sitasi, dan verifikasi akhir pada seluruh output dokumen.

---

## 1. Standar Tabel Profesional di LaTeX

- **Paket utama:** `booktabs` (`\toprule`, `\midrule`, `\bottomrule`), `siunitx` (perataan titik desimal & satuan SI), `tabularx` (kolom fleksibel pas `\linewidth`), `longtable` (tabel multi-halaman dengan header berulang), `multirow`/`makecell` bila perlu.
- **Aturan visual:**
  - Hindari garis vertikal (`|`) pada tabel akademik dan laporan modern kecuali diwajibkan secara eksplisit oleh pedoman instansi/jurnal tertentu.
  - Caption tabel selalu diletakkan **di atas** tabel; caption gambar/peta selalu **di bawah** gambar.
  - Gunakan `\resizebox{\linewidth}{!}{...}` hanya sebagai jalan terakhir — lebih baik kecilkan font tabel menjadi `\small`/`\footnotesize`, rapikan `\tabcolsep`, atau pakai kolom `X` (`tabularx`) agar ukuran huruf tetap seragam.

```tex
\begin{table}[tbp]
  \centering
  \caption{Ringkasan Luas Tutupan Lahan Tahun 2025.}
  \label{tab:tutupan-lahan}
  \small
  \begin{tabular}{@{} l S[table-format=5.2] S[table-format=2.1] @{}}
    \toprule
    \textbf{Kelas Tutupan} & {\textbf{Luas (ha)}} & {\textbf{Proporsi (\%)}} \\
    \midrule
    Hutan Primer           & 12450.35             & 54.2                     \\
    Lahan Terbangun        &  3210.80             & 14.0                     \\
    \midrule
    \textbf{Total}         & \textbf{22971.15}    & \textbf{100.0}           \\
    \bottomrule
  \end{tabular}
\end{table}
```

---

## 2. Gambar, Grafik & Integrasi Aset GIS/Python

- **Format prioritas:**
  1. **Vektor PDF** (`.pdf`) untuk diagram, grafik Matplotlib/R/ggplot, peta QGIS tanpa efek raster kompleks — tajam di level zoom berapa pun.
  2. **Raster PNG ≥ 300 DPI** untuk peta citra satelit/hillshade, foto lapangan, atau screenshot aplikasi (jangan gunakan JPEG kompresi rendah untuk grafik teks/garis karena muncul artefak buram).
- **Integrasi dengan `qgis-gis-workflow`:** ekspor layout peta QGIS sesuai ukuran lebar kolom dokumen target (mis. 15–16 cm untuk A4 margin 4-3 cm; 8.5 cm untuk 1 kolom IEEE) agar skala teks legenda terbaca alami tanpa diperkecil paksa oleh LaTeX.
- **Penamaan label konsisten:** `sec:` (bab/sub-bab), `fig:` (gambar/peta), `tab:` (tabel), `eq:` (persamaan), `lst:` (kode). Referensi di teks memakai `Gambar~\ref{fig:peta-das}` atau `Tabel~\ref{tab:rab}` (pakai `~` *non-breaking space* agar nomor tidak putus ke baris baru).

---

## 3. Manajemen Basis Data Pustaka (`references.bib`)

- **Sumber yang dianjurkan:** ekspor otomatis dari **Zotero** (plugin *Better BibTeX* → format `Better BibLaTeX` / `Better BibTeX`) atau **Mendeley**, atau entri manual terverifikasi dari DOI/CrossRef.
- **Konvensi kunci sitasi (*citekey*):** `penulis2024katakunci` (huruf kecil, tanpa spasi/karakter spesial, unik).
- **Aturan anti-kesalahan BibTeX:**
  - Lindungi huruf kapital akronim pada judul dengan kurung kurawal: `title = {Analisis {NDVI} Berbasis {Sentinel-2} di {DAS} Citarum}`.
  - Escape karakter khusus (`&` → `\&`, `%` → `\%`) di field teks, tetapi **jangan** escape di dalam field `url` atau `doi`.
  - Selalu jalankan validasi kunci otomatis:
    ```bash
    python3 scripts/check_bib_keys.py .
    ```

---

## 4. Build `latexmk` & Checklist QA Sebelum Serah Terima

### Perintah Build Standar
```bash
# XeLaTeX (disarankan untuk font Unicode/system & dokumen Indonesia)
latexmk -xelatex -interaction=nonstopmode -halt-on-error main.tex

# pdfLaTeX (wajib untuk template jurnal klasik seperti IEEEtran / elsarticle)
latexmk -pdf -interaction=nonstopmode -halt-on-error main.tex
```

### Audit Log & Visual Render
```bash
# 1. Cek warning kritis di log kompilasi
grep -E "Warning.*(Citation|Reference|multiply-defined)|Overfull \\\\hbox" main.log | head -n 30

# 2. Render PDF ke PNG untuk inspeksi visual halaman kritis
mkdir -p /tmp/pdf_qa
pdftoppm -png -r 150 main.pdf /tmp/pdf_qa/page
```

### Checklist Final (Semua Output)
- [ ] **LaTeX/PDF:** `latexmk` sukses (`exit 0`), 0 undefined citation/reference, 0 duplicate label, tidak ada `Overfull \hbox` yang merusak margin, halaman kritis sudah dicek visual lewat `pdftoppm`.
- [ ] **Sitasi:** `scripts/check_bib_keys.py` lulus tanpa kunci hilang/duplikat; nol sitasi karangan.
- [ ] **DOCX:** style heading/tabel/kop/nomor halaman rapi; blok tanda tangan tidak terpecah halaman; visual dicek via LibreOffice→PDF→PNG (jika tersedia).
- [ ] **XLSX/CSV:** `scripts/audit_xlsx.py` lulus — 0 error formula, 0 total hardcoded, nol angka ber-suffix satuan, print setup rapi, dan angka 100% cocok dengan tabel ringkasan di laporan PDF/DOCX.
- [ ] **Bahasa (`stop-slop`):** bebas klise AI, konsisten istilah ID/EN, nol placeholder `[ISI ...]` yang terlupa sebelum serah terima final.
