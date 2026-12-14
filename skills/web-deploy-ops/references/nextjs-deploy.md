# Deploy Guide: Next.js (App Router + TS + Drizzle + Postgres)

Baca referensi ini saat menyiapkan deployment untuk **Golden Stack A (`web-nextjs`)**.

---

## Track A — Gratisan / Portfolio / MVP (Vercel + Neon Postgres)

Ideal untuk portfolio, landing page, blog, dan MVP SaaS.

1. **Konfigurasi Build:**
   - Pastikan `npm run build` dan `npx tsc --noEmit` lulus lokal.
   - Untuk Tier 1 statis (tanpa DB), cukup hubungkan repo Git ke **Vercel** (Hobby) atau **Cloudflare Pages/Workers** — tidak perlu `DATABASE_URL`.
2. **Database (Tier 2 dengan Neon):**
   - Gunakan **Pooled connection string** (`-pooler`) untuk `DATABASE_URL` runtime serverless.
   - Gunakan **Direct connection string** (`DIRECT_URL`) khusus untuk `drizzle-kit migrate`.
3. **Environment Variables Wajib (di Dashboard Platform):**
   - `DATABASE_URL` (pooled), `DIRECT_URL` (migrasi)
   - `BETTER_AUTH_SECRET` (min 32 byte acak) & `BETTER_AUTH_URL` (domain HTTPS produksi)
   - `NEXT_PUBLIC_APP_URL`
4. **Alur Rilis:**
   - Preview branch PR → uji UI & migrasi → merge ke `main` → auto-deploy → cek `/api/health`.

---

## Track B — VPS Production (Docker + Coolify / Dokploy)

Ideal untuk kontrol penuh, biaya tetap murah, atau menggabungkan banyak proyek di 1 VPS.

### 1. Aktifkan Mode Standalone di `next.config.ts`
```ts
const nextConfig = {
  output: 'standalone',
};
export default nextConfig;
```

### 2. Template `deploy/Dockerfile` (Multi-Stage, Ringan, Non-Root)
```dockerfile
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci

FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
RUN addgroup -S nodejs && adduser -S nextjs -G nodejs
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
USER nextjs
EXPOSE 3000
ENV PORT=3000 HOSTNAME="0.0.0.0"
CMD ["node", "server.js"]
```

### 3. Deploy di Coolify / Dokploy
- Pilih source Git repo, set Dockerfile path ke `deploy/Dockerfile`, port `3000`.
- Set Healthcheck ke `/api/health`.
- Tambahkan layanan PostgreSQL managed di Coolify/Dokploy (jaringan internal Docker, jangan ekspos port `5432` ke publik) dan aktifkan **Scheduled Backup** harian.
- Jalankan migrasi Drizzle (`npx drizzle-kit migrate`) lewat pre-deploy command atau job sekali jalan sebelum switch traffic.

### 4. Rollback Cepat
- **Vercel:** klik *Rollback* ke deployment stabil sebelumnya di dashboard.
- **Coolify / Dokploy:** pilih deployment/image tag sebelumnya lalu klik *Redeploy*.
