#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
