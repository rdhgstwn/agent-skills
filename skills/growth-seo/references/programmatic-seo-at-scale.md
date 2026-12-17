# Programmatic SEO (`pSEO`) Berbasis Data Nyata (Anti-Penalti Spam)

Arsitektur membangun puluhan hingga ribuan halaman pendaratan organik (`Programmatic SEO`) langsung dari database PostgreSQL/PostGIS tanpa terkena penalti *Thin Content / Doorway Pages* dari Google.

---

## 1. Syarat Kelayakan Programmatic SEO

Hanya bangun pSEO apabila pola pencarian pengguna berulang secara struktural (`[Kata Kunci Inti] + [Modifier Kategori / Topik / Wilayah / Format]`) **DAN** database kita memiliki data unik nyata untuk setiap halaman tersebut:
- **Contoh Tepat (Edukasi/CAT):** `/kisi-kisi/cpns-skd/tiu-silogisme` -> memuat ringkasan materi asli topik tersebut, aturan skor resmi, 3 contoh soal interaktif nyata + pembahasan pasal/logika, rata-rata akurasi nasional peserta, dan tautan mulai latihan.
- **Contoh Tepat (Spasial/GIS):** `/peta-risiko/[kabupaten]/[jenis-bencana]` -> memuat statistik luas terdampak nyata dari PostGIS (`ha`, `%`), peta mini interaktif/statis wilayah tersebut, klasifikasi indeks, dan tombol unduh ringkasan.
- **Contoh DILARANG (*Doorway Spam*):** Membuat 500 halaman `/jasa-pembuatan-web-[nama-kota]` dengan isi teks 98% sama persis tanpa portofolio, data, atau layanan lokal spesifik di kota tersebut.

---

## 2. Arsitektur Hub-and-Spoke & Internal Linking

Jangan pernah membiarkan halaman pSEO menjadi *orphan page* (halaman yatim yang hanya ada di `sitemap.xml` tanpa tautan internal):

```text
/ (Beranda)
 └── /kisi-kisi (Hub Utama — merangkum seluruh jalur & statistik total)
      ├── /kisi-kisi/cpns-skd (Category Hub — daftar 18 modul & ambang batas)
      │    ├── /kisi-kisi/cpns-skd/twk-konstitusi (Spoke Page + BreadcrumbList JSON-LD)
      │    └── /kisi-kisi/cpns-skd/tiu-matriks-figural (Spoke Page + 3 terkait terdekat)
      └── /kisi-kisi/bumn-rbb (Category Hub)
```

- Setiap **Spoke Page** wajib memiliki:
  1. **Breadcrumb Visual & `BreadcrumbList` JSON-LD** kembali ke Category Hub dan Beranda.
  2. **3–6 Tautan Terkait (*Related Siblings*)** berdasarkan kedekatan topik/wilayah yang dihitung secara deterministik (bukan `Math.random()` setiap request yang mengacaukan cache crawler!).

---

## 3. Lima Gerbang Kualitas Teknis pSEO (Next.js / Astro / Laravel)

1. **Aturan `>= 40%` Konten Terdiferensiasi:** Setiap halaman harus menampilkan data terhitung unik (tabel angka spesifik, contoh item asli, grafik/peta spesifik item tersebut, dan FAQ kontekstual yang datanya ditarik dari kolom nyata).
2. **Auto-`noindex` untuk Bucket Tipis:** Jika hasil query suatu kombinasi filter menghasilkan `< 3` entri nyata (atau data belum lengkap), jangan hasilkan halaman `200 OK` kosong yang masuk indeks — kembalikan `notFound()` (`404`) atau pasang `<meta name="robots" content="noindex, follow" />`.
3. **Static Generation / ISR Terjadwal:** Gunakan `generateStaticParams()` (untuk ratusan halaman utama) + `revalidate = 3600` / `86400` agar TTFB berada di **`< 100 ms`** dan tidak menghantam koneksi database saat Googlebot merayapi ratusan URL sekaligus.
4. **Dynamic OpenGraph Card (`next/og` `ImageResponse`):** Buat route `opengraph-image.tsx` per template pSEO yang merender judul topik + angka kunci (`"TIU Matriks Figural · 36 Soal Vektor SVG · PG 80"`) sehingga setiap halaman pSEO yang dibagikan ke grup belajar WhatsApp tampil spesifik dan meyakinkan.
5. **Segmented Sitemap (`sitemap.ts`):** Kelompokkan URL pSEO yang valid (`indexable` saja!) dengan `lastModified` berasal dari kolom `updated_at` database asli — jangan menulis `new Date()` palsu di seluruh ribuan URL setiap hari karena Google akan mengabaikan sinyal `lastmod` situsmu.
