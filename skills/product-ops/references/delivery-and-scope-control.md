# Project Management, Delivery Milestones & Scope Creep Control

---

## 1. Struktur Rencana Pengiriman (*Vertical-Slice Milestones*)

Jangan membagi proyek secara horizontal (*"bulan 1 backend saja, bulan 2 frontend saja"*) karena risiko integrasi menumpuk di akhir. Pecah menjadi **milestone *vertical slice*** yang setiap tahapnya bisa didemokan:

1. **Milestone 0 — Alignment & Contract:** SOW/Mini-PRD disepakati, sitemap/IA & skema data inti terkunci.
2. **Milestone 1 — Core Skeleton + Alur Utama #1:** Auth/navigasi + 1 fitur paling krusial jalan end-to-end hingga database dan bisa dicoba di staging.
3. **Milestone 2 — Fitur Inti & Integrasi:** Seluruh modul *Must-Have*, validasi edge-case, ekspor/impor, dan peran pengguna.
4. **Milestone 3 — Polish, QA, UAT & Go-Live:** Audit performa/aksesibilitas/keamanan, UAT klien, migrasi data/301 redirect, dan rilis produksi.

---

## 2. Pengendalian *Scope Creep* (*Change Request Discipline*)

*Scope creep* adalah penyebab utama keterlambatan dan rusaknya kualitas kode. Aturan baku:

- **Baseline Tertulis:** Setiap gerbang (wireframe, desain final, daftar fitur v1.0) dikonfirmasi tertulis sebelum masuk tahap berikutnya.
- **Alur *Change Request* (CR):** Bila klien atau stakeholder meminta halaman tambahan, alur baru, atau integrasi eksternal di luar baseline:
  1. Catat permintaan sebagai item CR terpisah (jangan diselipkan diam-diam ke sprint berjalan).
  2. Nyatakan opsi secara objektif: **(a)** masukkan ke rilis `v1.1` pasca-launch, **(b)** tukar dengan item lain berbobot sama, atau **(c)** tambah durasi/biaya sesuai estimasi.
  3. Eksekusi hanya setelah keputusan tercatat.

---

## 3. Ritual Handoff & Risk Register

- **Design-to-Dev Handoff:** Sebelum coding UI dimulai, pastikan tersedia daftar token warna/tipografi/radius, perilaku 4 viewport, dan seluruh 7 state komponen (`default`, `hover`, `focus-visible`, `active`, `disabled`, `loading`, `error`).
- **Risk Register Ringkas:** Pantau 3–5 risiko terbesar sejak awal (mis. keterlambatan konten/aset dari klien, batas kuota API eksternal, kualitas data migrasi lama, keterbatasan server produksi) lengkap dengan rencana mitigasinya.
- **Pelacakan Terpusat:** Semua bug, feedback revisi, dan keputusan arsitektur dicatat di Issue/PR GitHub atau board proyek — bukan tercecer di pesan chat.
