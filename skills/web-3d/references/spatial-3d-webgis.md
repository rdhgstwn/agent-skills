# 3D Geospatial & WebGIS Visualization (MapLibre, Deck.gl & CesiumJS)

Gunakan panduan ini untuk menggabungkan rekayasa 3D WebGL dengan data spasial nyata (dari `gis-spatial` & PostGIS `db-core`).

---

## 1. Memilih Engine 3D Spasial yang Tepat

| Engine | Kekuatan Utama | Kapan Dipilih |
| :--- | :--- | :--- |
| **MapLibre GL JS (3D)** | Ringan, vector tiles (`PMTiles`/MVT), 3D terrain DEM (`terrain-rgb`), extrusi bangunan (`fill-extrusion`), custom Three.js layer. | WebGIS kota, pariwisata, rute/jalur pendakian, kawasan konservasi (seperti TNGHS), dashboard pemetaan cepat. |
| **Deck.gl** | Render ratusan ribu hingga jutaan titik/poligon/heksagon/trajektori mulus di GPU; bisa di-overlay langsung ke MapLibre (`MapboxOverlay`). | Heatmap spasial skala nasional, mobilitas/sensor IoT, grid agregasi 3D (`HexagonLayer`, `ColumnLayer`). |
| **CesiumJS (3D Tiles)** | Globe bumi penuh dengan presisi ellipsoid WGS84, model kota 3D Tiles, LiDAR point clouds besar, simulasi satelit/drone. | Digital twin kota/infrastruktur, visualisasi LiDAR/UAV fotogrametri skala besar, lintas atmosfer/orbit. |

---

## 2. Presisi Koordinat & Pencegahan Jitter WebGL

- WebGL memakai `float32` (presisi ~7 digit signifikan), sedangkan koordinat proyeksi meter (`EPSG:3857` / UTM) punya angka jutaan meter. Jika koordinat dunia langsung dimasukkan ke vertex Three.js, objek 3D akan **bergetar (jitter)** saat zoom dekat.
- **Solusi Wajib:** Selalu geser (*origin rebase*) geometri ke koordinat lokal relatif terhadap satu titik pusat (`modelOrigin` memakai `MercatorCoordinate.fromLngLat(...)` di MapLibre), lalu aplikasikan matriks translasi di shader/kamera.

---

## 3. Data & Performa Peta 3D

1. **Jangan kirim GeoJSON > 5 MB mentah ke browser:** Konversi ke **PMTiles / MVT** (`tippecanoe`) atau **FlatGeobuf** untuk streaming berbasis viewport.
2. **Terrain & DEM:** Gunakan tile terrain (`terrarium` / `mapbox` encoding) dengan exaggeration terukur (`1.0–1.5`) agar topografi akurat dan tidak distorsi berlebihan.
3. **Kontrol Kamera & Aksesibilitas:** Sediakan tombol reset arah utara/pitch (`2D ↔ 3D`), indikator skala, legenda kontras tegas, dan pastikan kontrol sentuh mobile (pinch/rotate) tidak mengunci scroll halaman jika peta tertanam di dalam artikel.
