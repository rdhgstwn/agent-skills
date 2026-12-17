# Technical SEO Audit, Social Unfurl & AI Search Optimization (GEO / LLMO)

Panduan komprehensif agar halaman publik terindeks sempurna di Google Search, menampilkan kartu *preview* tajam saat dibagikan ke WhatsApp/X/Threads/LinkedIn, serta dikutip sebagai sumber otoritatif oleh **ChatGPT Search, Google Gemini / AI Overviews, Perplexity, dan Claude**.

---

## 1. Fix-First Technical SEO & Social Share Checklist

Urutkan perbaikan SEO berdasarkan dampak tertinggi (*Crawlability -> Canonical -> On-Page -> Social Unfurl -> Structured Data*):

### A. Canonical & Host Hygiene
- Tetapkan `metadataBase: new URL("https://domain-utama.id")` di root layout aplikasi.
- Pastikan hanya ada **1 versi URL kanonis** (konsisten tanpa/dengan `www` lewat `308 Permanent Redirect`, tanpa duplikasi *trailing slash*, dan halaman privat seperti `/dashboard`, `/ujian/*`, `/admin/*`, `/api/*` dikecualikan dari indeks melalui `X-Robots-Tag: noindex` atau `robots.txt`).
- Saat mengganti domain utama (mis. dari `.vercel.app` ke `.my.id` / `.web.id`), hapus alias lama atau arahkan `308 Redirect` penuh ke domain baru dan perbarui variabel lingkungan `NEXT_PUBLIC_APP_URL` / `APP_URL`.

### B. Standar Kartu Preview Sosial (WhatsApp, X/Twitter, Threads, Telegram, LinkedIn)
Agar *link* yang ditempel di chat atau utas sosmed langsung memunculkan kartu visual kelas produk resmi:
1. **`og:image` & `twitter:image` Wajib URL HTTPS Absolut** (`https://domain.id/og-default.png`), dimensi **`1200×630`** (`1.91:1`), format **PNG/JPG/WebP** (utamakan PNG/JPG untuk kompatibilitas maksimal WhatsApp versi lama), dan ukuran file **`< 300 KB`** (batas keras `< 600 KB` untuk WhatsApp).
2. **`twitter:card` Wajib `"summary_large_image"`** agar X/Twitter dan Threads menampilkan kartu gambar lebar penuh, bukan kotak *thumbnail* kecil di samping.
3. **Kepadatan Teks `og:image`:** Muat hanya Logo Vektor Brand + Judul Besar (`<= 7 kata`, kontras tinggi, terbaca jelas di layar HP kecil) + maksimal 3 metrik/chip singkat di bagian bawah dengan margin aman `64px` dari tepi.

---

## 2. AI SEO / GEO (*Generative Engine Optimization*)

Mesin jawaban AI (*Answer Engines*) tidak memberi peringkat lewat *backlink* semata, melainkan mencari **entitas yang jelas (`Entity Disambiguation`)** dan **kutipan fakta padat (`Citeable Fact Density`)**:

### A. Sediakan `/llms.txt` di `public/llms.txt` (atau Route Dinamis `/llms.txt`)
Standar `llms.txt` memberikan peta ringkas berbahasa Markdown bersih bagi agen AI & LLM retrieval tanpa terganggu markup navigasi/JS:

```markdown
# Nama Produk / Brand

> Satu kalimat faktual menjelaskan fungsi utama sistem, target pengguna, cakupan data/fitur, dan lokasi/regulasi acuan.

## Ringkasan Fakta Kunci
- Cakupan: [Sebutkan angka nyata, mis. 4 jalur seleksi resmi, 1.280 soal terkurasi, 56 modul materi]
- Standar Acuan: [Sebutkan standar resmi/teknologi nyata, mis. KepmenPANRB No. 674 Tahun 2026, RBB FHCI BUMN]
- Akses: [Model akses, mis. Gratis dengan demo instan tanpa akun & simulasi penuh berbasis akun]

## Halaman Utama Publik
- [Beranda & Fitur Utama](https://domain.id/): Penjelasan sistem, arsitektur fitur, dan demo langsung.
- [Ketentuan Layanan](https://domain.id/ketentuan): Aturan penggunaan resmi platform.
- [Kebijakan Privasi](https://domain.id/privasi): Standar pelindungan data pengguna.
```

### B. Kebijakan `robots.txt` Cerdas untuk AI Search Crawlers
Jangan memblokir buta semua bot AI jika ingin produkmu muncul di jawaban ChatGPT/Perplexity/Gemini! Pisahkan **bot pencari kutipan langsung (*Search & Citation Bots*)** dari *bulk training scrapers*:
- **IZINKAN (`Allow: /` pada halaman publik):** `Googlebot`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Claude-SearchBot`, `Applebot`.
- **TUTUP (`Disallow`):** semua rute internal aplikasi (`/api/`, `/admin/`, `/dashboard/`, `/workspace/`, `/session/`).

### C. Struktur Konten *Answer-First* & `Schema.org` Entity Graph (`@graph`)
1. **Blok Fakta & FAQ Langsung:** Tulis jawaban FAQ dengan kalimat pertama langsung menjawab inti pertanyaan disertai angka konkret (*"Simulasi SKD CPNS terdiri dari 110 butir soal dengan waktu pengerjaan 100 menit dan ambang batas TWK 65, TIU 80, serta TKP 166."*). LLM sangat menyukai kalimat pembuka yang berdiri sendiri secara faktual.
2. **Connected JSON-LD `@graph`:** Gabungkan `WebSite`, `Organization` / `Person`, `SoftwareApplication` (atau `WebApplication`), dan `FAQPage` dalam satu blok `<script type="application/ld+json">` yang saling terhubung melalui `@id` serta properti `sameAs` (menautkan GitHub, LinkedIn, atau domain resmi pembuat agar LLM mengenali kredibilitas entitas lintas platform).
