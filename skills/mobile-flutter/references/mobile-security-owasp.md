# Keamanan Mobile (OWASP MASVS Essentials)

Baca referensi ini pada **Tahap 4** sebelum menyimpan token, menghubungkan API, atau membangun fitur ujian/LMS. Untuk audit menyeluruh mendalam, kombinasikan juga dengan skill `security-audit`.

---

## 1. Penyimpanan Data Sensitif (MASVS-STORAGE)

- **WAJIB Secure Storage:** Token autentikasi (Laravel Sanctum Bearer Token, refresh token, sesi user, kunci lokal) **hanya boleh** disimpan di:
  - Android: **EncryptedSharedPreferences / Android Keystore**
  - iOS: **iOS Keychain**
  - Di Flutter: gunakan `flutter_secure_storage`.
- **DILARANG:** Menyimpan token, password, atau PII sensitif di `SharedPreferences` polos, file JSON biasa, atau SQLite tanpa enkripsi.
- **Hapus Tuntas Saat Logout:** Saat pengguna logout atau menerima `401 Unauthorized` permanen, bersihkan **seluruh** token di secure storage, cache memori state (invalidate provider/reset bloc), dan data sensitif user di DB lokal agar tidak bocor ke akun berikutnya di perangkat yang sama.
- **Matikan Backup Otomatis untuk Data Rahasia (Android):** Pastikan `android:allowBackup="false"` atau atur `data_extraction_rules.xml` & `backup_rules.xml` agar token/DB sensitif tidak ikut ter-backup ke cloud secara tidak sengaja.

---

## 2. Zero Hardcoded Secrets & Reverse-Engineering Resistance (MASVS-CODE / RESILIENCE)

Ingat: **file APK/IPA di tangan pengguna dapat dibongkar (*decompile*) dalam hitungan menit.**
- **Jangan pernah** menaruh API secret key, database password, encryption key statis, atau kredensial admin di source code Dart/Kotlin/Swift atau file `.env` yang ikut di-bundle sebagai asset.
- Konfigurasi build non-rahasia (seperti `API_BASE_URL`, `APP_ENV`) disuntikkan saat compile via `--dart-define-from-file=config/prod.json` dan tidak meng-commit file kredensial rahasia ke Git.
- Kunci API layanan pihak ketiga yang berbayar/rahasia wajib dipanggil lewat **backend proxy Anda** (Laravel), bukan langsung dari aplikasi mobile.
- **Release Obfuscation (Flutter):** Selalu aktifkan obfuscation saat build produksi:
  ```bash
  flutter build appbundle --release --obfuscate --split-debug-info=build/symbols/android
  flutter build ipa --release --obfuscate --split-debug-info=build/symbols/ios
  ```

---

## 3. Keamanan Jaringan & Autentikasi (MASVS-NETWORK / AUTH)

- **Wajib HTTPS (TLS 1.2+):** Jangan izinkan `android:usesCleartextTraffic="true"` atau pengecualian `NSAllowsArbitraryLoads` di build produksi (hanya boleh di flavor `dev` lokal bila perlu akses `localhost`).
- **Auth Interceptor Aman:**
  - Sisipkan header `Authorization: Bearer <token>` dan `Accept: application/json` secara otomatis di interceptor.
  - Jangan pernah mencetak header `Authorization` atau payload password di log jaringan (`LogInterceptor` hanya aktif di `kDebugMode` dengan masking header sensitif).
  - Tangani `401 Unauthorized` terpusat: lakukan *single-flight refresh* (jika pakai refresh token) atau arahkan bersih ke layar Login.
- **Deep Link & Input Validation:** Perlakukan semua parameter deep link / hasil scan QR sebagai input tidak tepercaya (*untrusted input*) — validasi format dan batasannya sebelum digunakan untuk navigasi atau request API.

---

## 4. Guardrail Khusus LMS & Ujian Online (Production Readiness)

Untuk aplikasi kuis latihan offline, penilaian lokal wajar. **Namun untuk ujian resmi / nilai akademik di LMS produksi:**
1. **Server-Side Authority:** Kunci jawaban **tidak boleh dikirim** ke HP siswa sebelum ujian ditutup; perhitungan skor resmi wajib terjadi di backend (Laravel).
2. **Timer & Batas Waktu Server:** Timer di mobile hanya tampilan bantu — batas akhir pengiriman jawaban (`deadline_at`) wajib divalidasi oleh jam server.
3. **Idempotency & Anti-Duplicate Submit:** Setiap pengiriman ujian menyertakan `attempt_id` / `idempotency_key` agar klik ganda atau retry saat sinyal buruk tidak memicu duplikasi nilai.
4. **Proteksi Layar Ujian (Opsional Sesuai Kebijakan LMS):**
   - Android: `FLAG_SECURE` pada layar ujian untuk mencegah screenshot & screen recording serta menyembunyikan isi layar di *Recent Apps*.
   - Deteksi perpindahan aplikasi (`AppLifecycleState.paused/inactive`) untuk mencatat atau memperingatkan pengguna bila keluar dari halaman ujian.
