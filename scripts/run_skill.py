#!/usr/bin/env python3
"""Python runner and input validator for tst-clean-refactoring-code-smells."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "112",
  "slug": "tst-clean-refactoring-code-smells",
  "title": "Safe Incremental Refactoring to Eliminate Duplication and Deep Nesting",
  "description": "Refactors complex, duplicated, or deeply nested code in small, behavior-preserving steps using guard clauses, helper extraction, and uniform dispatch tables under continuous test verification.",
  "category": "Testing, Debugging & Quality",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Target Code",
      "detail": "File(s) and functions exhibiting duplication, deep nesting, or poor cohesion."
    },
    {
      "field": "Safety Net",
      "detail": "Existing unit/integration tests covering the target behavior (or add characterization tests first)."
    },
    {
      "field": "Smell Inventory",
      "detail": "Specific smells observed (duplicate logic, long function, primitive obsession, switch proliferation)."
    },
    {
      "field": "Constraints",
      "detail": "Public API signatures or performance budgets that must remain unchanged."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Verify Green Baseline",
      "actions": [
        "Run the relevant test suite and confirm 100% pass before making any structural edit.",
        "If coverage is missing on the target block, write characterization tests first."
      ]
    },
    {
      "stepTitle": "Flatten Control Flow with Guard Clauses",
      "actions": [
        "Invert error and edge conditions into early `return` or `throw` statements at the top of the function.",
        "Eliminate redundant `else` blocks after returns and run tests to confirm unchanged behavior."
      ]
    },
    {
      "stepTitle": "Deduplicate and Parameterize Variants",
      "actions": [
        "Identify structurally identical blocks and extract one shared helper parameterized by the differing values or callbacks.",
        "Replace repetitive `if/elif` or `switch` chains with a mapping/dispatch table where appropriate."
      ]
    },
    {
      "stepTitle": "Extract Cohesive Single-Purpose Helpers",
      "actions": [
        "Split multi-stage functions into small, well-named helpers operating at a consistent abstraction level.",
        "Ensure each extracted helper has a clear input/output contract and concise docstring."
      ]
    },
    {
      "stepTitle": "Verify Diff Cleanliness and Final Green Run",
      "actions": [
        "Review the git diff to ensure public interfaces, edge-case guards, and existing docstrings remain intact.",
        "Run the full test suite and linter/typechecker to confirm zero regressions."
      ]
    }
  ],
  "rules": [
    "Rule of Three: Extract a shared helper when logic is duplicated two or more times in the same change or module.",
    "Max Nesting Target: Keep control-flow nesting at <= 2-3 levels via early returns.",
    "Green-to-Green Rule: Never leave tests red between refactoring steps."
  ],
  "pitfalls": [
    "Creating over-engineered generic abstractions for two things that only coincidentally look similar.",
    "Accidentally dropping an edge-case guard when unifying two conditional branches.",
    "Doing a massive rename-and-restructure across 20 files at once without running tests in between."
  ],
  "checklist": [
    "Green baseline verified before refactoring began.",
    "Reduced nesting depth and eliminated duplicate logic blocks.",
    "Preserved public API contracts and edge-case guards.",
    "Full test suite, linter, and typechecker passing after final edit."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
