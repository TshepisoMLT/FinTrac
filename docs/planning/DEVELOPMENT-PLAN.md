# Development plan

**Status: Draft. No implementation has started.**

A phase-by-phase MVP sequence is proposed in [DEVELOPMENT-ROADMAP.md](DEVELOPMENT-ROADMAP.md). This file remains the wider working method.

## Working method
Use a plan → implement → test cycle. Keep work small, reviewable, and traceable to approved requirements.

## Before development
- Approve product requirements and feature specifications, including whether [../product/MVP-SPECIFICATION.md](../product/MVP-SPECIFICATION.md) is the approved first release.
- Resolve platform adaptation decisions.
- Select and document the stack. A proposal is in [../architecture/TECHNICAL-ARCHITECTURE.md](../architecture/TECHNICAL-ARCHITECTURE.md).
- Create architecture, data model, API contracts, and threat model.
- Define environments, CI checks, code review, secrets management, and deployment process.
- Establish test strategy and acceptance criteria.

## Implementation sequence
1. Repository setup, project scaffolding, formatting, linting, type checking, and CI.
2. Authentication, user settings, and security foundations.
3. Account and transaction domain with review workflow.
4. Import pipeline, duplicate detection, and reconciliation.
5. Budgets and dashboard.
6. Savings goals and recurring activity.
7. Notifications and reports.
8. Backup, restore, export, scheduled jobs, and account deletion.
9. Hardening, accessibility, performance, security review, and release preparation.

The sequence may change after dependency analysis and MVP approval. The working MVP draft stops earlier: authentication, transactions, CSV import, categories, budgets, dashboard, and in-app notifications.

## Definition of done
A feature is done only when:
- It matches approved requirements and acceptance criteria.
- Validation and error states are implemented.
- Automated tests pass.
- Security/privacy implications are reviewed.
- Accessibility and responsive behaviour are checked.
- Documentation is updated.
- Changes are reviewed and deployed through the approved process.
