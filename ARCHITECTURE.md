# Architecture

The Private Notifications Framework uses a decoupled, modular architecture relying on the **Browser Adapter Pattern**, an internal **Event Bus**, and a core **Decision Engine**.

## Layers

- **Inject (`src/inject`)**: Capability Detection.
- **Content (`src/content`)**: Relays rules and telemetry.
- **Background (`src/background`)**: Service Worker managing profiles and stats.
- **Core (`src/core`)**: `BrowserAdapter` for cross-browser MV3 support.
- **Decision Engine & Rules (`src/rules`)**: Evaluates capabilities against Plugin constraints.

## Extension Lifecycle

1. **Browser Start**
2. **Background Starts**
3. **Capability Detection** (via injected script testing environment limits, yielding Confidence Levels)
4. **Content Script Injection**
5. **Plugin Detection** (evaluating active URL against Plugin SDK)
6. **Decision Engine** (Evaluates: Can Modify? -> Yes: Transform / No: Explain Why & Log)
7. **Notification Processing** (interception based on Decision Engine output)
8. **Telemetry** (local emission via Event Bus)
9. **UI Update** (Debug Dashboard rendering)

## Release Policy
`main` -> `CI` -> `Tests (Unit + Playwright E2E)` -> `Package` -> `GitHub Release` -> `Web Stores (Chrome, Firefox, Edge)`

## Threat Model
### Mitigations
- Strict message validation on `postMessage`.
- Pre-execution Capability Detection prevents fatal crashes.
- Graceful fallback: If interception is impossible, the original notification proceeds, and a "Blocked" decision is logged.
