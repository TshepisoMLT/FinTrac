# Contributing to FinTrac

## Current contribution phase
FinTrac is in product-planning and documentation. Do not begin implementation based on draft requirements without explicit product-owner approval.

## Workflow
1. Read `README.md`, `docs/README.md`, and `docs/planning/OPEN-DECISIONS.md`.
2. Identify whether a change is a product requirement, technical decision, documentation correction, or implementation change.
3. Keep proposed requirements clearly labelled until approved.
4. For material decisions, record the decision, rationale, date, and status in the relevant document.
5. Update related documentation in the same change.
6. Review links, terminology, acceptance criteria, and consistency before submitting.

## Branch and commit conventions
Suggested branch prefixes:
- `docs/` documentation
- `feat/` approved product feature
- `fix/` defect correction
- `test/` tests
- `chore/` maintenance

Suggested commit format: `type: concise description`, for example `docs: clarify transaction review workflow`.

## Pull requests
A pull request should explain:
- What changed and why.
- Which requirements or decisions are affected.
- Whether any open decision was resolved.
- How the change was checked.
- Any security, privacy, migration, or compatibility impact.

Do not include real financial data, bank statements, personal information, credentials, tokens, or production secrets in commits, screenshots, fixtures, or issue reports.
