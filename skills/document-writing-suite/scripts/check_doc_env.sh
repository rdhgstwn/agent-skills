#!/usr/bin/env bash
# Quick environment audit for document-writing-suite (LaTeX, DOCX, XLSX, QA tools, Linux fonts).
set -euo pipefail

echo "=== CLI Document Engines & QA Tools ==="
for cmd in pdflatex xelatex lualatex latexmk bibtex biber pandoc libreoffice soffice pdftoppm pdfinfo gs; do
  if p=$(command -v "$cmd" 2>/dev/null); then
    printf "  [OK]      %-12s -> %s\n" "$cmd" "$p"
  else
    printf "  [MISSING] %-12s\n" "$cmd"
  fi
done

echo ""
echo "=== Key TeX Live Packages ==="
if command -v kpsewhich >/dev/null 2>&1; then
  for texf in indonesian.ldf IEEEtran.cls elsarticle.cls biblatex.sty booktabs.sty siunitx.sty fontspec.sty; do
    if found=$(kpsewhich "$texf" 2>/dev/null) && [ -n "$found" ]; then
      printf "  [OK]      %-16s -> %s\n" "$texf" "$found"
    else
      printf "  [MISSING] %-16s\n" "$texf"
    fi
  done
else
  echo "  [WARN] kpsewhich not found (TeX Live not in PATH)"
fi

echo ""
echo "=== Python Document Libraries ==="
python3 - <<'PY'
import importlib
for mod, label in [
    ("docx", "python-docx (DOCX)"),
    ("pptx", "python-pptx (PPTX)"),
    ("openpyxl", "openpyxl (XLSX)"),
    ("pandas", "pandas (CSV/data)"),
    ("matplotlib", "matplotlib (charts)"),
    ("PIL", "Pillow (images)"),
    ("reportlab", "reportlab (PDF)"),
]:
    try:
        importlib.import_module(mod)
        print(f"  [OK]      {label}")
    except ImportError:
        print(f"  [MISSING] {label}")
PY

echo ""
echo "=== Safe Serif & Sans Fonts (XeLaTeX / LuaLaTeX) ==="
if command -v fc-list >/dev/null 2>&1; then
  fc-list : family 2>/dev/null \
    | grep -iE "^(Times New Roman|TeX Gyre Termes|Liberation Serif|Noto Serif|Carlito|Liberation Sans|TeX Gyre Heros|Noto Sans)$" \
    | sort -u \
    | sed 's/^/  [FONT]    /' || true
else
  echo "  [WARN] fc-list not available"
fi
