#!/usr/bin/env bash
# Deterministic Pre-Release Security Posture, Supply-Chain, Sharp-Edges & Route Auth Inventory Scanner
# Read-only defensive check over a local repository directory.
#
# Usage:
#   bash scripts/audit_security_posture.sh [target_repo_dir]

set -euo pipefail

TARGET_DIR="${1:-.}"
if [[ ! -d "$TARGET_DIR" ]]; then
  echo "Error: Directory '$TARGET_DIR' does not exist." >&2
  exit 1
fi

cd "$TARGET_DIR"
REPO_ABS="$(pwd)"
FAILURES=0
WARNINGS=0

echo "=== App Security Posture & Differential Gate: $REPO_ABS ==="

# 1. Tracked Secret / Env File Check
if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  TRACKED_ENV="$(git ls-files | grep -E '(^|/)\.env(\.(local|production|development|staging))?$' || true)"
  if [[ -n "$TRACKED_ENV" ]]; then
    echo "[FAIL] Tracked .env file(s) exposed in git index:"
    echo "$TRACKED_ENV" | sed 's/^/       /'
    FAILURES=$((FAILURES + 1))
  else
    echo "[PASS] Zero .env files tracked in git."
  fi

  TRACKED_KEYS="$(git ls-files | grep -E '\.(pem|key|p12|pfx|jks)$' || true)"
  if [[ -n "$TRACKED_KEYS" ]]; then
    echo "[FAIL] Tracked private key/certificate file(s) in git:"
    echo "$TRACKED_KEYS" | sed 's/^/       /'
    FAILURES=$((FAILURES + 1))
  fi
fi

# 2. Hardcoded High-Confidence Secret Pattern Scan (excluding lockfiles/node_modules/.git/docs)
SECRET_HITS="$(grep -RInE \
  --exclude-dir={.git,node_modules,.next,vendor,dist,build,.venv,venv} \
  --exclude={'*.lock','package-lock.json','*.md','audit_security_posture.sh'} \
  '(-----BEGIN (RSA|EC|OPENSSH|PRIVATE) KEY-----|sk_live_[0-9a-zA-Z]{20,}|ghp_[0-9a-zA-Z]{30,}|AIza[0-9A-Za-z_-]{35}|postgres(ql)?://[^$"\x27\s]+:[^@$"\x27\s]+@)' \
  . 2>/dev/null || true)"

if [[ -n "$SECRET_HITS" ]]; then
  echo "[FAIL] Potential hardcoded credentials detected:"
  echo "$SECRET_HITS" | head -n 10 | sed 's/^/       /'
  FAILURES=$((FAILURES + 1))
else
  echo "[PASS] Zero hardcoded credential signatures found in source files."
fi

# 3. Sharp-Edge API & Insecure Default Scan
SHARP_HITS="$(grep -RInE \
  --exclude-dir={.git,node_modules,.next,vendor,dist,build,.venv,venv,test,tests} \
  --exclude={'*.lock','package-lock.json','*.md','audit_security_posture.sh'} \
  '(dangerouslySetInnerHTML|sql\.raw\(|DB::raw\(|NODE_TLS_REJECT_UNAUTHORIZED\s*=\s*["\x27]?0|Access-Control-Allow-Origin["\x27]?\s*[:,]\s*["\x27]\*)' \
  . 2>/dev/null || true)"

if [[ -n "$SHARP_HITS" ]]; then
  echo "[WARN] Sharp-edge calls require manual verification (ensure sanitized/parameterized):"
  echo "$SHARP_HITS" | head -n 12 | sed 's/^/       /'
  WARNINGS=$((WARNINGS + 1))
else
  echo "[PASS] Zero unguarded sharp-edge API patterns detected."
fi

# 4. Supply-Chain & Lockfile Hygiene
if [[ -f "package.json" ]]; then
  if [[ ! -f "package-lock.json" && ! -f "pnpm-lock.yaml" && ! -f "yarn.lock" && ! -f "bun.lockb" ]]; then
    echo "[WARN] package.json present without a committed lockfile."
    WARNINGS=$((WARNINGS + 1))
  else
    echo "[PASS] Node lockfile present."
  fi

  if [[ -f "package-lock.json" ]] && command -v node >/dev/null 2>&1; then
    INSTALL_SCRIPTS="$(node -e '
      const fs = require("fs");
      const lock = JSON.parse(fs.readFileSync("package-lock.json", "utf8"));
      const pkgs = lock.packages || {};
      const flagged = Object.entries(pkgs)
        .filter(([k, v]) => k && v && v.hasInstallScript)
        .map(([k]) => k.replace(/^node_modules\//, ""));
      if (flagged.length) console.log(flagged.join(", "));
    ' 2>/dev/null || true)"
    if [[ -n "$INSTALL_SCRIPTS" ]]; then
      echo "[INFO] Packages with install lifecycle scripts (verify legitimacy): $INSTALL_SCRIPTS"
    fi
  fi
fi

# 5. Source-First API Route Auth Inventory (Next.js App Router)
if [[ -d "src/app/api" || -d "app/api" ]]; then
  API_ROOT="src/app/api"
  [[ -d "$API_ROOT" ]] || API_ROOT="app/api"
  echo "--- API Route Auth Inventory ($API_ROOT) ---"
  while IFS= read -r -d '' route_file; do
    if grep -qE '(getCurrentUser|getSession|require[A-Za-z]*(User|Admin|Auth|Session)|auth\(|getServerSession|verifyToken|currentUser|validateSession)' "$route_file"; then
      echo "  [AUTH-GUARDED] $route_file"
    else
      echo "  [PUBLIC/CHECK] $route_file  <-- verify intentionally public & rate-limited"
    fi
  done < <(find "$API_ROOT" -type f \( -name "route.ts" -o -name "route.js" \) -print0 | sort -z)
fi

echo "=== Summary: $FAILURES failure(s), $WARNINGS warning(s) ==="
[[ "$FAILURES" -eq 0 ]]
