# Hero Section, Navigation, Conversion UX, Forms & Case Study Craft

Standar perancangan halaman depan, navigasi, formulir, footer, dan studi kasus bergaya agensi produk digital kelas dunia.

---

## 1. Aturan Hero 3 Detik (Above the Fold)

Pengunjung menilai kredibilitas situs dalam **0,05–3 detik**. Area *above the fold* wajib lulus 5 syarat:
1. **Kejelasan Instan:** Dalam 3 detik langsung menjawab *apa ini*, *untuk siapa*, dan *manfaat utamanya*.
2. **Satu Pesan Inti:** 1 headline berbasis manfaat konkret (bukan `"Selamat datang di..."`), 1 subheadline penjelas *bagaimana*, 1 CTA primer solid, dan 1 fokus visual autentik.
3. **Visual Produk Nyata, Bukan Stok Klise:** Tampilkan antarmuka produk asli (*product UI preview*, tangkapan layar interaktif, atau ilustrasi teknis presisi) — bukan foto jabat tangan/stok generik.
4. **Larang Auto-Rotating Hero Carousel:** Slider hero yang berganti otomatis selalu kalah secara kegunaan, aksesibilitas, dan konversi dibanding 1 hero statis yang tajam.
5. **Prioritas LCP:** Optimalkan dan preload media utama hero agar tampil instan tanpa pergeseran tata letak (`CLS = 0`).

---

## 2. Strategi Header, Dual-CTA & Footer

- **Header Minimalis, Scroll-Spy & Framing Seksi Desktop:**
  - Logo di kiri atas (kembali ke beranda), **maksimal 4–5 menu inline bersih** di tengah/kiri tanpa kandang kapsul bulat yang bertabrakan bentuk, aksi di kanan atas.
  - **Pola Dual-CTA (khusus SaaS/Produk):** 1 aksi sekunder ringan (mis. `Masuk` berupa teks bersih tanpa kotak) + **1 CTA primer solid kontras tinggi** (mis. `Daftar Gratis`).
  - **Framing Viewport Desktop untuk Anchor Menu (`#fitur`, `#cara-kerja`, `#faq`):** Beri setiap seksi target `scroll-mt-16 lg:min-h-[calc(100dvh-4rem)] lg:flex lg:flex-col lg:justify-center` disertai *scroll-spy* garis bawah `2px` aksen di navbar, sehingga saat menu diklik di layar desktop, seksi tersebut terbingkai utuh di tengah layar tanpa bocor ke seksi berikutnya.
  - **Trust / Standards Strip Gaya Logo Bar Terbuka:** Tampilkan bar standar regulasi/klien tepat di bawah hero sebagai **deretan terbuka horizontal berisi emblem vektor monokrom + wordmark tegas** — tanpa kotak pembungkus luar, tanpa kalimat pengantar, dan tanpa pil tombol abu-abu.
- **Footer sebagai Jaring Pengaman & Konversi Sekunder:**
  - Untuk situs publik/produk/instansi: kelompokkan tautan ke dalam 3–4 kolom logis (*Produk/Layanan*, *Sumber Daya/Dokumentasi*, *Instansi/Tentang*, *Legal/Privasi*), tambahkan sinyal kepercayaan (sertifikasi/kontak resmi), tautan *Kembali ke atas*, dan opsi micro-CTA penutup halus.
  - Untuk aplikasi kerja fokus & WebGIS layar penuh: **tiadakan footer besar**.

---

## 3. CTA Button UX & Formulir Minim Friksi

- **Salinan Tombol Berbasis Aksi Spesifik:** Gunakan `Kata Kerja + Nilai` (`Mulai Simulasi SKD`, `Unduh Katalog PDF`, `Simpan Perubahan`). Dilarang label kabur seperti `Submit`, `Proses`, atau `Klik di Sini`.
- **Hukum Fitts & Ergonomi Sentuh:** Tombol CTA primer harus mudah terlihat dan memenuhi ukuran sentuh minimal **`44–48px`** di mobile (`min-h-11` / `min-h-12`).
- **Microcopy Pereda Keraguan:** Letakkan 1 baris informasi singkat dekat CTA/form bila relevan (mis. *"Tanpa kartu kredit"*, *"Data tersimpan lokal"*, *"Format JSON A–E"*).
- **Formulir Ringkas:**
  - Minta hanya field yang benar-benar wajib.
  - Berikan **validasi inline real-time** dengan pesan error yang memberi cara memperbaiki.
  - Hindari input yang memicu auto-zoom iOS (font input minimal `16px` di mobile).

---

## 4. Anatomi Studi Kasus Portofolio Gaya Agensi

Saat menyajikan proyek web, dashboard, atau sistem di halaman portofolio / README:
1. **Hero Showcase:** Preview antarmuka resolusi tinggi (desktop + mobile) dan 1 kalimat ringkas tentang sistem yang dibangun.
2. **Konteks & Masalah (*The Challenge*):** Jelaskan hambatan nyata sebelum solusi dibuat (alur rumit, data tersebar, kontras buruk, performa lambat).
3. **Unifikasi Identitas & Arsitektur:** Tunjukkan bagaimana struktur informasi, token desain, dan arsitektur teknis disatukan dari awal.
4. **Solusi & Sorotan Fitur:** Pecah keputusan desain kunci (*before vs after*, state interaksi, adaptasi 4 perangkat).
5. **Dampak Terukur (*Impact*):** Akhiri dengan angka nyata (waktu build, cakupan fitur, 0px overflow di 4 viewport, akurasi pengujian, atau peningkatan efisiensi kerja).
