# ADR-002: Plugin SDK

## Status
Accepted

## Context
The extension needs to support multiple websites (WhatsApp, Telegram, Slack) with varying notification behaviors and DOM structures. Hardcoding rules for each site creates a monolithic, unmaintainable core.

## Decision
We will implement a Plugin SDK. Every supported website will be a distinct plugin conforming to a strict `NotificationPlugin` interface (`match`, `detect`, `transform`, `statistics`, `capabilities`).

## Consequences
- **Positive**: High extensibility. New sites can be added by external contributors without touching core logic.
- **Negative**: Requires strict validation of plugins to ensure they adhere to the SDK and do not introduce security risks.
