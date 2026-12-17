---
name: app-security
description: >-
  Proactive secure-by-design engineering playbook for Web (Next.js/Laravel/Astro), Python FastAPI,
  Mobile (Flutter), and Linux/Docker infrastructure. Covers Auth/Session/RBAC, multi-tenant IDOR
  prevention, OWASP Web/API/Mobile guardrails, CSP/CORS/CSRF, secrets hygiene, Indonesia UU PDP &
  SPBE personal data compliance, and VPS/container hardening.
---

# App Security — OWASP, Auth, UU PDP & Hardening

Playbook **keamanan proaktif sejak hari pertama penulisan kode** agar aplikasi web, API, mobile, maupun server produksi tahan terhadap kerentanan umum dan patuh terhadap regulasi perlindungan data pribadi Indonesia.

> **Batas Peran dengan Skill Lain (Nol Duplikasi):**
> - **Audit kerentanan mendalam / pen-test pasca-kode:** gunakan skill global `security-audit`.
> - **Isolasi database RLS & role SQL minimal:** rujuk `db-core`.
> - **Pengemasan rilis, SSL, & rollback deploy:** rujuk `deploy-ops`.
> - **Skill ini (`app-security`)** fokus pada **implementasi kontrol keamanan langsung di kode aplikasi, kontrak API, kepatuhan data (UU PDP/SPBE), dan hardening server/Docker**.

---

## Panduan Referensi Modular (Progressive Disclosure)

Baca **hanya** referensi yang relevan dengan fase pengerjaan:

| Skenario / Topik | Referensi |
| :--- | :--- |
| **Auth, Session, RBAC & Multi-Tenant:** `Argon2id`/`bcrypt`, cookie `HttpOnly`, anti-IDOR/BOLA, rate-limiting login, & rotasi token | [auth-rbac-and-tenant-isolation.md](./references/auth-rbac-and-tenant-isolation.md) |
| **OWASP Web, API & Mobile Guardrails:** SQLi, XSS/CSP, CSRF, SSRF, sanitasi file upload, mass-assignment, security headers, & MASVS mobile | [owasp-web-api-mobile-guards.md](./references/owasp-web-api-mobile-guards.md) |
| **Secrets, Kepatuhan UU PDP / SPBE & Infra Hardening:** hygiene `.env`, minimisasi/enkripsi PII (NIK), audit log, serta hardening Docker/Nginx/VPS Linux | [secrets-uupdp-and-infra-hardening.md](./references/secrets-uupdp-and-infra-hardening.md) |
| **Differential PR Review, Supply-Chain Risk & Sharp Edges:** audit cepat `git diff` pra-rilis, anti-race-condition/TOCTOU, *lifecycle script* npm/PyPI, & inventaris auth endpoint | [differential-review-and-supply-chain.md](./references/differential-review-and-supply-chain.md) |

### Skrip Otomatis Bawaan (`scripts/`)
- **Pemindai Postur Keamanan, Supply-Chain, Sharp Edges & Inventaris Auth API:**
  `bash scripts/audit_security_posture.sh .`

---

## Lima Prinsip Keamanan Wajib (Nol Kompromi)

1. **Otorisasi di Server, Bukan Sekadar Menyembunyikan Tombol UI:** Setiap endpoint/Server Action wajib memverifikasi **autentikasi + peran + kepemilikan resource (`owner_id`/`tenant_id`)**.
2. **Validasi Input Ketat di Batas Sistem:** Validasi semua body, query, path param, dan file upload dengan skema eksplisit (`Zod`, `FormRequest`, `Pydantic v2`) — tolak field tidak dikenal (*allowlist*, bukan *denylist*).
3. **Nol Rahasia di Git & Log:** Dilarang keras menaruh password, API key, JWT secret, atau data PII/NIK di source code, komentar, commit history, error stack trace publik, maupun log plaintext.
4. **Least Privilege:** Container Docker berjalan sebagai user non-root, akun DB aplikasi bukan superuser, token API hanya punya scope minimum yang dibutuhkan.
5. **Default Aman di Produksi:** `DEBUG=false`, HTTPS penuh (`HSTS`), header keamanan aktif, error publik generik tanpa stack trace internal.
