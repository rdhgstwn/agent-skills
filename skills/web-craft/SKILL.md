---
name: web-craft
description: >-
  Complete web craft system: 6 category-specific layout architectures, 8 cross-industry non-neon
  art directions, responsive logo & brand-to-web guidelines, 8pt/12-col design tokens, hero CRO,
  UX flows & micro-states, technical SEO, Core Web Vitals, and 4-device responsive contracts.
  Load before designing any website or web app to eliminate repetitive template layouts.
---

# Web Craft — Layout, Brand & Art Direction

Pilih **tepat 1 archetype** sebelum menulis CSS atau memilih komponen agar setiap proyek web memiliki **Header, Footer, Struktur Kolom, Tipografi, Palet Tegas Non-Neon, dan Ritme Animasi** yang sesuai tujuan situsnya — bukan menyalin layout proyek sebelumnya.

> **Hukum Dasar (Wajib di Semua Archetype):**
> 1. **Layout Sebelum Gaya Visual:** Kunci 6 elemen kerangka (*Top Utility Strip, Navigation, Page Header/Hero, Content Area, Sidebar, Footer*) terlebih dahulu.
> 2. **Economy (Anti-Card-itis):** Gunakan elemen visual sesedikit mungkin. Pisahkan bagian dengan *whitespace* dan garis tipis (`border-t`), bukan kotak-di-dalam-kotak.
> 3. **Disiplin Warna 95/5 (Nol Neon, Nol Pelangi):** 95% kanvas & teks netral tajam; warna tegas hanya untuk 1 aksen brand atau status operasional nyata.
> 4. **Batas Kontras Teks Sekunder (WCAG 2.2 AA):** Teks sekunder wajib tegas terbaca (Light: tinta `#111113`, sekunder `#3A3A3F`, meta `#52525B`, ukuran label penting `≥ 12px`; Dark: `#F5F5F7`, `#D1D1D6`, `#A1A1AA`).
> 5. **Responsive ≠ Mobile-Friendly:** Di HP (`390px`), jangan paksa 2 kolom sempit; perkecil hero media tetapi **perbesar target sentuh (`≥ 44px`)**, gunakan navigasi layar penuh/bottom bar, dan wajib `0px` horizontal overflow pada `390px`, `768px`, `1440px`, dan `1920px+`.
> 6. **Larangan Keras Klise Visual Template AI & Aturan Harmoni Tonal (*Zero AI-Slop UI*):**
>    - **DILARANG** memakai ikon `<Sparkles />` (`✨`) dekoratif, kotak pastel `40×40` berisi ikon garis generik (ganti dengan **Mini-UI Bento nyata** atau **kode monogram tegas**), atau badge/tombol sekunder biru-pudar (`bg-accent-soft text-accent`).
>    - **DILARANG menabrakkan blok badge hitam pekat (`#000`/`#18181B`) dengan CTA primer berwarna (Cobalt/Emerald):** beri tinta teks *undertone* selaras (mis. Midnight Navy-Slate `#18203B`), batasi warna solid penuh hanya pada **1 CTA primer**, dan gunakan *Cool-Slate Tinted Chip* (`#E7ECF7` teks `#18203B`) untuk tag kecil.
>    - **DILARANG memasang efek glass timbul pada tombol kecil/chip/CTA utama atau mencampur kapsul `rounded-full` dengan komponen kotak-rounded:** tombol primer wajib **Solid Matte Tegas** (tanpa gradasi cembung, tanpa bibir kilap putih `inset 1px white`, dan tanpa *glow* bayangan berwarna); batasi *frosted glass* hanya pada header & panel utama, serta kunci 1 skala sudut seragam (`12px / 8px / 6px`) hingga ke bingkai avatar dan wordmark SVG kustom.
> 7. **Arsitektur Lebar Layar, Avatar Dropdown, Aksesibilitas Topbar & PDF Resmi:**
>    - **Pisahkan Lebar Marketing vs Workspace Aplikasi:** Halaman publik/landing memakai container lebar proporsional (`1360px–1400px`) dengan header/footer *full-bleed*, sedangkan **halaman aplikasi setelah login (*Workspace, Studio, Ruang Ujian*) wajib Full-Screen Fluid (`100%` lebar layar, `px-6 lg:px-10`)** dengan Topbar sejajar tepi 1:1 dan **TANPA footer marketing** (tampilkan footer hanya di `/`, `/ketentuan`, `/privasi`).
>    - **Navbar Anti-Truncate (Avatar Dropdown):** Jangan menaruh `@username` panjang yang terpotong `...` + tombol `Keluar` berjejer di navbar; gunakan **1 tombol Avatar ringkas** yang membuka *popover* berisi identitas utuh, pengaturan profil, tautan ketentuan/privasi, dan keluar.
>    - **Aksesibilitas Global di Topbar (Nol Widget Melayang):** Jangan menutupi layar/navigasi bawah HP dengan tombol aksesibilitas melayang; sediakan *Popover Aksesibilitas* di Topbar (`Alt+A`) mencakup skala huruf (`92%–125%`), tema, kontras tinggi, spasi baca lega, palet ramah buta warna, sorot tautan/fokus, penggaris baca, dan matikan animasi.
>    - **Unduh PDF Vektor Server (1:1 Brand Vector & Word-Wrap Akurat):** Untuk lembar skor, sertifikat, atau berita acara resmi, buat generator PDF A4 vektor murni di server (`pdf-lib`) yang menggambar **path SVG logo brand asli 1:1** (`drawSvgPath`, bukan kotak huruf pengganti), memotong baris berdasarkan lebar kata nyata (`font.widthOfTextAtSize`, dilarang `.slice(0, N)` yang membelah kata di tengah), memakai tata letak tabel transkrip institusional tanpa paragraf *coaching* AI, serta selalu merender pratinjau PDF ke PNG untuk inspeksi visual sebelum rilis.
>    - **Halaman Login Fokus Satu Kartu Minimalis & Podium Fisik Terbuka Menyatu Background (HP & Desktop):** Halaman `/login` wajib berupa **satu kartu terpusat yang tenang (`max-w-[400px]`)** berisi Logo, judul singkat, maksimal 1 kalimat ringkas (≤ 12 kata), tombol masuk utama, dan 1 opsi percobaan — **DILARANG** memenuhi halaman `/login` dengan panel 2 kolom daftar fitur atau kotak teks berulang. Pada halaman Peringkat, **DILARANG membungkus juara 1–3 dalam kotak kartu besar**; biarkan Avatar, `@username`, dan skor berdiri terbuka menyatu langsung dengan background halaman tepat di atas **balok podium fisik 3-tangga sejajar (`grid-cols-3 items-end`: `#2` kiri · `#1` puncak tengah · `#3` kanan)** di layar HP (`375px+`) maupun desktop, diikuti daftar peringkat `#4` hingga peserta terakhir di bawahnya.
>    - **Anti-Clip Descender, Studio Mat Katalog, Filter URL Kategori & Cutout Tanpa Halo:** Pada judul beranimasi `overflow-hidden` (`MaskText`), wajib beri kompensasi ruang bawah (`padding-bottom: 0.22em; margin-bottom: -0.22em; line-height: ≥ 1.12`) agar ekor huruf `g, p, y, j, q` tidak pernah terpotong. Bungkus *thumbnail* proyek berlatar terang/gelap dalam bingkai *studio mat* tipis (`border + surface padding 8–10px`) agar tangkapan layar putih tidak bocor ke kanvas putih, serta tautkan kartu bidang/kategori di Beranda langsung ke filter katalog (`?category=...` dibungkus `<Suspense>`). Untuk foto subjek transparan (*cutout*), bersihkan *white fringe* piksel tepi (`foreground RGB decontamination`) dan tambahkan bayangan kontak lantai dua lapis di bawah kaki agar menyatu di Light maupun Dark Mode.

---

## Peta Pemilih Kategori (Progressive Disclosure)

Baca **hanya 1 file referensi** yang sesuai kategori proyek aktif:

| Archetype | Cocok Untuk | Kerangka Utama | Header & Footer | Referensi |
| :--- | :--- | :--- | :--- | :--- |
| **`editorial-portfolio`** | Personal branding, agensi, studi kasus | Borderless hairline + asimetris | Floating glass pill + footer editorial lapang | [archetypes-marketing-editorial.md](./references/archetypes-marketing-editorial.md) |
| **`product-landing`** | Website SaaS, UMKM, produk klien | One-column + pita asimetris / Z-scan bergantian | Sticky solid-on-scroll (1 CTA) + footer 4 kolom | [archetypes-marketing-editorial.md](./references/archetypes-marketing-editorial.md) |
| **`catalog-directory`** | E-commerce, direktori dataset, katalog | Filter rail kiri + grid katalog bersih | Sticky search-first header + footer fungsional | [archetypes-marketing-editorial.md](./references/archetypes-marketing-editorial.md) |
| **`focused-workspace`** | Tool kerja, CAT, ITSM, dashboard internal | Flush topbar / sidebar tipis + split asimetris | Flush topbar garis bawah, **tanpa footer besar** | [archetypes-app-portal-gis.md](./references/archetypes-app-portal-gis.md) |
| **`institutional-portal`** | Instansi pemerintah, JDIH, LMS/kampus | Top identity strip + 2-kolom dokumen/layanan | Top strip + nav terstruktur + footer 3 kolom resmi | [archetypes-app-portal-gis.md](./references/archetypes-app-portal-gis.md) |
| **`spatial-command`** | WebGIS, MapLibre 3D, GEE Dashboard | Full-bleed `100dvh` + HUD + drawer inspektor | Floating compact HUD, **nol footer** | [archetypes-app-portal-gis.md](./references/archetypes-app-portal-gis.md) |

- **Prinsip Kerangka, Mobile-Friendliness, WCAG 2.2 AA & Core Web Vitals (LCP/CLS/INP):** [layout-principles.md](./references/layout-principles.md)
- **8pt Spacing Grid, 12-Column Macro Grid, 3-Layer Tokens, Skala Tipografi & Sains Dark Mode:** [design-systems-and-tokens.md](./references/design-systems-and-tokens.md)
- **Hero 3 Detik, Dual-CTA Header, Footer Konversi, Form UX & Anatomi Studi Kasus Agensi:** [hero-conversion-and-ux.md](./references/hero-conversion-and-ux.md)
- **Tipologi Dashboard, Progressive Disclosure & Anggaran Animasi/Mikro-Interaksi:** [dashboard-and-motion-craft.md](./references/dashboard-and-motion-craft.md)
- **Sistem Logo Responsif, Brand Identity, Voice/Tone, Shape Language & Aset Identitas Web:** [brand-identity-and-logo-to-web.md](./references/brand-identity-and-logo-to-web.md)
- **Brand Strategy, Positioning, Brand Architecture, Refresh vs Rebrand & Rollout:** [brand-strategy-and-rebranding.md](./references/brand-strategy-and-rebranding.md)
- **Katalog 8 Art Direction Lintas Industri, 5 Varian Hero & Protokol Anti-Pengulangan:** [art-direction-catalog.md](./references/art-direction-catalog.md)
- **Alur Redesign 5 Fase, IA/Mega-Menu, Pricing/Onboarding/Checkout, Micro-States & Technical SEO:** [ux-architecture-flows-and-seo.md](./references/ux-architecture-flows-and-seo.md)
- **AI Product UX (Calibrated Trust, Source Grounding, Human-in-the-Loop, Streaming & Hybrid UI):** [ai-product-ux.md](./references/ai-product-ux.md)
- **Otomasi Favicon, PWA Icons & Kartu OpenGraph `1200×630` dari 1 SVG:** `node scripts/generate-web-assets.mjs --logo=logo.svg --name="Brand" --tagline="..." --out=./public`
- **Batas Skill Terkait:** untuk **AI SEO (`llms.txt`), Programmatic SEO & eksperimen konversi** gunakan `growth-seo`.

---

## Checklist Keputusan Cepat Sebelum Coding (30 Detik)

1. **Kunci 4 Koordinat Anti-Pengulangan:** Tetapkan `[Archetype] + [Art Direction] + [Hero Variant A–E] + [Shape Language & Media Treatment]` secara eksplisit (baca [art-direction-catalog.md](./references/art-direction-catalog.md)). Dilarang mengulang kombinasi yang sama pada dua proyek berbeda kategori.
2. **Apa tugas utama pengunjung?** (*Membaca/eksplorasi*, *bekerja fokus*, *mencari dokumen resmi*, *bertransaksi*, atau *menganalisis peta*?) → Kunci 1 archetype dan susun IA berdasarkan tujuan pengguna, bukan struktur organisasi.
3. **Berapa jumlah tombol primer solid per area pandang?** Maksimal **1** tombol primer solid dominan; aksi lain wajib outline atau text link. Pastikan seluruh state (*empty, loading skeleton, error, focus-visible*) ikut dirancang.
4. **Sudah uji 4 resolusi + keyboard + identitas aset?** Wajib lulus `390×844` (HP), `768×1024` (Tablet), `1440×900` (Desktop), `1920×1080` (Wide) dengan `scrollWidth - innerWidth === 0`, navigasi keyboard utuh, `prefers-reduced-motion` dihormati, serta logo/favicon/OG metadata lengkap.
