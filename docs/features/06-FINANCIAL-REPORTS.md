# F06 — Financial reports

**Status: Proposed; not formally approved.**

## Report types
Comprehensive reports are proposed for:
- Income and expenses.
- Spending by category and merchant.
- Individual account activity.
- Budget performance.
- Savings progress.
- Recurring payment summaries.
- Cash flow.
- Period comparisons.
- Historical summaries.

## Formats and presentation
Export formats: PDF, CSV, and Excel (XLSX). Reports should combine charts with detailed tables. Initial currency is ZAR only; foreign-currency conversion is not included.

## Templates and custom reports
Initial templates:
- Monthly financial summary.
- Income/expense.
- Category spending.
- Bank account activity.
- Budget performance.
- Savings progress.
- Recurring payments.
- Cash flow.

Custom reports can select accounts, categories, transaction types, period, filters, and sections.

## Scheduled reports
Automatic report generation and delivery in FinTrac and by email. Users configure schedule, report type, and period. Provide access to previously generated reports. Schedules can be edited, paused, resumed, or deleted.

Supported frequencies: daily, weekly, every two weeks, monthly, quarterly, and yearly.

## Saved report configurations
Users can save, name, edit, duplicate, reuse, and delete custom report configurations. Saved configurations can be used for schedules.

## Secure report sharing
Support PDF, CSV, and Excel. Sharing methods:
- Direct email.
- Password-protected files.
- Expiring access-controlled links.

Access requires both a password and an authorised email. Users can revoke recipients, disable links, change passwords, set expiry, and manage authorised email addresses.

Maintain detailed share activity history: creation/sharing, recipients, successful/failed access, views/downloads, password changes, revocations, link activation/expiry, and timestamps. Retain this activity log for 90 days.

## Period comparison
Compare two or more periods across income, expenses, categories, merchants, accounts, budgets, and savings. Show monetary and percentage differences, charts, and side-by-side views.

## Decisions still required
Define scheduled-report retention, exact email delivery controls, report generation failure handling, timezone rules, and whether report sharing requires additional recipient verification beyond the specified email-plus-password requirement.
