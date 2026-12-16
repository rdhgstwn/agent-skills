# Jalur Statis Cepat: Astro + Tailwind + MDX

Gunakan **Astro** (bukan Next.js/Laravel) ketika situs berfokus pada **konten, profil, dokumentasi, blog teknis, atau landing marketing** yang mengejar kecepatan muat ekstrem (*zero-JS by default*, skor Lighthouse mendekati 100) tanpa kebutuhan backend transaksional berat.

---

## 1. Kapan Memilih Astro vs Next.js vs Laravel

- **Astro:** Company profile, landing produk, portofolio editorial, dokumentasi (Starlight), blog MDX — HTML murni dikirim ke browser, JavaScript hanya dimuat pada *island* interaktif (`client:visible` / `client:idle`).
- **Next.js (`stack-nextjs-ts.md`):** SaaS interaktif, dashboard data, AI app, WebGIS client-heavy, auth & SSR dinamis.
- **Laravel (`stack-laravel-vue.md`):** Sistem informasi kantor/instansi, LMS, ERP, CRUD relasional padat, queue/report backend.

---

## 2. Struktur Proyek Ringkas & Content Collections

```text
src/
├── content/              # Content Collections ber-skema Zod (blog/, projects/, docs/)
│   └── config.ts         # Validasi frontmatter ketat saat build
├── layouts/              # BaseLayout.astro (SEO meta, OG, canonical, font preload)
├── components/
│   ├── ui/               # Komponen .astro murni (nol JS)
│   └── islands/          # React/Vue/Three.js hanya jika benar-benar interaktif
├── pages/                # File-based routing (+ rss.xml.ts, sitemap otomatis)
└── styles/tokens.css     # Semantic CSS tokens selaras dengan web-craft
```

---

## 3. Aturan Performa & Hidrasi

1. **Zero-JS Default:** Navigasi, footer, card, tabel statis, dan layout grid ditulis sebagai `.astro` murni.
2. **Hidrasi Terukur:** Jika menyematkan komponen interaktif (mis. filter katalog, form kalkulator, atau scene `web-3d`), gunakan `client:visible` (muat saat masuk viewport) atau `client:idle` — hindari `client:load` kecuali elemen di *above-the-fold*.
3. **Optimasi Media Otomatis:** Gunakan `<Image />` / `astro:assets` (WebP/AVIF + dimensi eksplisit untuk `CLS < 0.1`).
4. **Build & QA:** Wajib lolos `astro check` (TypeScript), `astro build` (nol broken link/schema error), dan uji 4 viewport Firefox lewat `playwright-cli --browser=firefox`.
