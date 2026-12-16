# Dokumen Formal & Administrasi Indonesia (SK, Surat Dinas, Berita Acara, KAK, MoU/PKS, LPJ, SOP)

Panduan struktur baku tata naskah dinas, organisasi, dan pengadaan Indonesia. Seluruh jenis dokumen ini dapat diproduksi ke **PDF (LaTeX)** maupun **DOCX (`python-docx`)** dengan kontrak struktur yang sama.

> **Guardrail Mutlak:** Jangan pernah mengarang nomor surat/SK, tanggal penetapan, nama pejabat/NIP, atau pasal/nomor Undang-Undang & Peraturan (konsiderans *Mengingat*). Jika user belum menyediakan datanya, tandai secara tegas dengan placeholder `[ISI NOMOR SK]`, `[VERIFIKASI DASAR HUKUM]`, `[NAMA PEJABAT]`.

---

## 1. Surat Keputusan (SK)

Format tata naskah baku Indonesia (instansi, kampus, panitia, komunitas, maupun perusahaan):

1. **Kop Surat (Opsional sesuai lembaga):** Logo kiri (atau kiri-kanan), nama lembaga induk (normal/kapital), nama unit/instansi (tebal, lebih besar), alamat lengkap, telepon/email/laman, garis pembatas ganda (tebal di atas 2pt + tipis di bawah 0.5pt).
2. **Judul & Penomoran (Rata Tengah, Kapital, Tebal):**
   - `KEPUTUSAN [JABATAN PEJABAT PENETAP]`
   - `NOMOR: [ISI NOMOR SK]`
   - `TENTANG`
   - `[JUDUL KEPUTUSAN DALAM HURUF KAPITAL]`
   - `[JABATAN PEJABAT PENETAP],`
3. **Konsiderans (*Menimbang*) — Landasan Filosofis/Sosiologis/Operasional:**
   - Format tabel 3 kolom tanpa garis: `Menimbang` | `:` | `a. bahwa ... ;` / `b. bahwa ... ;` (diakhiri titik koma `;`, butir terakhir diakhiri titik `.` atau `;`).
4. **Dasar Hukum (*Mengingat*) — Landasan Yuridis/Organisasi (berurut dari hierarki tertinggi ke terendah):**
   - Format sejajar: `Mengingat` | `:` | `1. Undang-Undang Nomor ... ;` / `2. Peraturan ... ;` / `3. Anggaran Dasar / Statuta ... ;`.
   - *(Opsional)* `Memperhatikan` | `:` | hasil rapat / surat usulan tertentu.
5. **Diktum (`MEMUTUSKAN:` — Rata Tengah, Kapital, Tebal):**
   - `Menetapkan` | `:` | `KEPUTUSAN [JABATAN] TENTANG [JUDUL].`
   - `KESATU` | `:` | Isi ketetapan utama (mis. menetapkan susunan panitia/tim sebagaimana tercantum pada Lampiran).
   - `KEDUA` | `:` | Tugas, kewenangan, atau tanggung jawab.
   - `KETIGA` | `:` | Pendanaan / pembiayaan (jika relevan).
   - `KEEMPAT` *(penutup)* | `:` | Masa berlaku & klausul pembetulan: *"Keputusan ini mulai berlaku pada tanggal ditetapkan, dengan ketentuan apabila di kemudian hari terdapat kekeliruan akan dilakukan perbaikan sebagaimana mestinya."*
6. **Blok Penetapan & Tanda Tangan (Rata Kiri di Sisi Kanan Halaman):**
   - `Ditetapkan di : [Kota]`
   - `pada tanggal  : [Tanggal Bulan Tahun]`
   - `[JABATAN PENETAP],`
   - *(ruang tanda tangan 3–4 baris kosong, hindari terpotong halaman — bungkus `minipage` di LaTeX atau `keep_together` di DOCX)*
   - **`[Nama Lengkap & Gelar]`**
   - `NIP/NIK. [Nomor]`
7. **Tembusan (Kiri Bawah, jika ada):** daftar pihak yang menerima salinan (`1. ...`, `2. Arsip.`).
8. **Lampiran SK (Halaman Baru):** Sudut kanan-atas memuat `LAMPIRAN KEPUTUSAN [JABATAN]`, `NOMOR: ...`, `TENTANG: ...`, diikuti tabel susunan/daftar/uraian dan blok tanda tangan penutup di kanan bawah.

---

## 2. Surat Dinas, Surat Tugas, Surat Keterangan & Nota Dinas

### Surat Dinas / Resmi (Undangan, Permohonan, Pengantar, Pemberitahuan)
- **Kop Surat** (garis pembatas ganda).
- **Kepala Surat:** Nomor, Lampiran, Hal/Perihal (kiri) + Tanggal (kanan sejajar Nomor, tanpa nama kota jika kota sudah tercantum di kop surat).
- **Tujuan (`Yth. ...`):** tanpa kata "Kepada" ganda jika mengikuti tata naskah dinas modern (atau sesuai pedoman lembaga); diakhiri `di Tempat` / `di [Kota]`.
- **Isi:** Paragraf pembuka lugas → inti maksud (gunakan tabel rapi untuk Hari/Tanggal, Waktu, Tempat, Acara pada surat undangan) → paragraf penutup ringkas.
- **Penutup:** Blok tanda tangan di kanan + Tembusan di kiri bawah (opsional).

### Surat Tugas
- Judul `SURAT TUGAS` + `Nomor: ...` (tengah).
- Struktur: *Dasar* (surat/kegiatan acuan) → `MEMERINTAHKAN:` / `MENUGASKAN:` → *Kepada* (Nama, NIP/Jabatan/Instansi) → *Untuk* (rincian tugas, lokasi, tanggal pelaksanaan, kewajiban pelaporan) → Blok penetapan & tanda tangan.

### Nota Dinas / Memo Internal
- Tanpa kop surat lengkap (cukup nama unit), judul `NOTA DINAS`, blok metadata (`Yth.`, `Dari`, `Tanggal`, `Nomor`, `Sifat`, `Lampiran`, `Hal`) dipisah garis horizontal → isi padat → tanda tangan.

---

## 3. Berita Acara (BAST, Rapat/Notulensi, Pemeriksaan)

### Berita Acara Serah Terima (BAST) / Pemeriksaan Pekerjaan
1. Judul `BERITA ACARA SERAH TERIMA [PEKERJAAN/BARANG/DATA]` + `Nomor: ...`.
2. **Kalimat Pembuka Baku:** *"Pada hari ini, [Hari], tanggal [terbilang/angka] bulan [Bulan] tahun [Tahun], bertempat di [Lokasi], kami yang bertanda tangan di bawah ini:"*
3. **Identitas Para Pihak:** **PIHAK PERTAMA** (Nama, Jabatan, Instansi/Alamat) dan **PIHAK KEDUA** (Nama, Jabatan, Instansi/Alamat).
4. **Isi Kesepakatan / Daftar Objek:** Tabel spesifikasi barang/dokumen/deliverable (No, Uraian, Volume/Satuan, Kondisi/Status, Keterangan).
5. **Penutup:** *"Demikian Berita Acara ini dibuat dengan sebenarnya untuk dipergunakan sebagaimana mestinya."*
6. **Blok Tanda Tangan 2 Kolom Sejajar** (PIHAK KEDUA di kiri, PIHAK PERTAMA di kanan — atau PIHAK YANG MENERIMA vs PIHAK YANG MENYERAHKAN, plus kolom Saksi/Mengetahui di tengah bawah bila diperlukan).

### Notulensi / Berita Acara Rapat
- Metadata rapat (Hari/Tanggal, Waktu, Tempat/Tautan, Pimpinan Rapat, Notulis, Daftar Hadir ringkas).
- Agenda → Ringkasan Pembahasan → **Keputusan Rapat** → **Action Items** dalam tabel (`No | Tindak Lanjut | PIC | Tenggat | Status`).

---

## 4. KAK / ToR, MoU / PKS, LPJ Kegiatan & SOP

- **KAK (Kerangka Acuan Kerja) / Term of Reference (ToR):**
  Latar Belakang → Maksud & Tujuan → Sasaran/Output → Ruang Lingkup Pekerjaan & Metodologi → Jadwal Pelaksanaan (*timeline* tabel) → Kualifikasi Tim/Pelaksana → Rencana Anggaran Biaya (sinkron dengan file `.xlsx` RAB) → Pelaporan & Serah Terima (Deliverables).
- **MoU (Nota Kesepahaman) / PKS (Perjanjian Kerja Sama):**
  Judul & Nomor Para Pihak → Komparisi (Identitas PIHAK PERTAMA & PIHAK KEDUA) → Premis (*Bahwa ...*) → Pasal-Pasal berurut (`Pasal 1 Maksud dan Tujuan`, `Pasal 2 Ruang Lingkup`, `Pasal 3 Hak dan Kewajiban`, `Pasal 4 Pembiayaan`, `Pasal 5 Jangka Waktu`, `Pasal 6 Kerahasiaan & HKI`, `Pasal 7 Keadaan Kahar / Force Majeure`, `Pasal 8 Penyelesaian Perselisihan`, `Pasal 9 Penutup`) → Blok TTD 2 kolom bermaterai.
  *(Catatan: selalu sertakan disclaimer bahwa draf kontrak/PKS perlu ditinjau bagian hukum sebelum penandatanganan resmi.)*
- **LPJ (Laporan Pertanggungjawaban) Kegiatan:**
  Ringkasan Eksekutif → Latar Belakang & Tujuan → Realisasi Pelaksanaan (waktu, tempat, peserta, capaian indikator) → Realisasi Anggaran (sinkron 100% dengan rekap Excel LPJ + nomor bukti/kwitansi) → Kendala & Evaluasi → Rekomendasi → Lampiran (daftar hadir, dokumentasi foto, salinan nota/kwitansi).
- **SOP (Standard Operating Procedure):**
  Header Kontrol Dokumen (`Nomor SOP`, `Tanggal Pembuatan`, `Tanggal Revisi`, `Tanggal Efektif`, `Disahkan Oleh`, `Unit Pemilik`) → Tujuan & Ruang Lingkup → Dasar Hukum/Referensi → Kualifikasi Pelaksana & Peralatan → Definisi/Singkatan → **Prosedur Kerja Terurut** (tabel `No | Aktivitas | Pelaksana | Mutu Baku: Kelengkapan, Waktu, Output | Keterangan`) → Formulir/Rekaman Terkait.
