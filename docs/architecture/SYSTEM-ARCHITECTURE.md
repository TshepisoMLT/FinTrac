# System architecture

**Status: Placeholder. No architecture has been selected or approved.**

A proposed MVP shape is in [TECHNICAL-ARCHITECTURE.md](TECHNICAL-ARCHITECTURE.md): a modular Next.js application on Vercel, Clerk for identity, and Supabase PostgreSQL. It is not approved.

## Product constraints to carry into architecture discovery
- Responsive website is the initial platform.
- ZAR-only initial product.
- Financial data is sensitive.
- Transaction capture includes manual entry, statement parsing, and potential third-party bank connectivity.
- Imported/synchronised transactions require review and confirmation.
- Auditability, deduplication, backup, export, and deletion lifecycle are important.
- The working MVP draft defers bank sync, PDF import, transfers, refunds, and duplicate detection. See [../product/MVP-SPECIFICATION.md](../product/MVP-SPECIFICATION.md) and [../planning/SA-BANKING-APIS.md](../planning/SA-BANKING-APIS.md).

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
