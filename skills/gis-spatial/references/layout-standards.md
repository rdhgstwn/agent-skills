# 5 Preset Standar Print Layout Kartografi (`04_Layout/`)

Selalu simpan template layout (`.qpt`) dan hasil ekspor akhir di `04_Layout/`. Setelah mengekspor layout (`export_layout`), **wajib baca/inspeksi gambar hasilnya** untuk memastikan tidak ada teks terpotong, legenda meluap, pita putih di tepi raster, atau angka skala tidak wajar.

---

## Matriks Pemilihan Preset Sesuai Jenis Proyek

Setiap kartografi memiliki standar tata letak berbeda tergantung tujuan penggunaannya. **Wajib pilih preset yang paling tepat sebelum menyusun layout:**

| Jenis Proyek / Kebutuhan | Preset Baku | Acuan Regulasi / Standar | Orientasi & Ciri Utama |
|---|---|---|---|
| **Peta Tematik Formal, RTRW/RDTR, AMDAL/KLHS, Multi-Bencana, Koridor Sungai, Multitemporal Wilayah** | **Preset 1 — SNI / BIG Formal** | SNI 6502 (RBI BIG), PerBIG Tata Letak Tematik, Permen ATR/BPN No. 14/2021 | Garis tepi ganda (outer+inner neatline), konteks hillshade/topografi, grid koordinat seimbang, Inset Lokasi, Blok Proyeksi–Grid–Datum lengkap, Sidebar Kanan (1 peta) atau Strip Bawah bersekat (multi-panel). |
| **Peta Industri, Korporat, Konsesi Kehutanan/HTI, Pertambangan, Perkebunan, Areal Kerja Klien** | **Preset 2 — Industri / Wall Map (KLHK & Korporat)** | Kepmen LHK No. 399/2024 & standar Wall Map industri | Bingkai luar tebal, Judul besar di strip atas, Muka Peta dominan (~78–82% tinggi) full-bleed hillshade + admin sekitar + jaringan jalan/sungai, **Bottom Info Strip 5 Blok Bersekat** (`Utara+Skala+CRS` \| `Legenda` \| `Tabel Rekap Unit/Luas` \| `Index Map/Inset` \| `Logo & Instansi/Pengesahan`). |
| **Artikel Jurnal Ilmiah (Scopus/Sinta/IJG), Skripsi, Tesis, Manuscript** | **Preset 3 — Riset / Jurnal Ilmiah** | Elsevier / Springer / MDPI / IJG | Lebar 2-kolom (`170–190 mm`), 300–600 DPI, **tanpa judul besar di dalam bingkai** (judul di *Figure caption*), hillshade penuh, inset bersih di sudut, legenda ringkas, dual-language `_ID` & `_EN`. |
| **Paparan Pimpinan, Deck Presentasi, Laporan Manajemen** | **Preset 4 — Eksekutif (`16:9`)** | Editorial / Corporate Deck | Widescreen `16:9`, judul berbasis *insight*, basemap tenang, KPI card/tabel ringkas di sisi peta. |
| **Ground Check, Survei Lapangan, Navigasi HP** | **Preset 5 — Peta Lapangan (`GeoPDF`)** | Avenza Maps / QField | Geospatial PDF, basemap citra satelit HD, poligon outline tegas fill 15–25%, label titik ber-buffer + tabel koordinat WGS 84. |

---

## Aturan Anti-Slop Kartografi (Wajib — Bebas Tampilan Template AI / Dashboard SaaS)

Peta kartografi profesional (BIG, ArcGIS, QGIS, jurnal ilmiah, *wall map* industri seperti PT. Musi Hutan Persada & `landuse_citarum`) harus tampil seperti **lembar peta cetak asli**, BUKAN *slide* presentasi atau *dashboard* web buatan AI:

1. **Kanvas Kertas Putih Murni + Tinta Hitam Klasik (Nol Dekorasi UI Web/Tailwind):**
   - **Dilarang** memakai kotak judul berwarna/abu-abu (`#F8FAFC` / `#F1F5F9`), header tabel gelap (`#1E293B`), baris zebra belang-belang, angka delta KPI berwarna merah/hijau (`+18,0%`), *stat pill* di atas panel peta (`Tidak Nyaman: 394 Ha (3,5%)`), subjudul bergaya brosur bermidot (`·`), maupun teks meta buatan AI seperti `"Standar Layout: SNI 6502"` di dalam blok peta.
   - Judul, teks legenda, tabel ringkasan, dan bingkai memakai **kertas putih polos (`#FFFFFF`)** + **tinta hitam/abu tua murni (`#000000` / `#222222`)** + garis sekat hitam tipis (`0.22–0.30 mm`).
   - Tabel di dalam peta (jika diperlukan, seperti rekap luas atau daftar unit kerja pada Preset 1/2) **wajib polos hitam-putih bergaris tipis** (header teks tebal di atas latar putih dengan garis bawah tipis, persis tabel cetak ArcGIS/jurnal — nol *background fill* berwarna!).
2. **Tipografi Kartografi Cetak Netral:**
   - Gunakan font cetak standar kartografi (**`Liberation Sans` / `Arial` / `Helvetica`**), bukan gaya tipografi web-app; gunakan *italic* tipis abu-abu gelap untuk nama wilayah administrasi sekitar & perairan (seperti *Dramaga*, *Ciomas*, *Majalaya*, *Ciparay*).
3. **Konteks Geografis Nyata & Utuh pada Muka Peta:**
   - Wilayah studi tidak boleh mengambang sendiri di atas kertas polos atau hillshade bisu tanpa batas tetangga.
   - Tampilkan **relief hillshade halus + batas kecamatan/kabupaten sekitar berlabel *italic* tipis + sungai utama + jalan arteri tipis (*desaturated*)** agar muka peta langsung terbaca sebagai peta rupabumi/tematik autentik.
4. **Inset Peta Lokasi Monokrom Tenang (Nol Laut Biru Kartun):**
   - Peta Inset (*Index Map*) harus **monokrom abu-abu lembut & putih** (daratan `#E5E5E5`/`#D4D4D4`, latar laut/kanvas `#F5F5F5` atau `#FFFFFF`, garis batas `#555555`) dengan **HANYA area studi yang disorot merah tua (`#A61C1C`)** — persis gaya inset *PT Musi Hutan Persada* dan `landuse_citarum`. Hindari laut biru cerah atau terlalu banyak teks di dalam kotak inset kecil.
5. **Tulis Sumber & Keterangan Singkat, Faktual, Tanpa Meta-Jargon:**
   - Cantumkan hanya sumber data nyata (citra, tahun, batas admin, akurasi bila relevan) dan nama penyusun/instansi secara ringkas; jangan pernah menulis narasi promosi atau kata `"Template"` / `"Standar Layout"` di badan peta.

---

## Aturan Wajib Semua Layout (Kaidah Kartografi SNI & Industri)

1. **Skala Kartografi Bulat:** Jangan pernah membiarkan skala angka acak seperti `1 : 37.419` atau `1 : 170.000`. Kunci ke standar bulat kartografi: `1:5.000`, `1:10.000`, `1:25.000`, `1:50.000`, `1:75.000`, `1:100.000`, `1:125.000`, `1:150.000`, `1:200.000`, `1:250.000`, `1:500.000`.
2. **Muka Peta Bermakna Geografis (Anti-Poligon Mengambang di Kanvas Kosong):**
   - **Dilarang** membiarkan wilayah studi mengambang di atas kotak putih kosong tanpa konteks geografis (kecuali inset skematik murni).
   - Sertakan latar **Topographic Hillshade (DEMNAS/SRTM/Esri World Hillshade yang di-cache lokal ke `02_Working_Data/rasters/`)** dan/atau batas wilayah administrasi sekitar + jaringan sungai/jalan tenang (*desaturated*) dengan cakupan minimal **10–15% lebih lebar** dari bingkai peta layout agar bebas pita putih (*raster cutoff*).
3. **Garis Tepi Ganda (*Double Neatline* — Wajib pada Preset 1 & 2):**
   - Bingkai luar tebal (`0.50–0.70 mm`, warna gelap `#0F172A` / `#1E293B`) membungkus seluruh lembar peta (muka peta + judul + panel informasi tepi).
   - Bingkai dalam tipis (`0.25–0.35 mm`) membatasi muka peta dengan tick/grid koordinat dan memisahkan antar-blok informasi tepi secara tegas & rapi.
4. **Komponen Informasi Tepi Wajib SNI/BIG (Minimal pada Preset 1 & 2):**
   - **Judul Peta (Kaidah 3S — Selaras, Serasi, Seimbang):** memuat unsur *Apa* (tema), *Di Mana* (wilayah administrasi), dan *Kapan* (tahun data).
   - **Orientasi (Arah Utara):** simbol kompas/panah utara tegas (`U` untuk ID, `N` untuk EN).
   - **Skala Ganda:** **Skala Angka bulat** (`Skala 1 : 150.000`) **DAN Skala Batang grafis** (`0 – 2 – 4 – 6 km`, perhatikan spasi sebelum satuan: `" km"`).
   - **Blok Sistem Referensi Geodesi:** tulis eksplisit 3 baris:
     - `Proyeksi    : Transverse Mercator`
     - `Sistem Grid : Grid Geografis & UTM Zona XXS`
     - `Datum       : WGS 1984 (EPSG:327XX)` *(atau SRGI 2013 sesuai data)*
   - **Legenda Terkelompok:** pisahkan *Unsur Tematik Utama* dan *Unsur Dasar / Batas Administrasi*; dilarang menampilkan nama file/underscore mentah.
   - **Peta Inset / Diagram Lokasi (*Index Map*):** wajib menunjukkan posisi wilayah studi terhadap lingkup lebih luas (Kabupaten/Kota dalam Provinsi, atau Provinsi dalam Pulau/Indonesia) dengan kotak/highlight kontras (`#C92A2A`) tanpa kotak teks yang menutupi poligon inset.
   - **Sumber Data, Riwayat Peta, & Blok Pembuat/Instansi:** cantumkan sumber citra/peta dasar (BIG/RBI/Landsat/Sentinel/Survei), tahun pengolahan, serta identitas instansi/pembuat (dan kolom pengesahan bila dokumen legal/KLHK/RTRW).
5. **Grid Koordinat Simetris & Anti-Mepet Sudut (*Corner Clearance*):**
   - Gunakan interval bulat standar (`1'`, `2'`, `3'`, `4'`, `5'`, `10'`, `15'`, `30'` untuk DMS; `1.000 m`, `2.000 m`, `5.000 m`, `10.000 m` untuk UTM) yang selaras dengan pusat extent peta agar label grid tidak menempel pojok (jarak aman sudut 8–12%).
   - Pada layout multi-panel sejajar, tampilkan label lintang kiri hanya di panel paling kiri dan label lintang kanan hanya di panel paling kanan (bujur atas/bawah di tiap panel) agar bebas tabrakan antar-panel.
   - Tambahkan garis grid tipis/halus (*crosshair* atau garis halus transparan 15–20%) di muka peta untuk Preset 1 & 2 bila membantu pembacaan koordinat lapangan.
6. **Bahasa & Ekspor Dual-Language:**
   - Untuk **Preset 3 (Jurnal/Riset)**, default ekspor 2 versi sekaligus (`_ID` & `_EN`) memakai *Multiple Named Styles* + *Map Themes* tanpa mencampur bahasa dalam satu lembar.
   - Untuk **Preset 1 (SNI/BIG)** & **Preset 2 (Industri/KLHK Indonesia)**, bahasa utama adalah Bahasa Indonesia (`_ID`) sesuai regulasi nasional (tambahkan `_EN` bila proyek berorientasi klien internasional/jurnal).

   | Elemen Layout | Bahasa Indonesia (ID) | English (EN) |
   |---|---|---|
   | Judul Legenda | `LEGENDA` / `Legenda` | `LEGEND` / `Legend` |
   | Skala | `Skala 1 : 150.000` | `Scale 1 : 150,000` |
   | Sistem Proyeksi | `Proyeksi: Transverse Mercator` / `WGS 84 / UTM Zona 48S` | `Projection: Transverse Mercator` / `WGS 84 / UTM Zone 48S` |
   | Inset Lokasi | `PETA INDEKS / LOKASI` | `INDEX MAP / LOCATION` |
   | Sumber Data | `SUMBER DATA` | `DATA SOURCES` |
   | Format Angka & Luas | Ribuan `.`, desimal `,`, satuan `Ha` (`1.483,2 Ha`) | Ribuan `,`, desimal `.`, satuan `ha` (`1,483.2 ha`) |

---

## Preset 1 — Standar Nasional SNI 6502 / BIG / RTRW

Mengacu pada **SNI 6502 (Peta RBI BIG)**, pedoman tata letak peta tematik BIG, dan **Permen ATR/BPN No. 14/2021**.

- **Ukuran & Resolusi:** **A3 Landscape** (`420 × 297 mm`, utama untuk cetak detail) atau **A4 Landscape** (`297 × 210 mm`), **300 DPI** (`.pdf` vektor + `.png` + `.qpt`).
- **Varian 1A — Peta Tunggal Formal (Sidebar Kanan):**
  - Bingkai luar ganda membungkus seluruh lembar (`margin luar 6–8 mm`).
  - **Kiri (~72% lebar):** Muka Peta dengan latar hillshade/topografi, grid koordinat geografis/UTM di 4 sisi (teks vertikal di kiri & kanan).
  - **Kanan (~28% lebar):** Panel Informasi Tepi Vertikal bersekat horizontal rapi dari atas ke bawah:
    1. Judul Peta (kapital tegas, 3S) + Subjudul wilayah/tahun
    2. Arah Utara + Skala Angka bulat + Skala Batang + Blok Proyeksi/Grid/Datum
    3. Legenda Terkelompok (*Unsur Tematik* & *Unsur Dasar*)
    4. **Peta Inset / Diagram Lokasi** (dengan penanda merah)
    5. Sumber Data, Riwayat Peta, & Identitas Pembuat/Instansi
- **Varian 1B — Peta Multitemporal / Komparatif SNI (Strip Bawah Bersekat):**
  - Ideal untuk membandingkan 2–3 periode waktu (`2004 · 2014 · 2024`) atau 2–3 skenario berdampingan dengan skala bulat identik.
  - Bingkai luar ganda membungkus seluruh lembar.
  - **Atas:** Strip Judul Formal SNI (kapital tegas + subjudul wilayah/periode).
  - **Tengah (~62–66% tinggi):** 2–3 Muka Peta sejajar dengan latar hillshade/topografi, header tahun + metrik ringkas per panel, serta grid koordinat rapi anti-tabrakan.
  - **Bawah (~24–26% tinggi):** **Strip Informasi Tepi Bersekat 4–5 Kolom Formal** (mengadopsi efisiensi wall-map SNI/industri):
    1. **Orientasi, Skala & CRS:** Arah Utara + Skala Angka Bulat + Skala Batang + Blok Proyeksi / Sistem Grid / Datum.
    2. **Legenda:** Simbol tematik + batas administrasi + unsur validasi.
    3. **Tabel Ringkasan Luas (Ha / %):** Rekap perubahan antartahun/kelas langsung terbaca tanpa buka Excel.
    4. **Peta Inset / Indeks Lokasi:** Posisi wilayah studi dalam Provinsi/Pulau dengan penanda merah & label jelas.
    5. **Sumber Data & Keterangan:** Sumber citra/data, akurasi (OA/Kappa jika ada), tahun pengolahan, & pembuat.

---

## Preset 2 — Industri / Korporat / Kehutanan / Pertambangan (*Wall Map* & KLHK)

Mengacu pada **Kepmen LHK No. 399 Tahun 2024** dan praktik terbaik *Wall Map* konsesi/areal kerja industri (kehutanan/HTI, perkebunan, tambang, infrastruktur).

- **Ukuran & Resolusi:** **A1/A2/A3 Portrait atau Landscape** (atau rasio poster 3:4 / 4:3), **300 DPI** (`.pdf` + `.png` + `.qpt`).
- **Struktur Komposisi (Model *PT Musi Hutan Persada* / KLHK):**
  - **Bingkai Luar Ganda** membungkus seluruh lembar peta.
  - **Strip Judul Atas (penuh lebar lembar):** Judul huruf kapital tebal & rata tengah (`PETA AREAL KERJA ...` / `PETA KESESUAIAN LAHAN ...`).
  - **Muka Peta Dominan (~78–82% tinggi lembar):** Full-bleed **DEM Hillshade halus** + batas kabupaten/kecamatan sekitar berlabel tenang (*desaturated*) + jaringan jalan & sungai utama + poligon areal kerja/unit ber-outline tegas dan label unit teratur + garis grid koordinat tipis penuh dengan anotasi DMS di ke-4 tepi.
  - **Strip Informasi Bawah Bersekat 5 Kotak Rapi (~13–15% tinggi lembar):**
    1. **Blok Skala & Referensi:** Kompas Utara + Skala Angka + Skala Batang + `Proyeksi`, `Sistem Grid`, `Datum`.
    2. **Blok Legenda:** Daftar simbol titik/garis/poligon (kantor/fasilitas, jalan log/publik, batas admin, sungai, batas areal/SK).
    3. **Blok Tabel Unit / Luas:** Tabel ringkas daftar wilayah/unit kerja, label, dan luas (Ha) atau keterangan lokasi.
    4. **Blok Index Map (Inset):** Peta provinsi sekitar dengan areal kerja disorot merah gelap + kotak legenda mini `Location Map`.
    5. **Blok Instansi / Perusahaan / Pengesahan:** Logo perusahaan/instansi, nama & alamat/sumber SK, serta kolom pengesahan pejabat (jika dokumen perizinan resmi KLHK/BPN).

---

## Preset 3 — Riset / Jurnal Ilmiah (Scopus / Sinta / IJG / Skripsi / Tesis)

Mengutamakan efisiensi ruang halaman jurnal dan ketajaman visual saat dicetak di kolom naskah.

- **Ukuran & Resolusi:** Lebar 2-kolom jurnal (**170–190 mm** atau A4), **300–600 DPI** (PDF vektor / PNG lossless).
- **Ciri Khas:**
  - **Tanpa judul besar di dalam bingkai peta** (judul diletakkan di *Figure caption* artikel).
  - Latar DEM Hillshade penuh (tanpa pita putih di tepi bingkai) + batas kecamatan & sungai konteks tenang.
  - **Inset Lokasi di sudut kosong** tanpa kotak teks menutupi poligon inset; arah utara & legenda di sudut berlawanan agar seimbang.
  - Footer 1 baris ringkas di luar bingkai bawah: `Proyeksi | Skala | Sumber | Metrik Akurasi (OA/Kappa)`.
  - Default ekspor **2 bahasa (`_ID` & `_EN`)**.

---

## Preset 4 — Presentasi / Eksekutif / Laporan Manajemen

- **Ukuran & Resolusi:** **16:9 Widescreen** (`297 × 167 mm` @ 300 DPI atau `1920×1080` / `3840×2160 px` PNG).
- **Ciri Khas:** Judul menyampaikan temuan inti dalam 5 detik, basemap tenang (*desaturated*), KPI card / tabel 3 kelas terbesar di samping peta, legenda ringkas tanpa bingkai berlapis berat.

---

## Preset 5 — Peta Kerja Lapangan / Survei (*Field Map* / GeoPDF)

- **Ukuran & Format:** **A3/A4 Geospatial PDF (`GeoPDF`)** agar kompatibel GPS di **Avenza Maps** / QField.
- **Ciri Khas:** Basemap citra satelit HD, poligon studi outline tebal (`0.6–0.9 mm`) fill transparan (`15–25%`), titik survei bernomor besar ber-buffer kontras + tabel koordinat `lat_wgs84`/`lon_wgs84`.

---

## Catatan Teknis Otomatisasi Print Layout di QGIS 4 / PyQt6

- **Grid DMS:** Gunakan `QgsLayoutItemMapGrid.AnnotationFormat.DegreeMinute` (bukan `DegreeMinuteSuffix`).
- **Bingkai Ganda & Garis Tepi:** Gunakan `QgsLayoutMeasurement(mm, Qgis.LayoutUnit.Millimeters)` untuk `setFrameStrokeWidth(...)`.
- **Skala Batang:** Panggil `sb.setUnitLabel(" km")` (dengan spasi di depan agar tidak menempel angka seperti `6km`), atur garis lewat `sb.setLineSymbol(...)` (hindari `setLineWidth`/`setLineColor` yang deprecated sejak QGIS 3.40), dan panggil `sb.update()`.
- **Ukuran Font Desimal:** Konstruktor `QFont(family, int_size)` di PyQt6 menolak `float`; set ukuran presisi lewat `textFormat.setSize(float_size)`.
- **Label Legenda Tanpa Mengubah Nama Layer:** Gunakan `node.setCustomProperty("legend/title-label", "...")`, bukan `node.setName(...)`.
- **Offline Hillshade Cache:** Saat tidak ada DEMNAS lokal di `01_Raw_Data/`, unduh/cache mosaik DEM/Hillshade publik (`Esri World Hillshade` atau `SRTM`) ke `02_Working_Data/rasters/hillshade_<aoi>_utm48s.tif` (ekstensi +20% di keempat sisi) agar `.qgz` & render 300 DPI 100% deterministik, bebas pita putih, dan cepat saat offline.
