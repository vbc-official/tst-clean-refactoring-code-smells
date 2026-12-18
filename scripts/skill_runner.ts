import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
