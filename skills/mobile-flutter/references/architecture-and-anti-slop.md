# Arsitektur Feature-First & Guardrail Anti-Slop

Baca referensi ini pada **Tahap 2** saat menyusun struktur folder, merancang state, atau mereview kualitas kode dan UI mobile.

---

## 1. Struktur Folder Feature-First Clean Architecture

Organisasikan kode berdasarkan **fitur bisnis**, bukan menumpuk ratusan file ke folder `screens/`, `models/`, dan `controllers/` global.

```text
lib/
├── main.dart                         # Entry point tipis (pilih env/flavor -> bootstrap)
├── app/
│   ├── bootstrap.dart                # Init binding, error hooks, storage, ProviderScope/BlocProvider
│   ├── app.dart                      # Root MaterialApp.router / tema Light & Dark
│   └── router/                       # Route table, auth redirect guard, typed route params
├── core/
│   ├── config/                       # EnvConfig (--dart-define), constants non-UI
│   ├── error/                        # Typed Failure / AppException + mapper error ramah pengguna
│   ├── network/                      # HTTP client (Dio), AuthInterceptor, RetryInterceptor
│   ├── storage/                      # SecureStorageService, LocalDatabase (Drift/SQLite), Preferences
│   ├── theme/                        # AppColors (semantic tokens), AppTypography, AppSpacing, AppTheme
│   └── utils/                        # Pure formatters (tanggal, durasi, angka) & validators
├── features/
│   └── <feature_name>/               # Mis. auth, courses, quiz, attendance, profile
│       ├── data/                     # DTO, RemoteDataSource, LocalDataSource, RepositoryImpl
│       ├── domain/                   # Immutable Entities, Enums, Repository interface, Calculator/UseCase
│       └── presentation/             # State/Notifier (Riverpod) atau Bloc/Cubit, Screens, Widgets privat fitur
└── shared/
    └── widgets/                      # Komponen reusable lintas fitur (AppButton, StateView, AppCard, OfflineBanner)
```

### Aturan Arah Ketergantungan (Dependency Rule)
- `presentation/` → boleh bergantung ke `domain/` dan `shared/`. **Dilarang** mengimpor HTTP client (`dio`), SQLite (`drift`), atau DTO JSON langsung di widget.
- `data/` → mengimplementasikan kontrak `domain/` dan boleh memakai `core/network/` serta `core/storage/`.
- `domain/` → **100% pure Dart/bahasa inti** (tanpa impor UI framework, tanpa HTTP client).
- Fitur A **dilarang** mengimpor file internal `data/` atau widget privat Fitur B. Jika butuh lintas fitur, pakai kontrak publik `domain/` atau pindahkan ke `shared/` / `core/`.

---

## 2. Guardrail Anti-Slop Kode Mobile

Pelanggaran berikut dianggap **slop** dan harus dicegah atau dibersihkan sebelum merge:

1. **Dilarang *God Screen* / *God Widget*:**
   - Satu file screen/widget idealnya `≤ 200` baris (batas keras `300` baris). Jika lebih panjang, pecah sub-bagian ke widget semantik tersendiri (`QuizQuestionCard`, `QuizOptionTile`, `QuizProgressBar`).
   - Hindari helper method `_buildSomething()` yang panjang dan memicu rebuild tak perlu — utamakan `StatelessWidget` terpisah dengan constructor `const`.
2. **Dilarang Logika Bisnis di UI:**
   - Hitung skor, validasi aturan bisnis, parsing JSON, atau manipulasi token tidak boleh berada di `onPressed` widget. Panggil method di Notifier/Cubit/UseCase.
3. **Dilarang Pencocokan String Mentah untuk Logika:**
   - Jangan menilai jawaban kuis dengan `text.toLowerCase() == "jawaban"` (sangat rapuh terhadap typo). Selalu cocokkan dengan **`optionId` atau `optionIndex` bertipe**.
4. **Dilarang Hardcoded Values Menyebar:**
   - Warna mentah (`Color(0xFF...)`, `Colors.grey[300]`) hanya boleh hidup di `core/theme/`.
   - Spacing & radius gunakan konstanta `AppSpacing` / `AppRadius` agar ritme layout konsisten.
   - Base URL API & konfigurasi env hanya lewat `core/config/env_config.dart`.
5. **Dilarang *Silent Catch* & Debug Print Liar:**
   - Jangan pernah menulis `catch (e) {}` kosong tanpa logging/handling error ke UI state.
   - Jangan tinggalkan `print(...)` di kode produksi (gunakan logger terstruktur yang nonaktif di release build).
6. **Dilarang Dead Code & Config Nyasar:**
   - Hapus template bawaan yang tidak dipakai, file `.vscode/launch.json` non-relevan, atau aset duplikat sebelum rilis.

---

## 3. Guardrail Anti-Slop UI & Microcopy Mobile

Selaras dengan skill `clean-copy` dan `impeccable`:
- **Tolak Estetika "Template AI Klise":**
  - Hindari latar belakang gradient ungu-biru generik, *glassmorphism* berlebihan yang mengorbankan kontras, atau bayangan tebal bertumpuk di setiap kartu.
  - Gunakan hierarki tipografi yang jelas, ruang napas (*whitespace*) lega, dan satu warna aksen utama yang konsisten dengan identitas produk.
- **Gunakan Ikon Vektor, Bukan Emoji Acak:** Pakai ikon sistem/vektor konsisten (Material Symbols / Lucide / Cupertino) untuk navigasi dan status; hindari mencampur emoji di judul tombol atau label form.
- **Microcopy Lugas & Berorientasi Aksi:**
  - Hindari pesan samar seperti *"Terjadi kesalahan"* atau *"Oops! Something went wrong"*.
  - Tulis spesifik dan membantu: *"Koneksi terputus. Jawaban Anda sudah tersimpan lokal — ketuk Coba Lagi saat sinyal kembali."*
  - Label tombol memakai kata kerja spesifik (*"Kirim Jawaban"*, *"Lanjutkan Kuis"*, *"Simpan Perubahan"*), bukan sekadar *"OK"* atau *"Proses"*.
