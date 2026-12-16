# Auth, Session Management, RBAC & Multi-Tenant Isolation

---

## 1. Password, Session & Token Hygiene

- **Hashing Password:** Wajib gunakan **`Argon2id`** (default modern) atau `bcrypt` (cost `≥ 12`). Dilarang menggunakan MD5, SHA-1, atau SHA-256 mentah untuk password.
- **Session Web (Next.js / Laravel):**
  - Simpan session ID acak berkekuatan tinggi (≥ 128-bit) dalam cookie bertanda `HttpOnly; Secure; SameSite=Lax; Path=/`.
  - **Dilarang menyimpan JWT/session token di `localStorage`** pada aplikasi web karena langsung rentan dicuri jika terjadi XSS.
  - Wajib **regenerasi session ID** setiap kali login, eskalasi hak akses, atau ganti password (cegah *session fixation*).
- **Token API / Mobile (Sanctum / JWT):** Gunakan *access token* berumur pendek (`15–30 menit`) + *refresh token* dengan rotasi dan pencabutan (*revocation list*) saat logout atau terdeteksi dipakai ulang. Di Flutter, simpan token hanya di `flutter_secure_storage` (Android Keystore / iOS Keychain).

---

## 2. Pencegahan IDOR / BOLA & Esakalasi Hak Akses

Kerentanan paling umum pada aplikasi bisnis adalah **Broken Object Level Authorization (BOLA/IDOR)** — pengguna A mengubah ID di URL (`/api/orders/105`) untuk membaca/mengedit data pengguna B.

- **Aturan Query Wajib:** Setiap query baca/ubah/hapus resource privat **harus menyertakan klausa kepemilikan/tenant dari session server**, bukan dari request body klien:
  ```sql
  -- BENAR: selalu ikat ke session user/tenant
  SELECT * FROM documents WHERE id = $1 AND tenant_id = $2;
  ```
- **Tolak `role`/`is_admin`/`tenant_id` dari Body Request:** Ambil identitas & peran murni dari session/token terverifikasi di server.
- **Tulis Negative Authorization Test:** Setiap fitur CRUD wajib punya minimal 1 automated test yang membuktikan user biasa / tenant lain mendapat `403 Forbidden` atau `404 Not Found`.

---

## 3. Perlindungan Brute-Force & Account Recovery

- Terapkan **rate limiting** ketat (per IP + per akun) pada `/login`, `/register`, `/forgot-password`, dan `/verify-otp` (mis. maks `5` percobaan gagal / 15 menit + backoff eksponensial).
- Samakan respons gagal login (*"Email atau kata sandi tidak sesuai"*) untuk mencegah enumerasi akun, dan buat token reset password sekali pakai berumur singkat (`≤ 30 menit`) yang disimpan dalam bentuk hash di database.
