# FinTrac Technical Architecture

**Status:** Proposed architecture — validate during implementation planning. Not an approved stack decision.

The placeholder notes in [SYSTEM-ARCHITECTURE.md](SYSTEM-ARCHITECTURE.md) and [TECHNOLOGY-STACK.md](TECHNOLOGY-STACK.md) still apply until the product owner approves this proposal.

## 1. Proposed stack

| Layer | Technology | Responsibility |
|---|---|---|
| Web framework | Next.js | Routing, rendering, server-side functionality |
| UI | React | Reusable interface components |
| Authentication | Clerk | Registration, sign-in, identity and sessions |
| Database | Supabase PostgreSQL | Persistent application and financial data |
| File handling | Supabase Storage or controlled server-side upload flow | Temporary/managed CSV files if storage is required |
| Hosting | Vercel | Build, deployment, hosting and environment configuration |
| Monitoring | Error-monitoring service/provider tooling | Capture errors and alert developers |

TypeScript is recommended for the application codebase.

## 2. High-level architecture

```text
Browser
  |
  v
Next.js application (hosted on Vercel)
  |                 |
  v                 v
Clerk             Server-side application logic
Authentication      |
                     v
                 Supabase PostgreSQL
```

The browser must not receive privileged database credentials. Sensitive operations should be performed through trusted server-side code or a carefully configured Supabase client.

## 3. Authentication and authorisation

- Clerk is the identity provider.
- The application must validate the authenticated identity on protected server-side operations.
- Establish a trusted mapping between the Clerk user ID and the user's database records.
- Enforce row-level security (RLS) or equivalent server-side access controls for every user-owned table.
- Never trust a user ID supplied only by the browser.
- Ensure Supabase policies use a verified identity claim or a server-controlled access path.
- Test that one user cannot read, modify, or delete another user's records.

The exact Clerk–Supabase integration method must be selected and tested before building data-dependent features.

## 4. Application organisation

Use a modular monolithic Next.js application. Do not introduce microservices for the MVP.

Suggested logical modules:
- Authentication and account
- Dashboard
- Transactions and CSV import
- Categories
- Budgets
- Notifications
- Settings

Keep domain logic, database access, validation, and UI components separated enough to test independently.

## 5. Data flow

### Manual transaction
1. Authenticate the user.
2. Validate submitted transaction fields on the server.
3. Derive the owner identity from the verified session.
4. Persist the transaction.
5. Refresh affected dashboard and budget summaries.

### CSV import
1. Authenticate the user.
2. Validate file type and enforce the 10 MB limit.
3. Parse and map CSV columns.
4. Show a preview and validation feedback.
5. Let the user correct supported fields.
6. Persist only after explicit confirmation.
7. Report imported and rejected rows clearly.
8. Do not silently deduplicate rows in the MVP.

### Budget calculations
- Budget periods use calendar months.
- Dashboard summaries default to the rolling last 30 days.
- Keep dashboard date calculations separate from calendar-month budget calculations.
- Store monetary values using a fixed-precision numeric database type, not floating-point arithmetic.

## 6. Security and configuration

- Keep secrets in Vercel environment variables or an appropriate secrets manager.
- Never commit `.env` files or service-role keys.
- Use HTTPS in production.
- Apply least-privilege database access.
- Validate inputs on the server.
- Protect upload endpoints against oversized or malformed files.
- Avoid logging passwords, tokens, full payment details, or unnecessary financial data.
- Configure backups and test restoration before production launch.

## 7. Deployment environments

Use separate development/preview and production configuration.
- Development: local development and non-production data.
- Preview: Vercel preview deployments with isolated/test credentials where practical.
- Production: production Clerk instance/configuration and production Supabase project.

Do not use real financial information in development or automated tests.

## 8. Operational monitoring

- Capture server and client application errors.
- Alert developers on serious errors and service failures.
- Monitor deployment health and database availability using provider-supported tools.
- Document how to inspect errors without exposing sensitive user data.
