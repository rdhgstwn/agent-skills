---
name: mobile-app-blueprint
description: >-
  Architectural blueprint and 7-stage playbook ("Design First, Ship Native") for planning,
  building, refactoring, or migrating cross-platform mobile applications (Android & iOS) —
  with a primary Flutter (Dart) adapter (Riverpod default + BLoC/Cubit option) and Laravel
  Sanctum API integration. Enforces Mini-PRD and domain contracts, feature-first clean
  architecture, anti-slop code/UI guardrails, adaptive Light/Dark UI with 4 states, OWASP
  MASVS mobile security, offline-first sync, Open VSX-compatible .vscode DX, and multi-condition
  verification. Use when designing, scaffolding, auditing, or migrating an Android/iOS mobile app.
---

# Mobile App Blueprint ("Design First, Ship Native")

Playbook arsitektur untuk membangun aplikasi mobile **Android & iOS** yang terstruktur, aman, nyaman di kedua platform, dan bebas siklus tambal-sulam. Inti skill ini **stack-agnostic untuk mobile** dengan adapter konkret utama **Flutter (Dart)** — **Riverpod sebagai default** serta opsi **BLoC/Cubit** — dan integrasi backend **Laravel Sanctum API**.

> **Komposisi dengan Skill Lain (Jangan Duplikat):**
> - **Microcopy & teks UI bebas klise AI:** terapkan standar skill `stop-slop`.
> - **Audit estetika, tipografi, & polish UI mobile:** kombinasikan dengan skill `impeccable`.
> - **Audit keamanan mendalam / pen-test:** kombinasikan dengan skill `security-audit`.
> - **Build, emulator, & inspeksi layar langsung:** gunakan plugin `android-cli` dan `android-device-hub`.

---

## Panduan Referensi Modular (Progressive Disclosure)

Jangan muat semua file sekaligus. Identifikasi fase aktif dan stack proyek terlebih dahulu, lalu baca hanya referensi yang relevan:

| Topik / Tugas | Referensi |
|---|---|
| Template Mini-PRD Mobile, Screen Map, Offline & Permission Matrix, Single Source of Truth | [prd-and-domain-contract.md](./references/prd-and-domain-contract.md) |
| Feature-First Clean Architecture, batas modul, ukuran file/widget, aturan **Anti-Slop** | [architecture-and-anti-slop.md](./references/architecture-and-anti-slop.md) |
| Semantic Theme Tokens (Light/Dark), Material 3 + Cupertino, SafeArea, Thumb Zone, 4-State UI | [adaptive-mobile-ui-ux.md](./references/adaptive-mobile-ui-ux.md) |
| OWASP MASVS: Keystore/Keychain, Zero Secrets, TLS/Auth, Obfuscation, Anti-Cheat LMS/Ujian | [mobile-security-owasp.md](./references/mobile-security-owasp.md) |
| Klasifikasi penyimpanan lokal, Offline-First Kuis/LMS, Drift/SQLite, Sync Queue | [offline-sync-and-storage.md](./references/offline-sync-and-storage.md) |
| Adapter **Flutter 3.x + Dart 3** (Riverpod default & BLoC/Cubit, GoRouter, Dio, `.vscode/`) | [stack-flutter.md](./references/stack-flutter.md) |
| Adapter Backend **Laravel Sanctum API (`/api/v1`)** berdampingan dengan web Inertia | [backend-laravel-sanctum.md](./references/backend-laravel-sanctum.md) |
| DoD Gate, audit multi-kondisi (emulator/device), & CI/CD Linux → Android AAB & iOS IPA | [verification-and-release.md](./references/verification-and-release.md) |
| **Skrip Audit Otomatis:** cek format, lint, test, anti-slop, & hardcoded secrets/colors | [audit_mobile_project.sh](./scripts/audit_mobile_project.sh) |

---

## Langkah 0: Deteksi Mode Kerja & Konteks Proyek

Sebelum menulis atau mengubah kode, konfirmasi 4 hal singkat:

1. **Mode Proyek:**
   - **Mode A — Greenfield (Proyek Baru):** Jalankan **Tahap 1 s.d. Tahap 7** berurutan. Jangan membangun layar fitur sebelum fondasi Tahap 1–3 terkunci.
   - **Mode B — Refactor / Migrasi Legacy** (mis. proyek Android Java/XML lama → Flutter): Audit dulu fitur, aset, dan bug dari proyek lama; arsipkan kode lama (mis. ke branch `legacy-java`) sebelum scaffolding stack baru agar riwayat Git tetap utuh.
2. **Target Platform & Form Factor:** Android + iOS, HP saja atau juga mendukung Tablet/Landscape?
3. **Koneksi Backend:** *Offline-only* (data lokal), atau terhubung REST API (mis. Laravel Sanctum `/api/v1`)?
4. **State Management (Flutter):** **Riverpod (default)**, atau **BLoC/Cubit** jika proyek/tim menginginkan pemisahan event-state formal.

---

## Playbook 7-Tahap ("Design First, Ship Native")

### Tahap 1 — Mini-PRD Mobile, Alur Layar, & Kontrak Domain
- Susun **Mini-PRD** ringkas: tujuan, peran pengguna, batas MVP vs *later*, **Screen Map**, **Offline Matrix**, dan **Permission Matrix** (beserta alasan ramah pengguna untuk lolos review Play Store & App Store).
- Kunci **Single Source of Truth**: model domain, enum bertipe, rumus kalkulasi (mis. skor kuis/nilai LMS), dan kontrak API (`/api/v1`) sebelum menulis widget pertama.
- *Detail & template:* baca [prd-and-domain-contract.md](./references/prd-and-domain-contract.md).

### Tahap 2 — Arsitektur Feature-First, Anti-Slop, & Workspace DX
- Pisahkan kode ke batas jelas: `app/`, `core/`, `features/<domain>/{data,domain,presentation}`, dan `shared/`.
- Tegakkan aturan **Anti-Slop** sejak awal: nol logika bisnis di widget UI, batas ukuran file/widget (`≤ 250–300` baris), nol warna/URL hardcoded menyebar, nol `print()` liar, dan copy UI lugas sesuai `stop-slop`.
- Pasang linting ketat (`analysis_options.yaml`) dan **starter `.vscode/`** (`extensions.json` kompatibel **Open VSX & VS Code Marketplace**, `settings.json`, `launch.json`).
- *Detail:* baca [architecture-and-anti-slop.md](./references/architecture-and-anti-slop.md) dan [stack-flutter.md](./references/stack-flutter.md).

### Tahap 3 — Design System Adaptif (Android + iOS) & 4 Kontrak State
- Bangun **Semantic Theme Tokens** untuk **Light & Dark Mode** sejak hari pertama (0 warna palet mentah di komponen).
- Terapkan ergonomi mobile: `SafeArea`, *Thumb Zone*, target sentuh minimal `48×48 dp` (Android) / `44×44 pt` (iOS), dan ketahanan terhadap rotasi layar + *text scaling* `1.3x–1.5x`.
- Sediakan komponen pembungkus baku untuk **4 state wajib** di setiap layar data: `Loading` (skeleton), `Empty` (+ CTA), `Error` (+ tombol Coba Lagi), dan `Populated` (+ banner `Offline`).
- *Detail:* baca [adaptive-mobile-ui-ux.md](./references/adaptive-mobile-ui-ux.md).

### Tahap 4 — Keamanan Mobile (OWASP MASVS) & Strategi Offline-First
- Simpan token auth/data sensitif eksklusif di **Secure Storage** (Android Keystore / iOS Keychain) — jangan pernah di `SharedPreferences` polos.
- Nol rahasia hardcoded di kode/APK (gunakan `--dart-define-from-file` untuk env non-rahasia, proses sensitif tetap di backend).
- Rancang persistensi lokal (SQLite/Drift) untuk alur kritis seperti draf jawaban kuis agar tidak hilang saat rotasi, crash, atau sinyal terputus.
- *Detail:* baca [mobile-security-owasp.md](./references/mobile-security-owasp.md), [offline-sync-and-storage.md](./references/offline-sync-and-storage.md), dan [backend-laravel-sanctum.md](./references/backend-laravel-sanctum.md).

### Tahap 5 — Eksekusi Fitur secara *Vertical Slice*
Selesaikan satu fitur utuh dari data sampai uji visual sebelum pindah ke fitur berikutnya:
`Domain Model & Pure Logic + Unit Test → Repository (Local/API) → State (Riverpod/BLoC) + Unit Test → Adaptive Screen (Light/Dark + 4 State) → Widget Test → Uji Live di Emulator/Device`.

### Tahap 6 — Verifikasi Otomatis & Audit Multi-Kondisi (*DoD Gate*)
Satu fitur/fase **belum selesai** sebelum lulus seluruh gerbang berikut:
1. `dart format --output=none --set-exit-if-changed .`, `flutter analyze` (0 error/warning), dan `flutter test` hijau 100%.
2. Skrip [audit_mobile_project.sh](./scripts/audit_mobile_project.sh) bersih dari pelanggaran anti-slop & keamanan statis.
3. Inspeksi visual/interaktif di emulator atau perangkat nyata (via `android-cli` / Device Hub) pada kondisi: **HP kecil**, **HP standar**, **rotasi/Tablet**, **Dark Mode**, **Text Scale 1.3x–1.5x**, dan **Mode Pesawat (Offline)**.
- *Detail:* baca [verification-and-release.md](./references/verification-and-release.md).

### Tahap 7 — Release Signing & CI/CD (Linux → Android & iOS)
- Pisahkan *environment/flavor* (`dev`, `staging`, `prod`), terapkan *obfuscation* (`--obfuscate --split-debug-info`), signing `.aab` Android, serta pipeline CI/CD berbasis macOS runner (GitHub Actions / Codemagic) untuk build & signing `.ipa` iOS dari workstation Linux.
- *Detail:* baca [verification-and-release.md](./references/verification-and-release.md).
