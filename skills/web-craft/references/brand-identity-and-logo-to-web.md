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

## 4. Checklist Aset Identitas Web Sebelum Launch

1. `favicon.svg` (adaptif light/dark jika perlu) + `favicon.ico` + `apple-touch-icon.png` (`180×180`).
2. Gambar Open Graph (`1200×630` PNG/WebP) dengan logo jelas, judul terbaca, dan kontras kuat untuk preview WhatsApp/LinkedIn/X.
3. `manifest.webmanifest` lengkap dengan `name`, `short_name`, `theme_color`, `background_color`, dan ikon `192`/`512`.
4. Logo di header selalu mengarah ke beranda (`/`) dengan `aria-label` jelas dan atribut dimensi eksplisit agar nol *layout shift*.
