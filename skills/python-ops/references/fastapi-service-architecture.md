# FastAPI Service Architecture & Testing

---

## 1. Struktur Proyek Modular (Feature-First)

```text
app/
├── main.py               # App factory, lifespan (DB pool/client startup & shutdown), middleware
├── core/
│   ├── config.py         # pydantic-settings (fail-fast jika env wajib kosong)
│   ├── logging.py        # JSON structured logs + request_id
│   └── errors.py         # Handler global RFC 7807 (application/problem+json)
├── db/
│   ├── session.py        # AsyncEngine + async_sessionmaker (pool terukur)
│   └── migrations/       # Alembic migrations (aturan skema ikut db-core)
└── modules/
    └── <feature>/
        ├── router.py     # HTTP layer tipis (validasi Pydantic + status code)
        ├── schemas.py    # Request/Response DTO ketat (Pydantic v2)
        ├── service.py    # Logika bisnis murni (mudah diuji unit test)
        └── repository.py # Akses DB / external storage
```

---

## 2. Aturan Async vs CPU-Bound (Anti Event-Loop Freeze)

- **I/O Async (`async def`):** Gunakan `asyncpg` / `SQLAlchemy async` / `httpx.AsyncClient` untuk query DB dan panggilan HTTP.
- **CPU-Bound / Blocking (`GDAL`, `Rasterio`, `Pandas`, `PDF`):** **JANGAN** jalankan operasi berat blocking langsung di dalam `async def`! Gunakan endpoint `def` biasa (FastAPI otomatis jalankan di threadpool), `anyio.to_thread.run_sync(...)`, atau lempar ke background worker (`ARQ`/`Celery`) jika durasi `> 2–3 detik`.
- **Lifecycle Bersih:** Inisialisasi koneksi pool/HTTP client di `lifespan` context manager (bukan event `@app.on_event` yang sudah deprecated) dan tutup bersih saat shutdown.

---

## 3. Kontrak API & Pengujian Wajib

1. **Versioning & Health:** Prefix `/api/v1/...`, sediakan `GET /healthz` (liveness) dan `GET /readyz` (cek koneksi DB nyata).
2. **Pagination & Limit Ketat:** Setiap endpoint list wajib membatasi `limit` (mis. default `20`, maks `100`) dan menggunakan cursor atau offset terindeks.
3. **Testing Cepat & Nyata:** Uji router end-to-end dengan `pytest` + `httpx.AsyncClient(transport=ASGITransport(app=app))` memakai transaksi rollback/test DB nyata — jangan mock seluruh layer database saat menguji query SQL/PostGIS.
