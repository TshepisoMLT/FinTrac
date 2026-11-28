# F04 — Savings goals

**Status: Proposed; not formally approved.**

## Goal management
Users can create multiple goals with custom names and descriptions, target amounts, optional deadlines, manual contributions, progress indicators, reminders, and progress history. Goals can be edited, paused, resumed, or deleted.

## Contribution methods
Support:
- Manual contributions.
- Automatic allocation based on user-created rules.

Users can create rules linking eligible transaction/transfer criteria to a goal. Matching transactions may be allocated automatically. Unmatched transactions can be suggested for confirmation. Ambiguous transactions must never be auto-assigned. Rules must be editable and disable-able.

Recurring savings plans and reminders may be configured at daily, weekly, every-two-weeks, monthly, quarterly, or yearly frequencies. FinTrac does not transfer money; scheduled plans are tracking/reminder features only.

## Deadlines and recommendations
Deadlines are optional and flexible. FinTrac may recommend contribution amounts needed to meet a deadline and adjust recommendations when progress, target, or deadline changes.

## Completion
Automatically mark a goal complete when it reaches its target. Allow the user to continue saving, increase the target, or reactivate the goal.

## Withdrawals
Support manual withdrawals and automatic recognition through eligible bank activity/rules. Recalculate progress and preserve contribution/withdrawal history.

## Notifications
Users can customise notification type, timing, and frequency for:
- Contribution reminders.
- Missed contributions.
- 25%, 50%, 75%, and 100% milestones.
- Approaching deadline.
- Completion.
- Withdrawals.
- Automatic allocation updates.

## Account linking and progress calculation
A goal may link multiple accounts or exist as a virtual goal without linked accounts.

Progress combines allocated balances and transaction tracking:
- Initial amounts may be allocated from linked accounts.
- Confirmed contributions increase the saved amount.
- Confirmed withdrawals decrease it.
- Linked account activity must be reconciled to avoid double counting.
- Only allocated amounts and confirmed goal-related transactions count.

Example: if an account contains R8,000 and only R3,000 is allocated to a goal, the goal counts R3,000, not the full account balance.

## Categories and priorities
Predefined and custom categories. Initial examples: emergency fund, education, travel/holidays, electronics/technology, vehicle, home/property, personal, business, and other.

Priorities: high, medium, low. Users can manually reorder goals and group/sort by priority.

## Deletion and transfers
Goal deletion uses archive/restore with history. Permanent deletion requires separate confirmation. Never delete source bank transactions or corrupt account balances.

Goal-to-goal transfers are allowed. Record both sides; they are not income, expenses, or new contributions. No bank balance changes unless an actual bank transfer occurs.
