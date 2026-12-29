# Ashemoii Lock-In

Ashemoii Lock-In is a financial accountability app for daily revenue, operating expenses, personal withdrawals, retained profit, savings wallets and productivity tracking.

## Data storage and recovery

- Daily records are stored in this browser's local storage under `ashemoii-lockin-v1`.
- Savings wallets are stored under `ashemoii-wallets-v2`.
- The app shell can work offline, but offline caching is **not** a financial-data backup.
- Use **Data safety & recovery → Download complete backup (JSON)** regularly and store the file outside the app, such as Google Drive.
- Restore a backup using the JSON file picker. Restore merges missing dates and wallet transactions; current records take precedence where dates overlap.
- CSV export is also available for spreadsheet use.

## Important limitation

This release does not yet provide cloud accounts, a remote database, or automatic cross-device synchronisation. Clearing Android/Chrome app storage can still erase local records. Do not clear app data before exporting a backup.

## Current version

Data recovery upgrade: complete JSON export, non-destructive JSON merge restore, visible local record count, and refreshed offline app-shell cache.
