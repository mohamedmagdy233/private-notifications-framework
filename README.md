# Private Notifications Framework

![Build](https://img.shields.io/badge/Build-Passing-brightgreen)
![Coverage](https://img.shields.io/badge/Coverage-%3E90%25-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![Downloads](https://img.shields.io/badge/Downloads-0-green)
![Open Issues](https://img.shields.io/badge/Open_Issues-0-orange)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)
![Code Style](https://img.shields.io/badge/Code_Style-Airbnb-red)
![Security](https://img.shields.io/badge/Security-Checked-success)

A production-ready browser extension framework that detects, evaluates, and enhances notification privacy whenever browser capabilities permit, while accurately reporting limitations imposed by browser security boundaries.

## The Philosophy of Success
Success is not measured by the ability to modify every notification. It is measured by the framework's ability to:
1. Accurately detect the notification creation mechanism.
2. Correctly decide if modification is possible.
3. Modify the notification when possible.
4. Clearly explain the limitation to the user when modification is impossible.
5. Log all decisions transparently in the Debug Dashboard.

## Features
- **Cross Browser Framework**: Target minimum versions Chrome 140+, Firefox ESR, Edge Stable, Brave Stable, Opera Stable.
- **Decision Engine Layer**: Evaluates capabilities before acting.
- **Capability Confidence**: Measures support across a spectrum (Supported, Likely Supported, Partially Supported, Unknown, Blocked, Impossible).
- **Local Telemetry**: Full statistical and diagnostic timelines kept strictly on the user's local machine.

## API Stability (v1.0.0 Freeze)
The internal **Plugin SDK** follows Semantic Versioning. As of `v1.0.0`, the SDK interface is officially frozen.
- Breaking changes to the SDK require a major version bump (`v2.0.0`).
- Deprecated APIs will remain available for at least one major version to ensure backward compatibility for custom plugins.
- A future Plugin Marketplace interface is currently being drafted to allow external plugin validation and hot-loading.

## Non-Goals
The framework will **NOT**:
- Bypass browser security restrictions.
- Intercept notifications that originate exclusively from background Service Workers when no page context is available.
- Circumvent Content Security Policy or browser sandboxing.

## Browser Compatibility Policy
- Chrome 140+
- Firefox ESR / Latest
- Edge Stable
- Brave Stable
- Opera Stable

## Getting Started
```bash
npm install
npm run build
npm run package
```
