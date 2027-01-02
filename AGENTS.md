# Engineering instructions for Ashemoii Lock-In

These instructions apply to every AI coding agent working in this repository.

## Product purpose
Ashemoii Lock-In is a mobile-first financial accountability app for daily revenue, operating expenses, personal withdrawals, retained profit, savings wallets and optional productivity tracking.

## Non-negotiable safety rules
- Preserve all existing user records. Never reset, clear, migrate destructively, or overwrite financial data unless the user explicitly requests that exact operation.
- Before changing storage logic, identify every existing storage key and read/write path. Current documented keys include `ashemoii-lockin-v1` for daily records and `ashemoii-wallets-v2` for wallets.
- Do not treat service-worker/offline cache as a financial-data backup. The app currently uses browser local storage and does not provide cloud sync or cross-device sync.
- Keep JSON export and non-destructive restore working. Restore should merge missing dates and wallet transactions; current records take precedence on overlapping dates unless a separately approved migration says otherwise.
- Never silently change, delete, or reinterpret existing fields. For schema changes, write a migration plan, preserve a pre-migration backup, and test old and new data.
- Never claim a test passed unless it was actually run. Clearly distinguish automated tests, manual checks, and unverified assumptions.
- Do not add external services, analytics, tracking, or remote data transmission without explicit approval.

## Financial correctness
- Retained profit = revenue - operating expenses - personal withdrawals.
- Wallet allocations and wallet payments must not be double-counted as daily expenses or withdrawals. Keep wallet accounting rules explicit and test them.
- Blank optional productivity values mean unknown/not logged, not zero.
- Validate inputs: reject negative amounts where not allowed, malformed dates, non-finite numbers, and invalid wallet transactions.
- Use decimal-safe money handling where practical; avoid floating-point rounding errors in displayed totals.

## Engineering workflow
1. Restate the requested outcome and list affected files, data keys, and risks.
2. Inspect the existing implementation before proposing edits. Do not rewrite the app wholesale for a narrow fix.
3. Define acceptance criteria and a reproducible test case before implementation.
4. Add or update tests first where a test harness exists. For browser-only behavior, provide a precise manual test checklist.
5. Make the smallest safe change.
6. Run relevant tests, lint/build checks if configured, and inspect the diff.
7. Review for data loss, double counting, mobile usability, offline behavior, and accessibility.
8. Summarise changed files, test evidence, limitations, and rollback/backup instructions.

## Required regression scenarios
- Existing daily records remain after an app update and service-worker refresh.
- JSON backup downloads and contains daily records plus wallet goals and transactions.
- Restoring a backup into a non-empty app merges missing data without replacing current overlapping records.
- A malformed backup is rejected without changing stored data.
- Allocating savings reduces unallocated cash exactly once.
- Releasing savings returns the correct amount to unallocated cash.
- A wallet payment reduces wallet balance and is not also counted as a daily expense.
- Blank optional metrics remain blank in history and reports.
- Dates outside the original mission window can still be recorded and displayed.
- Layout and forms remain usable on a narrow Android screen.

## Scope discipline
- Do not change financial targets, wallet goals, deadlines, default allocations, or business rules unless explicitly requested.
- Do not add features just because they seem useful. Confirm the requirement first.
- Keep the app phone-friendly and usable offline.
