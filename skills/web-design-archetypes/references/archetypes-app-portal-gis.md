# Archetypes B: Focused Workspace, Institutional Portal & Spatial Command

Gunakan referensi ini untuk **aplikasi kerja internal, portal instansi/akademik, dan sistem pemetaan WebGIS**.

---

## 1. `focused-workspace` — Aplikasi Kerja, CAT Simulator, ITSM, Dashboard Internal
- **Struktur Layout:** Tanpa kotak-di-dalam-kotak. Strip metrik hairline datar di atas (`border-y divide-x`), diikuti **2 kolom asimetris (`1.45fr : 1fr`)** (aksi utama di kiri, referensi/status di kanan) dan tabel riwayat tanpa bingkai luar.
- **Header:** **Flush Workspace Topbar** (`sticky top-0 h-14 border-b bg-bg/95`) dengan indikator tab aktif berupa **garis bawah `2px` solid `--ink`** (bukan floating pill) — atau sidebar kolapsibel `240px ↔ 68px` jika modul `> 5`.
- **Footer:** **Tidak ada footer besar.** Cukup ruang napas bawah yang bersih (`pb-12`) agar layar fokus pada pekerjaan.
- **Palet Tegas (95/5):** Light `#FFFFFF` / `#F4F4F6`, Dark `#0A0A0C` / `#151518`, tinta `#111113`, sekunder `#3A3A3F`, meta `#52525B`. Warna solid pekat (`#065F46`, `#92400E`, `#991B1B`) **eksklusif** untuk status operasional nyata (Lulus/Gagal, Terjawab/Ragu, Up/Down) — nol bintik warna dekoratif, nol badge pastel.
- **Font Pairing:** `Bricolage Grotesque` atau `Inter` (Heading ringkas) + `Geist` (UI) + `Geist Mono` (`tabular-nums` untuk timer, skor, ID tiket, log).
- **Animasi:** Cepat & tenang (`100–150ms`), nol animasi masuk yang menunda aksi kerja.
- **4-Device Rules:**
  - HP (`390px`): Topbar ringkas + Bottom Navigation (maks. 3–4 menu utama, `min-h-11`), tabel berubah menjadi daftar baris hairline (`md:hidden`).
  - Tablet (`768px`): Topbar 1 baris rapi, 2 kolom asimetris runtuh ke 1 kolom lega.
  - Desktop (`1440px`) & Wide (`1920px+`): Container `1200–1480px`, maksimal 1 tombol primer solid per area pandang.

---

## 2. `institutional-portal` — Instansi Pemerintah (Kemenkum/JDIH), LMS & Portal Kampus
- **Struktur Layout:** Terstruktur & otoritatif. Memakai top identity strip, navigasi jelas dengan hierarki kategori, dan layout 2 kolom untuk layanan/dokumen (konten/tabel utama + panel informasi/pengumuman/unduhan resmi).
- **Header:** 2 tingkat rapi di desktop — Top Strip identitas tipis (`h-8`, instansi/kontak/bahasa) + Main Navbar solid (`h-16 border-b`, logo + judul instansi, maks. 5–6 menu utama, kolom cari/masuk).
- **Footer:** Footer resmi 3–4 kolom (Alamat & identitas unit, Tautan Layanan, Regulasi & Transparansi, Kontak/Bantuan + hak cipta resmi).
- **Palet Tegas (95/5):** Kanvas putih bersih `#FFFFFF` + abu dingin `#F5F6F8`, tinta `#111827`, sekunder `#374151`, meta `#4B5563`. 1 warna otoritas instansi yang matang dan berwibawa (**Deep Navy `#1E3A5F`**, **Heritage Forest `#14532D`**, atau **Charcoal Slate `#1E293B`**) + aksen mikro emas/okre matang (`#92400E`) jika selaras lambang resmi.
- **Font Pairing:** `Plus Jakarta Sans` (UI & layanan modern) atau `Source Serif 4` (Judul dokumen hukum/akademik) + `Inter` (Body keterbacaan tinggi) + `JetBrains Mono` (nomor peraturan, NIP, kode mata kuliah).
- **Animasi:** Minimalis (`150ms` hover/accordion), stabil, prioritas penuh pada keterbacaan & WCAG 2.2 AA.
- **4-Device Rules:**
  - HP (`390px`): Top strip disingkat, drawer navigasi full-screen terkelompok per kategori, tabel regulasi/jadwal berubah jadi *stacked cards* dengan tombol unduh `min-h-11`.
  - Tablet (`768px`): Navbar ringkas + menu dropdown untuk item sekunder, konten 1 kolom dengan panel dokumen di bawah.
  - Desktop (`1440px`) & Wide (`1920px+`): Container `1280–1440px`, kolom baca dokumen dibatasi `68–75ch` agar mata tidak lelah.

---

## 3. `spatial-command` — WebGIS, MapLibre GL 3D & Google Earth Engine Dashboard
- **Struktur Layout:** Full-bleed viewport (`100dvh`, `overflow: hidden`) dengan peta sebagai kanvas 100% dan panel kontrol mengambang yang tidak menutupi pusat AOI.
- **Header:** Compact floating HUD bar atau top-left brand + search + layer toggles, terpisah rapi dari kontrol zoom/skala/atribusi peta.
- **Footer:** **Nol footer** (atribusi peta ringkas di pojok bawah sesuai syarat lisensi basemap).
- **Palet Tegas (95/5):** UI panel mengambang memakai permukaan frosted/solid kontras tinggi (Light `#FFFFFF`/`#F4F4F6`, Dark `#0A0A0C`/`#161618`), aksen kontrol aktif Deep Forest (`#065F46` / `#34D399`), sedangkan **simbologi layer peta/raster tetap mengikuti standar kartografi resmi** (KLHK, MapBiomas, USGS, thermal ramp).
- **Font Pairing:** `Geist` / `Inter` (kontrol panel) + `Geist Mono` (`tabular-nums` wajib untuk koordinat `lat/lon`, elevasi, luas `Ha/km²`, skala, nilai indeks).
- **Animasi:** Transisi drawer & panel `200ms`, hindari animasi berlebihan yang mengganggu FPS WebGL/peta.
- **4-Device Rules:**
  - HP (`390px`): Peta tetap penuh di atas; panel detail & layer memakai *bottom sheet* yang bisa ditarik naik/turun (`max-h-[70dvh]`), tombol kontrol `≥ 44px`.
  - Tablet (`768px`): Floating drawer kiri/kanan `320px` yang dapat diciutkan penuh.
  - Desktop (`1440px`) & Wide (`1920px+`): 2-pane atau 3-pane proporsional (kontrol kiri `280–320px`, peta dominan tengah, analitik kanan `300–340px` bisa di-hide).
