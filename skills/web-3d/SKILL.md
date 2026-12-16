---
name: web-3d
description: >-
  Interactive 3D web engineering with Three.js, React Three Fiber (R3F + Drei), GSAP/Lenis scroll
  choreography, glTF/GLB + Draco/KTX2 asset optimization, and 3D geospatial visualization (MapLibre
  GL 3D, Deck.gl, CesiumJS). Enforces strict FPS/LCP performance budgets, WebGL memory hygiene,
  non-neon studio lighting, and graceful 2D fallbacks on mobile or prefers-reduced-motion.
---

# Web 3D — Three.js, R3F & Spatial Scenes

Playbook teknis untuk membangun pengalaman **3D interaktif di browser** yang tajam, ringan, dan siap produksi — baik untuk showcase produk bergaya agensi, simulasi rekayasa, maupun visualisasi geospasial 3D.

> **Batas Peran dengan Skill Lain (Nol Duplikasi):**
> - **Layout halaman, tipografi, warna 95/5 non-neon, & SEO:** tetap dikunci di `web-craft`.
> - **Framework host (Next.js / Astro / Laravel):** ikuti `web-stack` (muat canvas 3D secara *lazy* dengan `ssr: false` atau `client:visible`).
> - **Data spasial, CRS UTM, & GeoPackage:** siapkan lewat `gis-spatial` dan `db-core` (PostGIS).
> - **Skill ini (`web-3d`)** khusus mengatur **arsitektur scene Three.js/R3F, pipeline kompresi aset 3D, koreografi kamera/scroll, integrasi 3D WebGIS, dan anggaran performa WebGL**.

---

## Panduan Referensi Modular (Progressive Disclosure)

Baca **hanya** referensi yang relevan dengan skenario 3D proyek:

| Skenario / Topik | Referensi |
| :--- | :--- |
| Arsitektur scene **Three.js + React Three Fiber (`@react-three/fiber` + `drei`)**, pencahayaan PBR studio non-neon, `InstancedMesh`, cleanup GPU, & koreografi scroll (`GSAP`/`Lenis`) | [r3f-threejs-architecture.md](./references/r3f-threejs-architecture.md) |
| Pipeline aset **`glTF`/`GLB` + Draco/Meshopt + KTX2**, *lazy loading*, recovery `webglcontextlost`, & anggaran performa mobile | [assets-and-performance.md](./references/assets-and-performance.md) |
| **3D Geospatial WebGIS:** MapLibre GL 3D terrain/extrusion, Deck.gl WebGL layers, CesiumJS 3D Tiles, & pencegahan jitter koordinat | [spatial-3d-webgis.md](./references/spatial-3d-webgis.md) |

---

## Hukum Dasar Web 3D (Wajib Dipatuhi)

1. **3D Harus Punya Fungsi Nyata:** Gunakan 3D untuk memperjelas produk fisik, struktur spasial, atau interaksi data — bukan dekorasi bola melayang yang memperlambat LCP.
2. **Anggaran Aset & Draw Call Ketat:** Total aset 3D awal `≤ 2–5 MB` (terkompresi Draco/Meshopt + KTX2), draw calls `< 100` (pakai `InstancedMesh` untuk objek berulang), batas `dpr={[1, 2]}`, dan pakai `frameloop="demand"` jika scene tidak bergerak terus-menerus.
3. **Poster Statis + Fallback Wajib:** Tampilkan gambar poster statis (WebP/AVIF) sebelum WebGL siap agar `LCP < 2.5s` dan `CLS = 0`. Sediakan fallback 2D bersih saat perangkat low-GPU, WebGL nonaktif, atau `prefers-reduced-motion: reduce`.
4. **Pencahayaan Studio Bersih (Nol Neon Berlebih):** Gunakan *environment lighting* (HDRI studio ringan) + 1 *key light* + 1 *rim/fill* lembut dengan material PBR realistis (matte/anodized/glass terkendali), bukan bloom neon pekat yang merusak keterbacaan UI di atasnya.
5. **Nol Kebocoran Memori GPU:** Setiap `BufferGeometry`, `Material`, `Texture`, dan `RenderTarget` buatan manual wajib memanggil `.dispose()` saat komponen di-unmount.
