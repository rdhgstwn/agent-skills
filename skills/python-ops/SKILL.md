---
name: python-ops
description: >-
  Production Python backend, geospatial processing, Linux CLI automation, and AI service playbook
  using FastAPI, Pydantic v2, async workers, GeoPandas/Rasterio/GDAL, and strict tooling (ruff,
  basedpyright, pytest). Use for Python REST APIs, spatial ETL pipelines, CLI utilities, or AI/RAG
  microservices that complement Next.js, Laravel, or GIS projects.
---

# Python Ops — FastAPI, Geo-Processing & Automation

Playbook rekayasa Python siap produksi untuk kebutuhan yang memang paling kuat di ekosistem Python: **FastAPI backend, pipeline data geospasial berat, skrip CLI otomasi Linux, dan layanan AI/RAG**.

> **Batas Peran dengan Skill Lain (Nol Duplikasi):**
> - **Desain skema PostgreSQL/PostGIS, indeks GIST, & migrasi Alembic:** patuhi `db-core`.
> - **Keamanan API (Auth, RBAC, rate limiting, SSRF, secrets, UU PDP):** patuhi `app-security`.
> - **SOP QGIS, CRS Indonesia, & kartografi:** patuhi `gis-spatial` (`cli-anything-qgis`).
> - **Docker production, reverse proxy, & rollback:** patuhi `deploy-ops`.
> - **Skill ini (`python-ops`)** fokus pada **struktur proyek Python modern, arsitektur FastAPI, pipeline GeoPandas/Rasterio/GDAL, CLI idempoten, dan pola layanan AI yang andal**.

---

## Panduan Referensi Modular (Progressive Disclosure)

Baca **hanya** referensi yang relevan dengan proyek Python aktif:

| Skenario / Topik | Referensi |
| :--- | :--- |
| Arsitektur **FastAPI + Pydantic v2**, async vs CPU-bound offloading, error RFC 7807, & testing `pytest` + `httpx` | [fastapi-service-architecture.md](./references/fastapi-service-architecture.md) |
| **Geospatial Python:** `GeoPandas`, `Shapely 2`, `Rasterio`, windowed raster reads, COG/GeoParquet, & jembatan `cli-anything-qgis` | [geospatial-python-pipeline.md](./references/geospatial-python-pipeline.md) |
| **Linux CLI Automation & AI Services:** `click`/`typer` (`--json`), worker antrean, structured LLM outputs, timeout/retry, & batas biaya | [cli-automation-and-ai.md](./references/cli-automation-and-ai.md) |

---

## Standar Dasar Lingkungan Python (Wajib di Arch/CachyOS & Linux)

1. **Selalu Isolasi Lingkungan:** Wajib pakai `.venv` (`python3 -m venv .venv` atau `uv venv`) dan `pyproject.toml` (pin versi deterministik) — jangan pernah `pip install` langsung ke Python sistem (`/usr/lib/python*`).
2. **Quality Gate Open VSX:** Wajib rekomendasikan `charliermarsh.ruff` + `detachhead.basedpyright` di `.vscode/extensions.json`, lalu loloskan `ruff check .`, `ruff format --check .`, `basedpyright`, dan `pytest` sebelum selesai.
3. **Nol Silent Exception:** Jangan menulis `except Exception: pass`; tangkap exception spesifik, log dengan konteks terstruktur (tanpa membocorkan secret/PII), dan kembalikan kode error yang jelas.
