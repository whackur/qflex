# Changelog

## 0.1.39

- `extract` can read the text of a PDF open in a tab, page by page, without a model. QFlex now keeps its tab when Chrome's PDF viewer starts in it. To get the file, the page requests its own address once more with a `GET`. Scans without a text layer, password-protected files and PDFs that answered a submitted form are not read.
- Agents can list and call the tools a page registers for them (WebMCP) through `page_tools`, which the `all` tool set reaches through `more`; the recommended `core` set does not include it. Calling one runs the page's own code in your signed-in session, and the page receives the input your agent gives it. It needs Chrome 159 or later and a site that offers such tools. Setting `pageScripts.enabled` to `false` turns these calls off.
- When a click opens one new page, the result of `act` now includes what that page shows. A tab you open yourself while looking at a QFlex tab stays yours.
- Payment PIN entry reads more styles of picture keypads on your computer, including round and shaded buttons. Many fonts are still refused, and no real payment keypad was tried. Do not retry an uncertain payment; verify the order first.
- The extension popup opens the detailed settings from a gear button at the top right.
- Update Broker and the extension together, and restart your AI client after updating. With an older extension, PDF tabs and page tools do not work, and the rest works as before.

## 0.1.38

- The extension settings page now separates payment items from other stored secrets and supports English, Korean, Japanese and Simplified Chinese. The privacy policy explains language storage, local keypad capture and payment attempt records.
- Saving a payment PIN lets an agent with payment tool access enter it on matching sites without asking again, subject to a per-payment limit in KRW. Only configure this for trusted agents and sites. Restart your AI client after updating.
- Payment PIN entry can read supported image buttons locally. Update Broker and the extension together. Older extensions may retain screen responses in memory. No extra service is required.
- The reader requires a complete, unambiguous set of digits. Some fonts and rendering methods are unsupported. A redraw or overlay between capture and press can still cause an incorrect digit and lock the payment item. This occurred in synthetic tests. No live merchant checkout was verified. Do not retry an uncertain payment; verify the order first.
- After an automatic update from an earlier version, the extension settings page can be missing until the MCP server of the new version has started once or its first background check has run; the missing files are then added. `qflex update rollback` can return to versions from before the settings page.

## 0.1.37

- The extension's settings page is redesigned. Automatic payment and stored secrets are separate tabs, and each saved site is a table row with its limit and a note that its PIN is saved. "Change" opens only that row for editing, and saving it unchanged no longer asks for the PIN.
- The settings page, the popup and the private input window are available in English, Korean, Simplified Chinese and Japanese. They follow your browser's language, and you can choose another one at the top of the settings page. What QFlex draws on websites stays in English.
- The settings page now says where PINs and secrets are kept: encrypted, only on the computer running QFlex, and never sent to a QFlex server.
- Your agent can find out before it places an order that QFlex would refuse to enter the PIN in a tab, because a page script or site connector ran after the tab was opened or the tab is older than the running QFlex. The list of payment items reports this as `payBlocked`, and the refusal explains how to continue in a new tab.
- After updating, restart AI apps that were open during the update. Until then they keep working, but their list of stored items leaves out the payment items.
- Number pads that show digits only as pictures are still not supported. This version contains the first part of a reader for them, but it is not active: QFlex does not use it for any payment and refuses such number pads as before.

## 0.1.36

- QFlex can enter a payment PIN on a site's on-screen number pad without showing it to your AI agent. You set the site, the limit for one payment in Korean won, and the PIN yourself; nothing is paid on sites you did not add.
- Before the first digit QFlex reads the total on the page and stops if it is missing, unclear, different from what the agent expected, or over your limit. It never retries. After a wrong PIN or an unclear result the site stays locked until you type the PIN again in the settings.
- A closed number pad is reported as submitted, not as paid, so your agent still has to check the order. Number pads that show digits only as pictures are not supported. The limit is for each payment; there is no daily total.
- The extension has a new page, opened with "Detailed settings" in the popup, for payment limits and stored secrets. Stored secrets moved there from the popup.
- Rarely used tools are now reached through one tool named `more`, which keeps the tool list your AI app loads short.

## 0.1.35

- QFlex now closes a workspace, the group of tabs your agent opened for one task, after 60 minutes without use, even while your AI app stays open. Before, tabs an agent forgot to close stayed until the app was closed.
- It never closes a workspace that was handed to you or is still working. Tabs you used, tabs showing an explanation, and all tabs of a workspace where QFlex could not confirm the result of an input stay open.
- Text typed into a page but not submitted is not noticed and is lost when its tab closes. If a page must wait longer, ask your agent to hand it over to you or to keep it open.
- To change the time or turn this off, set `session.workspaces.idleClose` in the QFlex runtime configuration to `{"idleMinutes": 120}` (5 to 1,440) or `{"enabled": false}`.

## 0.1.34

- If you cancel Chrome's debugging bar on a tab of yours that QFlex is using, QFlex now stays off that tab even after the extension reloads or updates. Closing the tab or restarting Chrome lifts the stop. To remember it, the extension stores the tab's number, never its address, on your computer.
- The QFlex cursor disappears by itself after you cancel the debugging bar. Before, it stayed on the page until a reload. It also hides when you make the window taller, until the next step.
- Only one QFlex cursor is shown while the Presenter explains a page.
- Your agent can continue in a tab QFlex opened earlier and has let go of, for example one you signed in to. From then on QFlex treats it as your tab and never closes it.
- When QFlex may not use a tab, the message now says whether you stopped it or QFlex could not confirm that it let go, and what you can do.

## 0.1.33

- Repeated tasks run in one step. QFlex tells your agent, when it connects, about up to five pages whose steps succeeded at least twice in the last 30 days, and the agent can open the page and run the steps, submit included, in a single call. There is nothing to set up. Pages whose names suggest paying, ordering, sending, publishing or deleting are left out; that check is a word list and is not complete.
- Your AI app and its model provider receive the addresses of those pages and the names of their buttons and fields, even in conversations that do not use them. The text you entered is not included. `learning.excludeOrigins` leaves a site out, and `learning.experience` set to `record` or `off` stops it. See the privacy policy.
- QFlex learns more kinds of repeated work: choosing from a list or suggestions, acting on one of several rows, cards or sections, and forms in a frame of the same site. It also learns without the agent asking for it. A name that matches no item or several stops the run before that input.
- Learned steps are no longer refused on a page that contains a frame.
- The toolbar icon now uses the same two colors as the QFlex logo in the extension popup.
- Filling in forms is faster, and the MCP server exits at once instead of five seconds after its client disconnects.
- To update from an older version, download the 0.1.33 archive and run its installer as the installation guide describes. Older releases are no longer available.

This release does not establish broad website compatibility, connected-agent acceptance, or support for specific operating systems.
