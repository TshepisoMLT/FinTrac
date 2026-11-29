# Technology stack

**Status: Not approved.**

A proposed MVP stack is now written in [TECHNICAL-ARCHITECTURE.md](TECHNICAL-ARCHITECTURE.md): Next.js, React, TypeScript, Supabase PostgreSQL, Clerk, and Vercel. That proposal is not an approved decision. Do not install or commit a framework until the product owner approves it.

The product direction is a responsive website. The stack must be chosen after comparing maintainability, security, developer experience, hosting, integration support, and cost.

## Decisions to make
- Frontend framework and language.
- UI component system and styling approach.
- Backend framework/runtime.
- Database and ORM/query layer.
- Authentication provider or custom authentication approach.
- File/object storage.
- Background jobs and scheduler.
- Email and browser-notification services.
- Bank-data integration provider. See [../planning/SA-BANKING-APIS.md](../planning/SA-BANKING-APIS.md). Bank sync is out of the MVP draft.
- Encryption and key management.
- Testing framework and quality tooling.
- Hosting, deployment, CI/CD, monitoring, and error tracking.

## Selection criteria
- Strong TypeScript support is a possible preference, not an approved requirement.
- Secure handling of sensitive financial data.
- Reliable background scheduling and file processing.
- Good documentation and ecosystem maturity.
- South African bank/provider integration feasibility.
- Predictable operating cost and ability to scale.
- Accessible, responsive user interface.

Do not install or commit a framework until the product owner approves the stack.
