---
name: web-deploy-ops
description: >-
  Production deployment and release SOP for Next.js (TS + Drizzle + Postgres) and Laravel +
  Inertia + Vue 3 across two tracks: Free/Hobby (Vercel/Cloudflare + Neon) and Self-Hosted VPS
  (Docker + Coolify/Dokploy + SSL + Postgres backup + rollback). Use before shipping or setting up
  Docker/CI-CD.
---

# Web Deploy & Release Ops (Fase 6 — Peran Deploy)

SOP operasional rilis yang seragam, aman, dan dapat di-rollback untuk dua **Golden Stack** (`Next.js` dan `Laravel + Inertia + Vue 3`) pada dua jalur deployment.

> **Batas Peran (Nol Duplikasi):**
> - Audit kerentanan aplikasi mendalam: pakai `security-audit`.
> - Verifikasi unit test & 4-viewport UI: pakai `fullstack-project-blueprint` (`verification-and-deploy.md`).
> - **Skill ini (`web-deploy-ops`)** khusus menangani **packaging (`Dockerfile`), konfigurasi environment, jalur deploy Gratisan vs VPS, migrasi aman, backup DB, smoke test, dan rollback**.

---

## Panduan Referensi Modular (Baca Hanya Stack Aktif)

| Stack / Kebutuhan | Referensi |
|---|---|
| Deploy **Next.js + TS + Drizzle + Postgres** (Jalur Gratisan Vercel/Cloudflare+Neon & Jalur VPS Docker/Coolify) | [nextjs-deploy.md](./references/nextjs-deploy.md) |
| Deploy **Laravel + Inertia + Vue 3 + Postgres/MySQL** (Jalur VPS Docker/Coolify & Staging Ringan) | [laravel-deploy.md](./references/laravel-deploy.md) |

---

## Matriks Pemilihan Jalur Deploy

| Jalur | Cocok Untuk | Next.js | Laravel + Vue |
|---|---|---|---|
| **Track A — Gratisan / MVP / Portfolio** | Portfolio, Landing Page, Demo, Staging cepat | **Vercel** (Hobby) atau **Cloudflare** + **Neon Postgres** (Free tier) | Docker lokal untuk dev; staging opsional di Render/Fly.io + **Neon Postgres** |
| **Track B — VPS Production** | LMS, SaaS, ERP, Multi-Tenant, Kontrol Penuh | **Docker (`output: 'standalone'`)** + **Coolify / Dokploy** + SSL otomatis + Postgres | **Docker (PHP + Nginx/FrankenPHP + Queue + Cron)** + **Coolify / Dokploy** + SSL otomatis + Postgres |

Simpan seluruh artefak operasional secara rapi di folder `deploy/`:
```text
deploy/
├── Dockerfile               # Multi-stage production image
├── docker-compose.yml       # Simulasi production lokal (App + Postgres [+ Redis])
└── runbook.md               # Langkah deploy, daftar env wajib, & prosedur rollback
```

---

## Aturan Keamanan Wajib Sebelum Rilis (Semua Jalur)

1. **Nol Rahasia di Git:** Pastikan `.env`, private key, dan credential dump berada di `.gitignore`. Sinkronkan seluruh nama variabel baru ke `.env.example` (tanpa nilai asli).
2. **Pemisahan Environment Ketat:**
   - `APP_DEBUG=false` (Laravel) / `NODE_ENV=production` (Next.js).
   - Seeder data dummy/demo wajib menolak berjalan saat `production`.
3. **Database Migration Aman:**
   - Selalu buat backup/snapshot sebelum migrasi destruktif (`DROP COLUMN`, `ALTER TYPE`).
   - Pada Neon Cloud, uji migrasi dulu di preview branch (`neon-postgres`).
   - Pada VPS, aktifkan backup `pg_dump` terjadwal (harian, retensi minimal 7–14 hari, simpan terpisah/offsite jika krusial).
4. **Healthcheck & Smoke Test Pasca-Deploy:**
   - Sediakan endpoint `/api/health` atau `/up` yang memverifikasi app + koneksi DB (tanpa membocorkan info sensitif).
   - Setelah deploy selesai, verifikasi: HTTPS valid, halaman utama `200 OK`, login/auth bekerja (Tier 2), nol error 5xx di log container.
5. **Rencana Rollback Jelas:**
   - Catat commit SHA / image tag terakhir yang sehat di `deploy/runbook.md`.
   - Di Vercel/Coolify/Dokploy, rollback cukup redeploy release/image sebelumnya (hindari migrasi DB yang langsung menghapus kolom sebelum rilis baru terbukti stabil).
6. **Konfirmasi Pengguna:** Jangan pernah menjalankan deploy ke server production atau menghapus resource cloud tanpa konfirmasi eksplisit pengguna.
