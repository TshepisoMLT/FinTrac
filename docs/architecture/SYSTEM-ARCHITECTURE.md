# System architecture

**Status: Placeholder. No architecture has been selected or approved.**

## Product constraints to carry into architecture discovery
- Responsive website is the initial platform.
- ZAR-only initial product.
- Financial data is sensitive.
- Transaction capture includes manual entry, statement parsing, and potential third-party bank connectivity.
- Imported/synchronised transactions require review and confirmation.
- Auditability, deduplication, backup, export, and deletion lifecycle are important.

## Architecture decisions required
- Frontend framework and rendering strategy.
- Backend/runtime and service boundaries.
- Database and migration strategy.
- Authentication and session architecture.
- File/object storage for statements, reports, and exports.
- Background jobs and scheduling.
- Bank-data provider and integration boundary.
- Notification delivery services.
- Encryption/key-management architecture.
- Logging, monitoring, alerting, and audit-event design.
- Deployment environments, hosting, CI/CD, and secrets management.

## Architectural principles to evaluate
- Least privilege and defence in depth.
- Explicit separation of pending/review and confirmed financial records.
- Idempotent import/sync processing.
- Auditable state changes.
- Reliable background jobs with retry and deduplication.
- Data minimisation and retention controls.
- Secure-by-default export and backup handling.

Do not treat these principles as a final architecture or a selected technology stack.
