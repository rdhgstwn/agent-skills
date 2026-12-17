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

- **Proporsi Warna & Harmoni Tonal (Anti-Nabrak Hitam vs Warna Brand):**
  - **Dominan (60–85%):** Kanvas putih/terang bersih tanpa garis *grid* kertas milimeter di seluruh layar.
  - **Sekunder (10–30%):** Tinta teks dan chip yang selaras secara tonal dengan aksen utama. Jika situs memiliki CTA primer berwarna (mis. Electric Cobalt `#2F54EB`), **jangan gunakan tinta `#000000` atau blok badge hitam pekat `#18181B`** karena dua bidang solid gelap akan saling bertabrakan; gunakan **Midnight Navy-Slate** (`#18203B` utama, `#3D4663` sekunder, `#5C6684` meta) dan **Cool-Slate Chip** (`#E7ECF7` + border `#D1DCF0` + teks `#18203B`), serta `.tab-active` putih bersih di dalam *segmented track*.
  - **Aksen (5–10%):** **Hanya 1 elemen solid mencolok** (tombol CTA primer) + warna semantik hanya pada status nyata (nol neon, nol bintik pelangi).
- **Hukum Dark Mode Seimbang (Bukan Biru-Ungu Gaming & Bukan Hitam-Putih Menyilaukan):**
  - **Larang Dark Mode berona biru/ungu (`#0C1020` / `#131A30`)** sekaligus hindari menaruh blok pil putih terang (`#F5F5F7`) mencolok di atas hitam pekat `#000000`.
  - Gunakan **Balanced Deep Charcoal-Slate** (`#0D1017` kanvas, `#151A24` permukaan kartu, `#1E2533` kontrol sekunder, `#222B3E` chip) dengan teks lembut `#EDF1FA` (utama), `#C2CBE0` (sekunder), dan `#8B96B0` (meta).
  - **Desaturasi/terangkan aksen sedikit** di Dark Mode (mis. `#4C6EF5`) dengan border halus `rgba(194,203,224,0.11–0.21)` agar tetap tenang dan selaras dengan keluarga brand.

---

## 5. Batas Pemakaian Frosted Glass (Hanya Panel Utama & Atmosfer, Bukan Tombol Kecil!)

*Glassmorphism* terlihat murahan/timbul kaku bila dipasang pada tombol kecil, chip, atau seluruh elemen mikro:
1. **Batasi Hanya pada Bidang Struktural Utama:** Gunakan `backdrop-filter: blur(22px–26px) saturate(175%–185%)` **hanya** pada Sticky Topbar (`.glass-nav`), Panel Showcase Mengambang (`.surface-float`), dan Modal. Untuk sticky navbar di Light Mode, kunci opasitas **`≥ 0.94–0.95`** agar teks gelap yang lewat di bawahnya tidak pernah membayang menembus logo.
2. **Tombol Sekunder & Chip Wajib Rata/Tenang (Menyatu):** Tombol sekunder memakai *flat hairline outline* (`bg-transparent border-border-strong hover:bg-surface-subtle`, tanpa *shadow* kaca), aksi sekunder di header (`Masuk`) cukup teks bersih tanpa kotak, dan container mikro memakai latar *recessed* tenang tanpa efek emboss.
3. **Bias Cahaya Setempat (Tanpa Grid Kertas Milimeter):** Letakkan pendar *radial glow* dan *dot-matrix* halus hanya di belakang panel showcase utama — biarkan kanvas halaman selebihnya bersih bernapas.

---

## 6. Disiplin Primitif Headless & Anti-Template `shadcn/ui`

Memakai primitif *accessibility-first* (`Radix UI`, `shadcn/ui`, `Headless UI`) sangat dianjurkan untuk fokus keyboard dan ARIA, tetapi **dilarang keras membiarkan tampilan default pabrikan `shadcn/ui` mentah**:
1. **Timpa Token & Skala Sudut Sejak Awal:** Petakan variabel CSS komponen langsung ke 3-lapis token proyek (`--bg`, `--surface`, `--ink`, `--action-primary`) dan kunci satu keluarga sudut proyek (`12px / 8px / 6px`) — jangan mencampur `rounded-md` bawaan `shadcn` dengan `rounded-2xl` liar di komponen lain.
2. **Hapus `<CardDescription>` Penghias Kosong:** Jangan memasang `<CardHeader><CardTitle>...</CardTitle><CardDescription>...</CardDescription>` di setiap kotak hanya karena komponennya tersedia; jika judul kartu sudah jelas, langsung masuk ke isi data (`clean-copy`).
3. **Kustomisasi Input, Tabel & Dialog:** Gunakan tinggi kontrol proporsional (`h-10` desktop, `min-h-11` mobile), `focus-visible` ring setipis `2px` selaras aksen brand, *table header* tanpa garis bertumpuk berat, dan modal dengan *backdrop blur* halus yang tenang.
