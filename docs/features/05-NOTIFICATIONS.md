# F05 — Notifications

**Status: Proposed; not formally approved. Platform adaptation required.**

## Proposed channels
Discovery identified push, in-app, and email notifications, with user controls by category and channel. Since the initial product is now a website rather than a mobile app, the meaning and feasibility of push must be revisited. Browser notifications may be considered, but must not be assumed equivalent to native mobile push.

Users should independently enable or disable available channels by notification category.

## Quiet hours
Configurable start/end times and days, including weekday/weekend settings. Non-urgent notifications are suppressed during quiet hours. Critical security alerts are exempt.

## Notification centre
Proposed full notification centre:
- History.
- Read/unread state.
- Categories, filters, and search.
- Mark one or all as read.
- Delete individual notifications.
- Review important alerts.

## Known notification use cases
Examples across feature areas include budget thresholds, recurring payment reminders, savings contributions/milestones/deadlines/withdrawals, security alerts, scheduled report delivery, export lifecycle events, and account deletion status.

## Unresolved decisions
- Retention period.
- Grouping and deduplication.
- Deep links and available actions.
- Delivery retries and failure handling.
- Email preference and unsubscribe behaviour.
- Browser notification permission and fallback behaviour.
- Website-specific handling of notifications when the browser is closed.
- Exact definition of critical security alerts.
