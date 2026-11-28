# User flows

These are high-level proposed flows. Detailed screen designs, validation rules, and error states remain to be specified.

## 1. First-time setup
1. User opens the FinTrac website.
2. User registers and verifies their email.
3. User configures account security and preferences.
4. User adds a financial account manually or connects/imports data where supported.
5. User reviews initial transactions before confirming them.
6. Dashboard displays confirmed records and clearly labels any estimates.

## 2. Manual transaction
1. User chooses to add a transaction.
2. User enters description, amount, date, transaction type, and any optional details.
3. System validates the entry and checks for a likely duplicate.
4. User reviews and confirms the transaction.
5. Confirmed transaction updates relevant balances, budgets, goals, and reports.

## 3. Statement import
1. User selects the bank account.
2. User uploads one or more supported statements (PDF, CSV, XLS, or XLSX).
3. System extracts transaction candidates and flags uncertain fields.
4. User corrects extraction errors and reviews duplicates.
5. User confirms selected transactions.
6. Confirmed records update financial summaries.

## 4. Bank synchronisation
1. User chooses a supported bank connection.
2. User authorises access through the bank or integration provider.
3. FinTrac retrieves permitted activity without storing bank passwords.
4. Retrieved transactions enter review.
5. User confirms or corrects them.
6. Scheduled synchronisation continues according to provider capabilities; manual refresh is also available.

## 5. Budget management
1. User creates an overall or category budget.
2. User selects its monthly cycle and amount.
3. User configures alert thresholds and rollover behaviour.
4. Confirmed spending is applied to the relevant budget.
5. User reviews progress and receives configured alerts.

## 6. Savings goal
1. User creates a goal with a target and optional deadline.
2. User chooses manual or rule-based allocation and optionally links accounts.
3. Contributions and withdrawals are recorded and confirmed.
4. Goal progress reflects only allocated balances and confirmed goal activity.
5. User reviews progress, milestones, and contribution suggestions.

## 7. Reporting and export
1. User chooses a report template or creates a custom report.
2. User selects period, accounts, categories, transaction types, filters, and sections.
3. System generates charts and detailed tables.
4. User reviews, saves, exports, or schedules the report.
5. Secure sharing/export controls apply where relevant.

## 8. Account deletion
1. User requests deletion and verifies identity.
2. FinTrac offers a complete export before deletion proceeds.
3. Account is deactivated during a 30-day recovery period.
4. User may cancel deletion during that period after identity verification.
5. If not cancelled, permanent deletion begins, subject to legally required retention and backup lifecycle controls.
6. User receives notifications at the defined stages.
