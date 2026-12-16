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
> 6. **Larangan Keras Klise Visual Template AI (*Zero AI-Slop UI*):**
>    - **DILARANG** memakai ikon `<Sparkles />` (`✨`) dekoratif di luar fitur AI generatif murni.
>    - **DILARANG** membuat grid fitur berisi kotak pastel `36×36`/`40×40` + ikon garis generik (*icon-in-pastel-square*); ganti dengan **potongan Mini-UI fungsional (Bento HUD)**, **monogram kode tipografis tegas (`01–04`, kode jalur)**, atau **data nyata**.
>    - **DILARANG** memakai warna *teks aksen di atas latar pastel aksen pudar* (`bg-blue-50 text-blue-600` / `bg-accent-soft text-accent`) pada *eyebrow pill*, badge kategori, atau *hover* tombol sekunder karena membuat UI tampak pudar ("versi Lite"). Gunakan badge monokrom kontras tinggi (`#18181B` teks putih atau kaca netral ber-border tegas) dan tombol sekunder kaca/outline netral tajam.
>    - **DILARANG** menempelkan teks HTML font biasa di sebelah simbol logo geometris kustom; bangun **Custom Vector SVG Wordmark** dengan sudut potong dan *optical kerning* yang menyatu dengan simbol.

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

---

## Checklist Keputusan Cepat Sebelum Coding (30 Detik)

1. **Kunci 4 Koordinat Anti-Pengulangan:** Tetapkan `[Archetype] + [Art Direction] + [Hero Variant A–E] + [Shape Language & Media Treatment]` secara eksplisit (baca [art-direction-catalog.md](./references/art-direction-catalog.md)). Dilarang mengulang kombinasi yang sama pada dua proyek berbeda kategori.
2. **Apa tugas utama pengunjung?** (*Membaca/eksplorasi*, *bekerja fokus*, *mencari dokumen resmi*, *bertransaksi*, atau *menganalisis peta*?) → Kunci 1 archetype dan susun IA berdasarkan tujuan pengguna, bukan struktur organisasi.
3. **Berapa jumlah tombol primer solid per area pandang?** Maksimal **1** tombol primer solid dominan; aksi lain wajib outline atau text link. Pastikan seluruh state (*empty, loading skeleton, error, focus-visible*) ikut dirancang.
4. **Sudah uji 4 resolusi + keyboard + identitas aset?** Wajib lulus `390×844` (HP), `768×1024` (Tablet), `1440×900` (Desktop), `1920×1080` (Wide) dengan `scrollWidth - innerWidth === 0`, navigasi keyboard utuh, `prefers-reduced-motion` dihormati, serta logo/favicon/OG metadata lengkap.
