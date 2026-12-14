#!/usr/bin/env python3
"""Audit .xlsx workbooks (RAB, BoQ, LPJ Keuangan, Attribute Tables) for formula & data integrity.

Checks:
  1. Zero Excel error literals (#REF!, #DIV/0!, #VALUE!, #NAME?, #N/A, #NUM!, #NULL!).
  2. Zero malformed formulas (bare '=', bash '$' expansion artifacts).
  3. Zero hardcoded numeric values in Subtotal / Total / Grand Total / PPN rows (must use formulas).
  4. Flags unit/currency suffixes baked into text cells instead of clean numeric values.

Usage:
  python3 scripts/audit_xlsx.py path/to/RAB.xlsx
  python3 scripts/audit_xlsx.py output/
"""

import os
import re
import sys

try:
    import openpyxl
except ImportError:
    print("Error: 'openpyxl' is required. Install with: pip install openpyxl (or python-openpyxl).", file=sys.stderr)
    sys.exit(2)

EXCEL_ERRORS = {"#REF!", "#DIV/0!", "#VALUE!", "#NAME?", "#N/A", "#NUM!", "#NULL!"}
TOTAL_LABEL_RE = re.compile(r"\b(sub\s*total|subtotal|grand\s*total|total|jumlah\s+keseluruhan|ppn)\b", re.I)
UNIT_TEXT_RE = re.compile(r"^\s*(?:rp\.?\s*[\d.,]+|[\d.,]+\s*(?:ha|m2|km2|kg|ton|unit|ls|paket|m|%))\s*$", re.I)


def collect_xlsx(targets: list[str]) -> list[str]:
    files: list[str] = []
    for t in targets:
        if not os.path.exists(t):
            print(f"[WARN] Path not found, skipped: {t}", file=sys.stderr)
            continue
        if os.path.isfile(t) and t.endswith(".xlsx"):
            files.append(t)
        elif os.path.isdir(t):
            for dp, _, fns in sorted(os.walk(t)):
                for fn in sorted(fns):
                    if fn.endswith(".xlsx") and not fn.startswith("~$"):
                        files.append(os.path.join(dp, fn))
    return files


def audit_workbook(path: str) -> tuple[bool, dict]:
    wb_f = openpyxl.load_workbook(path, data_only=False)
    wb_v = openpyxl.load_workbook(path, data_only=True)

    formulas = 0
    error_cells: list[str] = []
    broken_formulas: list[str] = []
    hardcoded_totals: list[str] = []
    unit_strings: list[str] = []

    for sname in wb_f.sheetnames:
        ws_f = wb_f[sname]
        ws_v = wb_v[sname]
        for r_idx, row in enumerate(ws_f.iter_rows(), start=1):
            row_texts = [str(c.value).strip() for c in row if isinstance(c.value, str) and not c.value.startswith("=")]
            is_total_row = any(TOTAL_LABEL_RE.search(t) for t in row_texts)

            for c_idx, cell in enumerate(row, start=1):
                coord = f"{sname}!{cell.coordinate}"
                val_f = cell.value
                val_v = ws_v.cell(row=r_idx, column=c_idx).value

                for v_check in (val_f, val_v):
                    if isinstance(v_check, str) and v_check.strip().upper() in EXCEL_ERRORS:
                        error_cells.append(f"{coord}={v_check!r}")

                if isinstance(val_f, str):
                    if val_f.startswith("="):
                        formulas += 1
                        body = val_f[1:].strip()
                        if not body or any(tok in val_f for tok in ("#REF!", "()", "=+*", "=*/")):
                            broken_formulas.append(f"{coord}={val_f!r}")
                    elif UNIT_TEXT_RE.match(val_f):
                        unit_strings.append(f"{coord}={val_f!r}")
                elif is_total_row and isinstance(val_f, (int, float)) and val_f != 0:
                    # Allow small integer row index in column A if column A holds 'No'
                    if c_idx > 1:
                        hardcoded_totals.append(f"{coord}={val_f!r}")

    passed = not (error_cells or broken_formulas or hardcoded_totals or unit_strings)
    return passed, {
        "sheets": len(wb_f.sheetnames),
        "formulas": formulas,
        "error_cells": sorted(set(error_cells)),
        "broken_formulas": broken_formulas,
        "hardcoded_totals": hardcoded_totals,
        "unit_strings": unit_strings,
    }


def main() -> int:
    targets = sys.argv[1:]
    if not targets:
        print("Usage: python3 scripts/audit_xlsx.py <file_or_dir> [...]", file=sys.stderr)
        return 2

    files = collect_xlsx(targets)
    if not files:
        print("No .xlsx files found.")
        return 0

    all_ok = True
    for fp in files:
        ok, rep = audit_workbook(fp)
        status = "PASS" if ok else "FAIL"
        print(f"[{status}] {fp} (sheets={rep['sheets']}, formulas={rep['formulas']})")
        for key, label in [
            ("error_cells", "Excel error values"),
            ("broken_formulas", "Broken formulas"),
            ("hardcoded_totals", "Hardcoded numbers in Total/Subtotal/PPN row"),
            ("unit_strings", "Numeric values with baked-in currency/unit strings"),
        ]:
            if rep[key]:
                print(f"  - {label}: {', '.join(rep[key][:10])}" + (" ..." if len(rep[key]) > 10 else ""))
        if not ok:
            all_ok = False

    return 0 if all_ok else 1


if __name__ == "__main__":
    sys.exit(main())
