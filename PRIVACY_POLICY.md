# Privacy Policy for QFlex

Effective date: January 3, 2027

QFlex is a Chrome extension and a companion app that run on your computer. They let an AI agent you choose work in browser tabs. This policy covers both.

## What QFlex handles

- **Pages the agent works on.** Page addresses, titles, text, including the text of PDFs, structure, the tools a page offers to agents, screenshots, form fields, downloads, and the status of network requests in tabs QFlex operates, and in a tab of yours when you ask the agent to use it. This can include personal information shown on those pages.
- **Private input.** Passwords, PINs, and other text you type into the QFlex window, popup, or settings page.
- **Extension data.** A random identifier for your Chrome profile, connection state, a short list of QFlex tabs to clean up after a lost connection, the numbers of tabs on which you stopped QFlex, and the language you chose for its pages.

QFlex does not read your full browsing history or the passwords saved in Chrome.

## How it is used

QFlex uses this data only to carry out the browser work you ask your agent to do, to check the result, and to keep the connection working.

## Where it goes

- **The QFlex app on your computer.** The extension sends data only to this app. It does not contact a server of its own.
- **The AI app you connected.** The QFlex app gives it page data. That app may send the data to its AI provider under that provider's own terms, so choose an app and provider you trust.
- **An optional model provider.** QFlex calls no model of its own unless you set up a provider. If you do, QFlex sends that provider the page data and task text the feature needs. You can choose the provider directly or the hakhub.net gateway, which the developer of QFlex operates. The gateway receives those requests and passes them to the model provider. It keeps usage records for your account, such as the model, token counts, cost, and time.
- **Websites.** Text you ask the agent to enter, and private input you submit, is entered into the page you are using. If a page offers tools to agents and your agent calls one, the page receives the input the agent gives it. To read a PDF, QFlex lets the page request the PDF from its site again.
- **GitHub.** An installed QFlex app checks GitHub for new releases, at most once a day by default, and downloads them. GitHub receives your IP address as with any download. You can turn this off.

Apart from requests you send through the hakhub.net gateway, the developer of QFlex does not receive this data. QFlex contains no advertising or analytics. We do not sell this data, use it for advertising, or use it to decide creditworthiness.

## Private input

QFlex does not return the passwords and PINs you enter in its private input window to the AI agent. Fields marked "shared with the AI agent" are shared with it. A website can still display what was entered. If you choose to save an item, including a payment PIN, it is always encrypted and stored only on the computer running QFlex until you delete it. It is never sent to a QFlex server; QFlex enters it only on the site you saved it for. On Windows the encryption key is tied to your Windows account; on other systems it is in a file in the same folder, which only your account can read.

If you save a payment PIN, an agent with access to the payment tool can enter it on a matching site within your per-payment limit without asking again. QFlex stores the site scope, limit and lock state with the item until you delete it. The agent can see payment item status, not the PIN. To read image buttons, QFlex captures the area around the keypad and processes it locally. With the Chrome extension, the capture passes through the extension and its native host. The payment reader does not save the image to disk or send it to a model. Temporary copies can remain in memory until reclaimed. Older extensions may cache the response in memory.

## How long it is kept

To prevent repeat payments, QFlex keeps the time of the attempt and hashes derived from the document ID, page address and amount on your computer. It removes expired records when checking the records after 30 days, so they may remain longer if unused or removal fails. The extension keeps your language preference until you replace it or clear its storage.

Action records and logs stay on your computer and are deleted after 30 days by default; recent or protected files can stay longer. For a page tool they hold its name and the size of the input, not the input or the result. QFlex also keeps, on your computer, the results of its own page decisions and what worked on each site, so later tasks can use it. These are deleted 90 days after they were recorded or last used. You can delete the QFlex data folder after stopping QFlex. If you stop QFlex on one of your tabs, the Chrome extension keeps that tab's number, not its address, until the tab closes or Chrome restarts.

What worked on a site includes the site's address, the kind of each step, and, for steps QFlex learned from your agent's actions, the names of the buttons and fields used, a short phrase that showed the task was finished, and the address of the page where the steps start when that address has no query or identifier. It does not include the text you or the agent entered or other page content. Names, phrases, and page addresses are stored encrypted; on Windows the key is tied to your Windows account, and on other systems it is in the same file, which only your account can read. QFlex skips names that contain entered text or look like personal information and pages that show a password or card field, but it cannot recognize all personal information, so a label that shows someone's name can be stored. By default this takes at most about 1 MB for each site and 20 MB for each browser profile, and what was used least recently goes first.

To let your AI agent repeat a task in one step, QFlex tells it, when it connects, about up to five pages whose steps succeeded at least twice and were used in the last 30 days: the page address and the names of the buttons and fields. Your AI app and its model provider receive this even in conversations that do not use those pages. The text you entered is not included. Sites listed in `learning.excludeOrigins` are left out, and setting `learning.experience` to `record` or `off` stops it.

To see which sites are stored in either and how much space they use, run `qflex learning list`. To delete both, run `qflex learning clear --all`, or `--site` with one address. To stop, set `learning.experience` (what worked on each site) and `learning.ledger` (decision results) to `off` in the QFlex runtime configuration, and clear what is already stored. Action records are separate and can also contain button and field names until they are deleted.

Removing the extension deletes the data Chrome stores for it. Data already sent to your AI app, a model provider, or a website follows their own retention rules.

## Limited use

QFlex's use of information received from Chrome APIs follows the [Chrome Web Store User Data Policy](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq), including the Limited Use requirements.

## Changes

We will update this page when these practices change.

## Contact

If you have any questions about this Privacy Policy, please [open an issue](https://github.com/whackur/qflex/issues) on the GitHub repository. Issues are public, so do not include personal information or passwords.
