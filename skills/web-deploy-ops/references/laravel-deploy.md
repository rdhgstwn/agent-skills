# Deploy Guide: Laravel + Inertia + Vue 3 + Postgres/MySQL

Baca referensi ini saat menyiapkan deployment untuk **Golden Stack B (`web-laravel`)** seperti aplikasi LMS, ERP, atau portal bisnis multi-tenant.

---

## Track B — VPS Production (Rekomendasi Utama: Docker + Coolify / Dokploy)

Laravel + Inertia + Vue 3 paling optimal, hemat biaya, dan stabil di VPS dengan Docker (Coolify/Dokploy). Satu VPS dapat menampung beberapa aplikasi sekaligus dengan SSL Let's Encrypt otomatis.

### 1. Komponen Wajib di Production
- **Web Container:** PHP 8.3/8.4 + Nginx/PHP-FPM (atau **FrankenPHP** / `serversideup/php:8.3-fpm-nginx`) + hasil build Vite (`public/build`).
- **Queue Worker:** jalankan `php artisan queue:work --sleep=3 --tries=3 --max-time=3600` (via container terpisah atau Supervisor) agar email, ekspor, dan notifikasi tidak memblokir request web.
- **Scheduler (Cron):** jalankan `php artisan schedule:run` setiap menit (container scheduler `php artisan schedule:work` atau cron job Coolify).
- **Database:** PostgreSQL (atau MySQL/MariaDB untuk proyek eksisting) di jaringan internal Docker — **jangan ekspos port DB ke internet publik**.

### 2. Template `deploy/Dockerfile` (Multi-Stage: Vite Build + PHP-FPM-Nginx)
```dockerfile
FROM node:22-alpine AS assets
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci
COPY resources ./resources
COPY public ./public
COPY vite.config.* tsconfig.json* ./
RUN npm run build

FROM serversideup/php:8.3-fpm-nginx AS app
USER root
RUN install-php-extensions pdo_pgsql pdo_mysql intl bcmath zip gd opcache
WORKDIR /var/www/html
COPY --chown=www-data:www-data . .
COPY --from=assets --chown=www-data:www-data /app/public/build ./public/build
USER www-data
RUN composer install --no-dev --optimize-autoloader --no-interaction
```

### 3. Checklist Startup / Post-Deploy Production
Jalankan secara otomatis saat container rilis (atau pre-deploy hook Coolify):
```bash
php artisan migrate --force
php artisan config:cache
php artisan route:cache
php artisan view:cache
php artisan storage:link || true
```
- Pastikan endpoint healthcheck Laravel (`/up`) aktif dan diarahkan di Coolify/Dokploy.
- Pastikan volume persisten terpasang pada `storage/app` (upload pengguna) agar file tidak hilang saat redeploy, atau gunakan S3/R2/MinIO untuk skalabilitas.

### 4. Environment Variables Wajib Production
- `APP_ENV=production`, `APP_DEBUG=false`, `APP_KEY` (rahasia, jangan di-commit), `APP_URL=https://domain.com`
- `DB_CONNECTION`, `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`
- `SESSION_SECURE_COOKIE=true`, `SESSION_HTTP_ONLY=true`, `SESSION_SAME_SITE=lax`
- `TRUSTED_PROXIES=*` (atau IP proxy Traefik/Caddy agar HTTPS & URL Inertia tidak salah skema `http://`)

### 5. Backup & Rollback di VPS
- Aktifkan backup otomatis harian di Coolify/Dokploy (`pg_dump` / `mysqldump`) + backup folder `storage/app`.
- Uji restore backup secara berkala di container staging lokal (`deploy/docker-compose.yml`).
- Rollback: redeploy image/commit stabil terakhir di Coolify/Dokploy (jangan jalankan `migrate:fresh` atau drop kolom di production).

---

## Track A — Simulasi Lokal & Staging Murah/Gratisan (Sebelum Sewa VPS)

- **Dev & Simulasi Production Lokal:** gunakan `deploy/docker-compose.yml` (App + Postgres/MySQL + Mailpit) agar perilaku container identik dengan VPS nanti.
- **Staging Online Sementara (opsional):** deploy `deploy/Dockerfile` yang sama ke Render / Fly.io (tier hemat/free credit) + database **Neon Postgres** (Free tier). Saat VPS siap, pindahkan `deploy/Dockerfile` yang sama persis ke Coolify/Dokploy tanpa ubah kode.
