# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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

[1.4.0]: https://github.com/rdhgstwn/agent-skills/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/rdhgstwn/agent-skills/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/rdhgstwn/agent-skills/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/rdhgstwn/agent-skills/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/rdhgstwn/agent-skills/releases/tag/v1.0.0
