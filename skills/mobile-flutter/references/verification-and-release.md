# Verifikasi Multi-Kondisi (*DoD Gate*) & Release Linux → Android / iOS

Baca referensi ini pada **Tahap 6** (sebelum menyatakan fitur/fase selesai) dan **Tahap 7** (persiapan rilis Play Store & App Store).

---

## 1. Definition of Done (DoD) — Gerbang Kualitas

Jangan nyatakan fitur selesai sebelum lulus **semua** gerbang berikut:

### A. Gerbang Otomatis (CLI)
```bash
dart format --output=none --set-exit-if-changed .
flutter analyze
flutter test
<path-to-skill>/scripts/audit_mobile_project.sh .
```
Semua harus lulus dengan exit code `0` (nol warning, nol gagal test, nol temuan anti-slop/keamanan statis).

### B. Audit Live Multi-Kondisi (Emulator / Perangkat Nyata)
Jalankan aplikasi via `flutter run` atau plugin `android-cli` (`android run`, `android screen`, `android layout`) dan periksa langsung:

| # | Kondisi Uji | Yang Wajib Diperiksa |
|---|---|---|
| 1 | **HP Kecil (`360×640`)** | Nol *RenderFlex overflow* (garis kuning-hitam), tombol & teks tidak terpotong |
| 2 | **HP Standar (`390×844`)** | `SafeArea` rapi (tidak nabrak status bar / gesture bar), *Thumb Zone* nyaman |
| 3 | **Rotasi Landscape / Tablet (`768×1024`)** | Layout adaptif (tidak melar aneh), **state form/jawaban kuis tidak hilang** saat diputar |
| 4 | **Dark Mode & Light Mode** | Kontras teks terbaca jelas di semua kartu, input, dialog, dan ikon status bar |
| 5 | **Text Scale 1.3x–1.5x** | Ubah ukuran font di pengaturan sistem/DevTools — kartu & tombol membesar natural tanpa overflow |
| 6 | **Mode Pesawat (Offline)** | Fitur offline tetap jalan, data cache tampil, aksi butuh internet menampilkan pesan ramah + tombol Retry (bukan crash) |

---

## 2. Release Android (Dari Workstation Linux)

1. **Application ID & Versioning:**
   - Ubah `applicationId` default (`com.example.*` **dilarang** untuk rilis!) ke reverse-domain milik Anda (mis. `com.company.myapp`).
   - Naikkan `version: X.Y.Z+BUILD` di `pubspec.yaml` pada setiap rilis (`+BUILD` wajib selalu naik di Play Store & App Store).
2. **Keystore Signing Aman:**
   - Buat upload keystore dengan `keytool`, simpan **di luar repo Git**, dan baca lewat `android/key.properties` yang masuk `.gitignore` (atau GitHub Secrets di CI).
3. **Build Produksi (App Bundle + Obfuscation):**
   ```bash
   flutter build appbundle --release \
     --obfuscate \
     --split-debug-info=build/symbols/android \
     --dart-define-from-file=config/prod.json
   ```
   Simpan folder `build/symbols/` sebagai artefak rilis untuk membaca stack trace crash produksi.

---

## 3. Release iOS dari Workstation Linux (CI/CD macOS Runner)

Karena Apple mewajibkan **macOS + Xcode** untuk compile & code signing `.ipa`, alur kerja standar dari Linux adalah:
1. **Development harian di Linux:** Bangun & uji 95% fitur di emulator/HP Android (serta cek perilaku adaptif Cupertino dengan `debugDefaultTargetPlatformOverride = TargetPlatform.iOS` pada widget test/debug).
2. **Build & Test iOS Otomatis di Cloud CI/CD:** Gunakan **GitHub Actions (`runs-on: macos-15`)** atau **Codemagic**:
   - Jalankan `flutter analyze` & `flutter test`.
   - Build iOS tanpa signing pada setiap PR (`flutter build ios --release --no-codesign`) untuk mendeteksi error CocoaPods/Xcode sejak dini.
   - Pada tag rilis (`v*`), import certificate `.p12` & provisioning profile dari Secrets → `flutter build ipa --release --obfuscate --split-debug-info=build/symbols/ios` → unggah otomatis ke **TestFlight** (via Fastlane atau App Store Connect API Key).

---

## 4. Checklist Pra-Submit Play Store & App Store

- [ ] Bukan `com.example.*`; ikon aplikasi (Android Adaptive Icon + iOS AppIcon) & splash screen native terpasang bersih.
- [ ] `Info.plist` (iOS) berisi kalimat alasan izin yang jujur (`NSCameraUsageDescription`, dll.) dan **Privacy Manifest (`PrivacyInfo.xcprivacy`)** tersedia bila menggunakan API terkait.
- [ ] `AndroidManifest.xml` hanya meminta izin yang benar-benar dipakai; `usesCleartextTraffic` tidak aktif di release.
- [ ] Akun demo/reviewer disiapkan di catatan review jika aplikasi mewajibkan login (wajib untuk lolos review App Store!).
- [ ] Kebijakan Privasi (*Privacy Policy URL*) aktif & tautan hapus akun tersedia di dalam aplikasi jika aplikasi memiliki fitur registrasi akun (syarat wajib Apple & Google).
