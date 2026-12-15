# Archetypes A: Editorial Portfolio, Product Landing & Catalog Directory

Gunakan referensi ini untuk situs publik yang berorientasi **presentasi, konversi, atau eksplorasi katalog**.

---

## 1. `editorial-portfolio` — Personal Branding, Studio & Studi Kasus
- **Struktur Layout:** Borderless hairline + kombinasi one-column editorial & grid asimetris (`1.4fr : 1fr`) dengan *whitespace* lebar.
- **Header:** Floating frosted glass bar (`.glass-nav`) + *top-edge scrim* halus saat di-scroll agar teks tidak bocor di celah atas; maksimal 4–5 tautan utama + 1 CTA.
- **Footer:** Lapang, editorial 2–3 kolom (identitas, navigasi ringkas, tautan sosial & ketersediaan).
- **Palet Tegas (95/5):** Pure Clean White (`#FFFFFF` / `#F4F4F6`) + Space Graphite (`#0A0A0C` / `#161618`), tinta `#111113`, sekunder `#3A3A3F`, meta `#52525B`. 1 aksen fungsional matang hanya pada indikator status/domain.
- **Font Pairing:** `Bricolage Grotesque` (Display tegas) + `Geist` (Body) + `Geist Mono` (meta/tahun/koordinat).
- **Animasi:** Scroll-reveal halus (`320–480ms`, `cubic-bezier(0.22, 1, 0.36, 1)`), underline transisi bersih; matikan saat `prefers-reduced-motion`.
- **4-Device Rules:**
  - HP (`390px`): Hero ringkas, full-height opaque mobile menu sheet, 1 kolom studi kasus.
  - Tablet (`768px`): Grid 2 kolom proyek, padding horizontal `24px`.
  - Desktop (`1440px`) & Wide (`1920px+`): Container fluida maks. `1640–1840px`, 3 kolom katalog, lebar paragraf tetap dibatasi `60–68ch`.

---

## 2. `product-landing` — SaaS Komersial, UMKM & Website Produk Klien
- **Struktur Layout:** One-column naratif dengan pita fitur **asimetris/Z-shape bergantian** (visual kiri–teks kanan, lalu teks kiri–visual kanan) — **dilarang** menumpuk 3 baris kartu fitur 3-kolom berturut-turut.
- **Header:** Full-width sticky solid-on-scroll (`h-16`, `border-b` muncul saat scroll), logo kiri, 4 tautan tengah, 1 tombol CTA primer solid + 1 link masuk di kanan.
- **Footer:** Fungsional 4 kolom (Produk, Perusahaan/Sumber Daya, Legal, Kontak + tombol *Back to Top*).
- **Palet Tegas (95/5):** Kanvas putih bersih `#FFFFFF` + permukaan hangat/dingin halus (`#F6F7F9` atau `#F7F6F2`), tinta `#111113`, dan **tepat 1 warna brand primer tegas non-neon** yang disesuaikan identitas klien (contoh: Deep Cobalt `#1E40AF`, Deep Forest `#065F46`, atau Terracotta `#9A3412` — bukan gradasi ungu/cyan AI).
- **Font Pairing:** `Plus Jakarta Sans` atau `Space Grotesk` (Heading) + `Inter` (Body) + `JetBrains Mono` (angka metrik/harga).
- **Animasi:** Hover lift ringan (`180ms`) pada CTA, transisi tab harga/fitur `200ms`, tanpa parallax berat yang menurunkan CLS/INP.
- **4-Device Rules:**
  - HP (`390px`): Hero text-first di atas visual (perbesar tombol CTA full-width `min-h-12`, perkecil ilustrasi), semua pita fitur runtuh ke 1 kolom.
  - Tablet (`768px`): Pita bukti metrik 2×2, footer 2×2.
  - Desktop (`1440px`) & Wide (`1920px+`): Container maks. `1280–1360px` agar ritme baca tetap rapat dan fokus konversi.

---

## 3. `catalog-directory` — E-Commerce, Direktori Dataset & Katalog Layanan
- **Struktur Layout:** Two-column (Filter rail kiri `240–260px` + grid katalog kanan). Satu-satunya archetype di mana **card grid** memang elemen utama, namun tetap minimalis tanpa border/bayangan bertumpuk.
- **Header:** Sticky search-first header (`h-16`): logo kiri, kolom pencarian dominan di tengah, filter cepat / keranjang / aksi kanan.
- **Footer:** Fungsional padat (kategori utama, bantuan, kebijakan, kontak).
- **Palet Tegas (95/5):** Kanvas `#FFFFFF`, permukaan thumbnail `#F4F4F6`, tinta `#111113`, sekunder `#3A3A3F`. Warna fungsional terbatas untuk status stok (`#065F46` Tersedia / `#991B1B` Habis) dan harga diskon tegas.
- **Font Pairing:** `Inter` atau `Geist` (UI & katalog super bersih) + `Geist Mono` (`tabular-nums` untuk harga, kode SKU, ukuran file).
- **Animasi:** Instan (`120–160ms`) untuk filter/sort, skeleton grid yang cocok dimensi foto (CLS `0`).
- **4-Device Rules:**
  - HP (`390px`): Filter rail berubah jadi tombol `"Filter & Urutkan"` yang membuka bottom drawer; grid 1–2 kolom dengan gambar rasio tetap.
  - Tablet (`768px`): Filter drawer atau rail sempit + grid 2–3 kolom.
  - Desktop (`1440px`): Filter rail tetap kiri + grid 3 kolom; Wide (`1920px+`): grid 4 kolom (maks. container `1600px`).
