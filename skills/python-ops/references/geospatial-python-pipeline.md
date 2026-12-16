# Geospatial Python Pipeline (GeoPandas, Rasterio & GDAL)

---

## 1. Higiene CRS & Geometri

1. **Verifikasi CRS di Pintu Masuk:** Tolak atau reproject eksplisit setiap input yang `gdf.crs is None`. Untuk hitung luas/jarak/buffer akurat di Indonesia, selalu proyeksikan ke zona UTM yang sesuai (rujuk `gis-spatial/references/crs-indonesia.md`), lalu simpan output web dalam `EPSG:4326`.
2. **Perbaiki Geometri Sebelum Overlay:** Jalankan `gdf.geometry = gdf.geometry.make_valid()` (Shapely 2.x) sebelum `clip`, `overlay`, atau `dissolve` untuk mencegah `TopologyException`.
3. **Operasi Vektorisasi:** Hindari `for idx, row in gdf.iterrows()` pada dataset besar; gunakan operasi vektorisasi Shapely 2 (`gdf.area`, `sjoin` dengan spatial index `STRtree`).

---

## 2. Anti-OOM pada Citra Raster Besar (`Rasterio` / `GDAL`)

- **Windowed Reading:** Untuk citra Sentinel-2, Landsat, atau DEMNAS berukuran ratusan MB hingga GB, **jangan** memanggil `src.read()` penuh ke RAM. Baca per blok menggunakan `for _, window in src.block_windows(1): data = src.read(window=window)`.
- **Hormati `nodata`:** Gunakan `masked=True` atau `np.where(arr == src.nodata, np.nan, arr)` sebelum menghitung statistik/indeks (NDVI/LST) agar nilai nodata (`-9999` / `0`) tidak merusak rata-rata.
- **Format Output Modern:**
  - Vektor arsip/QGIS: **GeoPackage (`.gpkg`)** atau **GeoParquet (`.parquet`)** (super cepat untuk analitik).
  - Vektor streaming web: **FlatGeobuf (`.fgb`)** atau **PMTiles**.
  - Raster siap cloud/web: **Cloud Optimized GeoTIFF (COG)** dengan kompresi `DEFLATE`/`ZSTD` dan overviews internal.

---

## 3. Jembatan ke QGIS CLI

Jika alur kerja membutuhkan algoritma spesifik QGIS atau cetak layout `.qgz` ke PDF/PNG, panggil `cli-anything-qgis --json` (atau `qgis_process --json`) via `subprocess.run([...], check=True)` tanpa `shell=True`, dan validasi output JSON-nya secara eksplisit.
