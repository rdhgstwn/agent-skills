# OWASP Web, API & Mobile Security Guardrails

---

## 1. Injeksi, XSS, CSRF & Mass Assignment

- **Anti SQL/Command Injection:** Selalu gunakan *parameterized queries* (Drizzle, Eloquent bindings, SQLAlchemy bound params). Dilarang interpolasi string (`f"SELECT ... {user_input}"`) atau `shell=True` pada `subprocess`.
- **Anti XSS & CSP:** Jangan menyuntikkan HTML mentah (`dangerouslySetInnerHTML`, `v-html`, `{!! $x !!}`) tanpa sanitasi ketat (DOMPurify/HTMLPurifier). Pasang header **Content-Security-Policy (CSP)** ketat (tanpa `unsafe-eval`, batasi `script-src`, `img-src`, `frame-ancestors 'none'`).
- **Anti CSRF:** Aktifkan proteksi CSRF bawaan untuk seluruh request mutasi berbasis cookie (`POST/PUT/PATCH/DELETE`), plus cookie `SameSite=Lax`.
- **Anti Mass Assignment:** Selalu mapping field secara eksplisit (skema `Zod.strict()`, `Pydantic` DTO, atau Laravel `$fillable` + `$request->validated()`). Dilarang mem-pass `req.body` atau `$request->all()` langsung ke `INSERT/UPDATE`.

---

## 2. Anti SSRF & Keamanan File Upload

- **Anti SSRF (Server-Side Request Forgery):** Jika backend mengambil URL dari input user (webhook, import file, proxy peta/tile):
  1. Izinkan hanya skema `https://` (dan domain *allowlist* bila memungkinkan).
  2. Resolve DNS terlebih dahulu dan **blokir seluruh IP privat/internal/metadata** (`127.0.0.0/8`, `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `169.254.169.254`, `::1`, `fc00::/7`) sebelum melakukan request, dan matikan auto-follow redirect ke IP terlarang.
- **Keamanan File Upload:**
  - Validasi **MIME magic bytes** nyata (bukan cuma ekstensi nama file), terapkan batas ukuran ketat, ganti nama file menjadi UUID acak, simpan di luar direktori publik executable (S3/Object Storage atau folder private yang dilayani lewat controller ber-otorisasi), dan blokir SVG mentah dari upload user tak tepercaya (SVG bisa mengandung `<script>`!).

---

## 3. Security Headers & Mobile MASVS Ringkas

- **Header HTTP Wajib (Next.js / Laravel / Nginx):**
  - `Strict-Transport-Security: max-age=31536000; includeSubDomains`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=(self)` (sesuaikan kebutuhan WebGIS)
  - **CORS Eksplisit:** Dilarang memakai `Access-Control-Allow-Origin: *` bersamaan dengan `Access-Control-Allow-Credentials: true`.
- **Mobile (Flutter / OWASP MASVS):** Nol API key rahasia di binary klien (lewatkan panggilan API berbayar melalui backend proxy), enforce HTTPS TLS 1.2+, matikan cleartext traffic di AndroidManifest, dan aktifkan obfuscation saat rilis produksi (`--obfuscate --split-debug-info`).
