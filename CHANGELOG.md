# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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

[1.2.0]: https://github.com/rdhgstwn/agent-skills/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/rdhgstwn/agent-skills/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/rdhgstwn/agent-skills/releases/tag/v1.0.0
