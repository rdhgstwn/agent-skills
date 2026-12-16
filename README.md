# Agent Skills (`rdhgstwn/agent-skills`)

<p>
  <img src="https://img.shields.io/badge/Skills-8_Modular_Playbooks-1D4ED8?style=flat" alt="8 Modular Playbooks" />
  <img src="https://img.shields.io/badge/Package-%40rdhgstwn%2Fagent--skills-047857?style=flat" alt="GitHub Package" />
  <img src="https://img.shields.io/badge/Agents-Antigravity_%7C_Claude_Code_%7C_Cursor_%7C_Gemini_CLI-334155?style=flat" alt="Compatible Agents" />
  <a href="https://github.com/rdhgstwn/agent-skills/actions/workflows/ci.yml"><img src="https://github.com/rdhgstwn/agent-skills/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <img src="https://img.shields.io/badge/License-MIT-047857?style=flat" alt="MIT License" />
</p>

A curated collection of modular `SKILL.md` playbooks, reference contracts, and deterministic verification scripts for AI coding agents. Designed around **progressive disclosure** — keeping initial prompt metadata lightweight while loading deep references and scripts strictly on demand.

Built and maintained by **[Ridho Gustiawan](https://rdhgstwn.vercel.app)** (`@rdhgstwn`).

---

## Skills Catalog

| Skill | Domain | What It Covers | Included Scripts |
| :--- | :--- | :--- | :--- |
| **[fullstack-project-blueprint](./skills/fullstack-project-blueprint/SKILL.md)** | Web Full-Stack | 6-phase delivery workflow for Next.js (TS + Drizzle + Postgres) and Laravel + Inertia + Vue 3, multi-tenant isolation, 4-device UI, and 4-viewport QA | `audit-4viewports.mjs` |
| **[web-design-archetypes](./skills/web-design-archetypes/SKILL.md)** | Web Layout, Brand & Craft Systems | 6 category-specific web architectures, 8 cross-industry art direction recipes + 4-coordinate anti-repetition contract, responsive logo & brand-to-web identity systems, 8pt/12-col grid, 3-layer tokens, hero CRO, UX flows/micro-states, technical SEO, Core Web Vitals, dashboard typologies & motion budgets | — |
| **[figcraft-design](./skills/figcraft-design/SKILL.md)** | UI/UX Design | Live visual canvas workflow with FigCraft MCP, design-token handoff to Tailwind CSS, PNG self-checks, and post-build `compare_design` QA | — |
| **[web-deploy-ops](./skills/web-deploy-ops/SKILL.md)** | DevOps / Deploy | Production release SOP for Next.js and Laravel across Free/Hobby (Vercel/Cloudflare + Neon) and Self-Hosted VPS (Docker + Coolify/Dokploy + backups + rollback) | — |
| **[mobile-app-blueprint](./skills/mobile-app-blueprint/SKILL.md)** | Mobile (Flutter) | 7-stage cross-platform Android & iOS playbook (Flutter + Riverpod/BLoC, Laravel Sanctum API, OWASP MASVS security, offline-first sync) | `audit_mobile_project.sh` |
| **[qgis-gis-workflow](./skills/qgis-gis-workflow/SKILL.md)** | GIS & Remote Sensing | End-to-end QGIS (MCP & standalone) and Google Earth Engine SOP: Indonesia UTM CRS, GeoPackage hygiene, KLHK/MapBiomas/RTRW symbology, print layouts, and WebGIS handoff | `init_gis_project.sh`, `inspect_gpkg.py`, `audit_excel_outputs.py` |
| **[document-writing-suite](./skills/document-writing-suite/SKILL.md)** | Technical & Academic Docs | Multi-format document authoring (LaTeX/PDF, DOCX, PPTX, formula-driven XLSX/RAB, CSV) with citation/formula verification and zero fabrication guardrails | `check_doc_env.sh`, `check_bib_keys.py`, `audit_xlsx.py` |
| **[stop-slop-id](./skills/stop-slop-id/SKILL.md)** | Prose & Microcopy | Bilingual (English & Bahasa Indonesia) writing rules and phrase lists to strip predictable AI writing patterns from prose and UI microcopy | — |

---

## Installation

### Option 1 — Install via Agent Skills CLI (Recommended)

Install all skills or pick specific ones interactively:

```bash
npx skills add rdhgstwn/agent-skills
```

Install a single skill directly:

```bash
npx skills add rdhgstwn/agent-skills --skill qgis-gis-workflow
```

### Option 2 — Install via Bundled Zero-Dependency CLI (`@rdhgstwn/agent-skills`)

Published automatically to [GitHub Packages](https://github.com/rdhgstwn/agent-skills/packages) on every release:

```bash
# List all 8 bundled skills
npx --registry=https://npm.pkg.github.com @rdhgstwn/agent-skills list

# Inspect scripts & references inside a skill
npx --registry=https://npm.pkg.github.com @rdhgstwn/agent-skills info qgis-gis-workflow

# Install a single skill (or --all) into ./.agents/skills
npx --registry=https://npm.pkg.github.com @rdhgstwn/agent-skills install qgis-gis-workflow
npx --registry=https://npm.pkg.github.com @rdhgstwn/agent-skills install --all --dir ./.agents/skills
```

### Option 3 — Clone & Symlink Manually (Antigravity / Claude Code / Cursor / Gemini CLI)

```bash
git clone https://github.com/rdhgstwn/agent-skills.git ~/.agent-skills

# Example: attach a skill globally in Antigravity
ln -s ~/.agent-skills/skills/stop-slop-id ~/.gemini/config/skills/stop-slop

# Or attach per project in .agents/skills/
mkdir -p .agents/skills
ln -s ~/.agent-skills/skills/qgis-gis-workflow .agents/skills/qgis-gis-workflow
```

---

## Design Principles

1. **Progressive Disclosure First:** Every `SKILL.md` stays concise (~60–125 lines) and links to focused `references/*.md` files loaded only during the active phase.
2. **Clear Skill Boundaries:** No overlapping instructions between architecture, visual design, deployment, prose cleanup, and verification.
3. **Deterministic Scripts Over Prose:** Static checks, GeoPackage audits, Excel formula audits, BibTeX checks, and 4-viewport Playwright audits run as real CLI scripts so agents verify with evidence rather than guessing.
4. **Cross-Agent Standard:** Uses the standard `skills/<skill-name>/SKILL.md` layout compatible with `npx skills`, Antigravity, Claude Code, Cursor, Codex, and Gemini CLI.

---

## Repository Layout

```text
agent-skills/
├── .github/workflows/
│   ├── ci.yml
│   └── publish-package.yml
├── bin/
│   └── cli.mjs
├── test/
│   └── cli.test.mjs
├── CHANGELOG.md
├── LICENSE
├── package.json
├── README.md
└── skills/
    ├── document-writing-suite/
    ├── figcraft-design/
    ├── fullstack-project-blueprint/
    ├── mobile-app-blueprint/
    ├── qgis-gis-workflow/
    ├── stop-slop-id/
    ├── web-deploy-ops/
    └── web-design-archetypes/
```

---

## License

MIT License — see [LICENSE](./LICENSE).  
`stop-slop-id` is adapted from [Hardik Pandya's `stop-slop`](https://hvpandya.com) under the MIT License (original attribution preserved in [`skills/stop-slop-id/LICENSE`](./skills/stop-slop-id/LICENSE)).
