# Install the QFlex runtime

This guide covers the QFlex 0.1.33 runtime. Each archive holds compiled JavaScript, package manifests, the unpacked Chrome extension, and the production dependencies QFlex runs with; it does not include TypeScript source for QFlex, source maps, build scripts, tests, or fixture servers.

## Requirements

Use Node.js 26.7.0; check with `node --version`. pnpm is no longer needed to install a release. The runtime requires an existing Chrome installation that has been opened at least once; the extension declares Chrome 125 as its minimum version. On Linux and macOS the installer also needs the `ps` command, which minimal Linux images may lack (Debian and Ubuntu: package `procps`).

The setup has two parts: the runtime, which one command installs, and the **QFlex Chrome extension**, which a person must load in Chrome. Both are required for normal use. Running without the extension is meant for [automated QA](#without-the-extension-automated-qa-only).

## Install with an AI agent

You can give your agent this request:

> Install QFlex by following https://github.com/whackur/qflex/blob/main/docs/installation.md. Guide me through loading the Chrome extension, and do not call the setup finished until you have opened a page in my Chrome.

Instructions for the agent:

1. Check the [requirements](#requirements), then [download, verify](#download-and-verify), and extract the archive as described below.
2. Run the installer with `--register <client> --dry-run`, show the user the planned changes, and after they agree run it with `--register <client> --yes`. Without a terminal and without `--yes` it changes nothing and exits with code 1. If your shell has a terminal, the installer also asks for the setup code; press Enter for now.
3. **Ask the user to load the Chrome extension, and wait.** The installer exits with code 0 at this point, but the setup is not finished. Chrome does not let an agent do this step through QFlex. Give the user the exact extension directory the installer printed and the steps in [Load the Chrome extension](#load-the-chrome-extension), and ask for the setup code.
4. Finish the setup with that code:

   ```bash
   node "$HOME/.qflex/current/packages/cli/dist/bin.js" update install --from "$HOME/.qflex/current" --register <client> --yes --profile-instance-id <setup code>
   ```

   The same command works in bash, zsh, and PowerShell. Continue only when it prints `Native host: paired and registered.` and exits with code 0. If it says that the client CLI is not on `PATH` or needs a shell, run the registration command it shows.
5. If QFlex has already opened a page, run `node "$HOME/.qflex/current/packages/cli/dist/bin.js" broker stop` so that it picks up the new settings. Ask the user to restart the MCP client, then open `https://example.com` with the QFlex `tab` tool. The setup is finished when the page opens in the user's Chrome and the QFlex popup shows **Connected**.

Do not offer to continue without the extension. If the user cannot load it now, report the setup as unfinished and say that it resumes at step 3.

## Download and verify

Download one archive and `SHA256SUMS` from the [v0.1.33 release](https://github.com/whackur/qflex/releases/tag/v0.1.33). The direct assets are [ZIP](https://github.com/whackur/qflex/releases/download/v0.1.33/qflex-0.1.33-runtime.zip), [tar.gz](https://github.com/whackur/qflex/releases/download/v0.1.33/qflex-0.1.33-runtime.tar.gz), and [SHA256SUMS](https://github.com/whackur/qflex/releases/download/v0.1.33/SHA256SUMS). Keep the files in the same directory while checking the checksum.

On Windows PowerShell, verify the ZIP by comparing its digest with the matching `SHA256SUMS` line:

```powershell
$actual = (Get-FileHash .\qflex-0.1.33-runtime.zip -Algorithm SHA256).Hash.ToLowerInvariant()
$expectedLine = Get-Content .\SHA256SUMS | Where-Object { $_ -match '  qflex-0.1.33-runtime\.zip$' }
$expected = ($expectedLine -split '\s+')[0]
if ($actual -ne $expected) { throw 'SHA-256 mismatch' }
```

On macOS, run:

```bash
actual=$(shasum -a 256 ./qflex-0.1.33-runtime.tar.gz | awk '{print $1}')
expected=$(awk '$2 == "qflex-0.1.33-runtime.tar.gz" { print $1 }' SHA256SUMS)
test "$actual" = "$expected"
```

On Linux, run:

```bash
actual=$(sha256sum ./qflex-0.1.33-runtime.tar.gz | awk '{print $1}')
expected=$(awk '$2 == "qflex-0.1.33-runtime.tar.gz" { print $1 }' SHA256SUMS)
test "$actual" = "$expected"
```

## Extract and install

The archive contains a `qflex-0.1.33-runtime` directory with regular files and directories only. The directory links that Node.js needs to find dependencies are listed in `qflex-links.json`, and the installer creates them. Extract into a new, empty directory, then run the installer from that directory with Node.js. This one command installs the runtime, pairs the native host, selects the extension relay, and registers the MCP client; use `--register codex` for Codex or `--register claude,codex` for both.

Windows PowerShell:

```powershell
$extractBase = Join-Path $env:TEMP ('qflex-0.1.33-' + [Guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $extractBase | Out-Null
Expand-Archive .\qflex-0.1.33-runtime.zip -DestinationPath $extractBase
node (Join-Path $extractBase 'qflex-0.1.33-runtime\qflex-install.mjs') --register claude
```

macOS or Linux with bash or zsh:

```bash
extract_base="$(mktemp -d "${TMPDIR:-/tmp}/qflex-0.1.33.XXXXXX")"
tar -xzf ./qflex-0.1.33-runtime.tar.gz -C "$extract_base"
node "$extract_base/qflex-0.1.33-runtime/qflex-install.mjs" --register claude
```

The installer works in this order:

1. It lists every change it will make and asks before making any. Lines marked `[keep]` change nothing.
2. It installs the runtime into `~/.qflex/app/0.1.33`, makes it active through the `~/.qflex/current` link, and puts the extension into `~/.qflex/extension-relay/extension`, which every later update keeps in step.
3. It asks for the setup code of the Chrome profile QFlex should use. [Load the Chrome extension](#load-the-chrome-extension) in that profile, then paste the code from its popup into the installer. If you press Enter instead, the setup stays unfinished until you load the extension and run the installer again.
4. It pairs and registers the native host, selects the extension relay in `~/.qflex/runtime.json` and `~/.qflex/config.yaml`, and registers the MCP client with the client's own `mcp add` command. The new entry sets `QFLEX_MCP_TOOLS=core`, which lists the tools for ordinary browsing and for explaining a page step by step; change it to `all` for every tool. Existing entries keep the tools they have.

Then restart your MCP client and ask it to open a page with QFlex.

### Load the Chrome extension

Do this in the Chrome profile QFlex should use:

1. Open `chrome://extensions` and turn on **Developer mode**.
2. Choose **Load unpacked** and select the directory the installer names, normally `.qflex/extension-relay/extension` in your home directory. If the folder dialog hides `.qflex`, enter the full path: paste it into the folder field on Windows, or press Command+Shift+G on macOS or Ctrl+L on most Linux desktops.
3. Open the QFlex popup from the Chrome toolbar (under the puzzle icon if it is not pinned). It shows **Not set up** and a setup code.
4. Copy the setup code into the installer, or give it to the agent that is installing QFlex. The popup shows the code only until this profile is connected.

Keep that directory in place: Chrome loads the extension from it and updates keep it in step.

If you skipped this step, load the extension now and run the installer again with `--profile-instance-id <setup code>`; it keeps what is already set up.

You can run the command again at any time: it does only what is still missing. It never replaces an existing `qflex` client entry, a `browser` section, or a native host paired with another profile; it says what it left alone and shows the setting to use. For a client other than Claude Code and Codex, name it anyway, for example `--register cursor`, to get a configuration example to copy.

| Option | Effect |
| --- | --- |
| `--register <client,...>` | Register these MCP clients (`claude`, `codex`); other names print an example. |
| `--profile-instance-id <id>` | Use this setup code instead of asking for it. |
| `--dry-run` | Show the changes and stop. |
| `--yes` | Do not ask for confirmation; needed without a terminal. |

Without any option the installer only installs the runtime and prints the registration and next steps as JSON. A non-zero exit code means that something was refused, blocked, or not confirmed. The same options work on an active install, without the archive: `qflex update install --from <absolute path of ~/.qflex/current> --register codex`.

Installs made before this version (with the earlier extract-and-`pnpm install` instructions) are not managed installs and are never updated. Reinstall once with these steps, remove the old `qflex` entry from your MCP client first so the installer can register the new paths, and load the extension from `~/.qflex/extension-relay/extension`.

`third-party-licenses.json` at the runtime root lists each bundled dependency with its name, version, and declared license; each dependency keeps its own license files in its package directory.

## How QFlex runs

A QFlex install runs as separate Node.js processes, all started from `~/.qflex/current`:

- **MCP server** (`packages/mcp/dist/stdio.js`): each MCP client session, such as one Claude Code or Codex session, starts its own server over stdio. It starts nothing else when it starts; it forwards browser tool calls to the Broker.
- **Broker** (`packages/broker/dist/bin.js`): the only process that controls Chrome and owns sessions, tabs, observations, actions, and their records. When the client registration sets `QFLEX_BROKER_ENTRY`, as in the setup below, the first tool call that needs the browser starts a Broker if none is running. The Broker outlives the MCP server that started it and is shared by every MCP server, from any client, that uses the same profile and data directory, so those sessions share the profile's cookies and storage. After 30 minutes with no session or request it exits, and the next browser tool call starts it again.
- **Native host** (`packages/extension-host`): Chrome starts it for the extension relay; it connects the QFlex extension in your Chrome profile to the Broker.
- **CLI** (`packages/cli/dist/bin.js`): runs one command and exits; see [Run the QFlex CLI](#run-the-qflex-cli).

The Broker reads the runtime configuration, `~/.qflex/config.yaml`, and `~/.qflex/credentials.yaml` once when it starts. After changing any of them, run `qflex broker stop`; the next browser tool call starts a Broker with the new settings. `broker stop` refuses while browser work is live, and that work may belong to another agent sharing the Broker, so finish or close those sessions and run it again.

## Run the QFlex CLI

The installer does not put a `qflex` command on your `PATH`. The CLI entry is `~/.qflex/current/packages/cli/dist/bin.js`, and you can always run it as `node ~/.qflex/current/packages/cli/dist/bin.js <command>` (PowerShell: `node (Join-Path $HOME '.qflex\current\packages\cli\dist\bin.js') <command>`). The commands in this guide are written as `qflex <command>`; either create the launcher below once or substitute the full `node` form.

The launcher runs the CLI through the stable `current` link, so it keeps working after every update and never needs to be recreated. It starts whichever `node` is first on `PATH`, which must satisfy the Node.js requirement above.

macOS or Linux with bash or zsh, using `~/.local/bin`:

```bash
mkdir -p "$HOME/.local/bin"
cat > "$HOME/.local/bin/qflex" <<'EOF'
#!/bin/sh
exec node "$HOME/.qflex/current/packages/cli/dist/bin.js" "$@"
EOF
chmod 755 "$HOME/.local/bin/qflex"
```

Many Linux distributions already include `~/.local/bin` on `PATH`; macOS does not. If `command -v qflex` prints nothing in a new terminal, add `export PATH="$HOME/.local/bin:$PATH"` to `~/.zshrc` (zsh, the macOS default) or `~/.bashrc` (bash), then open a new terminal.

Windows PowerShell, creating `qflex.cmd` under `%LOCALAPPDATA%\QFlex\bin` and adding that directory to your user `Path`:

```powershell
$bin = Join-Path $env:LOCALAPPDATA 'QFlex\bin'
New-Item -ItemType Directory -Force -Path $bin | Out-Null
Set-Content -LiteralPath (Join-Path $bin 'qflex.cmd') -Encoding ascii -Value '@echo off', 'node "%USERPROFILE%\.qflex\current\packages\cli\dist\bin.js" %*'
$userPath = [Environment]::GetEnvironmentVariable('Path', 'User')
if (("$userPath" -split ';') -notcontains $bin) {
  [Environment]::SetEnvironmentVariable('Path', (("$userPath".TrimEnd(';'), $bin) -join ';').TrimStart(';'), 'User')
}
```

Open a new terminal so the updated `Path` applies; `qflex` then works in PowerShell and Command Prompt. `cmd.exe` re-parses arguments passed through `qflex.cmd`, so for arguments containing quotes or JSON, such as `qflex qa run --task-input`, use the full `node` form instead.

Check the launcher with `qflex update status`, which reads local state only and prints a JSON report. `qflex --help` lists every command. The commands for operating an install are:

| Command | Purpose |
| --- | --- |
| `qflex doctor [--json]` | Read-only diagnosis of the resolved configuration and Broker status; it does not start Chrome or call models. |
| `qflex broker stop` | Ask the project's Broker to shut down gracefully; it refuses while work is live and never starts a Broker. |
| `qflex update status` | Show the local update state without network access. |
| `qflex update check` | Ask GitHub for the newest public release. |
| `qflex update run` | Check and stage a verified newer version according to the update mode, at most once a day, without switching `current`. |
| `qflex update apply` | Activate a staged version now, with every MCP client closed. |
| `qflex update rollback` | Return to the version the last update replaced. Settings that version cannot read (the control cursor's shape, color, size, and effects before 0.1.26, and the size limits for learned steps before 0.1.27) are removed from the runtime configuration first, so that it can start; other settings stay. If the file cannot be edited, nothing is switched. An extension that is already connected keeps working. To run the setup again on 0.1.30 or earlier, first run `node ~/.qflex/app/0.1.33/packages/extension-host/dist/bin.js unregister`, because those versions do not recognize the newer Chrome registration. |
| `qflex learning list` | Show the steps learned and the page-decision results stored for each site, with used space and the limit for learned steps. |
| `qflex learning clear --all` | Delete all learned steps and page-decision results. `--site <origin>` deletes both for one site; `--ref <ref>` deletes one learned procedure. |

`qflex broker status` reports only a Broker named by an explicit `QFLEX_BROKER_ENDPOINT`; to inspect the Broker your MCP clients use, run `qflex doctor`. The remaining commands (`qa`, `navigation benchmark`, and `calibration collect`) are for QFlex development and evaluation; `qflex --help` describes them.

## Automatic updates

A managed install updates itself by default. About a minute after an MCP server of the install starts, QFlex checks the public releases (at most once a day), downloads the newer `tar.gz`, verifies it against `SHA256SUMS`, extracts and smoke-tests it, and stages it under `~/.qflex/app/<version>`. An archive that fails verification is never staged. The next time an MCP client starts the QFlex MCP server, the server activates the staged version before it serves and then serves the new version. Startup activation defers optional cleanup of older version directories. A later eligible update run may remove only versions not protected by verified current, rollback, staged, process, and launcher evidence; when persisted activation state or any protection is uncertain, QFlex keeps the additional versions.

Activation is skipped, changing nothing, and tried again at the next start when another QFlex process uses the install (another MCP client's server, a native host, a CLI command, or a Broker with live work; an idle Broker is stopped gracefully), when the process list cannot be read, or when the registered native-host launcher names one installed version (see below). After an update Chrome still runs the previous extension build, which keeps working with the new version; QFlex records an automatic reload attempt before contacting the Broker. A verified reload clears the pending mark and a confirmed no-effect result allows another attempt on a later run. Interrupted, unverified, or older pending attempts require manual inspection and appear in `qflex doctor` as `update.extension`.

The mode is `apply` (default: check, stage, and activate at MCP start), `check` (only record the newest release), or `off` (no automatic check or activation). Set it in the user config file `~/.qflex/config.yaml`:

```yaml
version: 1
mcp:
  autoUpdate: off
```

or with the `QFLEX_AUTO_UPDATE` environment variable (`apply`, `check`, or `off`), which takes precedence over the config file; set it in the MCP server's environment. Any other value stops the updater instead of falling back. To inspect or trigger it by hand, use the `qflex update` commands listed in [Run the QFlex CLI](#run-the-qflex-cli); each prints a JSON report.

### Apply an update by hand

Automatic activation needs no action beyond restarting your MCP clients. To activate a staged version yourself, or when `qflex doctor` or `qflex update status` shows that activation keeps being skipped:

1. Exit every MCP client session that uses QFlex, in every client (each Claude Code and Codex session, for example), so that no QFlex MCP server is running.
2. Run `qflex broker stop`. Exit code 0 means the Broker stopped or was not running; 1 means it refused because browser work is still live.
3. Run `qflex update apply` and read `outcome` in its JSON line. `activated` means the new version is active; `not_staged` means there is no newer staged version (run `qflex update run` to stage one).
4. On `blocked`, the `reason` names what kept the running version: `version_in_use` (a QFlex MCP server, native host, or CLI of the install is still running), `broker_running` or `broker_refused` (a Broker still has live work), `process_listing_unsure` (the process list could not be read), or `launcher_names_version` (see below). Remove that cause and run the command again.

Start your MCP clients again afterwards; their MCP servers then run the activated version.

A native host registered from an earlier version runs that version directly. Because an older native host can reject a newer Broker and extension, updates are not activated while it is registered (`launcher_names_version`). Run `node ~/.qflex/current/packages/extension-host/dist/bin.js register` once; it rewrites the launcher so it follows `~/.qflex/current`, brings the Chrome registration up to date, and leaves the host configuration and secret as they are.

### Recover an interrupted Windows activation

Windows activates `current` by replacing a directory junction. If QFlex or its host process is terminated after removing the old junction but before moving the new one into place, `current` is missing and one `.current-<pid>` junction may remain. Close every QFlex MCP client and confirm no QFlex process still uses this installation before recovery. The command below moves only a single valid junction whose target is an installed version with its install manifest and MCP entry; it stops when any check is uncertain. For a nondefault `--root`, set `$root` to that install root.

```powershell
$root = Join-Path $HOME '.qflex'
$rootItem = Get-Item -LiteralPath $root -Force -ErrorAction Stop
if (-not $rootItem.PSIsContainer -or ($rootItem.Attributes -band [IO.FileAttributes]::ReparsePoint)) {
  throw 'the install root is not a regular directory'
}
$current = Join-Path $root 'current'
if ($null -ne (Get-Item -LiteralPath $current -Force -ErrorAction SilentlyContinue)) {
  throw 'current already exists; inspect the installation before recovering'
}
$pending = @(Get-ChildItem -LiteralPath $root -Directory -Force -Filter '.current-*')
if ($pending.Count -ne 1) { throw 'expected exactly one pending current junction' }
$candidate = $pending[0]
if (-not ($candidate.Attributes -band [IO.FileAttributes]::ReparsePoint)) {
  throw 'the pending current entry is not a junction'
}
$target = & node -e 'process.stdout.write(require("node:fs").readlinkSync(process.argv[1]))' $candidate.FullName
if ($LASTEXITCODE -ne 0 -or [string]::IsNullOrWhiteSpace([string]$target)) {
  throw 'could not read the pending junction target'
}
$target = [IO.Path]::GetFullPath([string]$target)
$app = [IO.Path]::GetFullPath((Join-Path $root 'app')).TrimEnd('\')
$appPrefix = $app + '\'
$targetParent = [IO.Path]::GetDirectoryName($target.TrimEnd('\'))
$appItem = Get-Item -LiteralPath $app -Force -ErrorAction Stop
if (-not $target.StartsWith($appPrefix, [StringComparison]::OrdinalIgnoreCase) -or
    -not [String]::Equals($targetParent, $app, [StringComparison]::OrdinalIgnoreCase)) {
  throw 'the pending junction target is outside the app version directories'
}
if (-not $appItem.PSIsContainer -or ($appItem.Attributes -band [IO.FileAttributes]::ReparsePoint)) {
  throw 'the install app directory is not a regular directory'
}
$targetItem = Get-Item -LiteralPath $target -Force -ErrorAction Stop
if (-not $targetItem.PSIsContainer -or ($targetItem.Attributes -band [IO.FileAttributes]::ReparsePoint)) {
  throw 'the pending junction target is not a regular directory'
}
$manifest = Get-Content -LiteralPath (Join-Path $target 'qflex-install.json') -Raw | ConvertFrom-Json
if ($manifest.version -ne (Split-Path $target -Leaf) -or
    -not (Test-Path -LiteralPath (Join-Path $target 'packages\mcp\dist\stdio.js') -PathType Leaf)) {
  throw 'the pending junction does not name a valid installed version'
}
Move-Item -LiteralPath $candidate.FullName -Destination $current
Write-Output "Recovered current -> $target"
Resolve-Path -LiteralPath $current
& node (Join-Path $current 'packages\cli\dist\bin.js') update status
if ($LASTEXITCODE -ne 0) { throw 'update status failed after recovery' }
```

If the check stops, leave the version directories and pending entry in place for manual inspection. A termination after the junction replacement but before state recording can leave the new version active without a recorded rollback target.

## Extension relay

The extension relay connects QFlex to a Chrome profile that you select and keep open. QFlex does not launch or close that Chrome instance. Use a profile dedicated to QFlex or intentionally selected for it; sessions on the same profile share its cookies and storage. The installer sets the relay up; do not load the extension from `~/.qflex/current`, which changes with every update, and do not edit the generated native-host files.

If the installer left an existing runtime configuration alone, add this `browser` object to it yourself, with the path the installer printed (forward slashes work on Windows):

```json
{
  "schemaVersion": 1,
  "browser": {
    "backend": "extension-relay",
    "hostConfigPath": "/absolute/path/to/native-host/host-config.json"
  }
}
```

An MCP client entry needs only `QFLEX_BROKER_ENTRY`; the Broker finds the runtime configuration through `broker.configPath` in `~/.qflex/config.yaml`. Set `QFLEX_PROJECT_DIR` to the project directory if your client does not start the server there.

Tool discovery only starts the MCP server. The first valid browser call opens a QFlex-owned session and waits for the extension relay; listing tools alone does not verify the relay connection. The extension popup status is also not a connection check.

## Without the extension: automated QA only

The local backend is for automated QA and isolated testing, not for everyday browsing: it launches Chrome with a QFlex-managed profile that has none of your sign-ins. For everything else, [load the Chrome extension](#load-the-chrome-extension).

To use the local backend, set the runtime configuration to `{"schemaVersion":1,"browser":{"backend":"local"}}` and register the same MCP and Broker entries. It does not use the profile selected for the extension relay. Core browser operations do not require the extension on this backend. Keep `browser.backend` omitted only when using the backwards-compatible local default.

## Verify the setup

Run `qflex doctor` to inspect the resolved configuration and Broker status. Its `install.versions` line compares the versions of the running Broker, native host, and MCP servers, and a waiting extension reload, with the installed version, and says in one sentence what to do when they differ.

The doctor does not start Chrome or call models. To verify browser access, use your MCP client to make a browser call after the extension and native host are installed, or, for automated QA, after choosing the local backend. Tool listing by itself does not verify browser access.

QFlex makes no internal model calls without an explicit runtime model configuration. Optional internal model providers belong in the Broker's runtime configuration and `~/.qflex/credentials.yaml`, never in the MCP client configuration. A connected agent can call the QFlex `settings` tool with kind `get` and follow its `setup.nextSteps`, which name each required setting and whether the running Broker must be restarted, without reading credential values.
