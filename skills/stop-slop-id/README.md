# Stop Slop — English & Bahasa Indonesia (`stop-slop-id`)

An AI agent skill to remove predictable AI writing patterns from prose, technical docs, and UI microcopy in **English** and **Bahasa Indonesia**.

> **Attribution:** Adapted and extended for **Bahasa Indonesia & UI Microcopy** based on the original **Stop Slop** skill by **Hardik Pandya** ([hvpandya.com](https://hvpandya.com)).

## What's Inside

```text
stop-slop-id/
├── SKILL.md                     # Core rules, bilingual quick checks, & 50-point quality rubric
└── references/
    ├── phrases.md               # English filler phrases, business jargon, & adverbs to cut
    ├── phrases-id.md            # Bahasa Indonesia AI-slop, stiff calques, "secara ..." crutches, & UI microcopy rules
    ├── structures.md            # Formulaic AI sentence structures to break
    ├── examples.md              # English before/after rewrites
    └── examples-id.md           # Bahasa Indonesia before/after rewrites (articles, landing pages, docs, UI, email)
```

## What Was Added in This Adaptation

- **[references/phrases-id.md](./references/phrases-id.md):** Field guide to Indonesian AI tells — throat-clearing openers (*"Di era digital..."*), literal English-to-Indonesian calques (*"menyelami lebih dalam"*, *"tanpa hambatan"*, *"mengubah permainan"*), *"secara [adjektiva]"* adverb crutches, bureaucratic passive chains, and UI microcopy rules (action buttons, empty states, actionable error messages, destructive dialogs, and pronoun consistency).
- **[references/examples-id.md](./references/examples-id.md):** Five before/after Indonesian rewrites across blog articles, SaaS landing pages, technical reports, UI components, and work messages.
- **Bilingual Quick Checks:** Dedicated Indonesian & UI microcopy pre-delivery checklist in `SKILL.md`.

## Installation

### Option 1: Install via Agent Skills CLI (Recommended)

```bash
npx skills add rdhgstwn/agent-skills --skill stop-slop-id
```

### Option 2: Clone Monorepo + Symlink

```bash
git clone https://github.com/rdhgstwn/agent-skills.git ~/.agent-skills
ln -s ~/.agent-skills/skills/stop-slop-id ~/.gemini/config/skills/stop-slop
```

### Other Agent Platforms

Follows the standard `SKILL.md` format — works in Antigravity, Claude Code, Cursor, Gemini CLI, or per-project under `.agents/skills/stop-slop`.

## Credits & License

- Original **Stop Slop** concept, core rules, and English references: **Hardik Pandya** ([hvpandya.com](https://hvpandya.com)).
- Bahasa Indonesia & UI microcopy extension (`references/phrases-id.md`, `references/examples-id.md`, bilingual checks): **Ridho Gustiawan**.
- Licensed under the MIT License — see [LICENSE](./LICENSE).
