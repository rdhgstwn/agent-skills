# Spreadsheet Profesional: RAB, BoQ, Keuangan, Data Atribut (XLSX & CSV)

Panduan pembuatan workbook Excel (`.xlsx`) via `openpyxl` dan pertukaran data `.csv` dengan integritas formula penuh, format siap cetak, dan sinkronisasi **Single Source of Truth** ke laporan PDF/DOCX.

---

## 1. Struktur Baku RAB (Rencana Anggaran Biaya) & BoQ

Setiap file RAB / BoQ / Estimasi Proyek minimal memuat sheet terstruktur berikut:

1. **Sheet `Rekapitulasi` (Ringkasan Eksekutif — Halaman 1):**
   - Judul proyek, lokasi, tahun anggaran/tanggal, mata uang (`IDR` / `USD`).
   - Tabel ringkasan per kategori/pekerjaan yang **mengambil nilai langsung lewat rumus lintas-sheet** (`='Rincian RAB'!G25` atau `=SUMIF(...)`), bukan salinan angka manual.
   - Baris `Subtotal`, `PPN 11%` (atau tarif pajak/kontinjensi sesuai kontrak: `=ROUND(subtotal * 0.11, 0)`), `Grand Total` (`=SUM(...)`), dan baris **`Terbilang`** (dalam huruf Indonesia baku).
   - Blok persetujuan / tanda tangan (Disusun Oleh, Diperiksa Oleh, Disetujui Oleh).
2. **Sheet `Rincian RAB`:**
   - Kolom standar: `No` | `Kode` | `Uraian Pekerjaan / Item` | `Volume` | `Satuan` | `Harga Satuan (Rp)` | `Jumlah Harga (Rp)` | `Keterangan`.
   - Setiap baris item: kolom `Jumlah Harga` **wajib rumus** `=D{row}*F{row}`.
   - Setiap kelompok kategori: baris `Subtotal [Kategori]` **wajib rumus** `=SUM(G{start}:G{end})`.
   - Baris bawah: `TOTAL` **wajib menjumlahkan subtotal kategori** (`=G12+G24+...` atau `=SUBTOTAL(9, ...)` agar tidak *double-counting*!).
3. **Sheet `Asumsi & Harga Satuan` (Opsional untuk RAB besar / konstruksi / IT):**
   - Menyimpan parameter tarif (rate man-day, PPN, kurs, inflasi) dalam sel bernama/referensi tetap (`$C$4`) sehingga ubah satu angka langsung memperbarui seluruh RAB.

### Jenis Spreadsheet Keuangan & Data Lainnya
- **LPJ Keuangan / Realisasi Anggaran:** tambah kolom `Anggaran (RAB)` | `Realisasi` | `Selisih (=Anggaran-Realisasi)` | `Serapan (% =IF(Anggaran=0,0,Realisasi/Anggaran))` | `No. Bukti/Kwitansi`.
- **Invoice / Quotation (Penawaran Harga):** Info pengirim & klien, Nomor/Tanggal/Jatuh Tempo, tabel item ber-rumus (`Qty * Harga`), Diskon, PPN, Total Tagihan, info rekening bank.
- **Rekap Data Atribut (GIS / Survei / Inventaris):**
  - 1 baris = 1 entitas, 1 kolom = 1 atribut bersih (nama kolom snake_case atau label baku tanpa sel *merged* di baris data agar mudah difilter & diimpor ke QGIS/SQL/Python).
  - **Jangan pernah menggabungkan angka dan satuan dalam satu sel** (salah: `"12.5 Ha"`, `"85%"` → benar: kolom `luas_ha` bernilai numerik `12.5` dengan format `0.00`, kolom `persentase` bernilai `0.85` dengan format `0.0%`).

---

## 2. Aturan Styling & Keterbacaan `openpyxl`

1. **Formula Wajib (Zero Hardcoded Totals):**
   - Semua total, subtotal, rata-rata, persentase, PPN, dan selisih wajib memakai formula Excel standar (`SUM`, `SUMIF`, `AVERAGE`, `IF`, `ROUND`, `SUBTOTAL`).
   - Pastikan tidak ada typo referensi atau sisa ekspansi `$` bash saat membangun formula di Python.
2. **Format Angka Konsisten:**
   - Rupiah (bilangan bulat): `#,##0` atau `"Rp "#,##0;("Rp "#,##0);"-"`
   - Desimal / luas / skor: `#,##0.00`
   - Persentase: `0.0%`
   - Tanggal: `YYYY-MM-DD` atau `DD/MM/YYYY`
3. **Tata Letak Siap Cetak & Anti-`###`:**
   - Hitung lebar kolom otomatis dari panjang teks terpanjang + padding margin minimal `+4` karakter (plus batas wajar wrap text untuk kolom uraian panjang agar tidak melebar tak terkendali).
   - Aktifkan `ws.freeze_panes` di bawah baris header tabel.
   - Atur Page Setup cetak: `orientation = 'landscape'` (untuk tabel > 6 kolom), `paperSize = ws.PAPERSIZE_A4`, `fitToWidth = 1`, `fitToHeight = 0` (`sheet_properties.pageSetUpPr.fitToPage = True`), serta `print_title_rows` agar header terulang di tiap halaman cetak.
   - Gunakan palet warna netral & kontras tinggi (atau hitam-putih polos jika mengikuti standar tabel teknis/akademik seperti `qgis-gis-workflow`).

---

## 3. Ekspor CSV Bersih (Interoperabilitas)

- **Standar Linux / Python / Database / QGIS:** UTF-8 tanpa BOM (`encoding="utf-8"`, delimiter `,`, newline `\n`).
- **Standar Buka Langsung di Microsoft Excel Windows:** UTF-8 dengan BOM (`encoding="utf-8-sig"`) agar simbol mata uang dan karakter khusus tidak rusak.
- Jangan sertakan baris judul dekoratif atau baris total di dalam file `.csv` data mentah — `.csv` hanya berisi 1 baris header + baris record murni.

---

## 4. Sinkronisasi 1 Sumber Data (Excel/CSV → Laporan PDF/DOCX)

Ketika satu proyek menghasilkan **RAB/Rekap `.xlsx`** sekaligus **Proposal/Laporan `.pdf` atau `.docx`**:
1. Simpan data item sumber di satu tempat (mis. `data/rab_items.json` atau `data/rekap.csv` atau langsung baca dari workbook master).
2. Buat 1 skrip generator (mis. `scripts/build_tables.py`) yang secara bersamaan:
   - Membuat/memperbarui `output/RAB_Proyek.xlsx` lengkap dengan formula Excel, **dan**
   - Menghasilkan fragmen `tables/rab_summary.tex` (untuk `\input{}` di LaTeX) atau blok tabel ke `python-docx`.
3. Dengan cara ini, setiap revisi harga atau volume otomatis memperbarui Excel **dan** PDF/DOCX secara identik — nol salah ketik lintas dokumen.

---

## 5. Audit Otomatis Wajib

Jalankan skrip bawaan skill pada setiap workbook sebelum diserahkan:

```bash
python3 scripts/audit_xlsx.py output/RAB_Proyek.xlsx
```

Jika `libreoffice` terpasang, hitung ulang cache formula sebelum inspeksi akhir:
```bash
libreoffice --headless --convert-to xlsx output/RAB_Proyek.xlsx --outdir /tmp/xlsx_recalc
```
Pastikan 0 error formula (`#REF!`, `#DIV/0!`, `#VALUE!`, `#NAME?`, `#N/A`, `#NUM!`) dan seluruh baris `Total`/`Subtotal` memakai rumus asli.
