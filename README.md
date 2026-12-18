# Safe Incremental Refactoring to Eliminate Duplication and Deep Nesting (Tái cấu trúc mã an toàn để xóa trùng lặp và lồng ghép sâu)

> **Category / Danh mục:** Testing, Debugging & Quality | **Repository:** `vbc-official/tst-clean-refactoring-code-smells` | **License:** MIT

- **EN:** Refactors complex, duplicated, or deeply nested code in small, behavior-preserving steps using guard clauses, helper extraction, and uniform dispatch tables under continuous test verification.
- **VI:** **Tái cấu trúc mã an toàn để xóa trùng lặp và lồng ghép sâu** - Tái cấu trúc mã phức tạp, trùng lặp hoặc lồng sâu theo từng bước nhỏ bảo toàn hành vi bằng guard clause, tách hàm và bảng điều phối đồng nhất.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Safe Incremental Refactoring to Eliminate Duplication and Deep Nesting** (**Tái cấu trúc mã an toàn để xóa trùng lặp và lồng ghép sâu**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Functions have grown long with deep `if/else` nesting, duplicated blocks, or mixed abstraction levels.
- Adding a new feature requires copying and pasting logic across multiple `if/elif` or `switch` branches.
- Code review flags high cyclomatic complexity, unclear naming, or tangled responsibilities.

**Sample Prompts (EN / VI):**
- *"Use `tst-clean-refactoring-code-smells` to execute Safe Incremental Refactoring to Eliminate Duplication and Deep Nesting for my current project."*
- *"Áp dụng skill `tst-clean-refactoring-code-smells` (Tái cấu trúc mã an toàn để xóa trùng lặp và lồng ghép sâu) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Safe Incremental Refactoring to Eliminate Duplication and Deep Nesting."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Never mix refactoring with functional behavior changes in the same step.
- Run the test suite after every small refactoring move; if tests fail, revert immediately and take a smaller step.
- Use early returns and guard clauses to flatten nesting and keep the happy path at the lowest indentation.
- Replace repeated conditional branches with data-driven lookup tables or shared parameterized helpers.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Target Code** | File(s) and functions exhibiting duplication, deep nesting, or poor cohesion. |
| **Safety Net** | Existing unit/integration tests covering the target behavior (or add characterization tests first). |
| **Smell Inventory** | Specific smells observed (duplicate logic, long function, primitive obsession, switch proliferation). |
| **Constraints** | Public API signatures or performance budgets that must remain unchanged. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Target Code": "<File(s) and functions exhibiting duplication, de>",
  "Safety Net": "<Existing unit/integration tests covering the tar>",
  "Smell Inventory": "<Specific smells observed (duplicate logic, long >",
  "Constraints": "<Public API signatures or performance budgets tha>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Verify Green Baseline
  - Run the relevant test suite and confirm 100% pass before making any structural edit.
  - If coverage is missing on the target block, write characterization tests first.

### Step 2: Flatten Control Flow with Guard Clauses
  - Invert error and edge conditions into early `return` or `throw` statements at the top of the function.
  - Eliminate redundant `else` blocks after returns and run tests to confirm unchanged behavior.

### Step 3: Deduplicate and Parameterize Variants
  - Identify structurally identical blocks and extract one shared helper parameterized by the differing values or callbacks.
  - Replace repetitive `if/elif` or `switch` chains with a mapping/dispatch table where appropriate.

### Step 4: Extract Cohesive Single-Purpose Helpers
  - Split multi-stage functions into small, well-named helpers operating at a consistent abstraction level.
  - Ensure each extracted helper has a clear input/output contract and concise docstring.

### Step 5: Verify Diff Cleanliness and Final Green Run
  - Review the git diff to ensure public interfaces, edge-case guards, and existing docstrings remain intact.
  - Run the full test suite and linter/typechecker to confirm zero regressions.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Rule of Three: Extract a shared helper when logic is duplicated two or more times in the same change or module.
- Max Nesting Target: Keep control-flow nesting at <= 2-3 levels via early returns.
- Green-to-Green Rule: Never leave tests red between refactoring steps.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Creating over-engineered generic abstractions for two things that only coincidentally look similar.
- [!] Accidentally dropping an edge-case guard when unifying two conditional branches.
- [!] Doing a massive rename-and-restructure across 20 files at once without running tests in between.

### Verification Checklist
- [ ] Green baseline verified before refactoring began.
- [ ] Reduced nesting depth and eliminated duplicate logic blocks.
- [ ] Preserved public API contracts and edge-case guards.
- [ ] Full test suite, linter, and typechecker passing after final edit.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/tst-clean-refactoring-code-smells.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\tst-clean-refactoring-code-smells` (Windows) or `~/.gemini/config/plugins/tst-clean-refactoring-code-smells` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/tst-clean-refactoring-code-smells/` into `.agents/skills/tst-clean-refactoring-code-smells` or `.claude/skills/tst-clean-refactoring-code-smells`.

### Repository Layout / Cấu trúc tệp
```text
tst-clean-refactoring-code-smells/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/tst-clean-refactoring-code-smells/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
