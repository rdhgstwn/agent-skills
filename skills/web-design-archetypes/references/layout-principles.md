# Layout Fundamentals, Mobile-Friendliness, Accessibility & Performance

Disarikan dari prinsip fundamental arsitektur layout web (termasuk taksonomi layout struktural, bahasa visual *Organization–Economy–Flexibility*, WCAG 2.2 AA, dan Core Web Vitals).

---

## 1. Taksonomi Kerangka Layout (Kapan Memakai Apa)

| Pola Struktur | Penggunaan Tepat | Larangan |
| :--- | :--- | :--- |
| **One-Column** | Landing page fokus, artikel panjang, basis *mobile-first* | Jangan biarkan lebar paragraf melebihi `65–72ch` di desktop |
| **Two-Column (Content + Sidebar)** | Aplikasi kerja, dokumentasi, portal LMS/admin | Di HP (`< 768px`) wajib runtuh jadi 1 kolom + drawer/bottom nav |
| **Split-Screen (50/50)** | Dua jalur setara (login + visual, bandingkan 2 produk) | Jangan pakai untuk konten panjang yang berat teks di kedua sisi |
| **Asymmetrical (`1.45fr : 1fr`)** | Menekankan 1 area kerja utama sambil menjaga referensi ringkas di sisi lain | Hindari menaruh dua aksi primer dengan bobot visual sama di kedua kolom |
| **Card / Block & Masonry** | **Hanya** koleksi yang dapat dijelajahi (katalog produk, galeri, direktori) | **Dilarang** membungkus KPI tunggal, label statis, atau blok teks lepas menjadi "card-itis" |
| **Magazine / Editorial Hybrid** | Portal berita, katalog riset, portofolio kaya studi kasus | Wajib jaga *whitespace* & hierarki heading ketat agar tidak terasa berantakan |

### Catatan Pola Pemindaian (F-Shape & Z-Shape)
- Gunakan **F-Shape** dan **Z-Shape** hanya sebagai referensi pemindaian awal, bukan cetakan kaku.
- Pembaca memindai mengikuti **heading yang tegas, kontras tipografi, dan ruang kosong** — bukan mengikuti garis geometris semu.

---

## 2. Enam Elemen Inti Kerangka Halaman

Sebelum memilih warna atau komponen, tentukan status setiap elemen berikut:
1. **Top Utility Strip:** Dipakai di portal instansi/e-commerce (info jam layanan, bahasa, kontak); **dihilangkan** pada workspace fokus dan WebGIS.
2. **Primary Navigation:** Terlihat di atas lipatan (*above the fold*) pada desktop. Sticky nav boleh dipakai selama tipis (`h-14` s.d. `h-16`) dan tidak menutupi konten atau *keyboard focus*.
3. **Hero / Page Header:** Langsung menjelaskan tujuan halaman dalam ≤ 3 detik.
4. **Content Area:** Menggunakan **CSS Grid** untuk kontrol 2 dimensi (baris + kolom) dan **Flexbox** untuk 1 dimensi (baris nav, tombol, toolbar).
5. **Sidebar:** Opsional; berfungsi untuk navigasi sekunder, filter katalog, atau ringkasan referensi.
6. **Footer:** Fungsional dan informatif untuk situs publik/instansi/landing; **dihapus atau dibuat sangat tipis** pada aplikasi kerja fokus dan WebGIS layar penuh.

---

## 3. Bahasa Visual 3 Pilar

1. **Organization:** Penyelarasan grid konsisten; satu arah ritme vertikal antar-seksi.
2. **Economy:** Gunakan sesedikit mungkin garis kotak, ikon hiasan, badge warna, dan bayangan. Jika menghapus border membuat desain lebih tenang tanpa mengurangi kejelasan, hapus border-nya.
3. **Flexibility:** Tentukan *breakpoint* berdasarkan titik ketika konten mulai terasa sempit — mulai dari tata letak sempit (*mobile-first*) lalu buka kolom tambahan saat ruang mencukupi.

---

## 4. Responsiveness ≠ Mobile-Friendliness

Menyusutkan desktop ke layar sempit **belum** membuat situs ramah mobile. Di layar HP (`390×844`):
- **Nol 2-kolom sempit** untuk teks bacaan atau kartu aksi kompleks (runtuhkan ke 1 kolom lega).
- **Perkecil media hero, perbesar kontrol interaktif:** Target sentuh tombol, tab, dan input wajib minimal `44×44px` (`min-h-11`).
- **Navigasi layar penuh atau Bottom Navigation** (maks. 4 item utama) — bukan menu horizontal yang terpotong.
- **Sesuaikan ulang margin & padding** agar ritme baca nyaman dan wajib **`scrollWidth - innerWidth === 0`** (nol scroll horizontal).

---

## 5. Aksesibilitas (WCAG 2.2 AA) & Performa (Core Web Vitals)

- **WCAG 2.2 Level AA:**
  - Rasio kontras teks normal `≥ 4.5:1` (target teks sekunder kita `≥ 7:1` di atas kanvas putih).
  - Seluruh interaksi dapat dioperasikan penuh lewat keyboard (`Tab`, `Enter`, `Space`, `Esc`) dengan `:focus-visible` jelas.
  - Jangan pernah mengandalkan gambar, warna saja, atau animasi untuk menyampaikan informasi penting; sediakan teks label/alt/ARIA yang bermakna.
- **Anggaran Animasi:** Transisi singkat dan fungsional (`120–240ms` untuk UI kerja, `300–500ms` untuk editorial); wajib menghormati `@media (prefers-reduced-motion: reduce)`.
- **Core Web Vitals:** Jaga **LCP** cepat (optimalkan gambar hero, hindari widget pihak ketiga berat), **CLS ≈ 0** (tetapkan `aspect-ratio`/dimensi media & skeleton sesuai bentuk asli), dan **INP** responsif (hindari blokir main thread).
