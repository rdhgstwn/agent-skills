# Visual Art Direction Catalog & Anti-Repetition Protocol

Gunakan katalog ini **bersama** pilihan Archetype agar proyek-proyek web tidak pernah jatuh ke pola visual yang seragam. Setiap arah visual tetap mematuhi **Hukum 95/5 Non-Neon** dan **batas kontras WCAG 2.2 AA**.

---

## 1. Delapan Arah Visual (*Art Direction Recipes*)

| Art Direction | Karakter & Industri Cocok | Fondasi Permukaan & Aksen Tegas (Non-Neon) | Tipografi & Bentuk | Treatment Media / Visual |
| :--- | :--- | :--- | :--- | :--- |
| **`swiss-apple-clean`** | Personal branding, produk presisi, tool harian | Kanvas `#FFFFFF`, permukaan `#F5F5F7`, hairline `#E5E5EA`; aksen tunggal `#0066CC` atau `#111113`. | Grotesk bersih (`Inter`/`Plus Jakarta Sans`), radius `8–12px`, whitespace sangat lapang. | Potongan UI asli berbingkai tipis, kontras sangat bersih, nol tekstur berlebih. |
| **`fintech-institutional`** | Keuangan, akuntansi, pembayaran, B2B trust | Off-white dingin `#F8FAFC`, tinta `#0F172A`, aksen navy/cobalt `#1D4ED8` / `#0F3D75`; angka wajib `tabular-nums`. | Sans geometris rapi + angka tabular tajam, radius `6–10px`. | Preview transaksi/dashboard terstruktur, trust bar & indikator keamanan nyata. |
| **`ai-devtool-contrast`** | Produk AI, developer tools, API, CLI platform | Mode terang kontras tinggi (`#FAFAFA` + tinta `#09090B`) atau dark terkendali (`#121215` + surface `#1A1A1F`); aksen indigo `#4338CA` atau emerald `#047857` (tanpa glow neon). | Sans teknis + `JetBrains Mono` untuk kode/CLI, radius `6–8px`. | Blok kode/terminal interaktif, diagram arsitektur garis tajam, preview live UI. |
| **`enterprise-modular`** | SaaS B2B kompleks, cloud ops, multi-role | Permukaan netral `#FFFFFF` / `#F4F4F5` dengan batas hairline jelas; aksen biru korporat `#1E40AF` atau teal dalam `#0F766E`. | Sans hierarkis tegas (`H1` berat, subhead jelas), radius `6–8px`. | Grid modular asimetris, matriks perbandingan, diagram integrasi sistem. |
| **`cybersecurity-command`** | Keamanan siber, monitoring, infrastruktur | Dark slate (`#0D1117` / `#161B22`) atau light klinis; status solid non-neon (kritis `#B91C1C`, waspada `#B45309`, aman `#047857`). | Sans netral + monospace untuk log/IP/status, radius `4–6px`. | Visualisasi topologi/log bersih, indikator status terukur, kepadatan terkendali. |
| **`editorial-studio`** | Agensi, portofolio studi kasus, publikasi | Kertas hangat `#FAF9F6` atau putih murni `#FFFFFF`, tinta `#141413`; aksen tunggal tegas (burgundy `#881337`, forest `#14532D`, atau hitam penuh). | Pairing *Editorial Serif* (heading) + *Humanist Sans* (body), radius `2–6px`. | Foto/visual studi kasus skala besar full-bleed, garis pemisah tipis ala majalah cetak. |
| **`consumer-story`** | Produk konsumen, mobile app showcase, UMKM modern | Netral hangat `#FFFFFF` / `#F7F5F2`, aksen karakter tunggal solid (terracotta `#B45309`, cobalt `#1D4ED8`, atau pine `#166534`). | Sans ekspresif berkarakter untuk judul + body sangat mudah dibaca, radius `12–16px`. | Mockup perangkat mobile/produk besar, alur cerita visual linear per section. |
| **`civic-institutional`** | Instansi pemerintah, JDIH, portal kampus/LMS | Putih `#FFFFFF`, pita identitas resmi atas, permukaan `#F8FAFC`; aksen institusi formal (navy `#1E3A5F`, merah marun `#7F1D1D`, atau hijau resmi `#14532D`). | Sans sangat legibel (`16–18px` body, kontras teks inti `≥ 7:1`), radius `4–6px`. | Nol dekorasi artifisial; fokus kartu layanan terstruktur, daftar dokumen, dan pencarian cepat. |

---

## 2. Lima Varian Komposisi Hero (Hindari Pola Tunggal)

Jangan selalu memakai hero "teks kiri + gambar kanan". Pilih varian yang paling cocok dengan tugas halaman:

- **Varian A — Centered Statement + Wide Product Stage:** Judul singkat terpusat + 1 CTA primer di atas, diikuti *product frame* lebar `16:10` di bawah (kuat untuk SaaS, AI tools, produk digital).
- **Varian B — Asymmetric Split `5/7`:** Teks nilai + bukti singkat di kiri (5 kolom), potongan UI interaktif/mockup besar di kanan (7 kolom) — kuat untuk fintech & B2B.
- **Varian C — Editorial Masthead + Meta Hairline:** Tipografi display besar di atas garis tipis horizontal berisi metadata (tahun, peran, lokasi/kategori), diikuti visual karya penuh lebar (kuat untuk portofolio & studi kasus).
- **Varian D — Search / Command-First Header:** Judul ringkas + bilah pencarian/filter langsung di area atas tanpa banner promosi panjang (kuat untuk direktori, dokumentasi, portal JDIH/katalog).
- **Varian E — Immediate Workspace Canvas:** Nol hero marketing — langsung masuk ke ruang kerja, simulasi, atau peta full-bleed (`100dvh`) (wajib untuk aplikasi kerja & WebGIS).

---

## 3. Protokol Anti-Pengulangan (*Design Diversity Contract*)

Sebelum mulai membangun halaman baru, kunci **4 koordinat proyek** secara eksplisit:

```text
[Archetype] + [Art Direction] + [Hero Variant A–E] + [Shape Language & Media Treatment]
```

**Aturan Rotasi Wajib:**
1. Dua proyek berbeda kategori **dilarang** memakai kombinasi 4 koordinat yang sama persis.
2. Jika proyek sebelumnya memakai *floating glass header + white hairline*, proyek berikutnya yang berbeda domain harus memilih struktur header, tipografi heading, dan ritme section yang benar-benar sesuai domainnya (mis. *solid sticky header + asymmetric fintech split* atau *top identity strip + institutional 2-column*).
3. Warna aksen primer boleh berbeda tiap proyek selama tetap **solid, tegas, non-neon**, dan menjaga rasio kanvas netral 95/5.
