# Adapter Backend: Laravel (Modular Monolith) + Sanctum API (`/api/v1`)

Baca referensi ini saat menghubungkan aplikasi mobile Flutter (Android & iOS) ke backend **Laravel** yang juga melayani aplikasi web **Inertia.js** (sesuai pola modular monolith di `fullstack-project-blueprint`).

---

## 1. Prinsip Single Backend, Dual Delivery

Aplikasi mobile **tidak berkomunikasi lewat Inertia** (session/cookie/HTML), melainkan lewat **JSON REST API** yang berbagi **Domain Actions, Models, Policies, dan Calculators** yang sama dengan web:

```text
Laravel Core (Domain Actions, Policies, Calculators, Models, DB)
 ├── routes/web.php  -> Web Controllers (Session Auth + Inertia/Vue)
 └── routes/api.php  -> API v1 Controllers (Sanctum Bearer Token + JSON Resource)
```

**Aturan Emas:**
- **Jangan duplikasi logika bisnis** di API Controller! Baik Web Controller maupun API Controller memanggil `Action` dan `Policy` yang sama dari `app/Modules/<Domain>/`.
- Selalu beri versi prefix pada route API: `Route::prefix('v1')->group(...)` agar perubahan di masa depan tidak mematahkan aplikasi mobile versi lama yang masih terpasang di HP pengguna.

---

## 2. Autentikasi Mobile dengan Laravel Sanctum

1. **Login Endpoint (`POST /api/v1/auth/login`):**
   - Terima `email`, `password`, dan `device_name` (wajib, mis. `"Pixel 8 / Android 15"` atau `"iPhone 15 / iOS 18"`).
   - Verifikasi kredensial (dan alur 2FA jika akun mengaktifkannya).
   - Terbitkan Personal Access Token dengan **expiry jelas** (mis. `now()->addDays(7)` atau refresh flow) dan ability terbatas sesuai peran:
     ```php
     $token = $user->createToken($request->string('device_name'), ['role:' . $user->role->value], now()->addDays(7));
     ```
2. **Logout (`POST /api/v1/auth/logout`):**
   - Revoke hanya token perangkat saat ini: `$request->user()->currentAccessToken()->delete();`.
   - Sediakan juga opsi *"Keluar dari Semua Perangkat"* (`$user->tokens()->delete()`).
3. **Isolasi Multi-Tenant (Jika Aplikasi Multi-Tenant):**
   - `TenantResolver` wajib membaca `tenant_id` dari `$request->user()` hasil autentikasi token Sanctum — **jangan pernah** percaya `tenant_id` dari query param atau JSON body client.

---

## 3. Kontrak JSON & Error Handling Konsisten

Seragamkan struktur respons agar parsing di Flutter (`Dio` + DTO) bersih dan prediktif:

- **Sukses (Single Item):**
  ```json
  {
    "data": { "id": "qz_101", "title": "Dasar Jaringan", "question_count": 20 },
    "meta": { "server_time": "2026-12-07T02:30:00+07:00" }
  }
  ```
- **Sukses (Paginasi):** Gunakan `JsonResource::collection($paginator)` standar Laravel (`data`, `links`, `meta`).
- **Error Validasi (`422 Unprocessable Entity`):** Pertahankan format standar Laravel (`message` + `errors: { field: [...] }`) agar mudah dipetakan ke error teks masing-masing `TextFormField` di Flutter.
- **Error Bisnis/Auth (`401`, `403`, `404`, `409`, `429`):**
  ```json
  {
    "code": "QUIZ_ALREADY_SUBMITTED",
    "message": "Jawaban kuis ini sudah pernah dikirim sebelumnya."
  }
  ```
- **Rate Limiting:** Pasang `throttle` ketat pada endpoint login, 2FA, dan submit ujian.

---

## 4. Kontrak Khusus Submit Kuis / Ujian (Idempotent)

- Sertakan header `Idempotency-Key: <uuid-from-mobile>` pada `POST /api/v1/quizzes/{quiz}/attempts/{attempt}/submit`.
- Jika request yang sama masuk dua kali akibat retry jaringan, server mengembalikan hasil attempt yang sama (`200 OK`) tanpa menggandakan record atau melempar error palsu.
- Hitung skor resmi menggunakan `DomainCalculator` di server, lalu kirim hasil final + kunci pembahasan (hanya bila kebijakan kuis mengizinkan review).

---

## 5. Feature Test API Wajib (Pest)

Setiap endpoint API baru wajib punya test otomatis di Laravel sebelum dianggap selesai:
- `401 Unauthorized` saat tanpa token atau token sudah di-revoke.
- `403 Forbidden` saat peran salah atau mencoba mengakses data pengguna/tenant lain (uji anti-IDOR).
- `422 Unprocessable Entity` saat payload tidak valid.
- `200 OK` / `201 Created` sesuai kontrak struktur JSON (`assertJsonStructure`).
