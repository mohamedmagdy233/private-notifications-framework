# ADR-001: Browser Adapter Pattern

## Status
Accepted

## Context
Manifest V3 implementations differ slightly between Chromium-based browsers (using `chrome.*` APIs and callbacks/promises) and Firefox (using `browser.*` APIs and promises natively). We need a unified way to interact with browser APIs without scattering environment checks throughout the codebase.

## Decision
We will implement a `BrowserAdapter` interface with concrete implementations (`ChromeAdapter`, `FirefoxAdapter`). The application will only interact with the `BrowserAdapter`, which abstracts away browser-specific discrepancies.

## Consequences
- **Positive**: Clean, cross-browser compatible codebase.
- **Negative**: Slight overhead in maintaining the adapter as new APIs are utilized.
