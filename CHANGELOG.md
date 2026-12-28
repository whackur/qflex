# Changelog

## 0.1.33

- Repeated tasks run in one step. QFlex tells your agent, when it connects, about up to five pages whose steps succeeded at least twice in the last 30 days, and the agent can open the page and run the steps, submit included, in a single call. There is nothing to set up. Pages whose names suggest paying, ordering, sending, publishing or deleting are left out; that check is a word list and is not complete.
- Your AI app and its model provider receive the addresses of those pages and the names of their buttons and fields, even in conversations that do not use them. The text you entered is not included. `learning.excludeOrigins` leaves a site out, and `learning.experience` set to `record` or `off` stops it. See the privacy policy.
- QFlex learns more kinds of repeated work: choosing from a list or suggestions, acting on one of several rows, cards or sections, and forms in a frame of the same site. It also learns without the agent asking for it. A name that matches no item or several stops the run before that input.
- Learned steps are no longer refused on a page that contains a frame.
- The toolbar icon now uses the same two colors as the QFlex logo in the extension popup.
- Filling in forms is faster, and the MCP server exits at once instead of five seconds after its client disconnects.
- To update from 0.1.25 or earlier, install 0.1.31 from its release archive first. Those versions do not copy the icon files, and Chrome then refuses to load the extension. Rolling back to them is refused.

## 0.1.32

- Your agent can point to a spot on a page and explain it step by step without extra setup: the `presenter` tool is now part of the `core` tool set that the installer registers. Restart your MCP client after the update to see it.
- Chrome's extensions page shows the QFlex logo for a direct install.
- A click on a screenshot position is no longer sent to a page that scrolled just before it, and QFlex on macOS no longer fails when another process is starting or exiting.
- To update from 0.1.25 or earlier, install 0.1.31 from its release archive first. Those versions do not copy the icon files, and Chrome then refuses to load the extension. Rolling back to them is refused.

## 0.1.31

- The installation guide has steps for an AI agent that installs QFlex, and the Chrome extension has its own section. Setup is finished only when the extension is connected; running without it is meant for automated QA.
- The installer says that setup is not finished while the extension is not connected.
- The guide names the `ps` command that Linux and macOS need, and its Windows commands can be run again without an error.
- QFlex is ready for a Chrome Web Store version of the extension, which has an ID of its own. The extension you load from the QFlex folder keeps working without pairing again.

## 0.1.30

- An `act` step can name its target by its visible name (`find`) instead of an observed ID, and waits up to 5 seconds for exactly one match. One act can now finish work whose later targets, such as a suggestion or a menu item, are not on the page yet. When no target or several fit, nothing is sent.
- `act` scrolls to an offscreen target by itself, and stops when scrolling put another item in its place.
- An `act` may leave out the observation, and also the page when a step names an observed target.
- Action results are shorter and state a met condition in words.
- A target inside a frame can no longer receive a second click in one act through another description.
- When several buttons share a name, QFlex now checks that the row around the chosen one still shows the same item right before it clicks or types. A list that reused the row for another item gets no input.

## 0.1.29

- Maintenance release: the test suite is smaller and contributor rules for tests are documented. Browser behavior is unchanged from 0.1.28.

## 0.1.28

- Targets that share a role and name now carry the text of their row, card, or section, so an agent can tell one "Approve" button from the next.
- `observe` takes `find`, which lists only the targets whose name or nearby text contains the given text, including offscreen ones.
- `act` finishes sooner: steps on an idle page skip the new-tab wait, the control cursor travels for less time, and input in a tab behind another no longer waits for frames that Chrome does not draw.
- `text_contains` conditions also find visible text in same-origin frames.
- Compact, text, and delta observations name themselves by `observationId` alone. Calls that send the whole reference still work, and the full view is unchanged.
- Tool definitions, target IDs, and results are shorter, and the first browser call on Windows starts slightly sooner.
- Your agent can work in a Chrome tab you already have open: `tab` `ensure` takes `claim` for the current tab, an exact URL, or the only open tab of a site. QFlex never closes, moves, or raises that tab, and it stops when you cancel debugging. Update the extension and restart QFlex to use it.
- On-page explanations have an X button, and Escape works while the bubble has focus. A closed explanation stays closed after you move to another page or reload.
- Dragging a tab, or moving QFlex tabs to another window, no longer ends the browser session. A tab that cannot open while you drag now fails with an error the agent can retry.

## 0.1.27

- QFlex can get faster at work it has already done. When an `act` call states its `goal` and QFlex confirms the completion condition, it keeps the verified steps, and a later call can run them again with new values in one `act`. It stops before sending input when the site, page, or target differs, and it never treats an earlier success as proof of this one.
- Learned steps are stored on this computer, within 1 MB per site and 20 MB per browser profile, and the oldest unused ones go first. Typed values and page text are not stored, and steps on pages with password or card fields are not learned. See and delete them with `qflex learning list` and `qflex learning clear`.
- `tab` kinds `open` and `ensure` can return the first observation in the same call, and the first browser call starts sooner.
- Unseen (headless and offscreen) Chrome windows on Windows no longer freeze on their first frames.
- Every page request now ends within its own limit when a page stops answering, and other tabs stay usable.
- The first navigation in a Chrome that QFlex just started no longer fails while Chrome's network service is still starting.
- The default control cursor is the solid arrow. Set `controlCursor.style` to `prism` for the earlier one.
- The extension popup shows its version.
- Rolling back removes the settings an older version cannot read, so that it can start.

## 0.1.26

- A `task` no longer submits the same click again just because it could not confirm completion. Without repeat wording in the goal, the deterministic engine clicks once per goal clause, checks the page again, and then reports what it already sent. To repeat, state a count ("3 times") or an until condition. Repeats that a configured Decision provider chooses are not limited to one.
- On the extension relay, screenshots and clicks in background tabs no longer stall when Chrome stops drawing the tab.
- `check` and `act` network conditions now work on the extension relay. A missing event gives an inconclusive result, never a pass.
- The extension popup shows only the logo and connection state at rest. Messages, the setup code, page guidance, and stored secrets appear only when they apply.
- New lightning Q logo and extension icons.
- The control cursor has six shapes, five colors, three sizes, and three effect levels in the runtime configuration. The default look is unchanged.
- Tool definitions sent to the model are about half their earlier size.
- A newer extension keeps working with an older installed QFlex and says when an update is needed.
- Tabs that QFlex opened and nobody touched are closed more reliably when work ends.
- Setup is shorter, and the doctor command it prints works in PowerShell.

## 0.1.25

- Save a multiline text such as a PEM key once, from the extension popup's new Stored secrets section or the private-input window. An agent can have it typed into the one approved text area on the approved page without reading it. Replace and delete items in the popup; deleting one ends its use.
- While such a page may show the value, the whole browser profile is held: no session can read or control it until that tab and every page it opened are closed. You submit the page yourself. A page script that ran earlier on the same site can still weaken this protection; set `pageScripts.enabled` to `false` in the runtime configuration to rule that out.
- On Windows the private-input store key is now protected for your account with the Data Protection API. After the first use, an earlier QFlex version refuses the store instead of reading it.
- Uploads refuse files inside browser profiles and the private-input store.
- Presenter: the control cursor and step transitions are smoother, and the emphasis menu is centered.

## 0.1.24

- Use `tab ensure` to reuse an eligible page with the same full URL in the current session and workspace. Explicit `open` still creates a new tab.
- On extension relay, read the requested current tab or a unique exact URL match without a new button. This one-time text observation does not grant control or close the user’s tab.

## 0.1.23

- Connect an existing local QFlex installation to Hermes Agent with the portable plugin and browsing skill in `hermes/`. Manual sign-in requires access to the visible browser on the host. The plugin does not provide remote screen control.

## 0.1.22

- A paused workspace now tells its holder that display control is unknown. Bot Screen Handback releases the display, not the workspace pause. Confirm return before resuming the same workspace, then observe afresh.

## 0.1.21

- The Chrome extension no longer puts QFlex tabs in a "QFlex" tab group by default: Chrome keeps a closed group as a saved group in the bookmarks bar, and no extension API can remove it. To group tabs again, set `tabGrouping: true` on the `extension-relay` browser backend in the Broker runtime configuration. Tabs in popup or app windows are never grouped. Update the extension, native host, and Broker together.
- When QFlex lets go of a tab that stays open, such as a tab kept on `workspace finish` or retained at session end, it removes the control cursor arrow from the page. The arrow stays during a handoff.

## 0.1.20

- Screenshots accept `capture.scale` (0.1–1) and report `imageSha256`; pass it back as `ifChangedFrom` to get `unchanged` instead of a repeated image.
- `observe` can return per-site experience hints for a stated goal, and `extract` returns link URLs bound to the page's own links instead of model-written URLs.
- Frame targets: `SCROLL_INTO_VIEW` reveals targets inside frames and shadow roots, scoped observation can be rooted in a frame target, and `DRAG` works between same-origin frames of one page as an HTML5 drag. Other cross-frame drags are refused before input with a specific cause.

## 0.1.19

- Removed an obsolete Decision provider from runtime configuration, settings presets, and calibration. If your configuration uses a retired provider, back up the file, remove that provider and its calibrations, and update routes to use supported providers.
- If no Decision provider remains, remove the `decision` section and remove the `decision` engine from `navigation.engines`. Use `["deterministic"]` if the engine list would otherwise be empty. Run `qflex doctor` with the edited configuration and the Broker stopped to confirm it loads.

## 0.1.18

- When an autostarted Broker refuses a busy profile, the MCP tool error now names the Broker's refusal reason as `(reason: <reason>)` and carries `details.cause` `profile_busy` and `details.reason`. For `foreign_singleton`, it explains that Chrome's `SingletonLock` names another host, such as a replaced container.
- The local start guide describes why a container replacement can leave a persistent profile busy, the host-side checks that prove the previous container and its Chrome gone, and the supported recovery that keeps profile data and logins. The Broker still never removes a foreign lock from inside a container.

## 0.1.17

- On Windows, the Broker's start-up directory permission checks run in one PowerShell session instead of one process per check. The checks are unchanged, and the first tool call after a cold start is several seconds faster.
- Through MCP, `act` now returns a delta follow-up observation by default: the targets added, updated, and removed since the observation you acted on. Pass `observeAfter: {view: "compact"}` for the previous behavior; when a delta is not possible, the full compact view is returned with `observationDelta.fallback`.
- The `task` tool description and server instructions now explain how to write a goal the runner can execute (one action per clause, quote only the values to type or select, and a completion condition that becomes true only after the last clause), how to size a run, when to pass `engines: ["deterministic", "decision"]`, and what to do after `blocked`, `budget_exceeded`, and `outcome_unknown`.
- Task results returned through MCP no longer repeat the full observation reference on every evidence item; references are folded against `lastObservation`. No evidence item, status, or verification field is dropped.
- `act` and `check` accept an observation reference with `observationId` plus any subset of its other fields. A field that differs from the resolved observation is rejected before any input.
- Rejections for common input mistakes name the field to use.
- When a task's steps are chosen by the Decision provider, it may pick a different operation than the goal asks for, such as clicking a submit button repeatedly. For goals written as explicit clauses, pass `engines: ["deterministic", "decision"]` so named steps run without a model choice. In measured runs without a promoted calibration, a task clicked the same button up to 15 times, so do not hand Decision-chosen steps a flow where a repeated click has side effects, such as a payment, a send, or a form submission.

## 0.1.16

- For private input through the extension relay, open the QFlex toolbar icon to confirm the site and requested fields. Preparing the request creates no tab or window.
- Update the Broker and native host before loading the new extension. The toolbar uses version 2 of the private-input relay capability.

## 0.1.15

- Screenshots can label observed targets with their identifiers, making it easier to match a visible control to an action.
- Browser observations can include selected console levels and network response information. Local browser tabs also support viewport settings.
- MCP tool descriptions share repeated schema definitions when doing so reduces their size.

## 0.1.14

- Installing or updating on macOS no longer fails with `smoke_failed` under the default temporary directory: the staged-version smoke test now keeps its Broker socket path within the macOS limit.
- On macOS, installs of 0.1.10 through 0.1.13 still use their own updater, which cannot stage this release. Install 0.1.14 once with the steps in the installation guide; later releases then update automatically.

## 0.1.13

- The installation guide explains how the MCP server, Broker, native host, and CLI processes work together, when the Broker starts and exits, and how to restart it after changing configuration.
- The installation guide shows how to create a `qflex` command launcher on Windows, macOS, and Linux, lists the CLI commands for operating an install, and describes manual update activation and its `blocked` reasons.
- The installer's final next step now points to the public installation guide.

## 0.1.12

- QFlex can bind to an authorized Hermes Desktop browser tab and keep the tab binding through human handoff.
- Targeted actions highlight their target by default in regular browser sessions. Embedded Desktop tabs keep action highlighting disabled, and a disabled setting still turns off the highlight in other sessions.
- The QFlex control cursor stays trackable after page navigation and returns when a new document is ready.

## 0.1.11

- Tasks now wait at least 250 ms instead of 500 ms after a click or typed text when the page goes quiet at once. A combobox, or a transition or animation that the input started and that is still running, keeps the 500 ms wait.
- When a page keeps loading after an input, a task that declares completion conditions can wait up to two more steps instead of having to act after a single wait.
- Observations are faster on very large pages: resolving element selectors no longer scans the whole document once per element.
- The bundled Public Suffix List data is newer. A credential scope domain can no longer be one of the newly listed public suffixes, such as `run.app`; a stored scope that names one is rejected and needs a registrable domain under it.

## 0.1.10

- Public release archives now include a managed installer. Run `node qflex-install.mjs` from the extracted runtime to set up the stable `current` path. Install once from the archive if you use an older installation without that layout.
- Managed installations check for newer releases by default, verify the download against the release checksum, and activate a staged version on a later MCP server start when the installation is idle. Use `qflex update status`, `apply`, or `rollback` to inspect, activate, or restore a version. If an existing native-host launcher points directly to a version, run the host's `register` command once from `current` so future starts can activate updates.
- After a switch changes the extension build, QFlex records the automatic reload attempt before contacting the Broker. A confirmed no-effect result allows a later attempt, and a verified reload clears the pending mark. If the result is uncertain, `qflex doctor` points to manual inspection.
- Extension relay cleanup now handles failed tab creation, setup cancellation, and tabs that stop answering during workspace finish. Tabs kept at finish return to Chrome without consuming Broker capacity. If focus or relay ownership is lost after input may have been sent, QFlex reports the uncertainty so the caller can check the page before acting again.

## 0.1.9

- On Windows, offscreen window mode now runs Chrome on its own desktop, so in an interactive desktop session no Chrome window, popup, link-opened tab, or page dialog appears on screen or takes focus. A person cannot see or reach that browser, so `workspace` kind `handoff` and local `private_input` are refused there with an explicit reason, and `workspace` kind `finish` closes kept tabs instead of holding them for review. When that desktop cannot be used (for example when the Broker runs outside the interactive window station), QFlex logs `chrome.hidden_desktop` with outcome `fallback` and a reason and opens off-screen windows as in 0.1.8. The lock screen, Remote Desktop sessions, and the UAC secure desktop were not tested, and endpoint protection can flag the PowerShell helper that starts Chrome.
- `qflex broker stop` asks the running Broker to shut itself down and reports what happened. The Broker stops only when nothing is live (no request in flight, extension reload, session opening or closing, owned page, unfinished task, uncertain action, workspace, held or review tab, relay lease, or tracked download) and otherwise names the live categories and changes nothing. This gives Windows a graceful stop for a Broker that the MCP server started. Downloads that Chrome's own default handling started in a Broker-launched Chrome are not counted.
- Several agents sharing one Broker no longer fail each other's calls. Commands to Chrome are admitted fairly (at most 64 in flight, 40 for the tabs of one agent, 12 for one tab; the rest wait their turn and each tab's commands keep their call order), and a command that could not be sent in time is reported as not sent and retryable instead of `tab_lost` or `internal`. With four agents opening 20 tabs each at once, all 80 opens succeeded; before, 32 failed with a false `tab_lost` and 16 with `internal`.
- A tab whose page does not answer can always be released. `tab` kind `close`, `workspace` kind `finish`, and the end of a session close such a tab after a short wait even when the page is frozen, without cutting a call that may still be changing the page. Closing 20 frozen tabs took under 3 seconds on Windows and Linux; before, none closed within 30 seconds. A read that timed out on such a page is reported as a retryable `timeout`, and so is a call whose page did not answer before any input was sent.
- When no person can see the browser (headless Chrome, or offscreen mode on Windows), tabs kept at `workspace` kind `finish` are closed instead of holding Broker page capacity for a review nobody can do, and the result says so with `keptClosedReason`; an uncertain detached workspace closes its tabs at expiry for the same reason. The extension relay always counts as visible. Capacity refusals now say which limit was reached and when capacity frees.
- `tab` kind `list` stays responsive while one tab hangs: each tab gets 3 seconds, and an entry read from Chrome's target list instead of the page is marked `stateFromTarget`. A failed `tab` kind `open` says whether a tab was left open (`tabOpened`, `tabCloseUnconfirmed`).
- The window-mode documentation records what was measured in Wayland sessions: Chrome on the Wayland platform cannot place its own windows, so offscreen mode does not move them off screen there; use `headless`, or run the Broker under `xvfb-run` with `WAYLAND_DISPLAY` unset.

## 0.1.8

- On Linux, a start that follows a Broker which died without confirming shutdown now clears the leftover Chrome ownership marker in the managed profile when it can prove that the previous Broker and Chrome are gone, instead of failing with `profile_busy` until the marker is removed by hand. A Chrome that is still running is never closed or adopted, and any unreadable or ambiguous evidence keeps the refusal. The proof assumes one PID namespace per profile and, for a recreated container, an unchanged host name; macOS still reports this recovery as unsupported.
- The Linux scan for Chrome processes that use a profile reads `/proc` directly, so profile paths with non-ASCII characters are matched.
- The offscreen window documentation records what was measured under nine Linux window manager setups: without a window manager and under fluxbox the window is fully off screen, openbox and xfwm4 keep a small corner on screen, and icewm, i3, metacity, mutter, and kwin keep windows or popups on screen; pages stay visible, painting, and accepting input in every case. It no longer says that macOS places an offscreen window off screen: on a macOS 15 runner the window was placed on screen and maximized.

## 0.1.7

- Offscreen window mode no longer takes keyboard focus on Windows when QFlex opens a window or a tab: each page QFlex opens gets its own inactive window, and a window opened by a page is moved off screen. Popups, link-opened tabs, and dialogs that a page opens can still take the foreground, and under a Linux window manager a small corner of an offscreen window can stay on screen.
- Keyboard input sent right after a page opens is no longer dropped on pages whose first content arrives late or whose response is still streaming, which the 0.1.6 notes listed as a remaining case. Keys sent after the page has presented no longer wait two animation frames each.
- A large page change no longer stalls the calls that follow it. QFlex releases DOM node bindings after each accessibility observation, and headless and offscreen Chrome start with `--disable-platform-accessibility-integration`; on Windows, the worst call after replacing 12,000 elements went from about 7 s to about 40 ms in headless Chrome.
- Broker startup handles a contended profile lock: a short-lived unrelated holder of the lock port no longer fails the start, concurrent starts join the Broker that won, a refusal that can clear is reported as retryable (new Broker exit code 69), and a Broker whose start failed exits within 2 s. On Linux the profile lock is now an abstract Unix socket instead of a loopback port, so an unrelated connection on that port cannot block a start.
- MCP starts a new Broker when a session opens right after the previous Broker stopped, instead of failing on the dead connection, and reports a lost session once.
- On Windows, a managed Chrome close that timed out is evaluated again on the next use, so the profile becomes usable once Chrome has exited without restarting the Broker.
- `check` accepts image evidence copied from a screenshot result as the tool description instructs.

## 0.1.6

- License change: starting with this release, QFlex is distributed under the QFlex End User License Agreement in `LICENSE` instead of the MIT License. Personal use, internal business use, and AI agent integration for those purposes remain free of charge; redistribution, resale, and offering QFlex functionality to third parties as a service require separate written permission. Copies previously supplied under MIT remain governed by MIT, and third-party components keep their own licenses.
- Screenshots requested without a prior observation now take two page observations instead of three, and the tool guidance names an unscoped `fast-dom` observation as the cheapest basis for a screenshot.
- Keyboard input sent right after a page opens in a new browser window now waits for the page to present a frame; Chrome previously dropped such keys while the action was still reported as executed. A page whose first content appears later than its first frames can still drop a key sent in its first half second.
- Accessibility observations resolve element bindings faster on text-heavy pages by skipping text-node snapshot paths.
- Server instructions now tell agents to prefer an available CLI, API, or dedicated MCP for a task and to use QFlex for browser-specific work.
- Releases are now built, smoke-checked, and published from verified commits by an automated workflow, with a release manifest alongside the archives and `SHA256SUMS`.

## 0.1.5

- Initial public preview distribution of the experimental QFlex runtime as ZIP and tar.gz archives with SHA256SUMS.
- Archives contain compiled JavaScript and runtime assets; original TypeScript source, source maps, and Git history are not included.
- The MCP browser runtime supports tab navigation, page observation, registered browser actions, deterministic checks, and human handoff for supported site-access challenges.
- Setup requires Node.js 26.7.0 and pnpm 12.11.2; installation downloads production dependencies after extraction.

This release does not establish broad website compatibility, connected-agent acceptance, or support for specific operating systems.
