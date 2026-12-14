---
name: figcraft-design
description: >-
  Visual UI/UX design workflow using FigCraft MCP (live desktop canvas or headless CLI). Use to
  create wireframes, design systems, 4-device frames, visual self-checks via PNG screenshots,
  export design tokens/assets to design/, and verify built pages with compare_design before coding.
---

# FigCraft Visual Design Workflow (Fase 1 — Peran Desain)

SOP merancang antarmuka secara **visual dan live** di aplikasi **FigCraft** (melalui `figcraft` MCP) agar pengguna dapat melihat, menilai, dan menggeser desain secara langsung sebelum masuk ke tahap coding.

> **Batas Peran (Nol Duplikasi):**
> - **Riset palet/tipografi/arah visual:** pakai `ui-ux-pro-max`.
> - **Standar estetika, anti-slop UI, & craft critique:** pakai `impeccable`.
> - **Teks microcopy ID/EN alami:** pakai `stop-slop`.
> - **Skill ini (`figcraft-design`)** fokus pada **eksekusi kanvas FigCraft MCP, pengorganisasian file `design/`, verifikasi visual PNG, dan serah-terima token/komponen ke Tailwind CSS**.

---

## Prasyarat Live Canvas

- Pastikan MCP server `figcraft` aktif di Antigravity (`figcraft-cli mcp --when-closed launch ...`).
- Agar agent menggambar **langsung di jendela FigCraft yang terbuka** (terlihat live oleh pengguna), aktifkan sakelar **AI agents** di ArtCraft Launcher / FigCraft. Jika tidak aktif, MCP otomatis berjalan headless dalam folder proyek yang diizinkan.
- Simpan seluruh artefak desain di folder standar proyek:
  ```text
  design/
  ├── app.figcraft          # Sumber kanvas utama (bisa diedit manual oleh pengguna)
  ├── design-tokens.json    # Kontrak warna (light/dark), font, radius, spacing untuk Tailwind
  ├── assets/               # SVG/gambar ekspor via export_assets
  └── previews/             # Screenshot PNG tiap layar untuk review & dokumentasi
  ```

---

## Alur Kerja 5 Langkah di FigCraft MCP

### 1. Siapkan Dokumen & Variabel Token
- Buka file eksisting dengan `open_file` (`design/app.figcraft`), atau mulai dokumen baru / starter template (`run_command` → `file.newFromTemplate` jika cocok).
- Cek struktur aktif dengan `inspect_document` sebelum menambah node baru agar tidak menumpuk frame sembarangan.
- Definisikan **semantic color & spacing variables** (Light & Dark) sejak awal (`--background`, `--surface`, `--foreground`, `--primary`, `--muted`, `--border`, `--destructive`) agar sinkron 1:1 dengan Tailwind CSS.

### 2. Bangun Layout Efisien dengan `batch` & Auto-Layout
- Gunakan `batch` untuk mengirim rangkaian perintah pembuat frame/komponen dalam **1 langkah undo** (jauh lebih cepat, rapi, dan hemat token dibanding puluhan panggilan `create_node` terpisah).
- Jika ragu nama parameter perintah FigCraft, cek terlebih dulu memakai `list_commands` (jangan menebak).
- Wajib gunakan **Auto-Layout** untuk semua container utama (navbar, hero, card grid, sidebar, form, modal) agar responsif dan rapi saat pengguna mengedit manual.
- Buat minimal 2 ukuran kanvas per layar kunci (dan 4 untuk layar dashboard kompleks):
  - **Mobile:** `390 × 844`
  - **Desktop:** `1440 × 900`
  - *(Opsional untuk Tier 2 kompleks: Tablet `768 × 1024` & Wide `1920 × 1080`.)*

### 3. Self-Check Visual Wajib (Jangan Buta)
- Setelah membangun layar utama, **wajib** panggil `screenshot` (atau `export` ke `design/previews/<screen>.png`) dan inspeksi hasilnya.
- Periksa hal-hal ini sebelum menyerahkan ke pengguna:
  1. Kontras teks terbaca jelas (tidak pudar atau bertabrakan dengan background).
  2. Tidak ada teks terpotong, meluap keluar frame, atau tombol terlalu mepet.
  3. Hierarki visual jelas (1 focal point utama, spacing konsisten, copy sudah bebas klise AI).
- Jika ada cacat layout, perbaiki langsung dengan `set_properties` / `batch` lalu cek `screenshot` ulang.

### 4. Simpan & Review Gate #1 (Persetujuan Pengguna)
- Simpan kanvas dengan `save_file` ke `design/app.figcraft`.
- Tulis `design/design-tokens.json` berisi pemetaan token kanvas → CSS variables & font family.
- **Berhenti di Review Gate #1:** Arahkan pengguna melihat jendela FigCraft (atau preview PNG) dan konfirmasi apakah desain sudah disetujui sebelum masuk ke fase coding. *(Jika pengguna memberi komentar di FigCraft, gunakan `wait_for_changes` atau `inspect_document` untuk membaca revisinya.)*

### 5. Hand-Off ke Frontend & Verifikasi Pasca-Build
- Saat masuk **Fase 4 (Frontend)**, baca spesifikasi komponen sekali jalan memakai `design_context` dan ekspor ikon/ilustrasi lewat `export_assets` ke `design/assets/` (atau `public/`).
- Jika proyek menggunakan pemetaan komponen kode (`figcraft.connect.json`), sinkronkan lewat `component_mappings` / `sync_mappings`.
- Saat masuk **Fase 5 (QA)**, ambil screenshot halaman hasil build menggunakan **`playwright-firefox` MCP** (Mozilla Firefox, bukan Chrome) lalu bandingkan langsung terhadap frame FigCraft menggunakan **`compare_design`** untuk memastikan kesesuaian visual 1:1.

---

## Fallback CLI Headless (Tanpa MCP / Otomasi Skrip)

Jika perlu inspeksi cepat atau render massal lewat terminal:
```bash
figcraft-cli info design/app.figcraft
figcraft-cli render design/app.figcraft -o design/previews/page.png
figcraft-cli diff design/app-old.figcraft design/app.figcraft
```
