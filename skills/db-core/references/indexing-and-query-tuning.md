# Indexing Strategy & Query Performance Tuning

---

## 1. Memilih Tipe Indeks PostgreSQL yang Tepat

| Tipe Indeks | Kegunaan Utama | Contoh Kasus |
| :--- | :--- | :--- |
| **B-Tree (Default)** | Kesetaraan (`=`), rentang (`<`, `>`, `BETWEEN`), pengurutan (`ORDER BY`), prefix (`LIKE 'abc%'`). | `tenant_id`, `created_at`, `email`, foreign keys. |
| **Composite B-Tree** | Filter multi-kolom. **Aturan urutan:** kolom kesetaraan (`=`) diletakkan **di depan**, kolom rentang/sort (`>`, `ORDER BY`) **di belakang**. | `(tenant_id, status, created_at DESC)` |
| **Partial Index** | Mengindeks hanya sebagian kecil baris aktif — jauh lebih kecil dan cepat. | `CREATE INDEX idx_active_jobs ON jobs(run_at) WHERE status = 'pending';` |
| **GIN** | Pencarian isi `JSONB`, array, dan Full-Text Search (`tsvector`). | `USING GIN (tags)` atau `USING GIN (search_vector)` |
| **GIST** | Geometri spasial **PostGIS** dan tipe rentang (`tstzrange`). | `USING GIST (geom)` |

---

## 2. Anti-Pola Query yang Paling Sering Melambatkan Aplikasi

1. **N+1 Queries:** Dilarang melakukan query di dalam loop item. Gunakan `JOIN`, `IN (...)` terbatasi, `with()` (Eloquent eager loading), atau `selectinload()` (SQLAlchemy).
2. **`SELECT *` di Endpoint List:** Ambil hanya kolom yang dibutuhkan UI; kolom `TEXT` panjang, `JSONB` besar, atau `geometry` berat memboroskan I/O dan RAM.
3. **`OFFSET` Besar pada Tabel Panjang:** `OFFSET 50000` memaksa DB membaca dan membuang 50.000 baris. Gunakan **Keyset / Cursor Pagination** (`WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 20`).
4. **Fungsi Membungkus Kolom Terindeks:** `WHERE LOWER(email) = ...` atau `WHERE DATE(created_at) = '2026-12-16'` menggagalkan indeks B-Tree. Gunakan indeks ekspresi (`(LOWER(email))`) atau rentang eksplisit (`created_at >= '2026-12-16T00:00:00Z' AND created_at < '2026-12-17T00:00:00Z'`).

---

## 3. Membaca `EXPLAIN (ANALYZE, BUFFERS)`

Sebelum menambah indeks atau mengubah query lambat, wajib ukur:

```sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, title, created_at
FROM articles
WHERE tenant_id = 42 AND status = 'published'
ORDER BY created_at DESC
LIMIT 20;
```

- Periksa **Seq Scan** pada tabel `> 10.000` baris, **Rows Removed by Filter** yang tinggi, **External Merge Disk Sort** (tanda `work_mem` kurang atau indeks kurang sesuai urutan `ORDER BY`), serta jumlah `shared hit` vs `shared read` (disk I/O).
