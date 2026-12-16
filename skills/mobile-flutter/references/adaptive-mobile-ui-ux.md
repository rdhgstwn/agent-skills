# Adaptive Mobile UI/UX (Android + iOS) & Kontrak 4 State

Baca referensi ini pada **Tahap 3** saat membangun fondasi tema, navigasi, dan komponen UI.

---

## 1. Semantic Theme Tokens (Light & Dark Mode Sejak Hari Pertama)

Setiap aplikasi wajib mendukung **Light Mode**, **Dark Mode**, dan **Ikuti Sistem** (`ThemeMode.system`) tanpa teks hilang atau kontras rusak.

- **Aturan Nol Hardcoded Color:** Widget UI hanya boleh membaca `Theme.of(context).colorScheme.*` dan `Theme.of(context).extension<AppSemanticColors>()!`.
- **Token Semantik Minimal:**
  - `surface`, `surfaceContainerLowest`, `surfaceContainerLow`, `surfaceContainer` (hirarki latar & kartu)
  - `onSurface`, `onSurfaceVariant` (teks utama & teks sekunder)
  - `primary`, `onPrimary`, `primaryContainer`, `onPrimaryContainer`
  - `outline`, `outlineVariant` (garis pemisah halus)
  - Custom `ThemeExtension`: `success`, `onSuccess`, `warning`, `onWarning`, `danger`, `onDanger`, `info` (penting untuk status jawaban benar/salah, tenggat tugas, dan indikator offline).
- **Kontras Wajib:** Minimal **4.5:1** untuk teks normal dan **3:1** untuk teks besar / komponen interaktif (WCAG AA) pada **kedua mode** (terang & gelap).

---

## 2. Ergonomi Mobile & Adaptasi Android vs iOS

1. **SafeArea & System Bars:**
   - Bungkus konten layar dengan `SafeArea` (atau padding `MediaQuery.viewPadding`) agar tidak tertimpa *status bar*, *notch / Dynamic Island*, atau *home gesture bar*.
   - Selaraskan warna dan kecerahan ikon *status bar* serta *navigation bar* dengan tema aktif (`SystemUiOverlayStyle`).
2. **Touch Target & Thumb Zone:**
   - Ukuran area sentuh minimal **`48×48 dp`** (Android) / **`44×44 pt`** (iOS) untuk semua tombol, radio, checkbox, dan ikon aksi.
   - Letakkan aksi utama yang sering dipakai (navigasi tab, tombol "Lanjut"/"Kirim Jawaban") di area bawah layar (*Thumb Zone*), bukan di pojok kiri atas.
3. **Respek Kebiasaan Platform:**
   - Gunakan komponen adaptif di tempat yang terasa natural bagi pengguna (`Switch.adaptive`, `CircularProgressIndicator.adaptive`, dialog konfirmasi adaptif, physics scroll sesuai platform).
   - **Android:** Tangani tombol/gestur Back secara sadar (`PopScope`) — misalnya tampilkan konfirmasi *"Keluar dari kuis? Progres Anda tersimpan sebagai draf"* saat pengguna menekan Back di tengah kuis.
   - **iOS:** Pastikan gestur *swipe-back* dari tepi kiri berfungsi mulus pada stack navigation dan tidak bentrok dengan scroll horizontal.

---

## 3. Responsif Lintas Ukuran Layar & Aksesibilitas

Jangan hanya menguji di satu ukuran emulator! Rancang layout agar tahan di 4 kondisi:

| Breakpoint / Kondisi | Lebar Logis | Pola Layout yang Dianjurkan |
|---|---|---|
| **HP Kecil** | `360 dp` | 1 kolom, padding horizontal `16 dp`, teks tombol tidak terpotong (`Flexible`/`Expanded`) |
| **HP Standar** | `390–430 dp` | 1 kolom + Bottom Navigation Bar (maks. 4–5 tab) |
| **Tablet / Landscape** | `≥ 600 dp` | Ganti Bottom Nav ke `NavigationRail` + batasi lebar konten baca/kuis (`ConstrainedBox(maxWidth: 680)`) agar baris teks nyaman dibaca, atau gunakan *master-detail* 2 kolom |
| **Text Scale 1.3x–1.5x** | Semua | **Jangan** gunakan tinggi tetap (`height: 48`) pada kartu/tombol yang berisi teks — gunakan `minHeight` + `padding` + `ScrollView` agar tidak memicu *RenderFlex overflow* |

- **Keyboard Avoidance:** Setiap layar berisi input (`TextField`) wajib dapat di-scroll (`SingleChildScrollView` + `resizeToAvoidBottomInset: true`) dan mendukung *tap outside to unfocus* serta aksi *Next/Done* pada keyboard.
- **State Preservation:** State form/jawaban kuis tidak boleh disimpan hanya di variabel lokal sementara yang terhapus saat rotasi — simpan di State Management + draf lokal.

---

## 4. Kontrak 4 State UI Wajib (+ Indikator Offline)

Setiap layar yang memuat data (lokal maupun API) wajib memakai pembungkus standar (`AsyncValue.when` di Riverpod atau `BlocBuilder` pada sealed state di BLoC) untuk menangani 5 kondisi:

1. **`Loading`:** Tampilkan *skeleton placeholder* menyerupai bentuk konten (bukan sekadar spinner polos di tengah layar kosong), cegah *double-tap* tombol submit dengan indikator loading di dalam tombol.
2. **`Empty`:** Ikon vektor tenang + 1 kalimat jelas kenapa kosong + 1 tombol aksi utama (*CTA*), mis. *"Belum ada riwayat kuis. Mulai kuis pertama untuk melihat perkembangan skor Anda."*
3. **`Error`:** Pesan ramah non-teknis (jangan tampilkan raw stack trace / HTTP 500 mentah ke user) + tombol **Coba Lagi**.
4. **`Populated`:** Data utama tampil rapi dengan pemisahan visual yang jelas dan *pull-to-refresh* bila datanya dinamis.
5. **`Offline Banner` (Non-Blocking):** Bila koneksi terputus pada app yang memakai API, tampilkan banner tipis di atas konten tanpa memblokir fitur offline yang tetap bisa dipakai.

---

## 5. Pola App Design Modern (Onboarding, Bottom Sheet, Izin & Gestur)

1. **Onboarding Ringkas & Bisa Dilewati:** Jangan paksa pengguna melewati 4–5 slide pengantar statis saat pertama buka. Bawa langsung ke nilai inti aplikasi (*Time-to-Value*), sediakan tombol **Lewati**, atau ganti dengan *contextual tooltip* saat fitur pertama kali dipakai.
2. **Bottom Sheet vs Dialog Modal:**
   - Gunakan **Modal Bottom Sheet** (bisa di-swipe turun) untuk filter, menu opsi cepat, pemilihan kategori, dan aksi kontekstual yang nyaman dijangkau ibu jari.
   - Gunakan **Dialog Modal Tengah** hanya untuk keputusan singkat berisiko tinggi (konfirmasi hapus permanen, keluar dari sesi aktif, atau error kritis).
3. **Just-in-Time Permissions (Anti-Reject):** Dilarang meminta izin lokasi, kamera, atau notifikasi sekaligus di *cold launch*. Minta izin tepat saat pengguna menekan fitur terkait (*"Aktifkan lokasi saat membuka peta terdekat"*) dengan 1 kalimat alasan manfaatnya.
4. **Gestur & Haptic Feedback Terukur:** Dukung gestur natural (*pull-to-refresh*, *swipe-to-dismiss*, *edge swipe back*) dengan petunjuk visual halus agar mudah ditemukan, dan gunakan `HapticFeedback.selectionClick()` / `lightImpact()` seperlunya untuk aksi penting (bukan setiap ketukan).
