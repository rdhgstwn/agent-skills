# Differential PR Security Review, Supply-Chain Risk & Sharp-Edge Guardrails

Disarikan dari metodologi audit berbasis kode sumber (*Trail of Bits style*) untuk mencegah regresi keamanan pada setiap `git diff` sebelum *commit/push* ke produksi — melengkapi skill global `security-audit` tanpa tumpang tindih.

---

## 1. Differential Security Review (`git diff` Pra-Rilis 60 Detik)

Sebagian besar celah produksi muncul bukan pada arsitektur awal, melainkan ketika fitur baru ditambahkan terburu-buru. Sebelum `git push` atau *merge*, periksa `git diff` terhadap **5 pertanyaan batas kepercayaan (*Trust Boundary*)**:

1. **Endpoint / Server Action Baru Tanpa Penjaga Sesi & Kepemilikan?**
   - Apakah *diff* menambah file `src/app/api/**/route.ts`, fungsi `"use server"`, `Route::post(...)`, atau `@router.post(...)`?
   - Pastikan **baris pertama** memanggil pemeriksaan sesi + role + filter `WHERE user_id = session.userId` (anti-IDOR/BOLA). Jangan pernah mempercayai `userId` atau `role` yang dikirim dari JSON body klien!
2. **Race Condition & State Transition Bypass (*TOCTOU*)?**
   - Pada aksi bernilai tinggi (mengumpulkan skor ujian, klaim kupon/poin, potong saldo, *strike* pengawas ujian), gunakan transaksi atomik atau `UPDATE ... WHERE status = 'IN_PROGRESS' RETURNING *` agar *double-submit* paralel tidak menggandakan skor/transaksi.
3. **Perubahan Kueri Data & Serialisasi Respons?**
   - Apakah ada kolom sensitif baru (`password_hash`, `token`, `email` pribadi peserta lain di API *leaderboard* publik, kunci soal/jawaban `correctOption` sebelum sesi ujian selesai!) yang ikut terbawa lewat `SELECT *`?
4. **Relaksasi Konfigurasi Keamanan (*Insecure Defaults*)?**
   - Pastikan tidak ada perubahan sementara saat debugging yang tertinggal: `CORS: *` bersama `credentials: true`, `NODE_TLS_REJECT_UNAUTHORIZED=0`, `csrf` dimatikan, atau log `console.log(env)` / token.
5. **Dependensi Baru di `package.json` / `pyproject.toml` / `composer.json`?**
   - Jalankan pemeriksaan *Supply Chain* di Bagian 2 sebelum mengunci *lockfile*.

---

## 2. Supply-Chain Risk & Dependency Hygiene

Paket pihak ketiga di npm/PyPI adalah vektor serangan rantai pasok (*malicious postinstall*, *typosquatting*, *account takeover*):

1. **Audit Sebelum Menambah Paket Baru:**
   - Periksa ejaan eksak nama paket (waspada *typosquatting* seperti `crossenv` vs `cross-env`, `python-dotenv` vs paket palsu).
   - Tolak paket kecil yang bisa ditulis sendiri dalam `< 30 baris` kode standar Node/Python.
2. **Waspadai Lifecycle Scripts (`preinstall` / `install` / `postinstall`):**
   - Periksa paket baru yang menjalankan skrip shell/binary otomatis saat `npm install` (`jq '.packages | to_entries[] | select(.value.hasInstallScript == true)' package-lock.json`).
3. **Kunci *Lockfile* & Jalankan Audit Otomatis:**
   - Selalu komit `package-lock.json` / `pnpm-lock.yaml` / `uv.lock` / `composer.lock` dan gunakan `npm ci` di CI/CD.
   - Jalankan `npm audit --omit=dev` / `pip-audit` / `composer audit` sebagai gerbang rilis.

---

## 3. Katalog *Sharp Edges* & *Insecure Defaults* (Wajib Dihindari)

| Stack / Area | *Sharp Edge* (Berbahaya walau Tampak Normal) | Pola Pengganti Aman |
| :--- | :--- | :--- |
| **Next.js / React** | `dangerouslySetInnerHTML`, menaruh rahasia di variabel berawalan `NEXT_PUBLIC_*`, mengandalkan `middleware.ts` saja tanpa cek sesi di DAL/query | Sanitasi ketat (`DOMPurify`) atau render komponen aman; simpan rahasia tanpa prefix `NEXT_PUBLIC_`; verifikasi sesi di fungsi query/mutasi |
| **SQL / Drizzle / ORM** | `sql.raw(\`... \${input}\`)`, `DB::raw("... $input")` | Selalu gunakan *parameterized template* `sql\`... \${input}\`` atau *prepared bindings* |
| **JWT & OAuth** | Menerima algoritma `"none"`, tidak memvalidasi parameter `state` + `PKCE code_verifier` pada callback OAuth, menyimpan token di `localStorage` | Kunci algoritma eksplisit, simpan `state` + `verifier` di cookie `HttpOnly; Secure; SameSite=Lax` berumur pendek (`10 menit`) |
| **Redirect & Fetch** | `redirect(req.query.next)` ke URL eksternal bebas (*Open Redirect*); `fetch(req.body.url)` langsung ke IP internal `169.254.169.254` / `127.0.0.1` (*SSRF*) | Izinkan hanya *relative path* yang diawali `/` (dan bukan `//`); blokir rentang IP privat/link-local sebelum melakukan outbound HTTP fetch |
| **Anti-Cheat / Game / CAT** | Mengirim kunci jawaban (`isCorrect`, `explanation`) ke browser saat sesi ujian masih berlangsung (`status === "IN_PROGRESS"`) | Filter payload soal di server agar hanya mengirim teks soal & opsi `A..E`; hitung skor 100% di server saat submit |
