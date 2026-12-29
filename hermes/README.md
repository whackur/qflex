# QFlex for Hermes Agent

Let Hermes browse in local Chrome. When a site needs you to sign in, take over in the browser, then return control. The bundled [QFlex skill](skills/qflex/SKILL.md) tells Hermes to inspect the page again before acting.

This integration is for a single user with visible Chrome on the same machine. It does not stream the screen, install a remote desktop, or replace Hermes browser tools. A headless or remote gateway without access to that display cannot complete a manual handoff. A workspace pause is not a transfer of display control.

## Install from a release

1. On the **Hermes host**, follow the [QFlex installation guide](../docs/installation.md) for the managed runtime, running `node qflex-install.mjs` without options. Use Node.js 26.7.0 on the Hermes process PATH and install Chrome. Review existing QFlex configuration before starting: an extension relay can access your signed-in Chrome profile. Skip manual MCP registration: this plugin supplies it. Do not enable both this plugin and a manually configured `qflex` server.
2. Download the public repository source for tag `v0.1.34` (separate from the runtime archive). Review `hermes/`, then copy that directory as `plugins/qflex` under the active Hermes profile home. Do not overwrite an existing installation. The resulting path must be `plugins/qflex/plugin.json`.
3. Connect your Chrome. [Load the Chrome extension](../docs/installation.md#load-the-chrome-extension), copy the setup code from its popup, and run `node "$HOME/.qflex/current/packages/cli/dist/bin.js" update install --from "$HOME/.qflex/current" --yes --profile-instance-id <setup code>`. QFlex then works in that Chrome profile, with the sites you are signed in to. Running without the extension is meant for automated QA only.
4. From the profile home, run `hermes plugins validate plugins/qflex`, then `hermes plugins enable qflex`. Restart the Hermes client or gateway serving that profile. Use a Hermes build supporting portable plugins and untrusted MCP servers.

## Try it

> Use QFlex to open https://example.com, report the page heading and close only the tab you opened.

Expect **Example Domain**. A tool listing alone does not test Chrome. If the server is missing, check `hermes plugins list`, the Node version and the managed runtime link under `~/.qflex/current`. For browser failures, follow the installation guide's doctor checks. To disable the integration, run `hermes plugins disable qflex` and restart Hermes.

## What runs

The plugin selects the QFlex core tool set, not the full runtime catalog. It includes `private_input`, which requires separate extension and native host setup. This guide uses manual sign-in instead. Do not send passwords or one-time codes to Hermes. Runtime settings and the Chrome profile may be shared with other clients under the same OS account. Use a dedicated account if isolation is required.

Hermes starts a local Node stdio server in the plugin data directory. The first browser operation can start a persistent QFlex Broker and Chrome. Browser state and records may persist locally. Sites receive browser requests; page content and screenshots returned to Hermes may reach its model provider. Use a private, single-user profile and avoid sensitive data. Write-capable calls are declared untrusted and may require approval. No credentials belong in plugin files.

The plugin does not install or download QFlex. It turns off runtime auto-updates for this launch only. Other clients or manual updates can change the shared current runtime. Review updates separately. See the [license](../LICENSE).
