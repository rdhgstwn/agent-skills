# Mini-PRD Mobile, Alur Layar, & Kontrak Domain

Baca referensi ini pada **Tahap 1** sebelum membangun layar atau skema data pertama. Tujuannya mencegah *scope creep*, navigasi buntu, dan penolakan saat review App Store / Play Store.

---

## 1. Template Mini-PRD Mobile (`docs/PRD.md`)

Simpan ringkas (1–2 halaman) di `docs/PRD.md` pada repo proyek:

```markdown
# PRD — <Nama Aplikasi> (v1.0 MVP)

## 1. Masalah & Tujuan
- Masalah utama yang diselesaikan: ...
- Pengguna target & peran (Role): Siswa / Guru / Umum
- Platform: Android (minSdk 24+) & iOS (iOS 15+)

## 2. Batas Scope (MVP vs Later)
- **Wajib di MVP (v1.0):**
  1. ...
  2. ...
- **Ditunda ke v1.1+ (Out of Scope sekarang):**
  - ...

## 3. Screen Map & Alur Navigasi
Splash (cek sesi/config)
  ├── [Belum Login] -> Onboarding/Login -> 2FA (opsional)
  └── [Sudah Login] -> Main Shell (Bottom Navigation / NavigationRail)
        ├── Tab 1: Beranda -> Detail Materi / Mulai Kuis
        ├── Tab 2: Aktivitas / Riwayat -> Detail Hasil & Review Jawaban
        └── Tab 3: Profil -> Pengaturan Tema (Sistem/Terang/Gelap) & Logout

## 4. Offline Matrix
| Fitur | Mode Offline | Perilaku Saat Sinyal Kembali |
|---|---|---|
| Login / Register | Tidak didukung (tampilkan pesan jelas) | - |
| Daftar Kuis / Materi | Read-only dari cache lokal terakhir | Refresh di latar belakang |
| Mengerjakan Kuis | Penuh (draft & timer tersimpan lokal) | Kirim jawaban otomatis (idempotent) |
| Riwayat Skor | Read-only lokal | Sinkronisasi hasil server |

## 5. Permission Matrix (Wajib untuk Play Store & App Store Review)
| Izin | Kapan Diminta (Just-in-Time) | Alasan Ramah Pengguna | Fallback Jika Ditolak |
|---|---|---|---|
| Kamera | Saat pengguna mengetuk "Scan QR Presensi" | "Memindai kode QR presensi kelas." | Input kode manual + tombol buka Pengaturan |
| Notifikasi | Setelah login berhasil (bukan saat pertama buka app) | "Mengingatkan jadwal kuis dan pengumuman kelas." | Notifikasi tetap tampil di kotak masuk in-app |

## 6. Kriteria Keberhasilan (Non-Functional)
- Cold start < 2 detik di perangkat kelas menengah.
- 0 kehilangan jawaban/form saat rotasi layar atau app masuk background.
- Lulus Dark Mode, text scale 1.5x, dan 0 lint warning.
```

> **Aturan Just-in-Time Permissions:** Jangan pernah meminta semua izin perangkat sekaligus di layar pertama (*permission wall*). Minta izin hanya tepat saat pengguna memicu fitur yang membutuhkannya, dan selalu sediakan fallback bila ditolak.

---

## 2. Single Source of Truth (Kontrak Domain & Data)

Pisahkan data dan aturan bisnis dari UI sejak hari pertama:

1. **Typed Models & Enums:**
   - Status proses (`QuizStatus`, `SubmissionStatus`, `SyncState`) wajib didefinisikan sebagai **enum / sealed class bertipe**, bukan string bebas (`"pending"`, `"selesai"`, `"DONE"`).
   - Setiap entitas domain harus *immutable* dan memiliki `id` stabil (bukan bergantung pada teks tampilan untuk pencocokan kunci jawaban!).
2. **Domain Calculator Terpusat:**
   - Semua rumus (perhitungan skor, persentase, predikat nilai, durasi, format tanggal/angka lokal) tinggal di **1 kelas/fungsi pure domain** di `features/<domain>/domain/` atau `core/utils/`.
   - Pure domain logic **dilarang** mengimpor Flutter UI (`package:flutter/material.dart`) agar bisa diuji dengan unit test super cepat (`flutter test`) tanpa render widget.
3. **Kontrak API Versi Eksplisit (Jika Terhubung Backend):**
   - Selalu gunakan prefix versi (`/api/v1/...`).
   - Dokumentasikan request, response sukses, dan bentuk error validasi (`401`, `403`, `422`, `500`) di `docs/API_CONTRACT.md` atau OpenAPI schema sebelum mulai mengintegrasikan layar.
   - Pisahkan **DTO** (*Data Transfer Object* di layer `data/` untuk `fromJson`/`toJson`) dari **Entity** (di layer `domain/`) bila struktur JSON server berbeda dari kebutuhan UI.
