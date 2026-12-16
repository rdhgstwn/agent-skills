# Design Systems, 8pt Grid, Modular Typography & Dark Mode Science

Prinsip sistem desain skala agensi produk digital (disarikan untuk membangun UI yang konsisten dari Figma/FigCraft hingga kode produksi Next.js/Laravel/Tailwind).

---

## 1. Fondasi Spasial: 8pt Spacing Grid & 12-Column Macro Grid

- **Aturan 8pt Grid:** Semua margin, padding, gap, dan tinggi kontrol memakai kelipatan **8px** (atau **4px** untuk penyesuaian mikro ikon/badge).
  - `xs: 4px` · `sm: 8px` · `md: 16px` · `lg: 24px` · `xl: 32px` · `2xl: 48px` · `3xl: 64px` · `4xl: 96px`.
  - **Dilarang memakai angka ganjil acak** (`10px`, `13px`, `19px`) yang merusak ritme visual dan memicu *sub-pixel blur* di layar Retina/HiDPI.
  - Pisahkan tegas **jarak internal komponen** (padding dalam tombol/input `8–16px`) dari **jarak makro antar-seksi** (`48–96px`).
- **12-Column Responsive Macro Grid:**
  - **Mobile (`390px`):** 4 kolom, margin & gutter `16px`.
  - **Tablet (`768px`):** 8 kolom, margin `24px`, gutter `20–24px`.
  - **Desktop (`1280–1440px`):** 12 kolom, margin `32px+`, gutter `24–32px`.
  - **Wide (`1920px+`):** Container dibatasi secara proporsional (`1320–1640px`) agar paragraf tidak melebar tak terkendali.

---

## 2. Arsitektur 3-Lapis Design Tokens & Atomic Design

Jangan pernah menyebar warna hex atau ukuran mentah di komponen fitur. Gunakan 3 lapis token:
1. **Primitive Tokens:** Nilai mentah terukur (`neutral-950: #111113`, `space-4: 16px`).
2. **Semantic Tokens:** Peran fungsional (`--bg`, `--surface`, `--ink`, `--ink-muted`, `--action-primary`, `--status-success`, `--status-danger`).
3. **Component Tokens (opsional):** Override terikat komponen spesifik (`--nav-height`, `--btn-radius`).

Susun komponen mengikuti hierarki **Atomic Design** agar 1:1 antara desain dan kode:
- **Atoms:** Warna, tipografi, tombol, input, ikon, badge status.
- **Molecules:** Search bar, pasangan label + input + error inline, stat metric row.
- **Organisms:** Header/Navbar, Footer, Data Table, Exam Runner, Filter Rail.
- **Templates → Pages:** Kerangka halaman diisi data realistis (bukan *Lorem Ipsum*) untuk menguji batas teks panjang & pendek.

---

## 3. Skala Tipografi Modular & Keterbacaan

- **Batas Keluarga Font:** Maksimal **2 keluarga font** per situs (1 display/heading + 1 sans UI/body, atau 1 keluarga kuat multi-bobot seperti `Geist` / `Inter` + 1 monospace untuk data/kode).
- **Skala Modular (Rasio Major Third `1.25`):**
  - `xs: 12px` (batas minimum label/meta) · `sm: 14px` · `base: 16px` (body utama) · `lg: 20px` · `xl: 25px` · `2xl: 31px` · `3xl: 39px` · `4xl: 49px+`.
- **Keterbacaan Optimal:**
  - `line-height` body `1.5–1.6`; heading besar `1.1–1.25` dengan `tracking` negatif tipis (`-0.02em` s.d. `-0.04em`).
  - Panjang baris baca ideal **`45–75ch`** (target `65–72ch` untuk artikel/pembahasan).
  - Angka metrik, harga, timer, skor, dan tabel wajib memakai `font-variant-numeric: tabular-nums`.

---

## 4. Warna 60-30-10 / 95-5 & Sains Dark Mode

- **Proporsi Warna:**
  - **Dominan (60–85%):** Kanvas bersih & ruang bernapas.
  - **Sekunder (10–30%):** Permukaan pendukung, garis pembatas tipis, teks sekunder tegas (`#3A3A3F` / `#52525B` di Light).
  - **Aksen (5–10%):** **1 warna aksi/brand tegas** + warna semantik hanya pada status nyata (nol neon, nol bintik pelangi dekoratif).
- **Hukum Dark Mode Standar Apple iOS / iPhone (Bukan Invert & Bukan Navy Gaming):**
  - **Larang Dark Mode berona biru/ungu (`#0C1020` / `#131A30`)** yang terlihat norak seperti tema *gaming*. Gunakan kanvas netral **Space Obsidian (`#09090B` – `#0A0A0C`)** yang tenang sekaligus bebas efek *halation*.
  - **Hindari putih murni `#FFFFFF`** untuk teks panjang; gunakan off-white lembut (`#F5F5F7`) dan sekunder `#D1D1D6` / meta `#98989F`.
  - **Elevasi lewat permukaan kaca grafit iOS (`#1C1C1E` → `#2C2C2E`):** Layer yang lebih tinggi (kartu, dock, modal, popover) memakai permukaan grafit netral lebih terang (`rgba(28,28,30,0.78)` → `rgba(44,44,46,0.82)`) dengan *specular hairline* `1px solid rgba(255,255,255,0.12)` dan kilau atas `inset 0 1px 0 rgba(255,255,255,0.15)`.
  - **Desaturasi warna aksen 10–20%** di Dark Mode (mis. `#3B82F6` menggantikan `#1D4ED8`) agar tidak bergetar di mata.

---

## 5. Sains Frosted / Liquid Glass yang "Menjiwai" (3 Syarat Optik)

Efek *glassmorphism* gagal (terasa mati/datar) bila permukaan kartu 100% putih solid atau latar belakangnya kosong polos. Kaca wajib memenuhi **3 syarat optik**:
1. **Permukaan Translusen Berlapis:** Gunakan gradien halus semi-transparan (`rgba(255,255,255,0.88) → 0.74` di Light; `rgba(34,34,37,0.84) → rgba(24,24,27,0.76)` di Dark) dengan `backdrop-filter: blur(20px–28px) saturate(170%–190%)`. Untuk sticky navbar di Light Mode, kunci opasitas **`≥ 0.86`** agar teks hitam konten yang digulir di bawahnya tidak membayang menembus logo.
2. **Kilau Tepi Atas (*Top Specular Rim*) & Border Tegas:** Pasang `box-shadow: inset 0 1px 0 rgba(255,255,255,0.95)` (Light) / `rgba(255,255,255,0.15)` (Dark) ditambah border struktural tegas (`rgba(17,17,19,0.11–0.22)` di Light / `rgba(255,255,255,0.12–0.22)` di Dark).
3. **Ambient Refraction Backdrop:** Berikan bias cahaya arsitektural sangat lembut di kanvas dasar (radial light mesh beropasitas `6%–8%` + *micro-grid* tipis `2%–3%`) agar lapisan kaca buram benar-benar membiaskan kedalaman optik saat digulir, serta gunakan `.glass-dock` (*segmented frosted bar* dengan *solid active pill*) untuk navigasi dan filter.
