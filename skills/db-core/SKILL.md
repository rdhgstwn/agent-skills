---
name: db-core
description: >-
  Database engineering playbook for PostgreSQL, PostGIS, and legacy MySQL compatibility across
  Next.js (Drizzle), Laravel (Eloquent), and Python (SQLAlchemy/Alembic). Covers relational schema
  modeling, safe zero-downtime migrations, B-Tree/GIN/GIST indexing, EXPLAIN ANALYZE query tuning,
  multi-tenant isolation/RLS, connection pooling, and verified pg_dump/PITR backups.
---

# DB Core — PostgreSQL, PostGIS, Migrations & Tuning

Playbook rekayasa basis data agar skema bersih sejak awal, query tetap cepat saat data tumbuh jutaan baris, migrasi aman tanpa downtime, dan data spasial PostGIS terindeks presisi.

> **Batas Peran dengan Skill Lain (Nol Duplikasi):**
> - **Implementasi ORM per framework (Drizzle/Eloquent/SQLAlchemy):** ikuti `web-stack` atau `python-ops`.
> - **Otorisasi bisnis, enkripsi PII/UU PDP, & kredensial DB:** patuhi `app-security`.
> - **Persiapan data spasial QGIS & CRS UTM Indonesia:** ikuti `gis-spatial`.
> - **Skill ini (`db-core`)** fokus pada **desain skema relasional & spasial, integritas data, migrasi aman, indexing, tuning query, pooling, dan backup/restore**.

---

## Panduan Referensi Modular (Progressive Disclosure)

Baca **hanya** referensi yang relevan dengan tugas database aktif:

| Skenario / Topik | Referensi |
| :--- | :--- |
| Pemodelan skema relasional (`3NF`), tipe data ketat (`TIMESTAMPTZ`, `NUMERIC`), migrasi *Expand-Contract* (Drizzle/Laravel/Alembic), & catatan MySQL 8 | [schema-and-migrations.md](./references/schema-and-migrations.md) |
| Strategi indeks (`B-Tree` komposit, Partial Index, `GIN`), anti N+1, *keyset pagination*, & analisis `EXPLAIN (ANALYZE, BUFFERS)` | [indexing-and-query-tuning.md](./references/indexing-and-query-tuning.md) |
| **PostGIS** (`GIST`, `ST_DWithin`, `ST_AsMVT`, UTM area), **Multi-Tenant RLS**, connection pooling, & SOP backup/uji restore | [postgis-and-operations.md](./references/postgis-and-operations.md) |

---

## Hukum Dasar Database (Wajib di Semua Proyek)

1. **Integritas di Level Database, Bukan Cuma Aplikasi:** Wajib gunakan `NOT NULL`, `UNIQUE`, `CHECK`, dan `FOREIGN KEY` secara eksplisit di SQL — jangan hanya mengandalkan validasi form/ORM.
2. **Tipe Data Akurat:** Wajib `TIMESTAMPTZ` (UTC) untuk waktu, `NUMERIC(p, s)` atau integer satuan terkecil (sen/rupiah) untuk uang (dilarang `FLOAT`/`DOUBLE`), dan `BIGINT GENERATED ALWAYS AS IDENTITY` atau `UUIDv7` untuk primary key.
3. **Setiap Foreign Key & Filter Tenant Wajib Terindeks:** PostgreSQL tidak otomatis membuat indeks pada kolom `FOREIGN KEY` — buat indeks secara eksplisit untuk menghindari *sequential scan* dan *table lock* saat `DELETE`.
4. **Migrasi Deterministik & Bisa Di-rollback:** Dilarang mengubah skema produksi manual via GUI; semua perubahan wajib lewat file migrasi berversi di git dan diuji pada data mirip produksi.
5. **Backup Tanpa Uji Restore = Tidak Ada Backup:** Jadwalkan `pg_dump -Fc` terenkripsi (atau PITR WAL) dan uji pemulihan berkala di database sementara.
