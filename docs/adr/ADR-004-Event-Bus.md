# ADR-004: Event Bus Architecture

## Status
Accepted

## Context
A WebExtension operates across multiple isolated contexts (Main World, Isolated World, Service Worker, Popup). Relying solely on direct DOM manipulation or tightly coupled message passing leads to fragile code.

## Decision
We will use an Event Bus pattern to decouple components. All inter-context communication will be mapped to named events (e.g., `NotificationDetected`, `RuleMatched`). The Event Bus will seamlessly bridge `window.postMessage` and `chrome.runtime.sendMessage` under the hood.

## Consequences
- **Positive**: Loosely coupled architecture. Extremely easy to build the Debug Dashboard Timeline by simply listening to all events on the bus.
- **Negative**: Events can be harder to trace than direct function calls, necessitating strict logging.
