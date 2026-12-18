---
name: tst-clean-refactoring-code-smells
description: >-
  Use when: Functions have grown long with deep `if/else` nesting, duplicated blocks, or mixed abstraction levels. Refactors complex, duplicated, or deeply nested code in small, behavior-preserving steps using guard clauses, helper extraction, and uniform dispatch tables under continuous test verification. Produces: Green baseline verified before refactoring began. | Kích hoạt khi cần: Tái cấu trúc mã an toàn để xóa trùng lặp và lồng ghép sâu - Tái cấu trúc mã phức tạp, trùng lặp hoặc lồng sâu theo từng bước nhỏ bảo toàn hành vi bằng guard clause, tách hàm và bảng điều phối đồng nhất..
---

# Safe Incremental Refactoring to Eliminate Duplication and Deep Nesting (Tái cấu trúc mã an toàn để xóa trùng lặp và lồng ghép sâu)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Testing, Debugging & Quality | **Repository:** `vbc-official/tst-clean-refactoring-code-smells`
> **VI Summary:** Tái cấu trúc mã phức tạp, trùng lặp hoặc lồng sâu theo từng bước nhỏ bảo toàn hành vi bằng guard clause, tách hàm và bảng điều phối đồng nhất.

## 1. When to Use / Khi nào kích hoạt
- Functions have grown long with deep `if/else` nesting, duplicated blocks, or mixed abstraction levels.
- Adding a new feature requires copying and pasting logic across multiple `if/elif` or `switch` branches.
- Code review flags high cyclomatic complexity, unclear naming, or tangled responsibilities.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Never mix refactoring with functional behavior changes in the same step.
- Run the test suite after every small refactoring move; if tests fail, revert immediately and take a smaller step.
- Use early returns and guard clauses to flatten nesting and keep the happy path at the lowest indentation.
- Replace repeated conditional branches with data-driven lookup tables or shared parameterized helpers.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Target Code** | File(s) and functions exhibiting duplication, deep nesting, or poor cohesion. |
| **Safety Net** | Existing unit/integration tests covering the target behavior (or add characterization tests first). |
| **Smell Inventory** | Specific smells observed (duplicate logic, long function, primitive obsession, switch proliferation). |
| **Constraints** | Public API signatures or performance budgets that must remain unchanged. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Rule of Three: Extract a shared helper when logic is duplicated two or more times in the same change or module.
- Max Nesting Target: Keep control-flow nesting at <= 2-3 levels via early returns.
- Green-to-Green Rule: Never leave tests red between refactoring steps.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Creating over-engineered generic abstractions for two things that only coincidentally look similar.
- [!] Accidentally dropping an edge-case guard when unifying two conditional branches.
- [!] Doing a massive rename-and-restructure across 20 files at once without running tests in between.

### Verification Checklist
- [ ] Green baseline verified before refactoring began.
- [ ] Reduced nesting depth and eliminated duplicate logic blocks.
- [ ] Preserved public API contracts and edge-case guards.
- [ ] Full test suite, linter, and typechecker passing after final edit.
