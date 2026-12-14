# Panduan Output DOCX (`.docx`) Presisi: `python-docx` vs `pandoc`

Dokumen Word (`.docx`) sering menjadi syarat mutlak untuk revisi *Track Changes* dosen pembimbing, pengajuan jurnal SINTA/OJS, atau administrasi instansi Indonesia. Pilih generator yang tepat agar hasil `.docx` rapi dan tidak berantakan saat dibuka di Microsoft Word maupun LibreOffice Writer.

---

## 1. Memilih Jalur Generator DOCX

| Skenario | Generator Utama | Alasan |
|---|---|---|
| **SK, Surat Dinas, Berita Acara, Kop Surat, Laporan Berformat Ketat, Proposal dengan Tabel Kustom** | **Python (`python-docx`)** | Kontrol penuh atas margin, border kop surat ganda, blok tanda tangan (`keep_together`), section break Romawi/Arab, lebar kolom tabel eksak, dan pengisian template `.docx` eksisting. |
| **Konversi Naskah Panjang Markdown/LaTeX (Skripsi, Jurnal SINTA, Laporan Teknis) + Sitasi `.bib`** | **Pandoc (`pandoc --reference-doc`)** | Menjaga struktur heading, catatan kaki, rumus matematika (OMML native Word!), dan memproses sitasi otomatis dari `references.bib` via `--citeproc` + file `.csl`. |
| **Template `.docx` Resmi dari Kampus/Redaksi/Instansi** | **Template-First (`python-docx` atau `--reference-doc`)** | Jangan bikin `.docx` kosong dari awal jika instansi sudah memberi `.docx` resmi — pakai style (`Heading 1`, `Normal`, `Caption`) dan header/footer langsung dari template tersebut. |

---

## 2. Resep `pandoc` + `--reference-doc` + Sitasi CSL

```bash
# Konversi Markdown atau LaTeX ke DOCX mengikuti style template resmi
pandoc main.md \
  --from=markdown+tex_math_dollars \
  --reference-doc=template_resmi.docx \
  --citeproc \
  --bibliography=references.bib \
  --csl=apa.csl \
  --toc --number-sections \
  -o output/dokumen.docx
```

**Aturan Penting Pandoc → DOCX:**
- Pastikan file `template_resmi.docx` memiliki definisi style `Heading 1–4`, `Body Text`/`First Paragraph`, `Compact`, `Table`, dan `Caption` yang rapi; jika belum punya, generate dulu kerangkanya via `pandoc -o custom-reference.docx --print-default-data-file reference.docx` lalu modifikasi stylenya.
- Untuk konversi dari LaTeX yang kompleks (`\input`, makro custom, tabel `tabularx`), **jangan** langsung lempar `main.tex` penuh makro ke Pandoc tanpa cek hasil — rapikan dulu makro khusus atau pisahkan sumber konten bersih (Markdown/YAML/Python) bila target wajib PDF **dan** DOCX sekaligus.

---

## 3. Resep `python-docx` untuk Dokumen Formal & Laporan Rapi

Prinsip wajib agar hasil `python-docx` terlihat seperti diketik profesional di Microsoft Word:

1. **Isolasi Style di Modul Tersendiri (`styles.py`):**
   - Set ukuran kertas A4 eksplisit (`Cm(21.0)` × `Cm(29.7)`) dan margin (`top/bottom/left/right`) pada `section`.
   - Set font default pada style `Normal` (`rFonts` untuk `ascii`, `hAnsi`, `cs` sekaligus — jika hanya set `.font.name`, Word kadang balik ke Calibri!).
2. **Kop Surat Profesional (Tabel 2 Kolom Tanpa Border + Garis Bawah Ganda):**
   - Letakkan logo di sel kiri (lebar tetap, mis. `2.4 cm`), teks instansi rata tengah di sel kanan, lalu pasang `<w:bottom w:val="thickThinSmallGap" w:sz="18" .../>` (garis ganda tebal-tipis) pada paragraf bawah kop.
3. **Anti-Terpotong Halaman (*Keep Together*):**
   - Pasang `paragraph_format.keep_with_next = True` pada seluruh Heading dan Caption tabel/gambar agar heading tidak tertinggal sendirian di bawah halaman.
   - Pasang `keep_together = True` pada seluruh paragraf **Blok Tanda Tangan** agar nama pejabat & NIP tidak terpisah dari jabatan/ruang tanda tangan!
4. **Tabel Word Rapi:**
   - Set `table.autofit = False` dan atur lebar kolom eksplisit (`Cm(...)`).
   - Ulangi header tabel otomatis saat tabel melintasi halaman dengan XML `<w:tblHeader/>` pada baris pertama (`trPr`).
   - Cegah baris terbelah di tengah halaman dengan `<w:cantSplit/>` pada setiap baris (`trPr`).
   - Beri cell padding (*cell margins* atas/bawah/kiri/kanan) agar teks tidak menempel ke garis.
5. **Penomoran Halaman Berbeda (Romawi di Depan, Arab di Isi):**
   - Gunakan `doc.add_section(WD_SECTION.NEW_PAGE)`, matikan `header.is_linked_to_previous = False` & `footer.is_linked_to_previous = False`, lalu sisipkan field `PAGE` dengan `w:pgNumType w:fmt="lowerRoman"` pada bagian awal dan `w:fmt="decimal" w:start="1"` pada Bab I.

---

## 4. Audit Visual Wajib untuk DOCX

File `.docx` **tidak pernah boleh dianggap rapi hanya karena skrip Python keluar dengan `exit 0`**.

```bash
# Jika LibreOffice terpasang di mesin:
libreoffice --headless --convert-to pdf output/dokumen.docx --outdir /tmp/docx_qa
pdftoppm -png -r 150 /tmp/docx_qa/dokumen.pdf /tmp/docx_qa/page
```
- Inspeksi halaman PNG hasil render (cover/kop, awal bab, tabel panjang, blok tanda tangan): cek apakah ada kolom terjepit, gambar meluber margin, atau tanda tangan terpecah halaman.
- Jika `libreoffice` belum terpasang di mesin, sampaikan secara jujur ke user bahwa file `.docx` sudah tervalidasi secara struktural XML, dan sarankan pengecekan visual singkat di Word/LibreOffice (atau pasang `libreoffice-still`).
