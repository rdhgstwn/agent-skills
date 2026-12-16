# PostGIS Spatial Engineering, Multi-Tenant Isolation & Operations

---

## 1. Standar PostGIS untuk WebGIS & Analisis Spasial

- **Tipe Kolom Eksplisit:** Selalu deklarasikan tipe geometri dan SRID secara eksplisit, misal `geom geometry(MultiPolygon, 4326) NOT NULL`, bukan `geometry` generik tanpa SRID.
- **Indeks Spasial `GIST` Wajib:** Setiap kolom geometri/geografi wajib punya indeks `CREATE INDEX idx_tbl_geom ON tbl USING GIST (geom);`.
- **Gunakan Fungsi Ramah Indeks:**
  - Untuk pencarian radius/jarak, pakai **`ST_DWithin(a.geom, b.geom, dist)`** (memakai indeks GIST), **bukan** `ST_Distance(a.geom, b.geom) < dist` (memaksa full scan!).
  - Validasi geometri saat ingest: `ST_IsValid(geom)` / `ST_MakeValid(geom)`.
- **Akurasi Luas & Panjang di Indonesia:** Jangan hitung meter/hektar langsung di `EPSG:4326` (derajat). Proyeksikan ke zona UTM Indonesia (`ST_Area(ST_Transform(geom, 32748)) / 10000.0`) atau gunakan `ST_Area(geom::geography) / 10000.0` untuk lintas zona.
- **Vector Tiles Dinamis:** Untuk menyajikan layer besar ke MapLibre GL tanpa membebani browser, gunakan `ST_AsMVTGeom` + `ST_AsMVT` (dengan cache HTTP/CDN per tile `z/x/y`).

---

## 2. Isolasi Multi-Tenant & Row-Level Security (RLS)

Untuk aplikasi multi-tenant (SaaS, LMS banyak sekolah, sistem antar-unit instansi):
1. **Wajib 2 Lapis Isolasi:** Filter `tenant_id` di level repository/ORM **DAN** aktifkan PostgreSQL **RLS** (`ALTER TABLE ... ENABLE ROW LEVEL SECURITY;`) dengan kebijakan berbasis `current_setting('app.current_tenant_id', true)::bigint` yang di-set lewat `SET LOCAL` di awal setiap transaksi.
2. **Jangan Jalankan Aplikasi dengan Superuser (`postgres`):** Buat role aplikasi khusus tanpa atribut `SUPERUSER`/`BYPASSRLS` agar kebijakan RLS benar-benar mengikat.

---

## 3. Connection Pooling & Backup Terverifikasi

- **Pooling:** Untuk aplikasi serverless (Next.js di Vercel / Neon Cloud), pisahkan `DATABASE_URL` (pooled transaction mode, PgBouncer) untuk runtime dan `DIRECT_URL` (non-pooled) khusus untuk menjalankan migrasi skema.
- **Backup Otomatis:**
  ```bash
  pg_dump --format=custom --compress=6 --no-owner --no-privileges "$DATABASE_URL" > "backup_$(date +%F).dump"
  ```
- **Uji Pemulihan:** Uji `pg_restore` ke database sementara minimal tiap rilis besar/kuartal untuk memastikan file backup valid dan tidak korup.
