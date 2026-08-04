# ADR-003: Capability Registry

## Status
Accepted

## Context
Browsers have varying security models. For example, Service Worker push events occurring while a page is closed cannot be intercepted by page-level scripts. Assuming interception is always possible leads to fragile code and user distrust.

## Decision
We will implement a `CapabilityRegistry` that actively probes the environment (Capability Detection) before executing features. UI elements will rely on this registry to display what is actually supported in the current environment rather than faking success.

## Consequences
- **Positive**: Honest, transparent user experience. Graceful degradation when APIs are blocked.
- **Negative**: Increased complexity during the initialization phase.
