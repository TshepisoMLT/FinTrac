# Product requirements

**Status: Draft / proposed. Not formally approved.**

## Scope and assumptions
- Responsive website for the initial release.
- South African initial market context.
- ZAR as the only supported currency initially.
- Personal finance tracking, budgeting, savings goals, dashboards, notifications, reports, security, backups, and exports.
- No mobile-app implementation is planned for the initial build.

## Product-level requirements
1. Users should be able to create and manage financial accounts and transactions.
2. Manual entries, imported statements, and connected-bank activity should enter a review process before becoming confirmed records.
3. The system should distinguish income, expenses, transfers, and refunds in calculations and reports.
4. Users should be able to organise spending with predefined and custom categories.
5. Users should be able to create budgets with configurable periods, thresholds, and rollover behaviour.
6. Users should be able to define savings goals and track confirmed contributions and withdrawals.
7. The dashboard should summarise balances, income, expenses, budgets, recent activity, and financial insights.
8. Users should be able to create, save, compare, export, and schedule financial reports.
9. Users should be able to configure notifications and review notification history.
10. Users should have controls for account security, privacy, backups, recovery, data export, and account deletion.

## Cross-cutting requirements
- Financial records must have clear states and traceable changes.
- Duplicate imports and synchronisations must be detected and handled safely.
- User-facing estimates must be distinguishable from confirmed financial facts.
- Sensitive data must be protected in transit, at rest, in backups, and during export.
- Destructive actions require appropriate confirmation and, where specified, reauthentication.
- All calculations must use explicit transaction semantics and avoid double counting.
- User-visible dates and schedule behaviour must respect the user's configured timezone; scheduled export timing retains the timezone selected when configured.

## Non-functional requirements to define
Performance targets, availability, accessibility conformance, supported browsers, scalability, recovery objectives, observability, and service-level objectives have not yet been selected.

## Approval
Each feature document remains proposed until the product owner explicitly approves it. This document must be updated when feature scope or cross-cutting requirements are approved or changed.
