# Linux CLI Automation, Background Workers & AI Service Patterns

---

## 1. Desain CLI Otomasi Linux yang Tangguh

- Gunakan `typer` atau `click` dengan struktur subcommand jelas (`app sync`, `app audit`, `app export`).
- **Dual Output Mode:** Sediakan flag `--json` (output JSON bersih ke `stdout`, log/progress ke `stderr`) agar CLI bisa dipakai langsung oleh manusia maupun AI agent/skrip lain lewat pipe.
- **Idempotency & `--dry-run`:** Setiap operasi tulis/ubah/hapus file atau sinkronisasi data wajib aman dijalankan ulang (*idempotent*) dan mendukung `--dry-run`.
- **Exit Code Standar:** `0` sukses, `1` error runtime, `2` argumen/validasi salah.
- **Eksekusi Subprocess Aman:** Selalu gunakan list argumen `subprocess.run(["cmd", arg1], check=True)` — hindari `shell=True` pada input dinamis untuk mencegah command injection.

---

## 2. Background Jobs & Scheduled Automation

- Pisahkan pekerjaan berdurasi lama (ekspor laporan massal, sinkronisasi API, proses raster, kirim email) ke antrean worker (`ARQ` / `Celery` + Redis) atau `systemd` timer dengan *lockfile* agar job sebelumnya tidak bertabrakan jika masih berjalan.
- Terapkan **retry dengan exponential backoff + jitter** hanya untuk error sementara (*transient* `429`/`503`/timeout), bukan error validasi `400`.

---

## 3. Pola Layanan AI / LLM / RAG Siap Produksi

1. **Structured Output Tervalidasi:** Paksa respons model mengikuti skema `Pydantic v2` ketat dan validasi ulang sebelum menyentuh database atau UI.
2. **Batas Waktu & Biaya:** Wajib pasang `timeout`, `max_tokens`, dan rate-limit per user/tenant agar satu request gagal tidak menghabiskan kuota API.
3. **Pemisahan Data vs Instruksi:** Perlakukan dokumen hasil retrieval (RAG) dan input pengguna sebagai **data tidak tepercaya** — jangan pernah mengizinkan teks dari dokumen luar mengeksekusi aksi sensitif/tool tanpa validasi izin eksplisit (`app-security`).
4. **Evaluasi Deterministik:** Simpan minimal 10–20 *golden test cases* lokal untuk menguji akurasi ekstraksi/retrieval setiap kali prompt atau model diubah.
