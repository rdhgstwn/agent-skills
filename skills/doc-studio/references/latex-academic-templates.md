# LaTeX Academic Templates: Skripsi/Tesis, Jurnal, Prosiding & Beamer

Panduan ini mengatur dua jalur kerja LaTeX agar satu skill mampu menangani ratusan template kampus dan jurnal tanpa merusak layout maupun memicu konflik paket.

---

## 1. Jalur A — Template Resmi Jurnal / Kampus (`.cls` / `.sty`)

Saat proyek sudah memiliki template resmi (unduhan OJS/SINTA, IEEE, Elsevier, Springer, ACM, atau kelas kampus), **audit dulu kontrak kelasnya** sebelum menambah paket apa pun.

### Matriks Kontrak Jurnal Populer

| Publisher / Target | Document Class | Engine Aman | Sitasi Wajib | Catatan Kritis |
|---|---|---|---|---|
| **IEEE** (Trans./Conf.) | `IEEEtran` | `pdflatex` | `bibtex` (`IEEEtran.bst`) + `cite` | **Jangan** pakai `biblatex`, `geometry`, atau `caption` (merusak format caption IEEE). Gunakan `subfig` (`caption=false`), bukan `subcaption` mentah. |
| **Elsevier** | `elsarticle` | `pdflatex` | `bibtex` (`elsarticle-num.bst` / `elsarticle-harv.bst`) + `natbib` bawaan | Kelas sudah memuat `natbib` & `graphicx`; jangan muat `natbib` ulang dengan opsi bentrok. |
| **Springer Nature** | `sn-jnl` | `pdflatex` / `xelatex` | `bibtex` (`sn-mathphys-num`, `sn-apa`, dll.) | Patuhi opsi kelas (`\documentclass[pdflatex,sn-mathphys-num]{sn-jnl}`). |
| **ACM** | `acmart` | `pdflatex` / `lualatex` | `bibtex` (`ACM-Reference-Format.bst`) | Jangan ubah font/margin; pakai paket yang masuk *whitelist* TAPS ACM. |
| **Jurnal SINTA / OJS Indonesia** | Variatif (sering kali hanya menyediakan `.docx`) | Jika minta `.docx` → tulis via `docx-authoring.md` atau Pandoc `--reference-doc` | Sesuai OJS (umumnya IEEE atau APA 7) | Jika redaksi mewajibkan `.docx`, **jangan paksa kirim PDF hasil LaTeX** kecuali diperbolehkan untuk tahap *review*. |

### Aturan 2-Kolom (Jurnal & Prosiding)
- Gambar/tabel 1 kolom → `\begin{figure}[tbp]` / `\begin{table}[tbp]` dengan lebar `\columnwidth` (atau `\linewidth`).
- Gambar/tabel lebar melintasi 2 kolom → `\begin{figure*}[tbp]` / `\begin{table*}[tbp]` dengan lebar `\textwidth`.
- Hindari `[H]` pada layout 2-kolom karena sering meninggalkan ruang kosong besar di bawah kolom; gunakan `[tbp]` dan `\usepackage{stfloats}` hanya jika tidak bentrok dengan `.cls`.

---

## 2. Jalur B — Skripsi / Tesis / Disertasi Indonesia (Bangun dari Pedoman)

Isolasi **100% konfigurasi pedoman kampus** di `preamble/style.tex` agar bab (`chapters/*.tex`) tetap bersih dan mudah dipindah jika berubah format.

### Checklist Parameter Pedoman Kampus (Konfirmasi di Fase 0)
1. **Ukuran kertas & margin:** umumnya A4 (`210mm x 297mm`), margin asimetris penjilidan `left=4cm, top=4cm, right=3cm, bottom=3cm` (atau `4-3-3-3 cm`).
2. **Font & ukuran:** umumnya 12pt serif (*Times New Roman* di Windows → fallback aman Linux di bawah), catatan kaki/tabel 10pt.
3. **Spasi baris:** isi 1.5 spasi (`\onehalfspacing`), sedangkan abstrak, kutipan langsung > 3 baris, tabel, caption, dan daftar pustaka 1 spasi (`\singlespacing`).
4. **Penomoran bab & sub-bab:** `BAB I PENDAHULUAN` (Romawi kapital, rata tengah) → sub-bab `1.1`, `1.1.1` (Arab, rata kiri).
5. **Penomoran halaman:**
   - Bagian awal (*frontmatter*: pengesahan, abstrak, kata pengantar, daftar isi/tabel/gambar) → Romawi kecil (`i, ii, iii`), bawah-tengah.
   - Bagian isi (*mainmatter*) → Arab (`1, 2, 3`), **halaman awal bab di bawah-tengah** (`plain`), halaman lanjutan di **kanan-atas** (`fancy`).
6. **Gaya sitasi:** APA 7 / Harvard (*author-year*) atau IEEE (*numeric*).

### Resep Font Aman Linux + Overleaf (`xelatex` / `lualatex`)
Jangan hardcode `\setmainfont{Times New Roman}` karena gagal di Linux standar. Gunakan fallback berjenjang:

```tex
% Di preamble/style.tex (untuk XeLaTeX / LuaLaTeX)
\usepackage{fontspec}
\IfFontExistsTF{Times New Roman}{
  \setmainfont{Times New Roman}
}{
  \IfFontExistsTF{TeX Gyre Termes}{
    \setmainfont{TeX Gyre Termes}
  }{
    \setmainfont{Liberation Serif}
  }
}
```
Jika wajib memakai `pdflatex` (mis. untuk kompatibilitas server lama), pakai `\usepackage{newtxtext,newtxmath}` (clone Times dengan dukungan matematika lengkap).

### Dukungan Bahasa Indonesia (`babel` + Fallback Aman)
Cek dulu apakah `indonesian.ldf` tersedia (`kpsewhich indonesian.ldf`, dari paket `texlive-langother` di Arch/CachyOS):
- **Jika tersedia:** `\usepackage[indonesian]{babel}` (otomatis memberi pemenggalan kata Indonesia yang benar + label bawaan).
- **Jika belum terpasang di mesin lokal:** hindari error kompilasi dengan fallback eksplisit:
  ```tex
  \renewcommand{\chaptername}{BAB}
  \renewcommand{\contentsname}{DAFTAR ISI}
  \renewcommand{\listfigurename}{DAFTAR GAMBAR}
  \renewcommand{\listtablename}{DAFTAR TABEL}
  \renewcommand{\bibname}{DAFTAR PUSTAKA}
  \renewcommand{\figurename}{Gambar}
  \renewcommand{\tablename}{Tabel}
  ```

### Konfigurasi Dasar `preamble/style.tex` (Skripsi Indonesia)
```tex
\usepackage[a4paper, left=4cm, top=4cm, right=3cm, bottom=3cm]{geometry}
\usepackage{setspace}
\onehalfspacing
\usepackage{titlesec}
\usepackage{fancyhdr}

% BAB I di tengah, diikuti judul di baris baru
\renewcommand{\thechapter}{\Roman{chapter}}
\renewcommand{\thesection}{\arabic{chapter}.\arabic{section}}
\renewcommand{\thefigure}{\arabic{chapter}.\arabic{figure}}
\renewcommand{\thetable}{\arabic{chapter}.\arabic{table}}
\titleformat{\chapter}[display]
  {\centering\bfseries\fontsize{14}{16}\selectfont}
  {BAB \thechapter}{0pt}{\MakeUppercase}
\titlespacing*{\chapter}{0pt}{-20pt}{18pt}

% Header & nomor halaman (kanan atas; halaman awal bab tetap bawah tengah via plain)
\pagestyle{fancy}
\fancyhf{}
\fancyhead[R]{\thepage}
\renewcommand{\headrulewidth}{0pt}
\fancypagestyle{plain}{
  \fancyhf{}
  \fancyfoot[C]{\thepage}
  \renewcommand{\headrulewidth}{0pt}
}
```

---

## 3. Sitasi: `biblatex`+`biber` vs `natbib`+`bibtex`

- **Pakai `biblatex` + `biber`** untuk Skripsi/Tesis Indonesia (APA 7 `style=apa`, Harvard `style=authoryear`, IEEE `style=ieee`) **jika `biber` terpasang di mesin**.
  ```tex
  \usepackage[backend=biber, style=apa, sorting=nyt]{biblatex}
  \addbibresource{references.bib}
  ```
- **Pakai `natbib` + `bibtex`** untuk jurnal yang mewajibkan `.bst` klasik (`IEEEtran`, `elsarticle`, `sn-jnl`, `apacite`) **atau saat `biber` belum terpasang**.
- **Aturan Overleaf:** hindari jalur file absolut (`/home/...`), hindari `--shell-escape` bila tidak mutlak, dan simpan file `.bib` + `figures/` dengan jalur relatif bersih (`figures/peta_das.pdf`).

---

## 4. Slide Presentasi Akademik (`Beamer`) & Policy Brief

- **Sidang Skripsi / Seminar / Paparan Riset (`Beamer`):**
  - Gunakan `\documentclass[aspectratio=169,11pt]{beamer}` (widescreen 16:9 modern, bukan 4:3 lama).
  - Tema bersih seperti `metropolis` (atau tema minimalis tanpa bar navigasi penuh sampah: `\setbeamertemplate{navigation symbols}{}`).
  - Prinsip keterbacaan: maks 5–6 butir ringkas per slide, nol paragraf dinding, angka/grafik besar, dan pakai `\begin{columns}` untuk gambar + poin kunci.
- **Policy Brief (2–4 halaman):**
  - Struktur: Judul tajam + *Executive Key Messages* (kotak ringkas di halaman 1) → Konteks Masalah → Temuan Berbasis Bukti (1–2 grafik/peta utama) → Opsi & Rekomendasi Kebijakan Konkret → Referensi Pilihan.
