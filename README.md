# QFlex

QFlex is an experimental browser for AI agents, exposed through a local stdio Model Context Protocol (MCP) server. An MCP client can open and navigate session-owned tabs, inspect pages as structured targets, text, or screenshots, perform registered browser actions, and verify observable results with deterministic checks.

QFlex runs browser actions within the calling agent's requested scope. Its current workflows support human handoff for sign-in or supported site-access challenges, followed by a fresh page observation before work continues.

**Using Hermes Agent?** [Connect QFlex to Hermes](hermes/README.md) to browse locally, take over for sign-in, and let the agent continue from the updated page.

## Status

QFlex 0.1.35 is available for evaluation. Website coverage, connected-agent acceptance, and support on specific operating systems have not been established.

## Download and install

Download the runtime archives and checksum file from [GitHub Releases](https://github.com/whackur/qflex/releases). Releases provide a ZIP archive, a tar.gz archive, and SHA256SUMS. The archives contain compiled JavaScript, runtime assets, and the production dependencies. Installation requires Node.js 26.7.0; `node qflex-install.mjs --register claude` in the extracted directory installs QFlex into `~/.qflex`, connects the Chrome profile you choose, and registers it with Claude Code (`codex` also works), and a managed install then updates itself unless automatic updates are turned off.

**The Chrome extension is required.** Load it in Chrome when the installer asks, so that QFlex can work in your own Chrome with the sites you are signed in to. Running without it is meant for automated QA only.

Follow the [installation guide](docs/installation.md) for setup steps. To have Claude Code, Codex, or another agent install QFlex, use the request in [Install with an AI agent](docs/installation.md#install-with-an-ai-agent).

## Features

- Navigate tabs owned by a QFlex session and inspect their pages as structured targets, text, or screenshots.
- Perform registered browser actions against observed pages and check observable conditions with deterministic checks.
- Point to a spot on the page and explain it step by step.
- Hand a session to a person for sign-in or a supported site-access challenge, then continue from a fresh observation.
- Preserve uncertain action outcomes for inspection instead of replaying them automatically.

## Community feedback

Use the [bug report form](https://github.com/whackur/qflex/issues/new?template=bug_report.yml) to report a reproducible problem or the [feature request form](https://github.com/whackur/qflex/issues/new?template=feature_request.yml) to propose a change. See [Contributing](CONTRIBUTING.md) for the issue workflow.

## Privacy

The [privacy policy](PRIVACY_POLICY.md) explains what QFlex handles, where it goes, and how long it is kept.

## Repository contents

This repository hosts the Hermes plugin and skill, public documentation, issue tracking, and release assets. QFlex runtime source code is maintained separately.

## License

QFlex is proprietary software distributed under the [QFlex End User License Agreement](LICENSE). Personal use, internal business use, and AI agent integration for those purposes are permitted without a license fee. Redistribution, resale, and providing QFlex functionality to third parties as a service require separate written permission. Third-party components retain their own licenses. Copies previously supplied under MIT remain governed by MIT.
