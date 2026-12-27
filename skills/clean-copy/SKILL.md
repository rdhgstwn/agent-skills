---
name: clean-copy
description: >-
  Remove predictable AI writing patterns and promotional brochure tone from prose, documentation,
  and UI microcopy (English & Bahasa Indonesia). Use when drafting, editing, or reviewing text.
metadata:
  trigger: Writing prose, UI microcopy, editing drafts, reviewing content for AI patterns
  author: Hardik Pandya (https://hvpandya.com)
  adapted_by: Ridho Gustiawan (Bahasa Indonesia & UI Microcopy extension)
---

# Clean Copy — Bilingual Prose & UI Microcopy

Eliminate predictable AI writing patterns from prose.

## Core Rules

1. **Cut filler phrases.** Remove throat-clearing openers, emphasis crutches, and all adverbs. See [references/phrases.md](references/phrases.md) (English) and [references/phrases-id.md](references/phrases-id.md) (Bahasa Indonesia & UI Microcopy).

2. **Break formulaic structures.** Avoid binary contrasts, negative listings, dramatic fragmentation, rhetorical setups, false agency. See [references/structures.md](references/structures.md).

3. **Use active voice.** Every sentence needs a human subject doing something. No passive constructions. No inanimate objects performing human actions ("the complaint becomes a fix").

4. **Be specific.** No vague declaratives ("The reasons are structural"). Name the specific thing. No lazy extremes ("every," "always," "never") doing vague work.

5. **Put the reader in the room.** No narrator-from-a-distance voice. "You" beats "People." Specifics beat abstractions.

6. **Vary rhythm.** Mix sentence lengths. Two items beat three. End paragraphs differently. No em dashes.

7. **Trust readers.** State facts directly. Skip softening, justification, hand-holding.

8. **Cut quotables.** If it sounds like a pull-quote, rewrite it.

## Quick Checks

Before delivering prose:

- Any adverbs? Kill them.
- Any passive voice? Find the actor, make them the subject.
- Inanimate thing doing a human verb ("the decision emerges")? Name the person.
- Sentence starts with a Wh- word? Restructure it.
- Any "here's what/this/that" throat-clearing? Cut to the point.
- Any "not X, it's Y" contrasts? State Y directly.
- Three consecutive sentences match length? Break one.
- Paragraph ends with punchy one-liner? Vary it.
- Em-dash anywhere? Remove it.
- Vague declarative ("The implications are significant")? Name the specific implication.
- Narrator-from-a-distance ("Nobody designed this")? Put the reader in the scene.
- Meta-joiners ("The rest of this essay...")? Delete. Let the essay move.

### Quick Checks (Bahasa Indonesia & UI Microcopy)

- Pembuka basa-basi ("Di era digital...", "Penting untuk dicatat...", "Tidak dapat dipungkiri...")? Hapus.
- Terjemahan kaku ("menyelami lebih dalam", "tanpa hambatan", "mengubah permainan", "di ujung jari")? Ganti kata konkret.
- Konstruksi "secara [adjektiva]" ("secara signifikan/holistik/fundamental") tanpa angka atau bukti? Hapus atau ganti fakta.
- Kontras palsu ("Bukan sekadar X, melainkan Y")? Langsung tulis Y.
- Kalimat pasif berantai ("dilakukan oleh sistem untuk memastikan...")? Tunjuk pelakunya dan buat aktif.
- Microcopy UI kabur ("Proses", "Submit", "Invalid payload")? Pakai `Kata Kerja + Objek Spesifik` dan pesan error yang memberi solusi.
- **Anti-Brosur di Dashboard & Aplikasi Kerja (WAJIB):** Dilarang menulis subjudul pamer/promosi di dalam aplikasi sendiri ("Pusat ...", "lengkap dengan ...", "secara otomatis ... agar ... fokus memperbaiki ...", "didukung basis data PostgreSQL lokal", "tersimpan permanen di ..."). Batasi deskripsi UI maksimal **10–12 kata faktual** yang langsung menyebut angka, cakupan, atau aksi. Contoh benar: `"TWK, TIU, TKP · 100 menit · PG 65 / 80 / 166."` bukan `"Urutan autentik TWK → TIU → TKP lengkap dengan timer mundur dan kalkulasi ambang batas otomatis."`
- **Zero-Function Copy Cut & Larangan Banner Menggurui UI (WAJIB):** Jika judul halaman, tab filter, atau chip tombol sudah jelas sendiri (*self-explanatory*), **hapus** *eyebrow* promosi, subjudul penjelas halaman (mis. *"Pilih jalur sesuai targetmu"* tepat di atas tombol filter jalur), dan banner instruksi cara klik (mis. jangan pernah menulis *"KLIK SUBTES UNTUK MODE LATIHAN (PEMBAHASAN LANGSUNG)"* atau *"tambah soal satuan atau impor JSON"* ketika chip/tombolnya sudah terlihat tepat di bawahnya). Cukup pakai label struktural 2–3 kata (`Latihan Subtes`, `Pembahasan instan`).
- **Anti-Echo (1x per Viewport) & Larangan Caption "Suapi Bayi":** Satu fakta hanya boleh muncul **satu kali per layar**. Jangan pernah menaruh kalimat penjelas kecil di bawah setiap input form atau judul kartu yang mengulang fungsi labelnya (mis. di bawah `Nama Sapaan (Privat)` jangan ditambah *"Hanya tampil di Dashboard milikmu sendiri"*). Pada papan peringkat, jika Top 1–3 sudah tampil di Panggung Podium, jangan mengulang kartu peserta yang sama di tabel dan banner bawah sekaligus.
- **Bahasa Baku SPOK Profesional Tanpa Jargon Teknis IT untuk Dokumen Privasi, Ketentuan & Keamanan Pengguna (WAJIB):** Gunakan **Bahasa Indonesia baku, formal, dan berstruktur Subjek–Predikat–Objek–Keterangan (SPOK) jelas** layaknya dokumen layanan resmi (subjek konsisten **`Penyelenggara Layanan / Nama Platform`** dan **`Pengguna / Peserta`** — dilarang memakai sapaan percakapan santai seperti *"kamu"*, *"aku"*, *"datamu"*, *"warnet"*, atau gaya bahasa terlalu kekanak-kanakan), **sekaligus dilarang keras menulis singkatan protokol/kriptografi mentah** (*`OAuth 2.0 PKCE`*, *`di-hash SHA-256`*, *`cookie HttpOnly SameSite=Lax`*, *`sub identifier`*, *`database`*, *`scraping`*). Jelaskan substansi pelindungannya dalam istilah Indonesia resmi yang langsung dipahami masyarakat umum (*"pangkalan data"*, *"penanda sesi teracak satu arah pada peladen"*, *"perangkat lunak pengambil data otomatis"*).
- **Naskah Video, Paper/Catatan Riset, & Caption Singkat (Anti-Alay & Anti-Yapping):**
  - **Naskah Narasi Video:** Pakai bahasa lisan manusiawi yang hangat dan mengalir (seperti teman menjelaskan dengan data), lakukan audit pelafalan/ejaan ucap TTS, dan **dilarang** memakai pola kaku AI (*"Pertama... Kedua... Ketiga..."*, *"Bukan X, melainkan Y"*, *"Konsekuensinya..."*).
  - **Paper & Catatan Visual:** Hapus judul penutup template berulang (*"Tiga cek cepat..."*, *"Kesimpulan utama..."*), wajib cantumkan rujukan ilmiah/sumber asli saat menyajikan temuan data, dan jangan gunakan pembuka basa-basi (*"Baru cek lagi..."*, *"Nyimpen catatan..."*).
  - **Caption Media Sosial/Arsip:** **Jangan mengulang atau merangkum angka/isi yang sudah tertulis di slide/video**, dan **jangan alay, sok puitis, atau yapping**. Cukup **1–2 kalimat pendek, kering, jujur, dan to-the-point**.

## Scoring

Rate 1-10 on each dimension:

| Dimension | Question |
|-----------|----------|
| Directness | Statements or announcements? |
| Rhythm | Varied or metronomic? |
| Trust | Respects reader intelligence? |
| Authenticity | Sounds human? |
| Density | Anything cuttable? |

Below 35/50: revise.

## Examples

See [references/examples.md](references/examples.md) (English) and [references/examples-id.md](references/examples-id.md) (Bahasa Indonesia & UI Microcopy) for before/after transformations.

## License

MIT
