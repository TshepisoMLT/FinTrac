# Database design

**Status: Placeholder. No schema or database technology has been approved.**

A narrower MVP table proposal is in [DATABASE-SCHEMA.md](DATABASE-SCHEMA.md). It is not a migration and does not replace this domain checklist.

## Likely domain areas for design
The final data model should evaluate entities for:
- Users, authentication factors, sessions, trusted devices, and recovery.
- Financial institutions, bank connections, accounts, and account balances.
- Transactions, transaction review state, categories, references, and audit history.
- Imports, uploaded statements, extraction results, and duplicate candidates.
- Synchronisation jobs and provider events.
- Budgets, budget periods, thresholds, and rollover state.
- Savings goals, allocations, contributions, withdrawals, and rules.
- Recurring transaction rules and predictions.
- Notifications and delivery attempts.
- Reports, report templates/configurations, generated report metadata, and sharing access.
- Backup metadata, export jobs, schedules, encrypted files, and deletion requests.
- Security and operational audit events.

## Modelling constraints
- Preserve source identifiers and provenance where available.
- Make transaction state explicit (for example, pending review, confirmed, deleted/archived).
- Represent transfers and refunds distinctly from income and expenses.
- Preserve audit history for edits and soft deletion.
- Prevent duplicate processing across import and synchronisation sources.
- Ensure savings allocations do not double-count linked-account balances.
- Represent money with exact decimal/minor-unit-safe storage; do not use binary floating-point for financial arithmetic.
- Include timezone-aware scheduling metadata.
- Define retention and deletion markers so restored backups cannot resurrect permanently deleted accounts.

## Not yet decided
Database vendor, relational/document model, exact entities, field types, indexes, partitioning, tenant isolation, encryption boundaries, and migration tooling. The MVP proposal suggests Supabase PostgreSQL and `NUMERIC` money columns, pending approval.
