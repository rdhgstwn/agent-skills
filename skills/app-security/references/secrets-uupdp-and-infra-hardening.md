# Secrets Hygiene, Kepatuhan UU PDP / SPBE & Hardening Infrastruktur

---

## 1. Manajemen Rahasia (*Secrets Hygiene*)

1. **Nol Secret di Git:** Simpan semua kredensial di `.env` (masuk `.gitignore`) atau secret manager platform; sediakan hanya `.env.example` berisi placeholder kosong.
2. **Fail-Fast saat Startup:** Aplikasi wajib gagal boot secara eksplisit jika secret wajib (`APP_KEY`, `AUTH_SECRET`, `DATABASE_URL`) kosong atau masih memakai nilai default lemah.
3. **Rotasi & Audit:** Jika sebuah token tidak sengaja tersentuh log/commit, segera **revoke & rotasi** di provider — menghapus file lewat commit baru tidak menghapus riwayat git lama.

---

## 2. Kepatuhan Data Pribadi (UU No. 27/2022 UU PDP & SPBE Indonesia)

Sangat penting untuk aplikasi instansi pemerintah, pendidikan/LMS, maupun layanan publik Indonesia:

- **Minimisasi Data:** Kumpulkan hanya data pribadi yang benar-benar diperlukan tujuan layanan (jangan meminta NIK/Nomor KK/Ijazah jika fitur tidak wajib memakainya).
- **Klasifikasi & Enkripsi:** Pisahkan data umum vs **data pribadi spesifik** (kesehatan, biometrik, keuangan pribadi, dokumen kependudukan). Wajib TLS 1.3 saat transit dan enkripsi level disk/kolom untuk data sangat sensitif.
- **Nol PII di Log & Repo:** Masking otomatis NIK, nomor HP, email, password, dan Authorization header sebelum menulis log aplikasi/error tracking.
- **Audit Trail Tidak Bisa Diubah:** Catat `who`, `what`, `when`, `ip`, dan `target_id` untuk setiap akses, perubahan, atau ekspor data sensitif.
- **Hak Subjek Data:** Rancang mekanisme koreksi data, pembatasan akses, masa retensi, dan penghapusan/anonimisasi data yang bersih.

---

## 3. Hardening Linux VPS, Docker & Reverse Proxy (Nginx/Caddy)

- **Container Docker Aman:** Gunakan multi-stage build dengan image minimal (`alpine`/`distroless`/`slim`), jalankan proses sebagai **`USER nonroot`**, jangan mount `/var/run/docker.sock` ke container web, dan batasi `memory`/`cpus` di `docker-compose.yml`.
- **Hardening Server Linux:**
  - Firewall (`ufw`/`nftables`) default deny incoming — buka hanya port `80/443` (atau nol port terbuka jika memakai **Cloudflare Tunnel**) + SSH terbatas.
  - SSH wajib `PasswordAuthentication no` & `PermitRootLogin no` (hanya kunci SSH Ed25519) + `fail2ban`.
  - Database PostgreSQL/Redis wajib bind ke `127.0.0.1` atau private Docker network — **jangan pernah ekspos port `5432`/`6379` ke internet publik**.
- **Reverse Proxy:** Matikan `server_tokens off`, batasi `client_max_body_size`, pasang rate limit zona per IP, dan perbarui patch keamanan OS + dependensi (`npm audit`, `composer audit`, `pip-audit`) secara berkala.
