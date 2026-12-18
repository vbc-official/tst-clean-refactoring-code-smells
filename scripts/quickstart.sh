#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="112"
SKILL_SLUG="tst-clean-refactoring-code-smells"
REPO_URL="https://github.com/vbc-official/tst-clean-refactoring-code-smells.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Target Code" "File(s) and functions exhibiting duplication, deep nesting, or poor cohesion."
  printf '  - %s: %s\n' "Safety Net" "Existing unit/integration tests covering the target behavior (or add characterization tests first)."
  printf '  - %s: %s\n' "Smell Inventory" "Specific smells observed (duplicate logic, long function, primitive obsession, switch proliferation)."
  printf '  - %s: %s\n' "Constraints" "Public API signatures or performance budgets that must remain unchanged."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Green baseline verified before refactoring began."
  printf '%s\n' "2. [ ] Reduced nesting depth and eliminated duplicate logic blocks."
  printf '%s\n' "3. [ ] Preserved public API contracts and edge-case guards."
  printf '%s\n' "4. [ ] Full test suite, linter, and typechecker passing after final edit."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
