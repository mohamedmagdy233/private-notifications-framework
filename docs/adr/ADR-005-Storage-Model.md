# ADR-005: Storage Model

## Status
Accepted

## Context
The extension must handle user configurations, multiple profiles, and telemetry statistics without impacting performance or exceeding storage quotas.

## Decision
- **`chrome.storage.sync`**: Used exclusively for user configurations, rules, and profiles to ensure they roam with the user's browser account.
- **`chrome.storage.local`**: Used for high-frequency telemetry, capabilities cache, and application logs (limited to the last 1000 entries).
- All storage must undergo strict versioning and migration paths.

## Consequences
- **Positive**: Optimal performance and data persistence strategy. No external telemetry required (100% privacy).
- **Negative**: Local telemetry won't sync across devices, but this is a deliberate privacy choice.
