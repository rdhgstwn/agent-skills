# QA Verification, Vertical Slice DoD & 4-Viewport Audit

Referensi khusus **Fase 5 (Peran QA / Testing)**. Jangan menyatakan fitur atau fase selesai sebelum seluruh gate di bawah lulus.

> Untuk urusan containerization, `.env` production, CI/CD, deploy Gratisan/VPS, SSL, backup, dan rollback, gunakan skill **`deploy-ops`** (jangan duplikasi di sini).

---

## 1. Checklist *Vertical Slice* per Fitur (Definition of Done)

- [ ] **UI 4-Device & 4-State *(Tier 1 & 2)*:** Rapi di HP (`390px`), Tablet (`768px`), Desktop (`1440px`), dan TV/4K (`1920px+`); menangani *Loading skeleton*, *Empty state*, *Error state*, dan *Mobile Card View* untuk tabel.
- [ ] **Kesesuaian Desain *(jika pakai FigCraft)*:** Token warna, tipografi, dan hierarki konsisten dengan `design/design-tokens.json` (opsional: verifikasi visual via `compare_design` FigCraft MCP).
- [ ] **Database & Seeder *(Tier 2)*:** Migrasi reversibel, indeks pada kolom filter & `tenant_id`, dan composite FK pada relasi kritis; seeder dev menolak jalan di `production`.
- [ ] **Domain & Otorisasi *(Tier 2)*:** Rumus & enum memanggil Single Source of Truth; Policy/Guard menolak peran tak berhak (`403`) dan data lintas tenant (`403/404` anti-IDOR).
- [ ] **Validasi Input *(Tier 2)*:** Validasi server ketat; `tenant_id` tidak pernah diambil dari payload user biasa.
- [ ] **Ekspor / Cetak *(jika ada)*:** Memakai rumus domain yang sama dengan UI; angka tidak dibulatkan prematur.
- [ ] **Automated Test *(Tier 2)*:** Lulus *happy path* (`200/201`), *unauthorized role* (`403`), dan *cross-tenant access* (`403/404`).

---

## 2. Audit Live 4-Viewport Otomatis (Playwright Chromium / Chrome)

Gunakan **Antigravity Browser Subagent (Chrome)** atau `playwright-cli` untuk inspeksi visual interaktif & screenshot, atau jalankan skrip bawaan [audit-4viewports.mjs](../scripts/audit-4viewports.mjs) (default `--browser=chromium`) ke aplikasi lokal/staging yang sedang berjalan:

```bash
# Audit halaman publik / Tier 1 (tanpa login)
node scripts/audit-4viewports.mjs --base-url=http://localhost:3000 --routes=/,/about,/contact

# Audit halaman terautentikasi / Tier 2 (storageState Playwright per peran)
node scripts/audit-4viewports.mjs \
  --base-url=http://localhost:8000 \
  --routes=/dashboard,/courses,/settings \
  --storage-state=./tmp/auth-admin.json
```

**Kriteria Lulus Wajib (Exit Code `0`):**
1. **`scrollWidth - innerWidth === 0`** di keempat viewport (`390×844`, `768×1024`, `1440×900`, `1920×1080`) pada setiap route dan setiap peran.
2. **Nol uncaught `pageerror`** dan nol `console.error`.
3. **Nol HTTP `5xx`** (dan nol `4xx` tak terduga pada route yang diizinkan).

Jika gagal overflow (`scrollWidth > innerWidth`), skrip otomatis melaporkan **elemen DOM pemicu terlebar** (`tag`, `class`, `rect.right`) sehingga perbaikan langsung tepat sasaran (umumnya tambahkan `min-w-0` pada parent grid/card atau bungkus tabel dengan `overflow-x-auto`).

---

## 3. Gate Build & Kualitas Kode Sebelum Serah-Terima ke Fase Deploy

- [ ] Formatter, linter, dan static type-check hijau seluruhnya.
- [ ] Test suite (`Vitest` atau `Pest`) hijau tanpa test yang di-skip diam-diam.
- [ ] Production build (`npm run build` + route/config check) bersih tanpa error.
- [ ] Lanjut ke **`deploy-ops`** untuk persiapan rilis & keamanan server.
