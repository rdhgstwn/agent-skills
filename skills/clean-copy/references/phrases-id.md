# Bahasa Indonesia AI-Slop Phrases & UI Microcopy Rules

Panduan menghapus pola tulisan AI berbahasa Indonesia pada artikel, laporan, dokumentasi, dan microcopy antarmuka (UI).

---

## 1. Kalimat Pembuka Basa-Basi (Throat-Clearing Openers)

Hapus kalimat pembuka yang menunda inti masalah. Langsung masuk ke fakta pertama.

- "Di era digital yang terus berkembang saat ini..."
- "Dalam lanskap bisnis/teknologi/industri modern..."
- "Penting untuk dicatat/diingat bahwa..."
- "Tidak dapat dipungkiri bahwa..."
- "Mari kita selami lebih dalam..."
- "Pada intinya / Pada akhirnya..."
- "Sebagai kesimpulan, dapat disimpulkan bahwa..."
- "Pernahkah Anda bertanya-tanya mengapa..."

---

## 2. Terjemahan Literal Kaku & Buzzword Favorit AI

AI sering menerjemahkan klise bahasa Inggris kata per kata. Ganti dengan bahasa Indonesia yang konkret dan lazim dipakai penutur asli.

| Hindari (AI Slop) | Ganti dengan |
|---|---|
| Menyelami lebih dalam (*deep dive*) | Membahas rinci, memeriksa, membedah |
| Tanpa hambatan (*seamless*) | Lancar, langsung jalan, otomatis |
| Mengubah permainan (*game-changer*) | Berdampak besar, memangkas waktu X% |
| Menavigasi tantangan / lanskap | Menghadapi masalah, mengelola risiko |
| Memberdayakan (*empower*) | Membantu, memudahkan, memberi akses |
| Ekosistem yang dinamis / holistik | Sistem, rangkaian alat (sebutkan langsung) |
| Memainkan peran krusial / vital | Menentukan, berpengaruh langsung pada |
| Menjadi bukti nyata (*testament to*) | Membuktikan, menunjukkan |
| Di ujung jari Anda (*at your fingertips*) | Bisa diakses langsung dari dasbor / HP |
| Di persimpangan antara A dan B | Gabungan A dan B |
| Komprehensif / transformatif / revolusioner | Sebutkan cakupan atau perubahan spesifiknya |

---

## 3. Penyakit "Secara [Adjektiva]" (Padanan `-ly Adverbs`)

Kurangi atau hapus konstruksi *"secara + kata sifat"* yang dipakai sebagai pemanis tanpa bukti:

- *secara signifikan* → sebutkan angkanya (*"turun 42%"*, *"lebih cepat 3 detik"*).
- *secara efektif / optimal / efisien* → jelaskan dampaknya (*"hemat 2 jam kerja per minggu"*).
- *secara fundamental / inheren / komprehensif / holistik* → hapus; jelaskan mekanisme nyatanya.
- *benar-benar / sungguh / sangat / pada dasarnya* → hapus; pilih kata kerja atau kata benda yang lebih kuat.

---

## 4. Kontras Palsu & Formula Retoris

Hapus pola penekanan dramatis khas AI. Nyatakan klaimnya langsung.

- "Bukan sekadar X, melainkan Y." → Langsung tulis Y.
- "Ini bukan hanya tentang A, tetapi juga tentang B." → Tulis hubungan A dan B secara langsung.
- "Lebih dari sekadar alat, ini adalah solusi." → Jelaskan fungsi nyatanya.
- "Cepat. Aman. Andal. Itu kuncinya." → Gabungkan dalam satu kalimat wajar dengan bukti.

---

## 5. Gaya Birokratis & Kalimat Pasif Berantai

Tunjuk subjek manusianya. Jangan sembunyikan pelaku di balik kalimat pasif berlapis.

- Hindari: *"Dalam rangka meningkatkan efektivitas pengelolaan data, pembaruan dilakukan oleh sistem untuk memastikan akurasi."*
- Pakai: *"Tim memperbarui skrip impor agar data duplikat tidak masuk ke database."*
- Hindari meta-penghubung seperti *"Sebagaimana telah disebutkan di atas..."* atau *"Bagian selanjutnya akan membahas..."*. Biarkan paragraf mengalir langsung ke topik berikutnya.

---

## 6. Standar Microcopy UI Bahasa Indonesia

Aturan khusus untuk tombol, pesan error, empty state, dan notifikasi aplikasi:

1. **Tombol Aksi (`Kata Kerja + Objek Spesifik`):**
   - Pakai: *"Simpan Pengaturan"*, *"Unduh Laporan PDF"*, *"Terbitkan Artikel"*, *"Hapus Invoice"*.
   - Hindari: *"Submit"*, *"Proses"*, *"OK"*, *"Lanjutkan"* (kecuali di alur wizard bertahap).
2. **Empty State (Halaman Kosong):**
   - Sebutkan apa yang belum ada + 1 langkah pertama untuk mengisinya dalam 1 sampai 2 kalimat lugas.
   - Hindari sambutan berlebihan (*"Selamat datang di perjalanan baru Anda!"*).
3. **Pesan Error (Penyebab + Solusi):**
   - Jelaskan apa yang salah dan bagaimana pengguna memperbaikinya.
   - Pakai: *"Ukuran file melebihi 10 MB. Unggah PDF di bawah 10 MB."*
   - Hindari: *"Invalid payload"*, *"Terjadi kesalahan yang tidak terduga."*
4. **Dialog Konfirmasi Destruktif:**
   - Sebutkan konsekuensi nyatanya dan ulangi kata kerja aksi di tombol merah (*"Hapus Proyek"*, bukan *"Ya"*).
5. **Konsistensi Sapaan (`Anda` vs `Kamu`):**
   - Pilih satu gaya sejak awal sesuai konteks produk (formal/korporat/pemerintah: `Anda`; produk konsumen/komunitas/edukasi kasual: `Kamu`) dan jangan mencampurnya di layar yang sama.

---

## 7. Ekonomi Teks UI (*Zero-Function* & *Anti-Echo*)

Setiap kata di antarmuka kerja wajib membawa **informasi baru yang mendorong aksi**. Jika sebuah kalimat bisa dihapus tanpa mengurangi kejelasan pengguna, **hapus**.

| Penyakit Teks UI | Contoh Buruk (Dilarang) | Perbaikan Bersih |
| :--- | :--- | :--- |
| **Subjudul tanpa fungsi** *(menjelaskan judul atau tombol yang sudah jelas)* | Judul `Bank Soal` + subjudul *"Telusuri bank soal, tambah soal satuan, atau impor paket JSON."* (padahal tepat di bawahnya ada search bar, `+ Tambah Soal`, dan `Import JSON`) | Cukup judul `Bank Soal` — langsung masuk ke toolbar aksi. |
| **Eyebrow berulang (*Echo*)** | Sidebar sudah mencantumkan `KepmenPANRB 674/2026`, lalu *eyebrow* dan subjudul halaman mengulang nomor regulasi yang sama. | Tulis nomor regulasi cukup **1 kali** di satu tempat resmi; halaman fokus pada judul dan data. |
| **Catatan mengulang baris di atasnya** | Baris tabel menulis `TKP · 45 soal (skala 1–5) · PG 166`, lalu catatan di bawahnya menulis *"Ambang batas TKP minimal 166 dari 45 soal berbobot 1–5."* | Tulis hanya fakta baru: *"Tanpa nilai minus untuk jawaban salah atau kosong."* |
| **Tombol ganda duplikat navigasi** | Sidebar desktop sudah menampilkan `Materi` dan `Bank Soal`, lalu header halaman menambah tombol `Buka Materi` dan `Kelola Bank Soal`. | Hapus tombol duplikat; biarkan navigasi utama jadi satu sumber jalur. |
| **Pamer infrastruktur di UI pengguna** | *"Tersimpan permanen di basis data PostgreSQL lokal dengan validasi skema ketat."* | Hapus, atau tulis seperlunya bila ada batasan format (*"Wajib 5 opsi A–E dan rujukan."*). |

---

## 8. Naskah Video, Reels & Voiceover Anti-Template AI (Lisan Mengalir)

Naskah suara (*Voiceover*) berbeda total dari teks buku paket. Jika dibacakan terdengar seperti guru robot atau iklan AI generik, penonton langsung menggulir layar dalam 1 detik:
- **DILARANG Pembuka Klise Reels AI:** Hapus kalimat seperti *"Jangan skip dulu!"*, *"Tahukah kamu?"*, *"Stop scroll!"*, *"Berikut adalah 3 cara..."*, atau *"Perhatikan gambar berikut dengan saksama."*
- **Gunakan Bahasa Lisan Mengalir dengan Variasi Panjang-Pendek:** Campur kalimat pancingan pendek (*"Bentar... absen dulu."* / *"Tumpuk aja langsung!"*) dengan kalimat reaksi spontan. Ganti istilah kaku buku cetak (*"diagonal kiri-atas berimpit saling meniadakan"*) menjadi visual sehari-hari yang langsung terbayang (*"garis miring pojok kiri-atas itu kembar, aduin aja langsung musnah!"*).
- **Potong Subtitle Berdasarkan Frase Napas (Bukan Hitung 3 Kata Buta):** Jangan pernah memenggal *caption* layar secara mekanis setiap 3 kata yang merusak struktur frase (mis. salah: `"Jawabannya C lima"` / `"juga sama kotak"` -> benar: `"FIX C!"` lalu `"+5 Poin Gratis!"`).
