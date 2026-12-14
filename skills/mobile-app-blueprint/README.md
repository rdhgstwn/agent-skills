# Mobile App Blueprint (`mobile-app-blueprint`)

A stack-agnostic AI agent skill providing a 7-stage **"Design First, Ship Native"** architectural playbook for planning, initializing, refactoring, and shipping cross-platform **Android & iOS** mobile applications.

Built as the mobile counterpart to `fullstack-project-blueprint`, featuring a primary **Flutter (Dart)** adapter (**Riverpod default + BLoC/Cubit option**), **Laravel Sanctum API (`/api/v1`)** integration, **OWASP MASVS** mobile security guardrails, **offline-first sync**, **Open VSX-compatible `.vscode/` DX**, and an automated static/quality audit script.

## What's Inside

```text
mobile-app-blueprint/
├── SKILL.md                              # Core 7-stage playbook, Greenfield vs Migrate modes, & DoD gates
├── references/
│   ├── prd-and-domain-contract.md        # Mini-PRD template, Screen Map, Offline & Permission Matrix, Domain SSoT
│   ├── architecture-and-anti-slop.md     # Feature-First Clean Architecture, boundaries, & Code/UI Anti-Slop rules
│   ├── adaptive-mobile-ui-ux.md          # Light/Dark semantic tokens, Material 3 + Cupertino, SafeArea, 4-State UI
│   ├── mobile-security-owasp.md          # OWASP MASVS: Keystore/Keychain, Zero Secrets, Obfuscation, LMS exam safety
│   ├── offline-sync-and-storage.md       # Local persistence, Drift/SQLite, offline quiz drafts, & sync queue
│   ├── stack-flutter.md                  # Flutter 3.x + Dart 3 adapter (Riverpod + BLoC, material_ui, GoRouter, Dio, .vscode/)
│   ├── backend-laravel-sanctum.md        # Laravel /api/v1 beside Inertia web, Sanctum tokens, & Pest API tests
│   └── verification-and-release.md       # Multi-condition DoD audit & Linux -> Android AAB / iOS IPA CI/CD
└── scripts/
    └── audit_mobile_project.sh           # Automated format, analyze, test, anti-slop, & static security audit
```

## The 7-Stage Playbook

1. **Mini-PRD, Screen Map, & Domain Contract** — Lock roles, MVP scope, navigation flow, Offline Matrix, Permission Matrix (store-ready), and Single Source of Truth models/formulas before writing UI.
2. **Feature-First Architecture, Anti-Slop, & Workspace DX** — Separate `app/`, `core/`, `features/`, and `shared/`, enforce file/widget size and anti-slop rules, and ship Open VSX-compatible `.vscode/` configs.
3. **Adaptive Android & iOS UI Foundation** — Lock semantic Light/Dark theme tokens, `SafeArea`, Thumb Zone ergonomics, touch target sizes, text-scale resilience, and 4 UI states (`Loading`, `Empty`, `Error`, `Populated`).
4. **OWASP MASVS Security & Offline-First Storage** — Enforce Keystore/Keychain token storage, zero hardcoded secrets, server-side authority for critical scores, and resilient offline caching/sync.
5. **Vertical Slice Feature Delivery** — Ship one complete feature end-to-end (domain + unit test → repository → state → adaptive UI → widget test → emulator check) before moving to the next.
6. **Automated Verification & Multi-Condition Audit** — Pass formatter, static analyzer, test suite, audit script, and live checks across small phone, standard phone, tablet/rotation, Dark Mode, 1.5x text scale, and offline mode.
7. **Release Signing & Linux → Android/iOS CI/CD** — Manage flavors, obfuscation, Android `.aab` signing, and macOS cloud runners (GitHub Actions / Codemagic) to ship iOS `.ipa` builds from a Linux workstation.

## Running the Mobile Audit Script

```bash
./scripts/audit_mobile_project.sh /path/to/flutter-app
./scripts/audit_mobile_project.sh /path/to/flutter-app --static-only
```

## Installation

### Option 1: Install via Agent Skills CLI (Recommended)

```bash
npx skills add rdhgstwn/agent-skills --skill mobile-app-blueprint
```

### Option 2: Clone Monorepo + Symlink

```bash
git clone https://github.com/rdhgstwn/agent-skills.git ~/.agent-skills
ln -s ~/.agent-skills/skills/mobile-app-blueprint ~/.gemini/config/skills/mobile-app-blueprint
```

### Other Agent Platforms

Follows the standard `SKILL.md` progressive-disclosure structure — works in Antigravity, Claude Code, Cursor, Gemini CLI, or per-project under `.agents/skills/mobile-app-blueprint`.

## License

MIT License — see [LICENSE](./LICENSE).
