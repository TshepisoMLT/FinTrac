# FinTrac Development Roadmap

**Status:** Proposed sequence for MVP implementation. Not an approved release plan.

This roadmap follows [../product/MVP-SPECIFICATION.md](../product/MVP-SPECIFICATION.md). The earlier [MVP-ROADMAP.md](MVP-ROADMAP.md) and [DEVELOPMENT-PLAN.md](DEVELOPMENT-PLAN.md) still describe the wider discovery sequence, including bank sync, savings goals, reports, and exports. Those items stay out of this MVP unless the product owner expands scope.

## Phase 0 — Confirm foundations

- Review and approve the MVP specification.
- Create/prepare the GitHub repository structure.
- Confirm Next.js, React, TypeScript, Supabase, Clerk, and Vercel configuration.
- Create development and production service projects.
- Configure environment variables and secret handling.
- Establish linting, formatting, and basic CI checks.

**Exit criteria:** The project builds locally and a minimal deployment can be created without exposing secrets.

## Phase 1 — Application shell and authentication

- Create the responsive application shell.
- Implement desktop sidebar and mobile/tablet navigation.
- Integrate Clerk registration, sign-in, sign-out, and protected routes.
- Configure the trusted Clerk-to-Supabase identity integration.
- Create the basic profile/settings pages.

**Exit criteria:** Users can authenticate and protected routes are inaccessible without a valid session.

## Phase 2 — Database and access control

- Create initial PostgreSQL migrations.
- Implement profiles and category seeding.
- Add RLS policies and ownership checks.
- Add automated tests for cross-user data isolation.

**Exit criteria:** A user can access only their own records, including through direct API/database requests.

## Phase 3 — Transactions

- Build transaction list and pagination (20 per page).
- Build create, edit, and soft-delete flows.
- Add search and filters.
- Implement ZAR formatting and date selection.
- Implement CSV upload, column mapping, preview, validation, correction, and confirmation.
- Enforce the 10 MB CSV limit.

**Exit criteria:** A user can manage manual transactions and safely import reviewed CSV rows.

## Phase 4 — Categories and budgets

- Implement predefined and custom categories.
- Implement category rename and deletion with reassignment to Other.
- Implement one overall monthly budget and optional category budgets.
- Implement 80% and 100% budget alerts.
- Show overspending and contributing transactions/categories.

**Exit criteria:** Budget calculations correctly use calendar-month boundaries and the user's own transactions.

## Phase 5 — Dashboard and notifications

- Implement rolling 30-day dashboard summaries.
- Add recent transactions and basic charts.
- Add income-versus-expense and category-spending visualisations.
- Implement the Notifications page, read status, and 30-day retention.

**Exit criteria:** Dashboard figures reconcile with transaction data and notifications behave as specified.

## Phase 6 — Security, reliability, and release readiness

- Finalise account recovery and deletion/recovery-period flows.
- Configure privacy and terms acknowledgement records as legally reviewed.
- Configure HTTPS, secrets, database backups, and point-in-time recovery where supported.
- Set 90-day backup retention where supported and cost-appropriate.
- Configure error monitoring and developer alerts.
- Test backup restoration.
- Perform functional, accessibility, responsive, and security testing.
- Deploy production build to Vercel.

**Exit criteria:** Critical user journeys pass, data isolation is verified, and operational recovery procedures are documented.

## Scope control

Do not add deferred features during MVP implementation unless the product owner explicitly approves a scope change. Keep advanced ideas in a separate future backlog. Bank connectivity stays deferred; see [SA-BANKING-APIS.md](SA-BANKING-APIS.md).
