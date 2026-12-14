# Strategi Offline-First, Persistensi Lokal, & Sinkronisasi

Baca referensi ini pada **Tahap 4** saat merancang penyimpanan lokal, cache materi, atau draf kuis yang tahan gangguan jaringan.

---

## 1. Memilih Media Penyimpanan yang Tepat

| Jenis Data | Contoh | Penyimpanan yang Tepat |
|---|---|---|
| **Rahasia / Kredensial** | Token Sanctum, refresh token, PIN hash | **Secure Storage** (`flutter_secure_storage`) |
| **Preferensi Ringan** | Tema (`system/light/dark`), bahasa, flag onboarding | **Key-Value Ringan** (`shared_preferences`) |
| **Data Terstruktur & Relasional** | Bank soal, riwayat skor, draf jawaban kuis, cache materi, antrean sync | **SQLite Bertipe** (`drift`) |
| **File Biner Besar** | PDF materi, gambar soal, audio/video offline | **App Documents/Cache Directory** (`path_provider`) + metadata di SQLite |

---

## 2. Pola Offline-First untuk Kuis & LMS

### A. Draf Jawaban Tahan Crash & Rotasi
Saat pengguna mengerjakan kuis:
1. Setiap kali pengguna memilih jawaban, segera simpan pasangan `(attempt_id, question_id, selected_option_id, updated_at)` ke tabel lokal (`quiz_draft_answers`).
2. Jika aplikasi tertutup mendadak, layar diputar, atau baterai habis, saat kuis dibuka kembali pengguna ditawarkan **Lanjutkan Draf** dari soal terakhir tanpa kehilangan progres.
3. Setelah kuis disubmit sukses, pindahkan ke tabel riwayat (`quiz_attempts`) dan bersihkan draf aktif.

### B. Read-Through Cache (Daftar Materi & Kuis)
Saat layar dibuka:
1. Tampilkan segera data dari **cache lokal** jika ada (membuat UI terasa instan).
2. Secara bersamaan, panggil API di latar belakang bila online; simpan pembaruan ke SQLite lalu perbarui UI secara reaktif (via Stream di Drift + Riverpod/BLoC).
3. Catat `synced_at` agar pengguna tahu kapan data terakhir diperbarui saat sedang offline.

### C. Antrean Sinkronisasi (*Outbox / Sync Queue*)
Untuk aksi tulis saat offline (mis. submit jawaban kuis atau presensi offline):
1. Simpan payload ke tabel `pending_sync_jobs` dengan:
   - `id` (UUID dibuat di client sebagai **Idempotency-Key**)
   - `endpoint`, `method`, `payload_json`
   - `retry_count`, `status` (`pending`, `syncing`, `failed_permanent`)
   - `created_at`
2. Dengarkan perubahan konektivitas (`connectivity_plus`) atau trigger saat app kembali *foreground* (`AppLifecycleState.resumed`).
3. Kirim antrean berurutan (FIFO) dengan *exponential backoff* untuk error jaringan/`5xx`. Jika server membalas `4xx` permanen (mis. ujian sudah ditutup), tandai `failed_permanent` dan beri tahu pengguna secara jelas — jangan retry tak terbatas.

---

## 3. Aturan Kebersihan Cache & Migrasi Skema

- **Batasi Ukuran Cache File:** Tetapkan batas ukuran/umur cache (mis. hapus PDF/gambar cache tak terpakai > 30 hari) dan sediakan tombol *"Bersihkan Cache"* di halaman Pengaturan.
- **Migrasi Database Lokal Aman:** Naikkan `schemaVersion` setiap kali mengubah kolom tabel SQLite/Drift dan tulis `MigrationStrategy` eksplisit — jangan hanya menghapus DB user saat update versi aplikasi (kecuali cache murni non-draf).
