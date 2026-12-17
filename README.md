# Agent Skills (`rdhgstwn/agent-skills`)

<p>
  <img src="https://img.shields.io/badge/Skills-14_Compact_Playbooks-1D4ED8?style=flat" alt="14 Compact Playbooks" />
  <img src="https://img.shields.io/badge/Package-%40rdhgstwn%2Fagent--skills-047857?style=flat" alt="GitHub Package" />
  <img src="https://img.shields.io/badge/Agents-Antigravity_%7C_Claude_Code_%7C_Cursor_%7C_Gemini_CLI-334155?style=flat" alt="Compatible Agents" />
  <a href="https://github.com/rdhgstwn/agent-skills/actions/workflows/ci.yml"><img src="https://github.com/rdhgstwn/agent-skills/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <img src="https://img.shields.io/badge/License-MIT-047857?style=flat" alt="MIT License" />
</p>

A curated suite of **14 compact, zero-overlap `SKILL.md` playbooks**, reference contracts, and deterministic verification scripts for AI coding agents. Built around **progressive disclosure** — keeping initial prompt metadata lightweight while loading deep references and CLI scripts strictly on demand.

Built and maintained by **[Ridho Gustiawan](https://rdhgstwn.my.id)** (`@rdhgstwn`).

---

## Skills Catalog (Grouped by Domain)

| Group | Skill | What It Covers | Scripts |
| :--- | :--- | :--- | :--- |
| **Product & Growth** | **[product-ops](./skills/product-ops/SKILL.md)** | Startup product discovery, Design Sprint validation, MVP scoping (*MoSCoW*), *vertical-slice* milestones, *scope creep* Change Request control, design-to-dev handoff, & end-to-end QA/UAT launch matrix | — |
| **Product & Growth** | **[growth-seo](./skills/growth-seo/SKILL.md)** | Technical SEO audit, **AI Search / GEO (`llms.txt`, Entity JSON-LD for ChatGPT/Gemini/Perplexity)**, database-driven Programmatic SEO (`pSEO`), ethical conversion psychology, pricing/paywall strategy, & A/B experimentation | `audit-seo-geo.mjs` |
| **Web & 3D** | **[web-stack](./skills/web-stack/SKILL.md)** | Architecture & delivery workflow for **Next.js** (TS + Drizzle), **Laravel** (Inertia + Vue 3), and **Astro** (fast static content), plus 4-viewport Firefox QA (`playwright-cli`) | `audit-4viewports.mjs` |
| **Web & 3D** | **[web-craft](./skills/web-craft/SKILL.md)** | 6 web layout architectures, 8 cross-industry non-neon art directions, brand strategy/rebranding, responsive logo-to-web systems, 8pt/12-col tokens, anti-default `shadcn/ui`, canvas posters/carousels, hero CRO, UX flows/states, **AI product UX**, & Core Web Vitals | `generate-web-assets.mjs` |
| **Web & 3D** | **[web-3d](./skills/web-3d/SKILL.md)** | Interactive browser 3D with **Three.js + React Three Fiber**, `GLB/Draco/KTX2` asset budgets, `GSAP`/scroll choreography, 3D GIS (`MapLibre/Deck.gl/CesiumJS`), & 2D mobile fallbacks | — |
| **Design** | **[figcraft](./skills/figcraft/SKILL.md)** | Live visual UI/UX canvas workflow with FigCraft MCP/CLI, `design/` organization, PNG self-checks, token handoff, & `compare_design` QA | — |
| **Mobile** | **[mobile-flutter](./skills/mobile-flutter/SKILL.md)** | Cross-platform Android & iOS architecture for **Flutter/Dart** (Riverpod/BLoC), REST/Sanctum API integration, offline-first sync, & build checks | `audit_mobile_project.sh` |
| **GIS & Python** | **[gis-spatial](./skills/gis-spatial/SKILL.md)** | End-to-end QGIS (`cli-anything-qgis` PyQGIS/`qgis_process` + QGIS MCP) & multi-sensor Google Earth Engine SOP: Indonesia UTM CRS, GeoPackage QA, KLHK/MapBiomas/RTRW symbology, hydrology, & print layouts | `init_gis_project.sh`, `inspect_gpkg.py`, `audit_excel_outputs.py` |
| **GIS & Python** | **[python-ops](./skills/python-ops/SKILL.md)** | **FastAPI** + Pydantic v2 services, async vs CPU-bound offloading, geospatial Python (`GeoPandas`/`Rasterio`/`GDAL`), Linux CLI automation, & structured AI/RAG services | — |
| **Data & Security** | **[db-core](./skills/db-core/SKILL.md)** | **PostgreSQL & PostGIS** schema modeling, zero-downtime Expand-Contract migrations (Drizzle/Eloquent/Alembic), B-Tree/GIN/GIST indexing, `EXPLAIN ANALYZE`, multi-tenant RLS, pooling, backups, & MySQL 8 bridge | — |
| **Data & Security** | **[app-security](./skills/app-security/SKILL.md)** | Proactive secure-by-design controls: Auth/Session/RBAC, anti-IDOR/BOLA, OWASP Web/API/Mobile guardrails, differential `git diff` review, supply-chain & sharp-edges hygiene, Indonesia **UU PDP & SPBE** compliance, & Linux/Docker/Nginx hardening | `audit_security_posture.sh` |
| **Delivery & Docs** | **[deploy-ops](./skills/deploy-ops/SKILL.md)** | Production release SOP for Next.js, Laravel, Astro & FastAPI across Vercel/Cloudflare/Neon and self-hosted Linux VPS (Docker/Coolify/Caddy/Nginx), smoke tests & rollback | — |
| **Delivery & Docs** | **[doc-studio](./skills/doc-studio/SKILL.md)** | Multi-format document authoring (LaTeX/PDF, `cli-anything-libreoffice`, DOCX, PPTX, interactive HTML `FrontendSlides`, formula-driven XLSX/RAB, CSV) with zero fabrication and automated QA | `check_doc_env.sh`, `check_bib_keys.py`, `audit_xlsx.py` |
| **Delivery & Docs** | **[clean-copy](./skills/clean-copy/SKILL.md)** | Bilingual (English & Bahasa Indonesia) writing rules to remove predictable AI phrasing and promotional brochure tone from docs and UI microcopy | — |

---

## Installation

### Option 1 — Install via Agent Skills CLI (Recommended)

```bash
# Install interactively or pull everything
npx skills add rdhgstwn/agent-skills

# Install a single compact skill
npx skills add rdhgstwn/agent-skills --skill gis-spatial
```

### Option 2 — Install via Bundled Zero-Dependency CLI (`@rdhgstwn/agent-skills`)

Published automatically to [GitHub Packages](https://github.com/rdhgstwn/agent-skills/packages) on every release:

```bash
# List all 14 bundled skills
npx --registry=https://npm.pkg.github.com @rdhgstwn/agent-skills list

# Inspect references & scripts inside a skill
npx --registry=https://npm.pkg.github.com @rdhgstwn/agent-skills info gis-spatial

# Install one or all skills into ./.agents/skills
npx --registry=https://npm.pkg.github.com @rdhgstwn/agent-skills install web-craft growth-seo gis-spatial
npx --registry=https://npm.pkg.github.com @rdhgstwn/agent-skills install --all --dir ./.agents/skills
```

### Option 3 — Clone & Symlink Manually (Antigravity / Claude Code / Cursor / Gemini CLI)

```bash
git clone https://github.com/rdhgstwn/agent-skills.git ~/.agent-skills

# Global microcopy skill
ln -s ~/.agent-skills/skills/clean-copy ~/.gemini/config/skills/clean-copy

# Per-project domain skills
mkdir -p .agents/skills
ln -s ~/.agent-skills/skills/web-stack .agents/skills/web-stack
```

---

## Design Principles

1. **Compact, Zero-Overlap Boundaries:** Every discipline (Product/PM/QA, Growth/SEO/GEO, Stack, Craft/Brand/AI UX, 3D, Canvas, Mobile, GIS, Python, Database, Security, Deploy, Docs, Copy) has exactly one owner skill.
2. **Progressive Disclosure First:** Each `SKILL.md` stays compact (~40–120 lines) and routes strictly on-demand to focused `references/*.md` files.
3. **Deterministic Scripts Over Prose:** Static checks, GeoPackage audits, Excel formula audits, BibTeX checks, 4-viewport Firefox audits, SEO/GEO checks, web icon/OG generation, and security posture checks run as real CLI commands.
4. **Cross-Agent Standard:** Uses the standard `skills/<skill-id>/SKILL.md` structure compatible with `npx skills`, Antigravity, Claude Code, Cursor, Codex, and Gemini CLI.
