# FinTrac Database Schema

**Status:** Initial logical proposal — not yet a migration or final physical schema.

This proposal is the MVP data model that would sit under [TECHNICAL-ARCHITECTURE.md](TECHNICAL-ARCHITECTURE.md). [DATABASE-DESIGN.md](DATABASE-DESIGN.md) remains the broader domain checklist and is not replaced.

## 1. Design principles

- PostgreSQL hosted by Supabase.
- Use UUID primary keys for application records.
- Every user-owned record must be scoped to its owner.
- Use a trusted Clerk identity mapping.
- Enforce ownership through Row Level Security (RLS) or an equivalent verified server-side policy.
- Store money as `NUMERIC`, never floating-point.
- Store timestamps consistently; preserve transaction dates as date values where appropriate.

## 2. Proposed tables

### `profiles`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | Primary key |
| `clerk_user_id` | TEXT | Unique Clerk identity |
| `full_name` | TEXT | Basic profile name |
| `created_at` | TIMESTAMPTZ | Creation timestamp |
| `updated_at` | TIMESTAMPTZ | Last update |

Email should generally remain managed by Clerk rather than duplicated unless a clear application requirement exists.

### `categories`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | Primary key |
| `user_id` | UUID | Owner/profile reference; system categories may use a controlled representation |
| `name` | TEXT | Category name |
| `is_default` | BOOLEAN | Predefined category indicator |
| `created_at` | TIMESTAMPTZ | Creation timestamp |
| `updated_at` | TIMESTAMPTZ | Last update |

Define a safe strategy for global predefined categories versus user-owned custom categories during schema implementation.

### `transactions`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | Primary key |
| `user_id` | UUID | Owner/profile reference |
| `category_id` | UUID | Category reference |
| `description` | TEXT | Required |
| `amount` | NUMERIC(14,2) | Positive amount; type determines income/expense |
| `transaction_date` | DATE | Required |
| `type` | TEXT or ENUM | `income` or `expense` |
| `merchant` | TEXT | Optional |
| `notes` | TEXT | Optional |
| `deleted_at` | TIMESTAMPTZ | Nullable soft-delete timestamp |
| `created_at` | TIMESTAMPTZ | Creation timestamp |
| `updated_at` | TIMESTAMPTZ | Last update |

Validate that amount is greater than zero and that category ownership is compatible with the transaction owner.

### `budgets`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | Primary key |
| `user_id` | UUID | Owner/profile reference |
| `category_id` | UUID | Nullable; null represents overall budget |
| `amount` | NUMERIC(14,2) | Budget limit |
| `period_type` | TEXT | MVP value: calendar month |
| `created_at` | TIMESTAMPTZ | Creation timestamp |
| `updated_at` | TIMESTAMPTZ | Last update |

Add a constraint/index strategy to prevent duplicate overall or category budgets for the same user and period.

### `notifications`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | Primary key |
| `user_id` | UUID | Owner/profile reference |
| `type` | TEXT | Notification type |
| `title` | TEXT | Display title |
| `message` | TEXT | Display message |
| `is_read` | BOOLEAN | Defaults to false |
| `created_at` | TIMESTAMPTZ | Creation timestamp |

Notifications older than 30 days should be removed by a scheduled cleanup mechanism.

### `csv_imports` (optional but recommended)

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | Primary key |
| `user_id` | UUID | Owner/profile reference |
| `file_name` | TEXT | Original file name, safely handled |
| `status` | TEXT | Pending, completed, or failed |
| `rows_processed` | INTEGER | Processing count |
| `rows_imported` | INTEGER | Imported count |
| `created_at` | TIMESTAMPTZ | Import start time |

Avoid retaining uploaded source files longer than necessary. This table can be omitted if import history is not needed in the first release.

## 3. Relationships

```text
profiles
  |-- categories
  |-- transactions
  |-- budgets
  |-- notifications
  `-- csv_imports

categories
  `-- transactions

categories
  `-- budgets (optional category budget)
```

## 4. Required database safeguards

- RLS enabled on every user-owned table.
- Policies restrict each user to their own rows.
- Category references cannot cross user boundaries.
- Soft-deleted transactions are excluded from normal financial queries.
- Database constraints validate required fields and supported transaction types.
- Index common access patterns: owner ID, transaction date, category, and notification creation date.
- Add migration files for schema changes; do not rely on manual production-only edits.

## 5. Decisions to finalise before migrations

- Exact Clerk user ID mapping strategy.
- Whether predefined categories are global rows or seeded per user.
- Whether `csv_imports` is required for MVP.
- Budget uniqueness constraints and handling of edits within a month.
- Notification generation and cleanup mechanism.
- Exact RLS policies and server-side database access approach.
