# QA Matrix, Client UAT & Pre-Flight Launch Checklist

Gunakan matriks ini sebelum menyerahkan build staging ke klien/pengguna maupun sebelum pindah ke domain produksi.

---

## 1. Matriks QA Internal (Wajib Lulus Sebelum UAT)

| Dimensi QA | Item Pengujian Konkret | Bukti Lulus |
| :--- | :--- | :--- |
| **Fungsional & Boundary** | Alur sukses utama (*happy path*), input kosong, teks sangat panjang (`> 200` karakter), karakter khusus/emoji, angka negatif/nol, dan klik ganda tombol submit. | Nol crash, pesan validasi jelas, nol data duplikat. |
| **Responsif 4 Viewport** | Uji nyata via `playwright-cli` (Chromium/Chrome) atau Browser Subagent pada `390×844` (HP), `768×1024` (Tablet), `1440×900` (Desktop), dan `1920×1080` (Wide) — mode terang & gelap. | `scrollWidth - innerWidth === 0`, nol tombol terlipat/terpotong, nol error console. |
| **Aksesibilitas (WCAG 2.2 AA)** | Navigasi keyboard penuh (`Tab`, `Shift+Tab`, `Enter`, `Esc` pada modal), kontras teks sekunder, `aria-label` tombol ikon, dan `prefers-reduced-motion`. | Fokus selalu terlihat, tidak ada *keyboard trap*. |
| **Jaringan & Edge States** | Simulasi koneksi lambat / terputus, data kosong, dan error API `404`/`500`. | Skeleton loading, empty state ber-CTA, error manusiawi tanpa stack trace. |
| **Performa & SEO Teknis** | Cek `LCP < 2.5s`, `CLS < 0.1`, `INP < 200ms`, favicon/OG meta, heading `h1–h3` berurutan, dan ukuran gambar WebP/AVIF. | Build produksi bersih, nol asset 404. |
| **Keamanan Dasar** | Uji akses endpoint privat tanpa login & lintas akun/tenant (`401`/`403`), pastikan `DEBUG=false` dan nol secret di bundle klien. | Selaras dengan `app-security` (+ `security-audit` untuk sistem sensitif). |

---

## 2. Alur UAT (*User Acceptance Testing*) yang Tertib

1. Siapkan **staging environment** berdata realistis (bukan *Lorem Ipsum*) plus panduan skenario uji 5–10 poin untuk stakeholder.
2. Kumpulkan seluruh masukan dalam **1 putaran terstruktur** di Issue/tracker dengan klasifikasi jelas: **Blocker (wajib fix sebelum live)** vs **Minor/Enhancement (masuk `v1.0.1`/`v1.1`)**.
3. Dapatkan persetujuan **Go-Live Sign-Off** tertulis sebelum cutover DNS/produksi.

---

## 3. Pre-Flight Launch Checklist (Hari-H Produksi)

- [ ] **Domain, DNS & SSL:** Record `A`/`CNAME` akurat, HTTPS aktif otomatis, redirect `www ↔ apex` konsisten.
- [ ] **Migrasi SEO (khusus redesign):** Peta **301 Redirect** dari seluruh URL lama yang masih menerima trafik sudah aktif dan diuji.
- [ ] **Indexing & Metadata:** `robots.txt` mengizinkan crawl (khusus situs publik — nonaktifkan index untuk app internal/privat!), `sitemap.xml` valid, preview Open Graph diuji.
- [ ] **Analytics & Error Tracking:** Pelacakan trafik/konversi dan log error produksi aktif tanpa mencatat PII/password.
- [ ] **Backup, Monitoring & Rollback:** Jadwal backup database teruji, uptime monitor aktif, dan prosedur rollback (`deploy-ops`) siap dijalankan dalam hitungan menit.
