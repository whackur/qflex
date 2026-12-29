# Changelog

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
