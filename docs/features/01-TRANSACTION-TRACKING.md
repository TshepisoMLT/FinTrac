# F01 — Transaction tracking and capture

**Status: Proposed; not formally approved.**

## Capture sources
FinTrac is intended to support:
- Manual transaction entry.
- Bank statement imports.
- Automatic bank connections through a secure third-party provider.

Transactions from all sources enter a review workflow. They must be reviewed and confirmed before becoming official/confirmed records.

## Transaction data
Core required fields:
- Description or merchant name.
- Amount.
- Transaction date.
- Type: income, expense, transfer, or refund.

Additional fields:
- Category.
- Bank account or payment source.
- Personal notes.
- Bank transaction reference.
- Account balance after transaction.

Some additional fields may be optional depending on the source and available data.

## Categories
Support predefined and user-created categories. Initial examples: groceries, transport, rent/accommodation, utilities, dining/restaurants, shopping, entertainment, healthcare, education, subscriptions, personal care, savings, transfers, and other.

Automatic categorisation is proposed. Users can correct categories during review. Whether corrections train a machine-learning model is unresolved.

## Duplicate detection
Automatically detect and prevent duplicate transactions, including duplicates across different capture sources. Candidate matching signals include transaction reference, account, date, amount, and description. Matching thresholds, conflict resolution, and user override behaviour require technical design.

## Transaction semantics
- Income increases income totals.
- Expenses count toward spending.
- Transfers between the user's own accounts are not income or expenses.
- Refunds reduce/reverse spending rather than being treated as ordinary income.
- Incoming payments are classified as income unless identified as transfers/refunds.
- Transfers should be represented so that both sides can be reconciled without double-counting.

## Bank connections
Priority banks identified for future support: Capitec, FNB, Standard Bank, Absa, Nedbank, and TymeBank. This is a priority list, not confirmation that integrations are available.

Use a secure third-party bank integration provider. FinTrac must not store bank passwords. Authorisation should occur through the bank/provider, with least-privilege access and a disconnect option. Provider selection, supported banks, consent scope, refresh limits, and legal review remain open.

Synchronisation:
- Scheduled automatic synchronisation according to provider/bank capabilities.
- User-triggered manual refresh.
- Automatic retry for temporary failures.
- Request reauthorisation when permissions expire or are revoked.

## Statement imports
Initial supported formats:
- PDF
- CSV
- Excel XLS/XLSX

OFX/QFX are excluded initially. PDF extraction must allow manual correction of uncertain or unreadable fields. For multiple statements, the user selects the destination bank account, uploads multiple statements for that account, and processes them together before deduplication and review.

## Accounts
Support multiple accounts per user. Proposed account types:
- Cheque/current
- Savings
- Credit card
- Business
- Investment
- Other

Account overview should show:
- Current balance and available balance where supplied.
- Total income and expenses.
- Recent transactions.
- Balance history chart.
- Last reconciliation status.
- Last synchronisation time.
- Account details and type.

Balances are derived from confirmed transactions, opening balances, and manual adjustments.

## Reconciliation
Guide users through comparing the FinTrac balance with the bank balance. Help identify missing, incorrect, or duplicate transactions. If unresolved, allow a recorded manual adjustment with date, amount, and reason.

## Transaction explorer
Provide:
- Search by merchant, description, or reference.
- Filters for date, amount, category, type, and bank account.
- Sorting by newest, oldest, highest amount, and lowest amount.
- Grouping by category, merchant, account, or type.
- Period summaries for income, expenses, refunds, and transfers.

## Editing and deletion
Confirmed transactions may be fully edited: description/merchant, amount, date, category, type, account, and notes. Maintain audit history with original values, changes, and timestamps.

Deletion is soft deletion with audit history and restore. Deleted records are hidden from normal views. Balances and reports recalculate after deletion/restoration.

## Recurring transactions
Support automatic detection and user-created schedules. Detection may consider merchant, amount, and history and should suggest, not silently assert, a recurring rule.

Frequencies: weekly, monthly, quarterly, yearly. Users can edit, pause, resume, or delete rules. Show expected dates/amounts and compare predicted with actual activity. Predictions are not actual expenses and must not affect confirmed totals until confirmed.

Recurring reminders are configurable per payment: enabled/disabled, before/on due date, lead time, or both. Distinguish expected items from detected transactions.
