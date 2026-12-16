---
name: product-ops
description: >-
  Product discovery, startup MVP scoping, project management, scope-creep control, design-to-dev
  handoff, and end-to-end QA/UAT launch matrix for client, startup, and institutional digital
  products. Load at project kickoff, re-scoping, milestone planning, or pre-launch UAT sign-off.
---

# Product Ops — Discovery, MVP Scoping, PM & QA

Playbook manajemen produk dan eksekusi proyek dari ide mentah hingga serah-terima produksi agar proyek klien, startup, maupun sistem instansi **tepat sasaran, bebas *scope creep*, dan lulus uji sebelum live**.

> **Batas Peran dengan Skill Lain (Nol Duplikasi):**
> - **Arsitektur kode & stack teknis:** ikuti `web-stack`, `mobile-flutter`, `python-ops`, `web-3d`, `db-core`, atau `gis-spatial`.
> - **Strategi merek, layout, art direction, & UX detail:** ikuti `web-craft` dan `figcraft`.
> - **Unit test kode & kebersihan modul:** ikuti global `tdd`, `test-value`, dan `verification-before-completion`.
> - **Packaging Docker/Vercel & rollback teknis:** ikuti `deploy-ops`.
> - **Skill ini (`product-ops`)** khusus mengatur **Discovery/PRD, prioritas MVP, kontrol milestone & *scope creep*, ritual handoff, serta matriks QA/UAT & checklist peluncuran**.

---

## Panduan Referensi Modular (Progressive Disclosure)

Baca **hanya** referensi yang sesuai tahap proyek aktif:

| Tahap / Kebutuhan | Referensi |
| :--- | :--- |
| **Startup & Discovery:** validasi masalah, Design Sprint, MVP scoping (*MoSCoW / Impact-Effort*), *build vs buy*, & metrik PMF | [discovery-prd-and-mvp.md](./references/discovery-prd-and-mvp.md) |
| **Project Management:** Discovery Brief / SOW, milestone *vertical slice*, kontrol *scope creep* (*Change Request*), handoff & *risk register* | [delivery-and-scope-control.md](./references/delivery-and-scope-control.md) |
| **QA, UAT & Launch:** matriks uji fungsional/boundary/aksesibilitas/performa, alur UAT klien terpusat, & *pre-flight launch checklist* | [qa-and-uat-matrix.md](./references/qa-and-uat-matrix.md) |

---

## Lima Prinsip Operasional Wajib

1. **Validasi Masalah Sebelum Coding:** Setiap fitur wajib menjawab masalah pengguna yang jelas dan punya indikator keberhasilan terukur — hindari membangun fitur dari asumsi sepihak.
2. **MVP = Fokus & Utuh, Bukan Setengah Matang:** Potong *jumlah fitur*, jangan pernah memotong kualitas inti (keamanan, kejelasan alur, dan bebas bug fatal).
3. **Kunci Gerbang Persetujuan (*Approval Gates*):** Bekukan struktur IA/wireframe sebelum desain visual penuh, dan bekukan kontrak data/API sebelum coding paralel.
4. **Setiap Tambahan Ruang Lingkup = *Change Request* Tercatat:** Catat dampak jadwal/upaya secara transparan sebelum menyetujui fitur tambahan di tengah jalan.
5. **Rilis Berbasis Bukti QA & UAT:** Tidak ada perpindahan ke produksi sebelum matriks QA internal hijau dan feedback UAT klien tercatat tuntas di pelacak tugas terpusat.
