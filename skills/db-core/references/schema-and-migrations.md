# Relational Schema Modeling, Safe Migrations & MySQL Compatibility

---

## 1. Standar Pemodelan Skema PostgreSQL

- **Penamaan Konsisten:** Gunakan `snake_case` huruf kecil jamak untuk tabel (`exam_sessions`, `spatial_layers`) dan tunggal jelas untuk kolom (`created_at`, `tenant_id`).
- **Normalisasi `3NF` sebagai Default:** Simpan satu sumber kebenaran (*Single Source of Truth*). Lakukan denormalisasi hanya jika terbukti perlu dari hasil pengukuran `EXPLAIN ANALYZE`, dan jaga konsistensinya lewat trigger/transaksi atomik.
- **Konvensi Primary Key & Timestamp:**
  - Gunakan `BIGINT GENERATED ALWAYS AS IDENTITY` (cepat, hemat RAM indeks) atau `UUIDv7` (urut waktu, aman terekspos di URL publik, tidak memfragmentasi B-Tree seperti UUIDv4 acak).
  - Selalu gunakan `TIMESTAMPTZ DEFAULT now()` (disimpan UTC, diformat ke WIB/WITA/WIT di lapisan presentasi).
- **Aturan Delete:** Gunakan `ON DELETE RESTRICT` sebagai default untuk data historis/transaksi agar data penting tidak terhapus berantai secara tidak sengaja; pakai `ON DELETE CASCADE` hanya untuk tabel anak murni (mis. `session_answers` milik `exam_sessions`).
- **Uang & Angka Presisi:** Wajib `NUMERIC(14, 2)` atau `BIGINT` (satuan rupiah/sen). Dilarang keras memakai `REAL`/`DOUBLE PRECISION` untuk keuangan, pajak, atau skor berbobot presisi.

---

## 2. Migrasi Aman Zero-Downtime (*Expand & Contract*)

Saat mengubah skema pada aplikasi yang sudah live (Drizzle `drizzle-kit`, Laravel `artisan migrate`, Python `alembic`):

1. **Hindari Operasi Pengunci Panjang:** Menambah kolom `NOT NULL` dengan nilai default non-konstan atau mengubah tipe kolom secara langsung dapat mengunci tabel (`ACCESS EXCLUSIVE LOCK`).
2. **Pola Expand → Backfill → Contract (untuk rename/ubah kolom):**
   - *Expand:* Tambah kolom baru (`NULLABLE`), tulis ke kolom lama & baru secara paralel dari kode.
   - *Backfill:* Isi data lama bertahap per batch (`1.000–5.000` baris per transaksi).
   - *Contract:* Pasang `NOT NULL` dengan `CHECK (...) NOT VALID` lalu `VALIDATE CONSTRAINT`, alihkan baca ke kolom baru, baru hapus kolom lama di rilis berikutnya.
3. **Indeks Produksi:** Selalu pakai `CREATE INDEX CONCURRENTLY` pada tabel besar agar tidak memblokir operasi `INSERT/UPDATE/DELETE`.

---

## 3. Catatan Kompatibilitas Proyek Legacy MySQL 8

Jika menangani proyek klien legacy yang wajib memakai MySQL/MariaDB:
- Wajib charset `utf8mb4` + collation `utf8mb4_0900_ai_ci` dan `sql_mode = 'STRICT_TRANS_TABLES,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO'`.
- Ingat bahwa **DDL di MySQL tidak transaksional** (melakukan *implicit commit*): pecah migrasi besar menjadi perubahan kecil dan selalu siapkan backup sebelum `ALTER TABLE`.
