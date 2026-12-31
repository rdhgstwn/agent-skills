# 3D Asset Pipeline, Lazy Loading & WebGL Performance Hygiene

---

## 1. Pipeline Optimasi Aset (`glTF` / `GLB`)

Jangan pernah menaruh file `.obj`, `.fbx`, atau `.glb` mentah puluhan megabyte ke dalam repo web:

1. **Format Standar:** Selalu gunakan **`.glb` (binary glTF 2.0)**.
2. **Kompresi Geometri:** Terapkan **Draco** atau **Meshopt** (`gltf-transform optimize input.glb output.glb --compress meshopt --texture-compress webp`).
3. **Kompresi Tekstur GPU (`KTX2` / WebP):** Batasi resolusi tekstur di `512px–1024px` (maksimal `2048px` hanya untuk objek hero utama). Ukuran `KTX2` (Basis Universal) menghemat memori VRAM langsung di GPU, bukan cuma ukuran download.
4. **Target Budget:**
   - Hero product model: `≤ 1.5 MB` (`.glb` terkompresi), `< 50k` triangles.
   - Interactive scene lengkap: `≤ 5 MB` total aset, `< 100` draw calls.

---

## 2. Lazy Loading, SSR & Context-Loss Recovery

- **Next.js:** Muat komponen kanvas lewat `dynamic(() => import("./HeroScene"), { ssr: false, loading: () => <ScenePoster /> })`.
- **Astro:** Gunakan `client:visible` agar bundle Three.js (`~150 KB` gzip) tidak memblokir *initial paint* jika scene berada di bawah fold.
- **IntersectionObserver Pause:** Hentikan render loop saat kanvas keluar dari viewport (`inView === false`).
- **Tangani `webglcontextlost`:** Pasang listener `canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); showFallbackPoster(); })` agar crash driver GPU tidak meninggalkan kotak hitam kosong.

---

## 3. Checklist QA Web 3D di Chrome (`playwright-cli` / Browser Subagent)

1. Cek console browser (`playwright-cli console`): nol error WebGL/shader compilation, nol warning memory leak saat berpindah halaman bolak-balik.
2. Uji 4 viewport (`390×844`, `768×1024`, `1440×900`, `1920×1080`): pastikan kanvas tidak memicu horizontal overflow (`scrollWidth - innerWidth === 0`) dan tombol/navigasi tetap bisa diklik (`pointer-events` tidak tertutup kanvas!).
3. Uji simulasi `prefers-reduced-motion` dan jaringan lambat: pastikan poster statis tampil instan tanpa loncatan layout (`CLS < 0.1`).
