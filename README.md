# FinTrac

FinTrac is a website-first personal finance management platform intended to help people understand where their money goes by organising transactions, bank accounts, budgets, savings goals, and financial reports.

> **Status:** Product discovery is documented and the first working website slice is now implemented. The broader MVP remains under development; its feature proposals should not be treated as implemented.

## Product direction
- Initial market context: South Africa
- Initial currency: South African rand (ZAR)
- Initial platform: responsive website
- Primary problem: people lose track of spending and struggle to understand bank statements and their overall financial position.

## Documentation
See [docs/README.md](docs/README.md) for the documentation index.

## Working MVP draft
A narrower first-release proposal is in [docs/product/MVP-SPECIFICATION.md](docs/product/MVP-SPECIFICATION.md). It does not replace the discovery documents and is not approved.

South African bank-data options are reviewed in [docs/planning/SA-BANKING-APIS.md](docs/planning/SA-BANKING-APIS.md). Automatic bank connections stay out of the MVP.

## Current website implementation
The working Replit app is in `artifacts/fintrak` with its API in `artifacts/api-server`. The first slice includes a responsive public site, Clerk-managed sign-in and registration, a private finance overview, and transaction creation, editing, search, filtering, and soft deletion. It displays amounts in ZAR and stores transactions per signed-in user.

The Replit implementation currently uses React + Vite, Express, Drizzle ORM with PostgreSQL, and Clerk. The separate technical-architecture document remains a proposal and describes a different stack.

# FinTrac assets
Visual screen references are in `assets/screens/`. See [`assets/README.md`](assets/README.md) for the screen index and implementation notes.

## Project principles
1. Keep product requirements separate from implementation decisions.
2. Record important decisions and their approval status.
3. Treat financial data as highly sensitive.
4. Never commit real bank statements, credentials, API keys, access tokens, or other secrets.
5. Update documentation when an agreed decision changes.
6. Revisit mobile-specific assumptions for the website platform before implementation.

## Current status

| Area | Status |
|---|---|
| Product discovery | Initial discovery captured |
| Feature specifications | Draft / proposed |
| Formal feature approval | Pending |
| Working MVP draft | Proposed in `docs/product/MVP-SPECIFICATION.md`; not approved |
| Website technology stack | Proposed in `docs/architecture/TECHNICAL-ARCHITECTURE.md`; not approved |
| Architecture and database | MVP proposal drafted; not approved |
| Bank connectivity | Reviewed in `docs/planning/SA-BANKING-APIS.md`; provider not selected; out of MVP |
| Implementation and testing | First website slice implemented; broader MVP remains in progress |

No open-source licence has been selected. Until one is added, all rights are reserved by the repository owner.
