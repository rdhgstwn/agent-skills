# Document Writing & Multi-Output Suite (`document-writing-suite`)

A cross-domain, template-agnostic AI agent skill for authoring and verifying professional documents across **Academic, Technical/IT, Finance, GIS/Engineering, Business, and Formal Indonesian Administration** — producing **LaTeX/PDF, DOCX, PPTX, XLSX, and CSV** outputs from a single source of truth.

## What's Inside

```text
document-writing-suite/
├── SKILL.md                                    # Core 4-phase workflow, output router, & 5 strict guardrails
├── references/
│   ├── latex-academic-templates.md             # Official journal .cls (IEEE/Elsevier/Springer/SINTA), ID thesis/skripsi, Beamer, Overleaf
│   ├── formal-docs-indonesia.md                # SK (Surat Keputusan), Surat Dinas, Nota Dinas, Berita Acara (BAST/Rapat), KAK/ToR, MoU/PKS, LPJ, SOP
│   ├── technical-and-business-docs.md          # SRS/PRD, SDD, Runbook/Post-Mortem, User Manual, QA/Audit/GIS/IT Reports, Proposals, Whitepapers, CV ATS
│   ├── docx-authoring.md                       # python-docx vs pandoc --reference-doc, letterheads, Word page numbering, CSL citations, visual QA
│   ├── presentations-pptx-beamer.md            # PowerPoint (.pptx via python-pptx/pandoc) & 16:9 LaTeX Beamer slides, anti-slop design & visual QA
│   ├── excel-rab-and-data.md                   # RAB, BoQ, LPJ Keuangan, Invoice/Quotation, CSV/attribute tables, openpyxl formulas, multi-output numeric sync
│   └── tables-figures-and-qa.md                # booktabs/siunitx/longtable, vector/300 DPI GIS & Python assets, BibTeX/Zotero, latexmk & pdftoppm QA
└── scripts/
    ├── check_doc_env.sh                        # 1-second check of LaTeX, babel-id, biber, pandoc, libreoffice, python libs, & Linux fonts
    ├── check_bib_keys.py                       # Validates every \cite*{} key in .tex exists in .bib (zero hallucinated citations)
    └── audit_xlsx.py                           # Audits .xlsx workbooks for formula errors, hardcoded totals, & unit-polluted numeric cells
```

## Key Capabilities

- **Template-Contract Isolation:** Never overrides official journal `.cls`/`.sty` or institutional `.docx` templates; separates layout (`preamble/style.tex`) cleanly from chapter content when building from scratch.
- **Cross-Domain Coverage:** Academic theses & journals, software/engineering specs, financial RAB/BoQ/LPJ, GIS/technical reports, and Indonesian administrative documents (SK, Surat Dinas, Berita Acara, KAK, MoU/PKS, SOP).
- **Single Source of Truth Across Outputs:** Numeric tables in RAB/financial/attribute spreadsheets stay synchronized with PDF/DOCX reports instead of manually duplicating figures.
- **Automated Verification Scripts:** Built-in environment check, BibTeX key validator, Excel formula integrity auditor, and PDF visual rendering QA via `pdftoppm`.

## Usage with `agy-skills`

```bash
# Attach to any writing / thesis / report / RAB project
agy-skills use docs

# Combine with GIS or web projects
agy-skills use gis docs
agy-skills use web-fullstack docs
```

## Recommended Linux Tools (Arch / CachyOS)

```bash
# Lightweight essentials (Indonesian babel, APA 7 biblatex, DOCX authoring)
sudo pacman -S texlive-langother biber python-docx pandoc-cli

# Optional (headless DOCX -> PDF visual QA & Excel formula recalculation)
sudo pacman -S libreoffice-still
```
