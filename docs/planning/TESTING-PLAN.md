# FinTrac Testing Plan

**Status:** Initial MVP test plan.

This plan covers the working MVP draft. [TESTING-STRATEGY.md](TESTING-STRATEGY.md) remains the broader strategy for later features such as transfers, bank sync, exports, and restore.

## 1. Testing objectives

Verify that:
- Core financial workflows behave correctly.
- Monetary and date calculations are accurate.
- Users cannot access another user's data.
- CSV imports are reviewed and validated before persistence.
- The application remains usable across desktop, tablet, and mobile browsers.
- Errors are understandable and do not expose sensitive internals.

## 2. Authentication and account tests

- Register with valid email/password credentials.
- Verify email and test invalid/expired verification attempts.
- Sign in and sign out.
- Test supported social sign-in providers.
- Verify protected routes redirect unauthenticated users.
- Test password recovery, including the additional verification step.
- Test session expiry and invalidation.
- Test account deletion request, 30-day recovery, and permanent deletion workflow.
- Confirm legally required records are handled according to the approved retention policy.

## 3. Authorisation and privacy tests

- User A cannot read User B's transactions, categories, budgets, or notifications.
- User A cannot update or delete User B's records by changing request identifiers.
- Browser-supplied owner IDs are never trusted as the authority for access.
- RLS policies are enabled and tested for all user-owned tables.
- Secrets and privileged credentials are absent from client bundles, logs, and repository history.

## 4. Transaction tests

- Create income and expense transactions with valid required fields.
- Reject missing description, amount, date, type, or category.
- Reject zero/negative amounts if the chosen validation model requires positive amounts.
- Edit supported transaction fields.
- Soft-delete a transaction and verify it is excluded from normal lists, dashboard totals, and budget calculations.
- Verify ZAR formatting and two-decimal precision.
- Verify date shortcuts and chronological ordering.
- Verify search, filters, and 20-item pagination.

## 5. CSV import tests

- Import a valid CSV.
- Preview rows before saving.
- Verify automatic column detection where possible.
- Correct mapped fields before confirmation.
- Reject files larger than 10 MB.
- Reject unsupported, malformed, or empty files with clear messages.
- Handle invalid rows without silently corrupting valid records.
- Confirm no records are saved before explicit confirmation.
- Verify duplicate rows are imported as supplied; MVP does not automatically deduplicate.
- Verify import completion/failure feedback.

## 6. Category tests

- Display predefined categories.
- Create and rename a custom category.
- Delete a custom category with no transactions.
- Delete a category with transactions and verify reassignment to Other.
- Prevent cross-user category references.

## 7. Budget and calculation tests

- Create one overall monthly budget.
- Create category budgets.
- Reject invalid or duplicate budget configurations.
- Verify calendar-month start/end boundaries.
- Verify 80% and 100% alert thresholds.
- Verify overspending amount and contributing transactions/categories.
- Verify soft-deleted transactions no longer affect budget calculations.
- Verify income and expense totals use the correct transaction types.

## 8. Dashboard tests

- Verify rolling 30-day default period.
- Verify income, expenses, remaining budget, and recent transactions.
- Verify income-versus-expense chart values.
- Verify category-spending breakdown.
- Ensure dashboard totals reconcile with the underlying eligible transactions.
- Confirm dashboard period does not change calendar-month budget calculations.

## 9. Notifications tests

- Generate the required budget and account/import notifications.
- Display newest notifications first.
- Mark an individual notification as read.
- Remove notifications older than 30 days.
- Verify one user cannot access another user's notifications.

## 10. Responsive and usability tests

Test key journeys at representative desktop, tablet, and mobile-browser widths:
- Navigation and menu behaviour.
- Forms and validation messages.
- Transaction list and pagination.
- CSV preview and correction.
- Budget creation.
- Dashboard charts.
- Empty, loading, and error states.
- Light and dark themes.

## 11. Reliability and operations tests

- Confirm serious application errors generate developer alerts.
- Test database backup creation and restoration.
- Verify point-in-time recovery where configured.
- Verify backup retention configuration.
- Test production build and deployment rollback procedure.
- Confirm logs avoid unnecessary personal and financial data.

## 12. Release blockers

Do not release if any of the following remain:
- Cross-user data access is possible.
- Financial calculations are incorrect.
- CSV data is persisted without user confirmation.
- Authentication or password recovery is broken.
- Critical transaction or budget workflows fail.
- Production secrets are exposed.
- Backup and restoration requirements have not been validated.
