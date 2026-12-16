# Dashboard UI Architecture & Purposeful Motion Craft

Panduan merancang antarmuka padat data (dashboard, portal admin, aplikasi kerja) serta tata bahasa animasi dan mikro-interaksi yang terasa profesional, cepat, dan tidak norak.

---

## 1. Tiga Tipologi Dashboard (Jangan Dicampur Sembarangan)

Sebelum menyusun widget, tentukan jenis dashboard yang sedang dibangun:

| Tipologi | Fokus Pengguna | Pola Tata Letak Ideal |
| :--- | :--- | :--- |
| **Strategic** | Pimpinan / eksekutif memantau KPI jangka panjang | Ringkasan metrik atas yang sangat bersih + tren makro (maks. 4–5 metrik inti) |
| **Analytical** | Analis menggali data, membandingkan periode/wilayah | Filter bar jelas + visualisasi utama dominan + tabel perbandingan di bawah/samping |
| **Operational** | Operator/teknisi memantau tiket, ujian, status server *real-time* | Daftar antrean/aksi utama di kolom kiri (`1.45fr`) + status/referensi ringkas di kanan (`1fr`) |

---

## 2. Prinsip Anti-Overload untuk Dashboard Padat Data

1. **Hierarki Kiri-Atas:** Letakkan indikator paling krusial di area pandang pertama (kiri-atas), bukan disembunyikan di bawah banner dekoratif.
2. **Progressive Disclosure (Buka Bertahap):** Jangan tumpahkan semua kolom, grafik, dan aksi sekaligus ke 1 layar. Gunakan drawer detail, tab, filter cepat, dan akordeon untuk informasi sekunder.
3. **Pengelompokan Kontekstual Tanpa Card-itis:** Kelompokkan metrik yang memang berkaitan memakai garis hairline (`border-y divide-x`) dan judul seksi yang rapi — bukan membungkus setiap angka dengan kartu abu-abu tebal.
4. **Visualisasi Data Sesuai Cerita:**
   - **Line / Area Chart:** Tren lintas waktu.
   - **Bar / Column Chart:** Perbandingan antar kategori.
   - **Donut / Progress Bar:** Proporsi sederhana (maks. 5 kategori — hindari pie chart 12 warna).
   - **Tabel Data:** Wajib *Dual-View* (stacked hairline list di HP, tabel `tabular-nums` rata kanan di desktop).

---

## 3. Tata Bahasa Animasi & Mikro-Interaksi

Animasi **bukan hiasan** — setiap gerak harus menjalankan minimal 1 dari 3 fungsi ini:
1. **Konfirmasi Instan (*Feedback*):** Hover state, perubahan warna klik, tombol berubah ke status `Menyimpan...`, atau toast sukses agar pengguna yakin sistem merespons dan tidak klik ganda.
2. **Kontinuitas Spasial (*Spatial Continuity*):** Modal, drawer, dropdown, dan akordeon bergerak dari arah pemicunya agar pengguna tidak kehilangan orientasi konteks.
3. **Panduan Fokus (*Attention Cue*):** Perpindahan tab garis bawah aktif, highlight baris baru, atau indikator timer kritis — halus dan tidak mengganggu konsentrasi kerja.

### Anggaran Waktu & Kurva Gerak (*Motion Budget*)

| Jenis Interaksi | Durasi Ideal | Easing | Catatan |
| :--- | :---: | :--- | :--- |
| Hover, focus, tombol, toggle, tab pill | `140–220ms` | `cubic-bezier(0.19, 1, 0.22, 1)` | Pegas taktil tegas: angkat `-1.5px` s.d. `-3px`, tekan `scale(0.98)`, tegaskan *border* kaca |
| Dropdown, akordeon, tooltip | `160–220ms` | `cubic-bezier(0.19, 1, 0.22, 1)` | Ringkas dan responsif tanpa pantulan lembek |
| Drawer, modal, transisi panel | `220–300ms` | `cubic-bezier(0.19, 1, 0.22, 1)` | Menjaga kontinuitas spasial |
| Editorial scroll reveal (landing/portofolio) | `380–520ms` | `cubic-bezier(0.19, 1, 0.22, 1)` | Sekali masuk disertai `scale(0.988 → 1)`, jangan ulang tiap scroll naik-turun |

- **Wajib hormati aksesibilitas:** Selalu sediakan `@media (prefers-reduced-motion: reduce)` agar seluruh gerak berat otomatis turun menjadi fade sederhana atau transisi instan.
- **Jangan animasikan properti pemicu layout reflow** (`width`, `height`, `top`, `left`); prioritaskan `transform` dan `opacity` demi skor **INP** dan **CLS** yang bersih.
