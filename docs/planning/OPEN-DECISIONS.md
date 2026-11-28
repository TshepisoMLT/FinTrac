# Open decisions

This list records known gaps. It should be updated as decisions are made.

## Product approval
- All seven feature specifications are proposed and require explicit feature-by-feature approval.
- Define MVP scope and acceptance criteria.
- Confirm initial target user segments and onboarding requirements.

## Platform adaptation
- Rework mobile-oriented push notifications for a website: browser notifications, in-app notifications, and email behaviour.
- Translate app lock into website session/inactivity/step-up authentication controls.
- Define realistic browser tab visibility and privacy behaviour; do not promise OS app-switcher control.
- Specify web passkey/biometric support and fallback.

## Financial data and integrations
- Select a bank-data provider and validate coverage for Capitec, FNB, Standard Bank, Absa, Nedbank, and TymeBank.
- Confirm bank consent scopes, token lifecycle, provider limits, and disconnection behaviour.
- Define PDF extraction confidence thresholds and import correction UX.
- Define duplicate matching thresholds and override behaviour.
- Finalise balance semantics, available-balance source, and reconciliation edge cases.
- Define exact refund, chargeback, and transfer matching rules.

## Budgets, insights, and savings
- Define budget overspend and negative rollover behaviour.
- Define alert repeat suppression and material-spend-change rules.
- Define unusual-spending thresholds and forecast methodology.
- Define savings rule matching precedence and ambiguous-match handling.
- Define goal allocation/withdrawal matching and reconciliation edge cases.

## Notifications
- Retention period.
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
- Select authentication/MFA implementation.
- Define suspicious-login detection and progressive lockout thresholds.
- Define recovery identity-verification process.
- Define session duration, inactivity timeout, and reauthentication windows.
- Define encryption algorithms, key hierarchy, key rotation, and access model.
- Resolve scheduled-export key recovery/rotation while preserving the requirement that FinTrac cannot know the user-controlled secret.
- Define exact backup RPO/RTO and conflict resolution.
- Define legally required retention after deletion with qualified South African legal review.
- Define how bank authorisation is revoked for each supported provider.
- Define deletion markers and backup expiry implementation.

## Scheduled exports
- Behaviour when the verified registered email becomes unverified: disable email delivery while keeping schedule active, suspend schedule, or switch to in-app only.
- Confirm schedule timezone selection UX and daylight-saving handling.
- Define retry delay values and queue operational monitoring.
- Confirm whether scheduled export encryption credentials can be rotated without breaking existing schedules.

## Technical decisions
- Select frontend, backend, database, authentication, storage, job scheduler, email, notification, bank integration, monitoring, and deployment providers.
- Define architecture, schema, API contracts, observability, and CI/CD.
- Define supported browsers, accessibility target, performance budgets, and availability objectives.

## Compliance and launch
- Obtain qualified South African legal/privacy/financial-sector review.
- Validate provider contracts, data residency, subprocessors, and incident response obligations.
- Complete threat modelling and independent security testing before handling real financial data.
