# Open decisions

This list records known gaps. It should be updated as decisions are made.

## Product approval
- All seven feature specifications are proposed and require explicit feature-by-feature approval.
- A narrower working MVP is drafted in [../product/MVP-SPECIFICATION.md](../product/MVP-SPECIFICATION.md). It is not approved. Where it differs from the discovery specs, it is the proposed first-release scope, not a silent replacement.
- Confirm initial target user segments and onboarding requirements.

## Platform adaptation
- Rework mobile-oriented push notifications for a website: browser notifications, in-app notifications, and email behaviour.
- Translate app lock into website session/inactivity/step-up authentication controls.
- Define realistic browser tab visibility and privacy behaviour; do not promise OS app-switcher control.
- Specify web passkey/biometric support and fallback.

## Financial data and integrations
- Bank connectivity was reviewed on 2026-11-29 in [SA-BANKING-APIS.md](SA-BANKING-APIS.md). No provider is selected. The MVP draft excludes automatic bank connections.
- Before any bank-sync build, obtain a written coverage matrix: bank, account types, history depth, refresh interval, re-authorisation, whether the provider sees internet-banking passwords, data residency, and a POPIA operator agreement. Shortlist recorded there: truID and Stitch Financial Data.
- Confirm bank consent scopes, token lifecycle, provider limits, and disconnection behaviour once a provider is chosen.
- Define PDF extraction confidence thresholds and import correction UX. PDF import is out of the MVP draft.
- Define duplicate matching thresholds and override behaviour. The MVP draft imports CSV rows without automatic deduplication.
- Finalise balance semantics, available-balance source, and reconciliation edge cases.
- Define exact refund, chargeback, and transfer matching rules. Transfers and refunds are out of the MVP draft.

## Budgets, insights, and savings
- Define budget overspend and negative rollover behaviour. The MVP draft uses calendar-month budgets, 80% and 100% alerts, and no rollover.
- Define alert repeat suppression and material-spend-change rules.
- Define unusual-spending thresholds and forecast methodology.
- Define savings rule matching precedence and ambiguous-match handling. Savings goals are out of the MVP draft.
- Define goal allocation/withdrawal matching and reconciliation edge cases.

## Notifications
- Retention period. The MVP draft removes in-app notifications after 30 days.
- Grouping/deduplication.
- Deep links/actions.
- Delivery retries and email preferences.
- Browser permission handling and closed-browser behaviour.
- Behaviour when registered email is unverified.

## Reports and sharing
- Scheduled-report retention and failure handling.
- Report timezone rules.
- Recipient verification and access revocation details.
- Define report data snapshot semantics.

## Security, privacy, and deletion
- Select authentication/MFA implementation. The MVP draft proposes Clerk for email/password and selected social sign-in, and defers advanced 2FA.
- Define suspicious-login detection and progressive lockout thresholds.
- Define recovery identity-verification process.
- Define session duration, inactivity timeout, and reauthentication windows.
- Define encryption algorithms, key hierarchy, key rotation, and access model.
- Resolve scheduled-export key recovery/rotation while preserving the requirement that FinTrac cannot know the user-controlled secret.
- Define exact backup RPO/RTO and conflict resolution. The MVP draft proposes provider backups, 90-day retention where supported, not user-facing restore.
- Define legally required retention after deletion with qualified South African legal review.
- Define how bank authorisation is revoked for each supported provider.
- Define deletion markers and backup expiry implementation.

## Scheduled exports
- Behaviour when the verified registered email becomes unverified: disable email delivery while keeping schedule active, suspend schedule, or switch to in-app only.
- Confirm schedule timezone selection UX and daylight-saving handling.
- Define retry delay values and queue operational monitoring.
- Confirm whether scheduled export encryption credentials can be rotated without breaking existing schedules.

## Technical decisions
- A proposed MVP stack is recorded in [../architecture/TECHNICAL-ARCHITECTURE.md](../architecture/TECHNICAL-ARCHITECTURE.md): Next.js, React, TypeScript, Supabase PostgreSQL, Clerk, and Vercel. It is not approved. Do not scaffold until it is.
- Proposed MVP tables are in [../architecture/DATABASE-SCHEMA.md](../architecture/DATABASE-SCHEMA.md). They are not migrations.
- Define API contracts, observability, and CI/CD for the approved scope.
- Define supported browsers, accessibility target, performance budgets, and availability objectives.

## Compliance and launch
- Obtain qualified South African legal/privacy/financial-sector review.
- Validate provider contracts, data residency, subprocessors, and incident response obligations.
- Complete threat modelling and independent security testing before handling real financial data.
