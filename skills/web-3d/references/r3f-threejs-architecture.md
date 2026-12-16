# Three.js & React Three Fiber (R3F) Scene Architecture

---

## 1. Memilih Adapter: R3F vs Vanilla Three.js

- **Next.js / React (`@react-three/fiber` + `@react-three/drei`):** Gunakan R3F untuk komposisi deklaratif, integrasi state React tanpa re-render berlebihan, dan cleanup otomatis saat unmount.
- **Astro / Laravel + Vue (`three` murni atau TresJS):** Bungkus kanvas WebGL di dalam modul terisolasi (`SceneController.ts`) dengan metode eksplisit `mount(container)`, `resize()`, `setState()`, dan `destroy()` agar lifecycle DOM bersih.

---

## 2. Aturan Performa Loop Render (60 FPS Stabil)

1. **Dilarang `setState` di dalam `useFrame`:** Mutasi posisi, rotasi, atau uniform shader langsung pada `ref.current` (`meshRef.current.rotation.y += delta * 0.4`), jangan lewat React state.
2. **Gunakan `delta` yang di-clamp (`Math.min(delta, 0.05)`):** Mencegah objek melompat jauh saat pengguna berpindah tab lalu kembali.
3. **On-Demand Rendering:** Untuk viewer produk atau model statis yang hanya berubah saat digeser user, aktifkan `frameloop="demand"` dan panggil `invalidate()` saat kamera/properti berubah — hemat baterai laptop & HP drastis.
4. **Instancing & Merging:** Jika menampilkan `> 20` objek dengan geometri sama (pohon, bangunan, titik data, partikel), wajib pakai `THREE.InstancedMesh`, bukan puluhan `<mesh>` terpisah.
5. **Batas DPR:** Set `dpr={[1, 2]}` pada `<Canvas>` (jangan biarkan DPR 3x di layar HP meledakkan jumlah piksel yang dirender).

---

## 3. Pencahayaan Studio PBR & Estetika Non-Neon

- **HDRI Environment Ringan:** Gunakan `<Environment preset="studio" resolution={256} />` atau file `.hdr` kecil (`≤ 300 KB`) untuk refleksi realistis tanpa banyak lampu berat.
- **Bayangan Terkendali:** Gunakan maksimal 1 `directionalLight` dengan `castShadow` (`shadow-mapSize={[1024, 1024]}`) atau `<ContactShadows>` statis (`frames={1}`) untuk alas produk agar jauh lebih ringan daripada shadow map dinamis per frame.
- **Kontras UI di Atas Canvas:** Jika teks/CTA ditempatkan di atas kanvas 3D, pastikan area belakang teks punya kontras solid (`≥ 4.5:1`) lewat posisi kamera tenang atau scrim halus — bukan efek glow neon.

---

## 4. Koreografi Kamera & Scroll (`GSAP` / `Lenis`)

- Gunakan **1 `<Canvas>` tetap (fixed/sticky)** yang menggerakkan kamera atau model berdasarkan progress scroll (`GSAP ScrollTrigger` / `useScroll`) — jangan memasang 4 `<Canvas>` WebGL terpisah di satu halaman karena browser membatasi jumlah konteks WebGL aktif (`8–16` konteks).
- Hormati `prefers-reduced-motion: reduce`: matikan kamera parallax/auto-spin, tampilkan pose sudut terbaik yang langsung jelas, dan pertahankan kontrol manual bila relevan.
