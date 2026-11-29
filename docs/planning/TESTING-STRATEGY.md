# Testing strategy

**Status: Draft. Tooling and coverage targets are not selected.**

MVP test cases are listed in [TESTING-PLAN.md](TESTING-PLAN.md). This file remains the broader strategy.

## Test layers
- Unit tests for money calculations, transaction classification, budget calculations, savings progress, scheduling rules, and encryption metadata handling.
- Integration tests for persistence, authentication, imports, bank-provider boundaries, notifications, report generation, and background jobs.
- End-to-end tests for critical user flows.
- Security tests for authorisation, session handling, file access, export links, rate limiting, and sensitive actions.
- Accessibility and responsive-layout checks.
- Performance and reliability tests for imports, reports, scheduled jobs, and dashboard queries.
- Backup/restore and account-deletion lifecycle tests.

## High-risk scenarios
- Duplicate transaction import across different sources.
- Transfer and refund treatment in income/expense totals.
- Reconciliation and manual adjustments.
- Savings goal allocations across linked accounts without double counting.
- Scheduled export retries without duplicate files.
- Export link expiry and one-time download enforcement.
- Restore must not resurrect permanently deleted accounts.
- Timezone preservation and monthly schedules on missing calendar dates.
- Email delivery when the registered email is no longer verified.

## Test data
Use synthetic accounts and transactions only. Never commit real bank statements, account numbers, credentials, personal financial records, or production exports.

## Release criteria
Define coverage thresholds, supported browsers, performance budgets, security acceptance criteria, and defect severity gates before release.
