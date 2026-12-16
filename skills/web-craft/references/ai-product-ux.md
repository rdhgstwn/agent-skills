# AI Product UX & Generative Interface Patterns

Gunakan referensi ini saat merancang antarmuka produk atau fitur berbasis AI/LLM. Aturan backend (Pydantic structured output, timeout, RAG pipeline) berada di `python-ops`, dan proteksi prompt-injection berada di `app-security`; file ini fokus murni pada **pengalaman pengguna (UX) antarmuka AI**.

---

## 1. Dari UI Deterministik ke UI Probabilistik

Pada UI biasa, 1 klik menghasilkan 1 keluaran pasti. Pada AI generatif, input terbuka dan keluaran bersifat probabilistik. Tugas utama antarmuka adalah **menetapkan batas kewenangan AI** agar pengguna tetap memegang kendali penuh tanpa frustrasi oleh halusinasi.

---

## 2. Calibrated Trust & Transparansi (Nol Kotak Hitam)

1. **Identitas AI Jelas:** Nyatakan secara jujur bahwa konten/asisten dihasilkan AI — hindari berpura-pura menjadi manusia.
2. **Source Grounding & Sitasi:** Untuk jawaban berbasis dokumen/data (RAG, analitik, hukum, medis), tampilkan **tautan sumber atau potongan rujukan langsung** di samping klaim agar pengguna bisa memverifikasi dalam 2 detik.
3. **Ekspos Pemahaman Sistem:** Tunjukkan parameter/konteks yang sedang dipakai AI (*"Menganalisis 3 dokumen terpilih · Filter: 2026"*) supaya kesalahan konteks langsung terlihat dan mudah dikoreksi.
4. **Peringatan Kontekstual pada Domain Kritis:** Pada data keuangan, regulasi, atau keputusan final, tampilkan penanda verifikasi ringkas (bukan disclaimer panjang yang diabaikan).

---

## 3. Human-in-the-Loop (HITL) & Review-Before-Action

Jangan biarkan AI mengubah data penting, mengirim pesan eksternal, atau menghapus entri secara diam-diam:
- **Pola Diff / Preview:** Tampilkan perbandingan *sebelum vs sesudah* atau draf hasil di panel samping sebelum tombol **Terapkan** ditekan.
- **Konfirmasi Eksplisit:** Ringkas aksi yang akan dijalankan dan minta persetujuan satu klik untuk operasi berisiko.
- **Reversibilitas Cepat:** Setiap keluaran AI wajib menyediakan kontrol **Edit Langsung**, **Ulangi (Regenerate)**, **Salin**, atau **Urungkan (Undo)** tanpa memaksa pengguna mengetik ulang prompt dari nol.

---

## 4. Streaming, Perceived Latency & Hybrid UI (Anti-Chatbox Generik)

- **Streaming & Intermediate Micro-States:** Render keluaran secara progresif (token-by-token) dan tampilkan tahap kerja nyata (*"Membaca tabel..." → "Menyusun ringkasan..."*) — jangan membekukan layar dengan spinner kosong.
- **Hybrid Contextual UI:** Kotak chat kosong sering membuat pengguna bingung harus mengetik apa. Prioritaskan:
  1. **Aksi Inline Kontekstual:** Letakkan pemicu AI tepat di dekat data/dokumen (*"Ringkas Bagian Ini"*, *"Buat Soal dari Topik Ini"*).
  2. **Chip & Kontrol Terstruktur:** Gabungkan input teks dengan chip rekomendasi, filter cakupan, atau kartu keluaran terstruktur (bukan dinding teks panjang).
  3. **Eskalasi Mulus:** Jika AI tidak yakin atau pengguna menemui jalan buntu, sediakan jalur cepat ke pencarian manual, dokumentasi, atau bantuan manusia dengan membawa konteks sesi.
