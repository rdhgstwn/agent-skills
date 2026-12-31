---
name: web-stack
description: >-
  Full-stack and static web architecture playbook ("Design First, Code Once") for Next.js
  (TS + Drizzle + Postgres), Laravel + Inertia + Vue 3 (TS + Postgres), and Astro (fast static
  content/marketing). Covers Tier 1 (landing/docs) and Tier 2 (multi-tenant SaaS/LMS/ERP),
  4-device responsive UI, vertical-slice delivery, and 4-viewport Chrome QA via playwright-cli / Browser Subagent.
---

# Web Stack — Next.js, Laravel & Astro

Playbook inti arsitektur web untuk mencegah siklus tambal-sulam (*fix-fix-fix*). Mendukung dua **Golden Full-Stack** (`Next.js` & `Laravel`) plus jalur **Static Content (`Astro`)** tanpa tumpang tindih.

> **Batas Peran dengan Skill Lain (Nol Duplikasi):**
> - **Discovery, MVP Scoping, PM & UAT:** kunci ruang lingkup, milestone, dan matriks QA/UAT di `product-ops`.
> - **Layout, Branding, Art Direction, AI UX & SEO:** kunci di `web-craft` (gunakan `figcraft` untuk kanvas visual live, `web-3d` jika butuh scene Three.js/WebGL, dan `clean-copy` untuk microcopy ID/EN).
> - **Database & PostGIS:** serahkan desain skema, indeks, migrasi aman, dan tuning ke `db-core`.
> - **Keamanan Aplikasi:** terapkan proteksi OWASP, Auth/RBAC, multi-tenant, & UU PDP lewat `app-security` (audit mendalam via `security-audit`).
> - **Arsitektur & Kualitas Kode:** kombinasikan dengan `domain-modeling`, `codebase-design`, `tdd`, `test-value`, `systematic-debugging`, `simplify-codebase`, dan `verification-before-completion`.
> - **Browser QA & Deploy:** uji 4 viewport Chrome lewat `playwright-cli` / Browser Subagent; rilis produksi lewat `deploy-ops`.

---

## Panduan Referensi Modular (Progressive Disclosure)

Baca **hanya** referensi yang dibutuhkan pada fase aktif untuk menghemat token:

| Fase / Topik | Referensi |
|---|---|
| Matriks RBAC, Single Source of Truth rumus & enum, isolasi Multi-Tenant 2-lapis, seeder realistis *(Tier 2)* | [domain-and-tenant-contract.md](./references/domain-and-tenant-contract.md) |
| Kontrak API REST/JSON, pagination, idempotency, Queue/Cache, checklist *Secure-by-Default* *(Tier 2)* | [api-and-backend-contract.md](./references/api-and-backend-contract.md) |
| Semantic CSS Tokens (Light/Dark), AppShell 4-Device, Dual-View Table, Anti-Overflow (`min-w-0`), 4-State UI | [responsive-4device-ui.md](./references/responsive-4device-ui.md) |
| Golden Stack A: **Next.js (App Router + TS) + Tailwind + Drizzle + Postgres + Zod + Better Auth + Vitest** | [stack-nextjs-ts.md](./references/stack-nextjs-ts.md) |
| Golden Stack B: **Laravel (Modular Monolith) + Inertia + Vue 3 (TS) + Tailwind + Pest + Larastan** | [stack-laravel-vue.md](./references/stack-laravel-vue.md) |
| Jalur Statis Cepat: **Astro + Tailwind + MDX + Partial Hydration** (landing, blog, docs Lighthouse ~100) | [stack-astro-static.md](./references/stack-astro-static.md) |
| Checklist *Vertical Slice* DoD & Audit Live 4-Viewport (`playwright-cli` Chrome) | [verification-and-deploy.md](./references/verification-and-deploy.md) |
| Skrip otomatis audit horizontal overflow & error di 4 viewport | [audit-4viewports.mjs](./scripts/audit-4viewports.mjs) |

---

## Langkah 0: Kunci Tier, Golden Stack, & Mode Proyek

Sebelum menulis kode, tentukan 3 hal ini:

1. **Golden Stack (Nol Tumpang Tindih — pilih tepat 1 per proyek):**
   - **Golden Stack A (`web-nextjs`):** Next.js App Router + TypeScript + Tailwind CSS + shadcn/ui + Drizzle ORM + PostgreSQL + Zod + Better Auth *(jika perlu login)* + Vitest. Ideal untuk Landing Page, Portfolio, Blog, SaaS modern, WebGIS, & app AI.
   - **Golden Stack B (`web-laravel`):** Laravel + Inertia.js + Vue 3 (TS) + Tailwind CSS + shadcn-vue + PostgreSQL *(atau MySQL pada proyek eksisting)* + Pest + Larastan. Ideal untuk LMS, ERP, Portal Multi-Tenant, & sistem bisnis penuh.
   - *Deteksi otomatis pada repo eksisting:* cek `composer.json` vs `package.json` sebelum membuka adapter stack.
2. **Tier Proyek:**
   - **Tier 1 — Marketing / Landing / Portfolio / Static:** Jalankan **Fase 1 (Desain FigCraft) → Fase 4 (UI 4-Device & SEO) → Fase 5 (Audit 4-Viewport) → Fase 6 (Deploy)**. *Lewati* RBAC, Multi-Tenant, dan kontrak API berat.
   - **Tier 2 — Web App / SaaS / LMS / ERP:** Jalankan **Fase 1 s.d. Fase 6** penuh.
3. **Mode Greenfield vs Eksisting:**
   - **Greenfield:** Ikuti urutan fase dan buat struktur folder standar di bawah.
   - **Eksisting (Continue/Refactor):** Jangan merombak struktur atau skema lama tanpa persetujuan. Tambahkan folder `design/`, `docs/`, `deploy/` secara bertahap dan terapkan prinsip skill secara inkremental per *Vertical Slice*.

### Struktur Folder Standar Proyek (Rapi di Explorer & Aman)

```text
nama-proyek/
├── design/        # [Peran Desain] app.figcraft, design-tokens.json, previews/*.png
├── docs/          # [Peran Arsitek/DB/BE] spec.md, erd-and-schema.md, api-contract.md, adr/
├── deploy/        # [Peran Deploy] Dockerfile, docker-compose.yml, runbook.md
├── tests/         # [Peran QA] unit/, feature/, e2e/
├── src/ | app/    # [Kode Aplikasi] konvensi resmi Next.js atau Laravel
├── .env.example   # Template env aman (.env asli wajib di .gitignore)
└── .vscode/extensions.json
```

---

## Alur 6 Fase (1 Agent Berganti Topi)

Setiap fase menghasilkan artefak serah-terima yang jelas. Berhenti di **Review Gate** agar pengguna menyetujui hasil sebelum lanjut.

### Fase 1 — Desain Visual & Kontrak Ruang Lingkup (`Peran Desain`)
- Tulis `docs/spec.md` ringkas (tujuan, daftar halaman/fitur, dan untuk Tier 2: Matriks Peran × Hak Akses).
- Gunakan `web-craft` + `figcraft` + `clean-copy` untuk membuat rancangan visual di `design/app.figcraft` (Mobile + Desktop) dan mengekspor `design/design-tokens.json`.
- **Review Gate #1:** Tampilkan hasil di FigCraft / screenshot PNG untuk disetujui pengguna sebelum coding.

### Fase 2 — Database & Domain Contract (`Peran Database` — *skip di Tier 1 tanpa DB*)
- Kunci enum, rumus, & formatter di 1 **Single Source of Truth** (`src/core/domain/` atau `app/Core/Support/`).
- Rancang skema Postgres dengan indeks yang tepat (`supabase-postgres-best-practices`); untuk aplikasi multi-tenant wajib isolasi 2-lapis (app resolver dari sesi + composite FK `(parent_id, tenant_id)`).
- Pisahkan seeder dev/staging dari inisialisasi production.
- *Detail:* [domain-and-tenant-contract.md](./references/domain-and-tenant-contract.md).

### Fase 3 — Backend, Keamanan, & Batas Modul (`Peran Backend` — *skip di Tier 1 statis*)
- Terapkan struktur modular (1 Action/Use-Case = 1 tugas bisnis, controller/route tipis, validasi server ketat).
- Terapkan kontrak error envelope, pagination, idempotency, Queue/Cache ber-namespace, dan checklist *Secure-by-Default*.
- Pasang linter, typecheck, `.vscode/extensions.json` (Open VSX), dan larang debug helper (`dd`, `dump`, `console.log`).
- *Detail:* [api-and-backend-contract.md](./references/api-and-backend-contract.md) + adapter stack.

### Fase 4 — Fondasi UI 4-Device & Implementasi Fitur (`Peran Frontend`)
- Petakan `design/design-tokens.json` ke Semantic CSS Variables (Light/Dark, nol warna hardcoded).
- Kunci 5 fondasi UI: Semantic Tokens, AppShell 4-Device (`<640px`, `768px`, `1024px+`, `1920px+`), Dual-View Table (`md:hidden` card + desktop table), `min-w-0` anti-overflow, dan 4-State UI (`loading`, `empty`, `error`, `populated`).
- Untuk Tier 2, bangun fitur per **Vertical Slice** tuntas (Migration → Action & Policy → Route/Validation → UI 4-Device → Cross-Role Feature Test).
- *Detail:* [responsive-4device-ui.md](./references/responsive-4device-ui.md).

### Fase 5 — Verifikasi Otomatis & Audit 4-Viewport (`Peran QA / Testing`)
- Pastikan formatter, static analysis/typecheck, production build, dan test suite (`tdd` / `test-value`) lulus seluruhnya.
- Jalankan [audit-4viewports.mjs](./scripts/audit-4viewports.mjs) pada 4 viewport (`390×844`, `768×1024`, `1440×900`, `1920×1080`) hingga `scrollWidth - innerWidth === 0`, nol console/page error, dan nol `5xx`. Jika desain berasal dari FigCraft, boleh cocokkan visual dengan `compare_design`.
- *Detail:* [verification-and-deploy.md](./references/verification-and-deploy.md).

### Fase 6 — Rilis & Operasional (`Peran Deploy`)
- **Localhost-First UI Gate:** Jika perubahan hanya menyentuh UI/UX/copy yang bisa dicek langsung di `localhost`, **tahan `git commit`/`git push`/redeploy** sampai pengguna menyetujui hasil lokal (lihat Aturan #7 di `deploy-ops`).
- **Review Gate #2:** Jalankan SOP di skill `deploy-ops` untuk menyiapkan jalur **Gratisan** (Vercel/Cloudflare + Neon) atau **VPS Production** (Docker + Coolify/Dokploy + SSL + backup Postgres + rollback).
