#!/usr/bin/env bash
# Automated static, anti-slop, security, and Flutter quality audit.
# Usage:
#   ./scripts/audit_mobile_project.sh [project_dir] [--static-only]
# Example:
#   ./scripts/audit_mobile_project.sh ./path/to/flutter-app

set -euo pipefail

PROJECT_DIR="."
STATIC_ONLY=false

for arg in "$@"; do
  case "$arg" in
    -h|--help)
      echo "Usage: $0 [project_dir] [--static-only]"
      echo "Runs static anti-slop/security checks plus dart format, flutter analyze, and flutter test."
      exit 0
      ;;
    --static-only)
      STATIC_ONLY=true
      ;;
    *)
      PROJECT_DIR="$arg"
      ;;
  esac
done

if [[ ! -d "$PROJECT_DIR" ]]; then
  echo "[ERROR] Directory not found: $PROJECT_DIR" >&2
  exit 1
fi

cd "$PROJECT_DIR"
FAILURES=0
WARNINGS=0

pass() { echo "[PASS] $1"; }
warn() { echo "[WARN] $1"; WARNINGS=$((WARNINGS + 1)); }
fail() { echo "[FAIL] $1"; FAILURES=$((FAILURES + 1)); }

echo "=== Mobile App Blueprint Audit: $(pwd) ==="

# 1. Check essential project & DX files
if [[ -f "pubspec.yaml" ]]; then
  pass "pubspec.yaml present (Flutter/Dart project detected)"
else
  fail "pubspec.yaml not found — is this a Flutter project?"
fi

if [[ -f "analysis_options.yaml" ]]; then
  pass "analysis_options.yaml present"
else
  fail "analysis_options.yaml missing (strict lint gate required)"
fi

if [[ -f ".vscode/extensions.json" ]]; then
  pass ".vscode/extensions.json present"
else
  warn ".vscode/extensions.json missing (recommended for Open VSX / VS Code DX)"
fi

# 2. Static Anti-Slop & Security scans on lib/
if [[ -d "lib" ]]; then
  # Raw print() calls
  PRINT_HITS="$(grep -rnE '(^|[^a-zA-Z0-9_])print\s*\(' lib/ 2>/dev/null || true)"
  if [[ -n "$PRINT_HITS" ]]; then
    fail "Raw print() statements found in lib/:"
    echo "$PRINT_HITS"
  else
    pass "No raw print() statements in lib/"
  fi

  # Hardcoded Color(0x...) outside theme directory
  COLOR_HITS="$(grep -rnE 'Color\s*\(\s*0x[0-9a-fA-F]+' lib/ --exclude-dir=theme 2>/dev/null || true)"
  if [[ -n "$COLOR_HITS" ]]; then
    warn "Hardcoded Color(0x...) found outside theme/ (move to semantic theme tokens):"
    echo "$COLOR_HITS"
  else
    pass "No hardcoded Color(0x...) outside theme/"
  fi

  # Potential hardcoded secrets / tokens
  SECRET_HITS="$(grep -rniE '(api_?key|secret_?key|private_?key|bearer\s+[a-z0-9._-]{16,}|ghp_[a-zA-Z0-9]{20,}|sk-[a-zA-Z0-9]{20,})' lib/ 2>/dev/null || true)"
  if [[ -n "$SECRET_HITS" ]]; then
    fail "Potential hardcoded secret/token found in lib/:"
    echo "$SECRET_HITS"
  else
    pass "No obvious hardcoded secrets detected in lib/"
  fi

  # Token stored in plain SharedPreferences
  PREF_TOKEN_HITS="$(grep -rniE 'shared_?preferences.*(token|password|secret)|prefs\.setString\s*\(\s*['"'"'"].*(token|password|secret)' lib/ 2>/dev/null || true)"
  if [[ -n "$PREF_TOKEN_HITS" ]]; then
    fail "Sensitive token/secret appears to use SharedPreferences instead of Secure Storage:"
    echo "$PREF_TOKEN_HITS"
  else
    pass "No token/secret usage detected in plain SharedPreferences"
  fi

  # Oversized Dart files (> 300 lines, excluding generated *.g.dart / *.freezed.dart)
  OVERSIZED=""
  while IFS= read -r -d '' file; do
    lines="$(wc -l < "$file")"
    if (( lines > 300 )); then
      OVERSIZED="${OVERSIZED}${file}: ${lines} lines\n"
    fi
  done < <(find lib -type f -name '*.dart' ! -name '*.g.dart' ! -name '*.freezed.dart' -print0)

  if [[ -n "$OVERSIZED" ]]; then
    warn "Files exceeding 300-line anti-slop guideline (consider splitting widgets/logic):"
    printf "%b" "$OVERSIZED"
  else
    pass "All non-generated Dart files in lib/ are <= 300 lines"
  fi

  # Placeholder applicationId check in Android build file
  ANDROID_GRADLE=""
  if [[ -f "android/app/build.gradle.kts" ]]; then
    ANDROID_GRADLE="android/app/build.gradle.kts"
  elif [[ -f "android/app/build.gradle" ]]; then
    ANDROID_GRADLE="android/app/build.gradle"
  fi
  if [[ -n "$ANDROID_GRADLE" ]]; then
    if grep -qE 'com\.example\.' "$ANDROID_GRADLE"; then
      warn "Placeholder applicationId (com.example.*) still present in $ANDROID_GRADLE (change before store release)"
    else
      pass "Non-placeholder applicationId configured in $ANDROID_GRADLE"
    fi
  fi
else
  fail "lib/ directory not found"
fi

# 3. Flutter / Dart Toolchain Checks
if [[ "$STATIC_ONLY" == false ]]; then
  if command -v dart >/dev/null 2>&1; then
    if dart format --output=none --set-exit-if-changed lib test 2>/dev/null; then
      pass "dart format clean"
    else
      fail "dart format reported unformatted files (run: dart format lib test)"
    fi
  else
    warn "dart CLI not found in PATH — skipped dart format"
  fi

  if command -v flutter >/dev/null 2>&1; then
    if flutter analyze; then
      pass "flutter analyze clean (0 issues)"
    else
      fail "flutter analyze reported issues"
    fi

    if [[ -d "test" ]]; then
      if flutter test; then
        pass "flutter test passed"
      else
        fail "flutter test failed"
      fi
    else
      warn "test/ directory not found — skipped flutter test"
    fi
  else
    warn "flutter CLI not found in PATH — skipped flutter analyze & flutter test"
  fi
fi

echo "=== Summary: $FAILURES failure(s), $WARNINGS warning(s) ==="
if (( FAILURES > 0 )); then
  exit 1
fi
exit 0
