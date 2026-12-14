#!/usr/bin/env python3
"""Validate all LaTeX citation keys against .bib files (zero hallucinated citations).

Usage:
  python3 scripts/check_bib_keys.py path/to/project
  python3 scripts/check_bib_keys.py main.tex references.bib
"""

import os
import re
import sys
from collections import Counter
from pathlib import Path

CITE_RE = re.compile(
    r"\\(?:no)?(?:foot|full|pare?n|text|auto|super|smart)?cite[a-zA-Z*]*"
    r"(?:\s*\[[^\]]*\]){0,2}\s*\{([^}]+)\}"
)
BIB_ENTRY_RE = re.compile(r"^\s*@\s*([a-zA-Z]+)\s*\{\s*([^,\s]+)\s*,", re.M)
NON_ENTRY_TYPES = {"comment", "preamble", "string"}


def strip_tex_comments(text: str) -> str:
    out = []
    for line in text.splitlines():
        # Remove unescaped % comments
        cleaned = re.sub(r"(?<!\\)%.*$", "", line)
        out.append(cleaned)
    return "\n".join(out)


def collect_files(targets: list[str]) -> tuple[list[Path], list[Path]]:
    tex_files: list[Path] = []
    bib_files: list[Path] = []
    for raw in targets:
        p = Path(raw)
        if not p.exists():
            print(f"[WARN] Path not found, skipped: {raw}", file=sys.stderr)
            continue
        if p.is_file():
            if p.suffix == ".tex":
                tex_files.append(p)
            elif p.suffix == ".bib":
                bib_files.append(p)
        elif p.is_dir():
            for dp, dns, fns in os.walk(p):
                dns[:] = [d for d in dns if not d.startswith(".") and d not in ("build", "out")]
                for fn in sorted(fns):
                    fp = Path(dp) / fn
                    if fn.endswith(".tex"):
                        tex_files.append(fp)
                    elif fn.endswith(".bib"):
                        bib_files.append(fp)
    return sorted(set(tex_files)), sorted(set(bib_files))


def main() -> int:
    targets = sys.argv[1:] or ["."]
    tex_files, bib_files = collect_files(targets)

    if not tex_files and not bib_files:
        print("No .tex or .bib files found.")
        return 0

    bib_keys: list[str] = []
    for bf in bib_files:
        txt = bf.read_text(encoding="utf-8", errors="ignore")
        for m in BIB_ENTRY_RE.finditer(txt):
            etype = m.group(1).lower()
            if etype not in NON_ENTRY_TYPES:
                bib_keys.append(m.group(2).strip())

    bib_counts = Counter(bib_keys)
    duplicates = sorted(k for k, c in bib_counts.items() if c > 1)
    bib_set = set(bib_counts.keys())

    cited: dict[str, set[str]] = {}
    for tf in tex_files:
        txt = strip_tex_comments(tf.read_text(encoding="utf-8", errors="ignore"))
        for m in CITE_RE.finditer(txt):
            for key in m.group(1).split(","):
                k = key.strip()
                if not k or k == "*":
                    continue
                cited.setdefault(k, set()).add(str(tf))

    missing = sorted(k for k in cited if k not in bib_set)
    unused = sorted(k for k in bib_set if k not in cited)

    print(f"Scanned {len(tex_files)} .tex file(s) and {len(bib_files)} .bib file(s).")
    print(f"Defined BibTeX keys : {len(bib_set)}")
    print(f"Unique cited keys   : {len(cited)}")

    ok = True
    if duplicates:
        ok = False
        print("\n[FAIL] Duplicate BibTeX keys:")
        for k in duplicates:
            print(f"  - {k} ({bib_counts[k]}x)")

    if missing:
        ok = False
        print("\n[FAIL] Cited keys missing from .bib (undefined / potential hallucination):")
        for k in missing:
            locs = ", ".join(sorted(cited[k]))
            print(f"  - {k}  (in {locs})")

    if unused:
        print(f"\n[INFO] Unused .bib entries ({len(unused)}): {', '.join(unused[:15])}" + (" ..." if len(unused) > 15 else ""))

    if ok:
        print("\n[PASS] All cited keys resolve cleanly and zero duplicate keys found.")
        return 0
    return 1


if __name__ == "__main__":
    sys.exit(main())
