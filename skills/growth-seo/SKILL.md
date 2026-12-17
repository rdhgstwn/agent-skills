---
name: growth-seo
description: >-
  Product growth, Technical SEO, AI Search / Generative Engine Optimization (GEO, llms.txt, Entity
  JSON-LD for ChatGPT/Gemini/Perplexity citations), database-driven Programmatic SEO (pSEO), ethical
  conversion psychology, pricing/paywall strategy, social distribution, and A/B experimentation.
---

# Growth & SEO — Technical SEO, AI GEO (`llms.txt`), pSEO & Conversion

Playbook pertumbuhan organik dan optimasi konversi untuk produk web publik, SaaS, portofolio, dan platform edukasi/data: memastikan situs mudah ditemukan di **Google Search**, dikutip langsung oleh **AI Answer Engines (ChatGPT, Gemini, Perplexity, AI Overviews)**, aman diskalakan lewat **Programmatic SEO**, dan mengonversi pengunjung secara etis tanpa *dark patterns*.

> **Batas Peran dengan Skill Lain (Nol Duplikasi):**
> - **Tata letak visual, arah seni, design tokens, & generator ikon/OG (`generate-web-assets.mjs`):** rujuk `web-craft`.
> - **Gaya bahasa kalimat & microcopy bebas bahasa brosur AI:** rujuk `clean-copy`.
> - **Discovery PRD, MVP MoSCoW, manajemen milestone & UAT fungsional:** rujuk `product-ops`.

---

## Panduan Referensi Modular (Progressive Disclosure)

Baca **hanya** file referensi yang sesuai fase pertumbuhan produk:

| Tujuan & Tugas | Referensi |
| :--- | :--- |
| **Technical SEO Fix-First, Social Preview (WA/X/Threads/IG), & AI SEO / GEO (`llms.txt`, AI Crawlers, Entity JSON-LD)** | [technical-seo-and-ai-geo.md](./references/technical-seo-and-ai-geo.md) |
| **Programmatic SEO (`pSEO`) Skala Ratusan Halaman Berbasis Database Nyata (Anti-Penalti *Doorway Spam*)** | [programmatic-seo-at-scale.md](./references/programmatic-seo-at-scale.md) |
| **Psikologi Konversi Etis, Strategi Harga/Freemium, Strategi Konten/Utas Sosmed, & Eksperimen A/B** | [conversion-pricing-and-experiments.md](./references/conversion-pricing-and-experiments.md) |

### Skrip Otomatis Bawaan (`scripts/`)
- **Audit SEO Teknis, OpenGraph WhatsApp/Social, JSON-LD, Sitemap & `llms.txt`:**
  `node scripts/audit-seo-geo.mjs --base-url=https://example.com --routes=/,/tentang`

---

## 6 Hukum Mutlak Growth & SEO (Nol Spam, Nol Manipulasi)

1. **Satu Canonical Host Tunggal (Nol Kebocoran Domain Staging):** Seluruh `<link rel="canonical">`, `og:url`, `og:image`, `sitemap.xml`, dan `robots.txt` **wajib** menunjuk ke 1 domain utama produksi (`https://brand.id`), tidak pernah bocor ke `localhost` atau subdomain `.vercel.app` lama.
2. **Kartu Share Sosmed Wajib Lulus Aturan WhatsApp (`< 300–500 KB`, HTTPS Absolut, `1200×630`):** Crawler WhatsApp menggugurkan *preview* gambar apabila URL `og:image` bersifat relatif (`/og.png`), terlalu berat (`> 600 KB`), atau lambat merespons (`> 3 detik`).
3. **AI-Readable by Default (`llms.txt` + Entity Graph + Fakta Terukur):** Mesin jawaban AI mengutip halaman yang memuat **angka spesifik, tabel perbandingan ringkas, dasar regulasi/metodologi jelas, JSON-LD `@graph` valid, dan indeks `/llms.txt`** — bukan halaman berisi jargon pemasaran kosong.
4. **Quality Gate Programmatic SEO (`>= 40%` Data Unik Nyata per Halaman):** Dilarang menerbitkan ratusan halaman pSEO yang hanya mengganti nama kota/kata kunci pada teks identik. Bila satu kategori/wilayah memiliki `< 3` item data nyata di database, otomatis pasang `robots: { index: false, follow: true }`.
5. **Konversi Berbasis *Value-First* (Nol *Dark Patterns*):** Bangun kepercayaan lewat *Zero-Auth Aha Moment* (demo interaktif sebelum wajib daftar) dan bukti sosial nyata dari database; **dilarang keras** memasang *timer* diskon palsu, notifikasi pembeli fiktif, atau tombol batal yang disembunyikan.
6. **Bukti Audit Sebelum Klaim "SEO Sudah Bagus":** Wajib jalankan `node scripts/audit-seo-geo.mjs` terhadap URL target dan pastikan **0 kegagalan kritis** pada metadata, `og:image`, JSON-LD, `robots.txt`, dan `sitemap.xml`.
