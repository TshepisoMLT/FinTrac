# Backup and recovery

**Status: Proposed; technical design and recovery objectives remain open.**

## Backup policy
- Automatic and manual cloud backups.
- Encrypted backups.
- Backup history.
- One-year retention.
- Near-real-time capture after important changes where practical.
- Incremental backups where practical.

Important changes include transactions, balance changes, budgets, savings data, settings, and report configurations.

## Restore policy
Restoration uses merge mode:
1. Create a safety backup of current data.
2. Compare restored and current records.
3. Deduplicate transactions.
4. Detect conflicts and outdated records.
5. Preserve existing records where appropriate.
6. Present conflicts for user review where needed.
7. Preserve audit history.

## Account deletion and backups
The deletion process uses a hybrid approach:
- Delete eligible data from active databases when permanent deletion begins.
- Remove data from backups where technically possible.
- Allow remaining encrypted backups to expire under the backup lifecycle.
- Maintain deletion markers/reconciliation so deleted accounts are not resurrected by restore.
- Keep legally required records restricted and separate.

## Recovery engineering decisions
Define RPO/RTO, backup frequency, point-in-time recovery, geographic redundancy, key recovery, restore permissions, restore testing cadence, and how partial restore failures are handled.
