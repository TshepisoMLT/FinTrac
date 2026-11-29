# MVP roadmap

**Status: Draft sequencing proposal. Scope and priorities require product-owner approval.**

The roadmap below is the wider discovery sequence. A narrower implementation sequence for the working MVP draft is in [DEVELOPMENT-ROADMAP.md](DEVELOPMENT-ROADMAP.md). Neither is a committed release plan.

## Phase 0 — Product and technical decisions
- Review and formally approve feature specifications.
- Resolve website-specific notification and session/privacy requirements.
- Select the technology stack and hosting approach. A proposal is in [../architecture/TECHNICAL-ARCHITECTURE.md](../architecture/TECHNICAL-ARCHITECTURE.md).
- Validate South African bank connectivity feasibility and provider options. The 2026-11-29 review is in [SA-BANKING-APIS.md](SA-BANKING-APIS.md). Bank sync is deferred from the working MVP draft.
- Complete privacy, legal, security, and threat-model reviews.
- Define MVP acceptance criteria and non-functional targets. A draft is in [../product/MVP-SPECIFICATION.md](../product/MVP-SPECIFICATION.md).

## Phase 1 — Financial foundation
- Authentication and user profile.
- Account creation and opening balances.
- Manual transaction entry and review/confirmation.
- Categories and transaction explorer.
- Core balance calculations and audit history.

## Phase 2 — Data ingestion and control
- CSV/XLSX statement import, then PDF extraction if approved and feasible.
- Duplicate detection and reconciliation.
- Bank connection integration only after provider, permissions, and compliance validation.
- Sync monitoring and recovery.

## Phase 3 — Planning and visibility
- Budget creation and progress.
- Dashboard summaries and charts.
- Savings goals and contribution tracking.
- Recurring transaction detection/reminders.

## Phase 4 — Reporting and resilience
- Report templates, custom reports, and exports.
- Notification centre and approved web delivery channels.
- Backup/restore workflows.
- Complete encrypted export and account deletion lifecycle.

## Release gate
No phase is ready for implementation until its requirements, acceptance criteria, dependencies, security review, and test plan are approved.
