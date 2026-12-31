# Brand Identity, Responsive Logo Systems & Brand-to-Web Translation

Identitas merek yang matang bukan sekadar memilih warna dan font di akhir proses, melainkan sistem terpadu dari logo hingga antarmuka produk agar website marketing dan aplikasi inti terasa berasal dari satu entitas yang sama.

---

## 1. Sistem Logo Responsif & Geometri Konstruksi

Logo web modern harus dirancang sebagai **ekosistem adaptif** yang tetap tajam dari `16px` hingga layar `4K`:

| Varian Logo | Ukuran & Konteks | Aturan Eksekusi |
| :--- | :--- | :--- |
| **Primary Lockup** | Header desktop, halaman about, dokumen | Kombinasi simbol + wordmark proporsional; hindari tagline kecil yang pecah di layar standar. |
| **Secondary Lockup** | Footer sempit, mobile header, slide | Versi horizontal ringkas atau *stacked* tanpa elemen dekoratif tambahan. |
| **Monogram / Symbol** | Avatar sosial, sidebar collapsed, app bar | Inisial atau geometri inti tunggal yang langsung dikenali tanpa teks. |
| **Micro-Assets** | Favicon (`16×16`, `32×32`, SVG) & App Icon (`180×180`, `512×512`) | Ekstraksi bentuk paling sederhana dengan kontras tinggi; hindari garis tipis `< 1.5px` yang hilang saat diperkecil. |

- **Geometri, Clear Space & Custom Vector Wordmark:** Bangun proporsi logo di atas grid matematis (lingkaran, rasio konsisten, sudut seragam). **Jangan menempelkan teks HTML font biasa** di sebelah simbol vektor geometris kustom — gambar **wordmark sebagai Path Vector SVG kustom** yang berbagi DNA geometri simbol (mis. sudut potong *bevel* 45° pada ujung batang `L`/`l`/`A`/`T` serta *optical kerning* rapat pada pasangan `AT` dan transisi kata) agar simbol + tulisan menyatu utuh. Kunci zona aman (*clear space*) minimal setara tinggi karakter inti (`1x`).
- **Varian Warna Wajib:** Sediakan 3 versi resmi: *Full-Color* (utama), *Monochrome Ink* (untuk latar terang/cetak), dan *Reversed Light* (untuk latar gelap). Di web, utamakan SVG bersih memakai `currentColor` / kelas adaptif `dark:` agar otomatis tajam di Light Mode maupun iOS Dark Mode.

---

## 2. Brand Architecture, Voice vs Tone & Messaging Framework

- **Konsistensi Marketing ↔ Product UI:** Pengunjung yang berpindah dari landing page ke halaman login/dashboard tidak boleh merasa masuk ke produk berbeda. Samakan tipografi inti, skala radius, ritme spasi, dan aksen primer.
- **Voice Tetap, Tone Adaptif:**
  - **Voice (karakter dasar):** selalu konsisten (mis. lugas, teknis, tenang, terpercaya).
  - **Tone (nada kontekstual):** berubah sesuai momen — tajam dan meyakinkan di hero/studi kasus, netral-informatif di dokumentasi, dan empatik-menenangkan pada pesan error atau checkout.
- **Kerangka Pesan (*Messaging Hierarchy*):**
  1. **Hero USP (1 kalimat):** Apa produknya, untuk siapa, dan hasil konkretnya.
  2. **3–5 Pilar Nilai:** Tema fungsional utama (bukan slogan abstrak).
  3. **Proof Points Terukur:** Angka nyata, studi kasus, sertifikasi, atau demo antarmuka langsung untuk mematahkan keraguan.

---

## 3. Bahasa Bentuk (*Shape Language*), Ikonografi & Arah Media

- **Shape Language Terkunci (Larang Campur Kapsul `rounded-full` dengan Kotak-Rounded):** Pilih satu keluarga sudut untuk seluruh situs dan terapkan seragam pada navbar, kartu, tombol, input, badge, hingga bingkai avatar (**dilarang** membungkus menu navbar dalam kapsul lonjong `rounded-full` apabila tombol dan kartunya memakai sudut kotak-halus `6px–12px`):
  - *Presisi / Teknis / Institusional:* `2px–6px` (garis tegas, modern-editorial).
  - *Produk Digital / SaaS Modern:* `12px` panel (`rounded-xl`), `8px` tombol/input/avatar (`rounded-lg`), `6px` badge (`rounded-md`).
  - *Consumer / Editorial Hangat:* `14px–20px` (ramah, organik, tetap terkendali).
- **Disiplin Sistem Ikon & Larangan Kotak Ikon Pastel:** Gunakan tepat **1 keluarga ikon** fungsional pada kontrol UI (`24×24px`, garis konsisten `1.5px`–`1.75px`). **Dilarang keras** memakai `<Sparkles />` (`✨`) dekoratif atau menyusun grid kartu fitur/kategori dengan kotak pastel `40×40` berisi ikon garis generik (*AI-template cliché*) — ganti dengan **potongan Mini-UI nyata (Bento HUD)** atau **badge kode monogram tipografis tegas**.
- **Product UI Framing, Ilustrasi, 3D & Fotografi:**
  - Untuk SaaS/aplikasi, **potongan UI produk nyata** (dengan crop fokus pada fitur inti, bukan screenshot penuh yang terlalu kecil) selalu mengalahkan stok foto generik.
  - Jika memakai ilustrasi vektor, avatar karakter pengguna, atau 3D ringan (SVG/Blender/Spline/WebGL), **wajib selaraskan dengan geometri & palet brand**: gunakan bingkai sudut yang sama (`rounded-lg`/`rounded-xl`, bukan lingkaran stiker pelangi), latar studio tonal seragam (nol pink/mint/peach permen), proporsi anatomi dewasa (tanpa pipi merah kartun), dan pakaian berwarna senada palet aplikasi.
  - Untuk fotografi, kunci arah pencahayaan, rasio aspek (`16:9`, `4:3`, `3:2`), dan treatment tone agar seluruh galeri terasa satu keluarga.

---

## 4. Checklist & Otomasi Aset Identitas Web (`generate-web-assets.mjs`)

Gunakan skrip bawaan `node scripts/generate-web-assets.mjs` untuk menghasilkan seluruh paket aset identitas dari **1 file master SVG logo** secara konsisten:
1. `icon.svg` + `favicon.ico` (`32×32` terbungkus container ICO valid) + `apple-touch-icon.png` (`180×180`).
2. Gambar Open Graph (`og-image.png`, `1200×630`, `< 300 KB`) dengan simbol + wordmark jelas, judul kontras tinggi, dan metrik ringkas untuk preview WhatsApp/LinkedIn/X/Threads.
3. `manifest.webmanifest` lengkap dengan `name`, `short_name`, `theme_color`, `background_color`, dan ikon PWA `icon-192.png` / `icon-512.png`.
4. Logo di header selalu mengarah ke beranda publik (atau dashboard aktif bila pengguna sudah di dalam sesi terkunci aplikasi) dengan `aria-label` jelas dan dimensi eksplisit (`CLS = 0`).

---

## 5. Canvas Design: Poster, Carousel Sosial (`1080×1350`) & Aset Visual Cetak

Saat membuat materi visual statis pendukung brand (poster pengumuman batch, *carousel* edukasi Instagram/LinkedIn, kartu skor, atau spanduk rilis), jangan mengandalkan generator gambar AI raster yang hurufnya sering melenceng:
- **Bangun di Kanvas HTML/SVG Terukur -> Ekspor via Chromium (`deviceScaleFactor: 2`):**
  - *Instagram / Threads Portrait Carousel:* `1080×1350` (`4:5`), margin aman tepi `72px`, nomor slide `01/05` di pojok atas, maksimal 1 judul + 4–6 poin/kartu ringkas per slide.
  - *Square Post / Pengumuman:* `1080×1080` (`1:1`), margin aman `64px`.
  - *Poster Cetak / Sertifikat / Lembar Resmi A4:* gunakan generator vektor murni (`pdf-lib` atau SVG-ke-PDF `300 DPI`) dengan path SVG logo brand asli 1:1.
- **Satu DNA dengan Website Utama:** Pakai palet warna tonal, skala sudut (`12px/8px`), keluarga font, dan ikon vektor `<svg>` yang sama persis dengan aplikasi utamanya (nol emoji Unicode, nol efek neon pendar murahan).
