# F07 — Security, privacy, backups and exports

**Status: Proposed; not formally approved. Website adaptation and professional review required.**

## Account security
Proposed account controls include:
- Email/password registration and email verification.
- Password reset.
- Two-factor authentication (TOTP authenticator apps, SMS, email codes, and passkeys).
- Secure sessions, trusted-device management, and login history.
- Suspicious sign-in alerts and progressive automatic lockout.
- Recovery using verified email, SMS, backup codes, passkeys on other trusted devices, and identity verification where necessary.
- Step-up verification for sensitive actions.
- Backup codes shown once for the user to store.

Trusted-device management should show device name/type, approximate location, and last active time, with rename, revoke, and remote sign-out controls.

Suspicious-login protection may detect unfamiliar devices or unusual patterns, alert users, temporarily block high-risk activity, require step-up verification, and guide account review.

## Reauthentication and sessions
Expire inactive sessions, support session revocation, and require extra verification for sensitive actions. Reauthentication was identified for security changes, financial exports, and bank account management.

## Website adaptation
The earlier discovery included an always-required app lock and privacy protection in the mobile OS app switcher. These are mobile-specific concepts and must not be copied literally into a website specification.

For the website, define appropriate equivalents such as inactivity timeout, session re-lock, step-up authentication, and privacy behaviour when a tab becomes hidden. Browser and operating-system limitations must be documented. Do not promise control over the browser's OS-level app switcher.

Biometric authentication must use supported device/browser authentication mechanisms; FinTrac must not store biometric data. Passkey support needs web-specific design.

## Encryption
Proposed comprehensive encryption:
- TLS in transit.
- Encryption at rest on servers.
- Secure local storage.
- Encrypted backups.
- Secure key generation, storage, rotation, and access controls.
- Restrict decrypted data to authorised users and services.

End-to-end encryption has not been selected.

## Backups and restore
Support automatic and manual encrypted cloud backups, backup history, and restoration after device replacement. Near-real-time backups after important changes are desired, using incremental backups where practical. Covered changes include transactions, balance changes, budgets, savings, settings, and report configurations.

Retention: one year.

Restore mode: merge with existing data. Deduplicate transactions, detect conflicts/outdated records, preserve existing data where appropriate, allow user review of conflicts, create a safety backup before restoration, and preserve audit history.

## Complete data export
Export all eligible user data, including:
- Transactions and history.
- Bank accounts and balances.
- Budgets and history.
- Goals and contributions.
- Recurring payments.
- Categories and custom configurations.
- Reports and saved configurations.
- Relevant account settings and activity.

Formats: JSON, CSV, XLSX, PDF, and ZIP archive.

Encryption is mandatory. Manual exports require a password before generation. Supported formats must be strongly encrypted. Passwords must never be stored in plaintext. The user must be warned to store the password safely.

Delivery:
- Direct encrypted downloads in FinTrac.
- Secure temporary access-controlled links.
- Authentication and encryption required.

Link rules: 24-hour expiry, one successful download, immediate invalidation after successful download, manual revocation, and attempt logging.

Encryption password choices: user-created and confirmed, or FinTrac-generated random password shown once. FinTrac cannot recover the password.

No user-facing export archive/history is planned for manual exports. Do not retain exported financial files after delivery, except scheduled exports. Minimal security audit events may remain.

## Scheduled exports
Support manual exports and scheduled exports. Scheduled frequency is weekly or monthly only.

Delivery: in-app and email secure temporary link. Links expire after 24 hours and allow one successful download.

Scheduled encryption design captured two requirements:
- Reusable export password securely stored (not plaintext) under controlled key management.
- User-controlled encryption key allowing generation without FinTrac knowing the secret.

Key recovery, storage, rotation, and operational design remain unresolved.

Schedule management: create, edit, and delete. No pause/resume; user must delete and recreate to stop temporarily. Edit frequency, delivery, and encryption.

Failure handling: three automatic retries with increasing delays; avoid duplicate files. After all retries fail, notify in-app and email and explain the next scheduled due time.

Scheduled export retention in-app: seven days, then delete the file and invalidate links. Original records remain unchanged. Expiry reminder: one in-app reminder 24 hours before expiry. Success notification: in-app only. Failure notification: in-app and email after three retries.

Expired scheduled export regeneration is manual only and creates a fresh export from latest data using configured encryption/delivery. Manual export is separate from a saved schedule.

Multiple independent schedules are supported, maximum five active schedules per user. Each has independent settings. A sixth active schedule is blocked until one is deleted.

Timing is fully custom:
- Weekly: chosen weekday and time.
- Monthly: chosen day and time.
- If a selected monthly date does not exist, run on the last day of that month.
- Retain the original configured timezone if the user travels.

Queue behaviour:
- Run scheduled exports sequentially, one at a time.
- If a newer due job for the same schedule arrives while an older job is queued but not started, replace the older queued job.
- Do not interrupt a job already processing.
- Schedules remain independent.

Visibility and management:
- Show only the next generation date/time, not a full calendar/dashboard.
- No advance reminder before generation.
- No processing-status visibility.
- Deleting a schedule stops future exports; already generated files remain until normal seven-day expiry.
- Full duplication creates an independent schedule with editable configuration and an automatically generated default name.
- Default names are generated and can be renamed.
- No user-facing schedule activity history; internal operational/security audit may be retained.
- Deletion requires confirmation and reauthentication with account password. Explain that future exports stop while existing files remain until expiry.
- Deleted schedules cannot be restored; recreate manually.
- Email delivery uses only the verified registered account email. No separate export email is supported.
- What happens to a schedule if the registered email becomes unverified remains unresolved.

## Account deletion
Comprehensive deletion management:
- Verify identity.
- Offer export.
- Deactivate account during recovery.
- Allow cancellation during a 30-day recovery period after identity verification.
- Permanently delete eligible data after the recovery period.
- Retain only legally required records and explain why.
- Log request, status, and completion.
- Notify key stages: request received (including 30-day period), permanent deletion begins, and deletion completed.

Legal retention approach: anonymise wherever permissible; retain identifiable information only where required; encrypt and restrict access; apply applicable retention periods; automatically delete when retention expires; keep retained records separate from active accounts.

Bank connections: once deletion is verified, disconnect immediately where supported, revoke tokens, and stop synchronisation/data retrieval. Preserve records during the 30-day recovery period. If deletion is cancelled, reconnect/re-authorise as required.

Backups: hybrid deletion. Delete eligible data from active databases when permanent deletion begins. Remove it from backups where technically possible. Remaining encrypted backups expire under the lifecycle policy. Deletion markers/reconciliation must prevent deleted accounts from being restored. Legally retained records remain restricted.

## Compliance note
South African legal, privacy, banking, and financial-sector requirements require qualified legal/compliance review. This document is a product-discovery record, not legal advice or a compliance certification.
