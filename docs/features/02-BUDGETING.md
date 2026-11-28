# F02 — Budgeting

**Status: Proposed; not formally approved.**

## Budget types
- Overall spending budgets.
- Category-specific budgets.
- Multiple budgets may coexist.

## Budget periods
Support calendar months and custom monthly cycles. The user chooses the cycle for each budget, such as the 1st–last day or the 25th–24th.

## Alerts
Users can customise alerts independently for overall and category budgets. Multiple thresholds are supported; example thresholds are 50%, 75%, 90%, and 100%.

Avoid repeatedly notifying for the same threshold. A repeat alert should occur only when spending changes materially according to a rule still to be defined.

## Rollover
Rollover is independently enabled or disabled for each budget. When enabled, unused budget amount carries into the next period. When disabled, unused amount does not carry forward.

## Calculation considerations
Budget consumption should use confirmed expense transactions and the approved treatment of refunds. Transfers between a user's own accounts should not count as spending. Pending/review transactions and forecasts must not silently affect actual budget totals.

## Decisions still required
Define overspending behaviour, negative rollover handling, edits to budgets mid-period, category reassignment effects, alert delivery channels on the website, and precise refund/chargeback treatment.
