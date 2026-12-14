# Stack Adapter: Next.js (App Router) + TypeScript + Drizzle + Postgres

Standar **Golden Stack A** (satu bahasa TypeScript end-to-end, nol tumpang tindih):
- **Framework:** Next.js (App Router) + React + TypeScript (`strict: true`)
- **UI & Styling:** Tailwind CSS + `shadcn/ui` (semantic CSS tokens dari `design/design-tokens.json`)
- **Database & ORM:** PostgreSQL (Docker lokal / Neon Cloud) + **Drizzle ORM** (`drizzle-kit`)
- **Validasi:** **Zod** (Single Source of Truth untuk form, Server Actions, & Route Handlers)
- **Auth *(Tier 2 saja)*:** **Better Auth** (open-source, adapter Drizzle/Postgres, nol vendor lock-in)
- **Testing:** **Vitest** (unit & integration) + **Playwright** (E2E & audit 4 viewport)

> Untuk **Tier 1 (Landing Page / Portfolio)** tanpa database atau login, lewati folder `src/core/db/`, `src/core/auth/`, dan `src/modules/`.

---

## 1. Struktur Modular Feature-First

```text
src/
├── app/                               # Next.js App Router (tipis: routing, layout, metadata SEO, auth gate)
├── core/
│   ├── auth/                          # Better Auth config, session helper, RBAC guard, TenantContext
│   ├── db/                            # Drizzle client, schema index, scoped tenant query helper
│   ├── domain/                        # Single Source of Truth: enums, pure calculators, formatters
│   └── validation/                    # Shared Zod schemas (dipakai API/Server Actions & Form)
├── components/
│   ├── layout/AppShell.tsx            # 4-Device shell (Mobile, Tablet, Desktop, TV/4K)
│   ├── data/DataTableCard.tsx         # Dual-view (Desktop Table + Mobile Card + Sticky col)
│   ├── data/PaginationNav.tsx         # Anti-overflow pagination
│   └── ui/                            # shadcn/ui berbasis semantic CSS tokens
└── modules/
    └── <domain-module>/               # Mis. billing, courses, orders, reporting
        ├── actions.ts                 # Server Actions / use-cases (1 fungsi = 1 tugas bisnis)
        ├── policies.ts                # Authorization & tenant ownership checks
        ├── queries.ts                 # Scoped Drizzle queries
        ├── schemas.ts                 # Zod input/output contracts
        └── components/                # UI khusus modul
```

**Aturan Batas Modul:**
- Modul A dilarang mengimpor langsung `queries.ts` internal Modul B; gunakan fungsi ekspor publik modul atau domain helper bersama.
- Aktifkan `"strict": true` dan `"noUncheckedIndexedAccess": true` di `tsconfig.json`.
- Batasi ukuran file (`≤ 400` baris, ideal `≤ 150` baris) dan fungsi (`≤ 80` baris, ideal `≤ 35` baris).

---

## 2. Isolasi Multi-Tenant di Drizzle ORM + PostgreSQL *(Tier 2)*

- **Server-Side Tenant Context:** Selalu turunkan `tenantId` dari sesi server (`auth.api.getSession()`), **jangan** dari `searchParams` atau body form client.
- **Scoped Query Helper:** Buat helper `tenantScope(table, tenantId)` yang mewajibkan `eq(table.tenantId, tenantId)` pada setiap `select`, `update`, dan `delete`.
- **Database Composite Foreign Key (Drizzle Schema):**

```ts
import { pgTable, text, uniqueIndex, foreignKey, index } from 'drizzle-orm/pg-core';

export const parentRecords = pgTable(
  'parent_records',
  {
    id: text('id').primaryKey(),
    tenantId: text('tenant_id').notNull(),
    title: text('title').notNull(),
  },
  (t) => [
    uniqueIndex('parent_records_id_tenant_uq').on(t.id, t.tenantId),
    index('parent_records_tenant_idx').on(t.tenantId),
  ],
);

export const childRecords = pgTable(
  'child_records',
  {
    id: text('id').primaryKey(),
    tenantId: text('tenant_id').notNull(),
    parentId: text('parent_id').notNull(),
  },
  (t) => [
    foreignKey({
      columns: [t.parentId, t.tenantId],
      foreignColumns: [parentRecords.id, parentRecords.tenantId],
      name: 'child_records_parent_tenant_fk',
    }).onDelete('restrict'),
    index('child_records_tenant_parent_idx').on(t.tenantId, t.parentId),
  ],
);
```

---

## 3. Single Source of Truth dengan Zod & Pure Domain Functions

- Definisikan status & enum menggunakan `as const` + `z.enum(...)` di `src/core/domain/` sehingga tipe TypeScript, validasi form, validasi API, dan label UI berasal dari 1 sumber.
- Tulis seluruh rumus bisnis sebagai **pure TypeScript functions** di `src/core/domain/` agar mudah diuji dengan Vitest dan konsisten antara UI, API, serta ekspor CSV/XLSX/PDF.

---

## 4. Standar `.vscode/extensions.json` (Kompatibel Open VSX & VS Code)

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "bradlc.vscode-tailwindcss",
    "usernamehw.errorlens",
    "EditorConfig.EditorConfig"
  ]
}
```

---

## 5. Gate Verifikasi Per Fase (Next.js / TS)

```bash
npx tsc --noEmit                      # Strict TypeScript check
npm run lint                          # ESLint (larang console.log di src/ kecuali logger)
npm run test                          # Vitest unit + cross-role integration tests
npm run build                         # Production Next.js build check
```
