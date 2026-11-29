# FinTrac MVP Specification

**Status:** Working draft — discovery-captured requirements, pending product-owner approval  
**Initial market:** South Africa  
**Currency:** ZAR  
**Platform:** Responsive website  
**Added:** 2026-11-29

This document narrows the broader discovery specs under `docs/features/` for a first website release. Where they differ, this file is the proposed build scope. Discovery documents remain the record of the larger product and are not replaced. This draft is not formal product-owner approval.

## 1. Product goal

Help individual users understand where their money goes by recording income and expenses, managing monthly budgets, and reviewing financial activity.

## 2. Target MVP user

An individual managing personal finances. Each user has a private account and can access only their own financial records.

## 3. MVP features

### 3.1 Authentication and account

- Clerk-managed authentication.
- Support email/password and selected social sign-in providers, subject to feasibility.
- Email verification and password recovery.
- Basic profile management: view/edit name, view/change email, and change password.
- Standard secure session management and sign-out.
- Account deletion request with a 30-day recovery period.
- Permanent deletion after the recovery period, subject to applicable legal retention requirements.
- Terms of Service acceptance and separate Privacy Policy acknowledgement during registration.
- Optional marketing consent must remain separate from required terms/privacy acknowledgements.

### 3.2 Transactions

- Manually create income and expense transactions.
- Import transactions using CSV files (maximum file size: 10 MB).
- Preview CSV data and correct mapped fields before confirming import.
- Require description, amount, date, type, and category.
- Optional notes and merchant information.
- Edit description, amount, date, type, and category.
- Soft-delete transactions; deleted transactions are excluded from normal views and financial calculations.
- Search descriptions/merchant and filter by date, category, type, and amount.
- Chronological list showing description, date, category, and amount.
- Paginate using 20 transactions per page.
- Display amounts in ZAR, using two decimal places where needed.
- Use a calendar date picker with Today, Yesterday, and Last Week shortcuts; default to today.
- Import all CSV rows; duplicate detection is not included in the MVP. Users are responsible for identifying/removing duplicates.

### 3.3 Categories

- Provide predefined categories.
- Allow users to create, rename, and delete custom categories.
- When a category with transactions is deleted, reassign affected transactions to the default **Other** category.
- No custom category colours, icons, subcategories, or automatic categorisation rules in the MVP.

### 3.4 Budgets

- One overall monthly budget.
- Optional individual category budgets.
- Calendar-month budget periods (first through last day of each month).
- In-app alerts when a budget reaches 80% and 100%.
- Show overspending amount and the transactions/categories contributing to it.
- No savings goals or rollover functionality in the MVP.

### 3.5 Dashboard

Default dashboard period: rolling last 30 days. Budget calculations remain calendar-month based.

Show:
- Total income.
- Total expenses.
- Remaining budget.
- Recent transactions.
- Monthly spending overview.
- Basic income-versus-expense chart.
- Basic category-spending breakdown.

No forecasting, AI insights, chart drill-down, or custom date-range controls in the MVP.

### 3.6 Notifications

- Dedicated Notifications page, newest first.
- Essential in-app notifications only:
  - Budget alerts at 80% and 100%.
  - Account security alerts.
  - Important account updates.
  - CSV import notifications.
- Allow an individual notification to be marked as read.
- Automatically remove notifications older than 30 days.
- Authentication, verification, and password-recovery emails remain necessary even though general notification delivery is in-app.

### 3.7 Navigation and settings

Main sections:
1. Dashboard
2. Transactions
3. Budgets
4. Categories
5. Settings

Responsive navigation:
- Desktop: sidebar.
- Tablet: compact or collapsible sidebar.
- Mobile browser: compact menu/drawer.

Settings sections:
- Profile
- Security
- Notifications
- App Preferences

Support light and dark themes.

## 4. UX and error handling

- Provide helpful empty states with a clear next action.
- Use a simple loading spinner.
- Show plain-language errors with recovery actions such as Retry or Go Back.
- Do not expose stack traces, secrets, or internal implementation details to users.

## 5. Privacy and security baseline

- Users can access only their own data.
- Explain collected data and its use in a privacy page.
- Encrypt data in transit using HTTPS/TLS.
- Use provider-managed encryption at rest.
- Store application secrets and credentials securely; never commit them to source control.
- Use standard authentication security and secure session management.
- Track application errors and failed requests; alert developers about serious errors or service failures.
- Automated daily database backups and point-in-time recovery where supported.
- Retain backups for 90 days, subject to provider capabilities and configuration.
- Account deletion must respect applicable legal retention requirements.

## 6. Explicitly out of scope for MVP

- Automatic bank connections and scheduled bank syncing.
- Multiple financial accounts.
- PDF, Excel, OFX, or QFX statement imports.
- Transfers and refunds as separate transaction types.
- Automatic duplicate detection.
- Savings goals.
- Dedicated reports and exports.
- AI insights, forecasting, and advanced analytics.
- Recurring transaction automation.
- Reconciliation and manual balance adjustments.
- Advanced 2FA methods and trusted-device management.
- Dedicated native mobile applications.

## 7. Open implementation decisions

The following must be validated before or during implementation:
- Exact social sign-in providers and rollout sequence.
- Clerk–Supabase authentication integration and trusted identity propagation.
- Database backup/PITR availability, retention limits, and cost on the selected plan.
- Legal wording and retention periods for South African privacy and financial-record obligations.
- Final design details and any remaining essential acceptance criteria.

## 8. Acceptance principle

The MVP is ready for release when users can securely register, record and import transactions, manage categories and monthly budgets, understand their financial summaries, and reliably access only their own data.
