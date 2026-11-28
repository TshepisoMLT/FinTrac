# API design

**Status: Placeholder. No API contract has been approved.**

## API capabilities likely required
- Authentication, verification, recovery, and session management.
- User preferences and security settings.
- Accounts and bank connection lifecycle.
- Transaction entry, review, confirmation, editing, soft deletion, and restore.
- Statement upload, extraction review, and import confirmation.
- Bank synchronisation and manual refresh.
- Reconciliation and balance adjustments.
- Categories and recurring transaction rules.
- Budgets and budget progress.
- Savings goals, allocations, contributions, and withdrawals.
- Dashboard summaries and insights.
- Notifications and preferences.
- Report generation, saved configurations, comparisons, and sharing.
- Backups, restore, complete exports, scheduled exports, and account deletion.

## Contract requirements to define
- Authentication and authorisation on every protected operation.
- Input validation and consistent error format.
- Pagination, filtering, and sorting.
- Idempotency for imports, sync events, exports, and financial mutations where appropriate.
- Rate limits and abuse protection.
- Audit events for sensitive operations.
- Versioning and compatibility strategy.
- File upload size/type limits and malware/content validation.
- Secure download authorisation and expiry.
- Background job status and retry semantics.

No routes, payload schemas, or API framework are selected yet.
