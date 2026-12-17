# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.3.0] - 2026-12-18

### Added
- **New Skill #14 `growth-seo`** (`3` modular references + `1` executable CLI: `audit-seo-geo.mjs`):
  - Covers fix-first Technical SEO, WhatsApp/X/Threads OpenGraph unfurl compliance (`1200×630`, `< 300–600 KB`, absolute HTTPS), **AI Search / Generative Engine Optimization (`GEO`, `public/llms.txt`, AI Search Crawler `robots.txt` split, connected `Schema.org` `@graph` Entity JSON-LD)**, database-backed **Programmatic SEO (`pSEO`)** with `>= 40%` differentiation & auto-`noindex` thin-bucket gates, ethical conversion psychology (*Zero-Auth Aha Moment*, *Mastery Gating*), SaaS/Freemium pricing architecture, and statistically valid A/B experimentation.
- **Automated Web Identity & OG Generator (`web-craft/scripts/generate-web-assets.mjs`):** Deterministically renders `icon.svg`, binary `favicon.ico` (`32×32`), `apple-touch-icon.png` (`180×180`), `icon-192.png`, `icon-512.png`, `og-image.png` (`1200×630`), and `manifest.webmanifest` from a single master SVG mark via Playwright Firefox, plus anti-default `shadcn/ui` primitive rules and `CanvasDesign` (`1080×1350` social carousels & posters).
- **Differential PR Security Review & Posture Scanner (`app-security`):** Added `references/differential-review-and-supply-chain.md` (Trail of Bits-inspired `git diff` trust-boundary review, TOCTOU race guards, supply-chain `postinstall` risk, sharp-edge APIs) and executable `scripts/audit_security_posture.sh` (secret scan, lockfile/lifecycle audit, sharp-edges check, and Next.js API route auth inventory).
- **Interactive HTML Web Decks (`doc-studio`):** Expanded `presentations-pptx-beamer.md` with **`FrontendSlides`** (`1600×900` auto-scaled self-contained HTML decks with keyboard presenter shortcuts and `@media print` 1-click vector PDF export).

### Changed
- Updated canonical author website URL across `package.json` and `README.md` to `https://rdhgstwn.my.id`.

## [2.2.3] - 2026-12-17

### Changed
- **Formal SPOK Non-Jargon Legal & Security Copy (`clean-copy/SKILL.md`):** Calibrated Indonesian Privacy Policy, Terms of Service, and account security copy to require **formal, baku, Subjek–Predikat–Objek–Keterangan (SPOK) professional Bahasa Indonesia** (consistent `"Penyelenggara Layanan"` and `"Pengguna / Peserta"` subjects — banning casual slang like *"kamu"*, *"aku"*, *"warnet"*) while simultaneously banning raw IT/cryptography acronyms (`OAuth 2.0 PKCE`, `SHA-256`, `HttpOnly`).
- **1:1 Brand-Vector PDF Transcripts, Split-Panel Auth, & Mobile 3-Step Podium (`web-craft/SKILL.md`):**
  - Requires server-generated `pdf-lib` certificates/score sheets to draw exact 1:1 brand SVG vector paths (`drawSvgPath`), measure word-boundary text wrapping via `font.widthOfTextAtSize` (forbidding fixed character `.slice()`), use institutional transcript tables without AI-coaching paragraphs, and visually verify rendered PNG previews.
  - Requires `/login` pages to stay a calm, focused single centered card (`max-w-[400px]` — forbidding crowded 2-column feature walls or duplicate privacy boxes) and requires Top-3 championship podiums to remain side-by-side 3-step physical columns (`grid-cols-3 items-end`: `#2 · #1 · #3`) on mobile (`375px+`) as well as desktop, followed directly by `#4..N`.

## [2.2.2] - 2026-12-17

### Added
- **Full-Screen Workspace vs Marketing Container Split, Matte CTA & Topbar Accessibility (`web-craft/SKILL.md`):**
  - Separates wide marketing containers (`1360px–1400px` with full-bleed header/footer) from authenticated application workspaces & exam studios (**100% Full-Screen Fluid Desktop** with 1:1 edge-aligned Topbar and **zero marketing footer** inside workspace routes; footers appear strictly on `/`, `/ketentuan`, `/privasi`).
  - Mandates **Solid Matte Primary CTAs** (eliminating convex gradients, `inset 1px white` glass lip highlights, and neon drop-shadow glows), compact **Avatar Dropdown Popovers** (eliminating truncated `@username...` navbar clutter), **8-Feature Topbar Accessibility Popovers** (`Alt+A`, zero floating bottom-corner widgets covering mobile controls), and **Server-Generated Vector A4 PDFs** (`pdf-lib`) over `window.print()`.
- **Plain-Language Legal/Privacy Copy & Anti-Caption Rule (`clean-copy/SKILL.md`):** Bans redundant helper captions under self-evident form inputs/cards, prevents triple-duplication between leaderboard podiums and tables, and requires everyday human language (zero raw protocol/crypto jargon like `OAuth 2.0 PKCE` or `SHA-256`) on user-facing Privacy & Terms pages.

## [2.2.1] - 2026-12-17

### Added
- **Localhost-First UI/UX Iteration Gate (`deploy-ops/SKILL.md` & `web-stack/SKILL.md`):** Holds `git commit`, `git push`, PR creation, and cloud redeploys during pure UI/UX/copy iterations so changes can be reviewed immediately on `localhost` without waiting for cloud builds or overwriting active `next dev` `.next/` directories.
- **Tonal Palette Harmony, Glass Scope, Shape Consistency & Studio Avatar Discipline (`web-craft`):**
  - Prevents clashing solid pitch-black badge blocks (`#18181B`) against chromatic brand CTAs (Cobalt/Emerald) by pairing tonal Midnight Navy-Slate ink (`#18203B`) with Cool-Slate chips (`#E7ECF7`) and balanced Deep Charcoal-Slate dark mode (`#0D1017` / `#151A24`).
  - Scopes frosted glass strictly to structural planes (sticky header `≥ 0.94` Light opacity, floating showcases, modals) while keeping secondary buttons, header login links, and chips flat and unembossed (no graph-paper grid wallpaper across white canvases).
  - Enforces uniform corner families (`12px / 8px / 6px` — forbidding oval `rounded-full` navbar capsules mixed with square-rounded cards), desktop viewport section framing (`lg:min-h-[calc(100dvh-4rem)]` + navbar scroll-spy), open monochrome emblem trust strips, and brand-harmonized squircle vector avatars.

## [2.2.0] - 2026-12-17

### Added
- **Zero AI-Slop Visual Guardrails (`web-craft/SKILL.md` & `brand-identity-and-logo-to-web.md`):** Hard ban on decorative `<Sparkles />` (`✨`) icons, `40×40` pastel icon-box feature grids (replaced by functional Bento Mini-UI previews & typographic monogram codes), pale accent-on-pastel-accent button/badge washes (`bg-accent-soft text-accent`), and plain HTML-typed logo text next to bespoke vector marks (requires unified **Custom Vector SVG Wordmarks** with shared geometric cuts and optical kerning).
- **Apple iOS Dark Mode & 3-Condition Frosted Liquid Glass (`design-systems-and-tokens.md` & `dashboard-and-motion-craft.md`):** Standardized neutral Space Obsidian (`#09090B`) + elevated iOS Graphite surfaces (`#1C1C1E` / `#2C2C2E`) instead of navy-purple dark themes, documented the 3 optical requirements for living frosted glass (translucent layered fill with `≥ 0.86` sticky Light navbar opacity, `inset 0 1px 0` top specular rim, and subtle ambient refraction backdrop), and upgraded motion curves to tactile spring `cubic-bezier(0.19, 1, 0.22, 1)`.
- **Anti-Hand-Holding UI Banner Ban (`clean-copy/SKILL.md`):** Explicit ban on instructional banners or all-caps labels explaining how to click self-evident filter tabs or subtest chips.

## [2.1.0] - 2026-12-16

### Added
- New Skill #13 **`product-ops`** covering startup product discovery, MVP scoping (*MoSCoW*, *Impact vs Effort*, *build vs buy*, PMF metrics), project management (*vertical-slice* milestones, *scope creep* Change Request control, handoff, risk register), and end-to-end QA/UAT & pre-flight launch checklists (`3` modular references).
- Added 2 new on-demand craft references to **`web-craft`** (`11` references total):
  - `references/brand-strategy-and-rebranding.md`: positioning statement, 4 Brand Architecture models, Brand Refresh vs Full Rebrand, Brand Equity Audit, and 3-phase rollout.
  - `references/ai-product-ux.md`: probabilistic UI design, calibrated trust & source grounding, Human-in-the-Loop diff/review patterns, streaming micro-states, and contextual hybrid AI UX.
- Expanded **`mobile-flutter`** (`references/adaptive-mobile-ui-ux.md`) with modern App Design patterns: skippable onboarding, bottom sheet vs modal ergonomics, just-in-time permission priming, and gesture/haptic feedback.

### Changed
- Aligned cross-skill boundaries across `web-stack`, `mobile-flutter`, `web-craft`, and `product-ops` so every phase from discovery to launch has one clear owner with zero overlap.

## [2.0.1] - 2026-12-16

### Added
- Added **UI Copy Economy (*Zero-Function* & *Anti-Echo*)** guardrails to `clean-copy` (`SKILL.md` and `references/phrases-id.md`): forbids decorative subtitles under self-explanatory headings, echoing facts/regulations twice in one viewport, duplicating sidebar navigation as redundant header buttons, or narrating buttons already visible below.

### Fixed
- Removed a duplicate anti-brochure bullet line in `skills/clean-copy/SKILL.md`.

## [2.0.0] - 2026-12-16

### Added
- 4 new domain skills expanding the suite to **12 compact, zero-overlap playbooks**:
  - `web-3d`: Three.js + React Three Fiber (R3F + Drei), `GLB/Draco/KTX2` asset optimization, `GSAP`/scroll choreography, 3D WebGIS (`MapLibre/Deck.gl/CesiumJS`), WebGL memory hygiene, & mobile fallbacks.
  - `python-ops`: FastAPI + Pydantic v2 service architecture, async vs CPU-bound offloading, geospatial Python (`GeoPandas`/`Rasterio`/`GDAL` windowed reads), Linux CLI automation, & structured AI/RAG services.
  - `db-core`: PostgreSQL & PostGIS schema modeling, zero-downtime Expand-Contract migrations (Drizzle/Eloquent/Alembic), B-Tree/GIN/GIST indexing, `EXPLAIN ANALYZE`, multi-tenant RLS, pooling, `pg_dump` backup verification, & MySQL 8 bridge.
  - `app-security`: Proactive secure-by-design controls covering Auth/Session/RBAC, anti-IDOR/BOLA, OWASP Web/API/Mobile guardrails, CSP/SSRF/upload safety, secrets hygiene, Indonesia UU PDP & SPBE compliance, & Linux/Docker/Nginx hardening.
- Added static Astro architecture reference (`web-stack/references/stack-astro-static.md`) for fast zero-JS marketing/content sites.

### Changed (Breaking — Compact Skill Identifiers)
- Standardized all 8 existing skill directories, frontmatter `name` fields, and cross-references to compact, non-template 1–2 word identifiers:
  - `fullstack-project-blueprint` -> `web-stack`
  - `web-design-archetypes` -> `web-craft`
  - `figcraft-design` -> `figcraft`
  - `mobile-app-blueprint` -> `mobile-flutter`
  - `qgis-gis-workflow` -> `gis-spatial`
  - `web-deploy-ops` -> `deploy-ops`
  - `document-writing-suite` -> `doc-studio`
  - `stop-slop-id` -> `clean-copy`
- Updated CLI references across `web-stack`, `gis-spatial`, and `doc-studio` to prioritize `playwright-cli --browser=firefox`, `cli-anything-qgis`, and `cli-anything-libreoffice`.

## [1.4.0] - 2026-12-16

### Added
- Expanded `web-design-archetypes` into a complete end-to-end web craft & branding system (9 progressive-disclosure references total) with 3 new on-demand guides:
  - `references/brand-identity-and-logo-to-web.md`: responsive logo systems (primary, secondary, monogram, favicon/app icon), construction geometry & clear space, voice vs tone, messaging hierarchy, unified shape language & icon grids, product UI framing, and web identity launch assets.
  - `references/art-direction-catalog.md`: 8 cross-industry non-neon visual art direction recipes (`swiss-apple-clean`, `fintech-institutional`, `ai-devtool-contrast`, `enterprise-modular`, `cybersecurity-command`, `editorial-studio`, `consumer-story`, `civic-institutional`), 5 distinct hero composition variants (A–E), and the 4-coordinate Anti-Repetition Contract.
  - `references/ux-architecture-flows-and-seo.md`: 5-phase UX audit & website redesign workflow, IA/mega-menu ergonomics, pricing/onboarding/checkout/search UX, mandatory empty/skeleton/error/modal states, technical SEO (HTML semantics, content parity, JSON-LD, 301 redirects), Core Web Vitals targets, and 7-state design-to-dev handoff contract.

## [1.3.0] - 2026-12-16

### Added
- Expanded `web-design-archetypes` with 3 modular agency-grade craft references distilled from modern product design agency practices:
  - `references/design-systems-and-tokens.md`: 8pt spacing scale, 12-column responsive grid, 3-layer design tokens, Atomic Design mapping, Major Third `1.25` typography scale, and dark-mode surface elevation rules (zero `#000` halation).
  - `references/hero-conversion-and-ux.md`: 3-second above-the-fold hero rules, Dual-CTA headers, Fitts's Law CTA & form friction reduction, functional conversion footers, and agency case-study narrative arc.
  - `references/dashboard-and-motion-craft.md`: Strategic/Analytical/Operational dashboard typologies, progressive disclosure, chart selection discipline, and purposeful microinteraction timing budgets (`100–450ms`, `prefers-reduced-motion`).

## [1.2.0] - 2026-12-15

### Added
- New modular skill `web-design-archetypes` covering 6 distinct category-specific web architectures (`editorial-portfolio`, `product-landing`, `catalog-directory`, `focused-workspace`, `institutional-portal`, `spatial-command`) with explicit header/footer patterns, 95/5 non-neon color systems, font pairings, mobile-friendly touch ergonomics, WCAG 2.2 AA contrast floors, and Core Web Vitals guardrails.
- Tightened `stop-slop-id` with explicit anti-brochure rules for internal application UI microcopy.

## [1.1.0] - 2026-12-15

### Added
- Zero-dependency Node.js ESM CLI installer (`@rdhgstwn/agent-skills`, `bin/cli.mjs`) supporting `list`, `info <skill>`, and `install <skill|--all> [--dir <path>] [--force]`.
- Automated `node --test` suite (`test/cli.test.mjs`) validating frontmatter discovery, installation, overwrite guards, and path-traversal protection.
- GitHub Actions CI workflow (`.github/workflows/ci.yml`) testing on Node.js 20 & 22 plus `npm pack --dry-run`.
- GitHub Actions release automation (`.github/workflows/publish-package.yml`) publishing `@rdhgstwn/agent-skills` to GitHub Packages (`https://npm.pkg.github.com`) on every published release.

## [1.0.0] - 2026-12-15

### Added
- Consolidated 7 modular AI coding agent skills into a single public monorepo (`fullstack-project-blueprint`, `figcraft-design`, `web-deploy-ops`, `mobile-app-blueprint`, `qgis-gis-workflow`, `document-writing-suite`, `stop-slop`).
- Included 8 automated verification and audit scripts across Next.js, Laravel, Flutter, QGIS/GEE, LaTeX/DOCX/XLSX, and EN/ID prose quality checks.
- Added English README with official technology badges, installation guide, and repository overview.

[2.1.0]: https://github.com/rdhgstwn/agent-skills/compare/v2.0.1...v2.1.0
[2.0.1]: https://github.com/rdhgstwn/agent-skills/compare/v2.0.0...v2.0.1
[2.0.0]: https://github.com/rdhgstwn/agent-skills/compare/v1.4.0...v2.0.0
[1.4.0]: https://github.com/rdhgstwn/agent-skills/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/rdhgstwn/agent-skills/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/rdhgstwn/agent-skills/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/rdhgstwn/agent-skills/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/rdhgstwn/agent-skills/releases/tag/v1.0.0
