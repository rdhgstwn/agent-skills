# UX Architecture, Core Web Flows, Micro-States & Technical Web Craft

Kualitas website profesional ditentukan bukan hanya oleh tampilan hero, melainkan oleh arsitektur informasi, kelengkapan alur interaksi, kondisi tepi (*edge states*), SEO teknis, dan performa nyata di perangkat pengguna.

---

## 1. Alur Perancangan & Redesign 5 Fase

1. **Discovery & UX Audit (untuk situs eksisting):** Inventaris semua halaman (*pertahankan / perbaiki / gabungkan / pensiunkan*), petakan titik friksi konversi, dan catat pelanggaran aksesibilitas sebelum mendesain ulang.
2. **Information Architecture (IA) & Sitemap:**
   - Kelompokkan navigasi berdasarkan **tujuan pengguna** (*Mulai Simulasi*, *Cari Layanan*, *Dokumentasi*), bukan struktur divisi internal.
   - Batasi navigasi puncak `5–7` item utama. Jika situs kompleks memakai **Mega Menu**, wajib dibagi per kategori dengan sub-label jelas, mendukung navigasi keyboard penuh (`Tab`/`Arrow`/`Esc`), dan memiliki *hover-intent delay* agar tidak tertutup tidak sengaja.
3. **Wireframing & Flow:** Kunci urutan konten, aksi primer, dan alur mobile sebelum memilih warna atau dekorasi.
4. **Usability Validation:** Uji tugas paling penting (mendaftar, mencari dokumen, menyaring katalog, menyelesaikan checkout/ujian) untuk memangkas langkah sia-sia.
5. **Launch & SEO Migration:** Pada redesign, wajib buat peta **301 Redirect** dari URL lama ke URL baru agar peringkat pencarian organik tidak anjlok.

---

## 2. Pola Halaman & Micro-States Kritis (Pembeda Produk Asli vs Template)

### A. Pricing & Plan Comparison
- Tampilkan maksimal **3 tier utama** (mis. Starter, Pro, Enterprise) dengan **1 tier sorotan** yang jelas secara visual tanpa efek neon.
- Sediakan toggle **Bulanan / Tahunan** di atas dengan persentase hemat transparan.
- Pisahkan detail panjang ke **matriks perbandingan fitur** di bawah kartu paket; jangan paksa pengguna login hanya untuk melihat harga.

### B. Onboarding, Auth & Checkout
- **Time-to-Value (TTV) Cepat:** Minta data minimum saat daftar; gunakan *progressive checklist* kontekstual di dalam produk daripada tur paksa multi-popup.
- **Checkout / Booking Minim Friksi:** Izinkan *guest checkout* bila memungkinkan, tampilkan pajak/ongkir sejak awal (nol biaya tersembunyi di layar akhir), sediakan validasi inline real-time, input keyboard adaptif (`inputmode="numeric"`, `autocomplete`), dan tampilkan *trust signals* (jaminan, metode bayar, enkripsi) dekat tombol bayar.

### C. Search, Filter & Faceted Directory
- Gunakan *debounced live search* dan tampilkan **chip filter aktif** yang bisa dilepas satu per satu plus tombol **Reset semua**.
- Pada layar kerja padat, sediakan pintasan `Ctrl+K / Cmd+K` untuk pencarian cepat.

### D. Empty, Loading, Error & Overlay States (Wajib Dirancang)
- **Empty State:** Jangan biarkan tabel/halaman kosong mentah. Gabungkan 3 hal: indikator visual ringan + penjelasan singkat mengapa kosong (pertama kali vs filter terlalu ketat) + **1 tombol CTA langsung** (*Buat Proyek Pertama* / *Reset Filter*).
- **Loading State:** Pakai **skeleton screen** yang meniru dimensi layout akhir untuk mencegah *Cumulative Layout Shift* (CLS); hindari spinner penuh halaman yang memblokir konteks.
- **Error State:** Tulis dalam bahasa manusiawi (hindari kode mentah `Error 500` sebagai judul utama), **pertahankan input pengguna** agar tidak perlu mengetik ulang, dan berikan tombol aksi pemulihan (*Coba Lagi* / *Kembali*).
- **Modal & Drawer:** Wajib *focus trap*, dapat ditutup lewat tombol `Esc` dan klik backdrop, serta mengembalikan fokus keyboard ke tombol pemicu saat ditutup.

---

## 3. Technical SEO, Core Web Vitals & Design-to-Dev Handoff

- **Semantik HTML & Struktur Dokumen:** Gunakan landmark resmi (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), tepat **satu `<h1>`** per halaman, dan urutan heading berjenjang (`h1 → h2 → h3`) tanpa loncat demi ukuran font.
- **Content Parity Mobile-First:** Jangan menyembunyikan konten informasi penting di mobile hanya demi meringkas layar; gunakan accordion/disclosure yang tetap terindeks mesin pencari.
- **Metadata Wajib Setiap Halaman Publik:** `<title>` unik, `<meta name="description">` ringkas & faktual, `rel="canonical"`, Open Graph (`og:title`, `og:description`, `og:image`), Twitter Card, `robots.txt`, `sitemap.xml`, serta JSON-LD (`Person`, `Organization`, `SoftwareApplication`, `Article`) bila relevan.
- **Target Core Web Vitals:**
  - **LCP `< 2.5s`:** Prioritaskan gambar hero (`fetchpriority="high"`), format `WebP/AVIF`, `srcset`/`sizes`, dan preload font utama (`font-display: swap`).
  - **CLS `< 0.1`:** Selalu tetapkan `width`/`height` atau `aspect-ratio` pada gambar, iframe, peta, dan skeleton.
  - **INP `< 200ms`:** Hindari skrip animasi berat di main thread; gunakan properti GPU (`transform`, `opacity`).
- **Kontrak Handoff ke Kode:** Semua warna, spasi, dan tipografi dipetakan ke CSS variables/tokens; setiap komponen interaktif wajib memiliki 7 state jelas (`default`, `hover`, `focus-visible`, `active`, `disabled`, `loading`, `error`) serta aturan tegas untuk teks panjang (`truncate`, `line-clamp`, atau `break-words`).
