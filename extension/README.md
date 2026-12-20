# ToSpec Vault (browser extension)

The links that job and exam forms keep asking for, in a dock on the edge of the page.

- **A dock that folds away.** Click the Vault icon (or press **Alt+Shift+V**) and a panel slides in from the right, over the page. Press **Esc**, the **»** button or the icon again and it folds into a small amber tab on the page edge. Drag the tab up or down, and drag the panel's left edge to make it wider. Both are remembered. Hover the tab and press **×** to hide it on that site.
- **GitHub import.** Type your username once and the Vault adds your profile, every public repo (forks and archived repos left out) and each repo's live site, plus the website on your profile. Repos with a site get a green **Live** chip. **Sync** (on the GitHub row, or in Settings) brings in new repos and keeps names you changed.
- **Click to copy.** Click any link to copy it. The row says **Copied** only when the copy worked; if the browser blocks it, it says so and you can use **Open** instead.
- **Folders that fold.** Every group, GitHub included, folds and unfolds, and the Vault remembers which ones you left open. Arrow keys move between links, Right and Left unfold and fold.
- **Search.** Press **/** to search. Matches are highlighted and their folders open; clear the search to get your folders back as they were.
- **Edit in place.** The **⋯** menu on each link has Add inside, Edit, Move up, Move down and Delete.

Chrome, Edge and Brave. It is not on the Chrome Web Store.

## Security

- **Your links never leave your device.** There is no server, no account and no sync. Links are kept in the extension's own storage on this computer. The only network request the Vault makes is GitHub import: it sends the username you typed to `api.github.com` (no cookies, no token) and reads your public repos.
- **Aadhaar, PAN and bank details are never stored, by design.** A link or name containing "aadhaar", "aadhar" or "uidai", or a 12-digit number written 4-4-4, is refused with: *"For your safety, ToSpec Vault doesn't store Aadhaar. Use DigiLocker when a form asks for it."* and a **Use DigiLocker** link (https://www.digilocker.gov.in/). PAN cards and bank details are refused the same way. Backups are checked again when imported.
- The dock runs in its own extension frame. The page can't read your links, and the Vault doesn't read the page.
- **Delete everything** (Settings) removes every link and setting and turns off "every site". **Export** saves one JSON file you keep; **Import** brings it back.

## Permissions, and why each one is needed

| Permission | Why |
| --- | --- |
| `storage` | Keeps your links, which folders are open, and where the tab sits. |
| `activeTab` | Lets the Vault add its dock to the page you are on **only after you click its icon or press the shortcut there**. |
| `scripting` | Adds the dock to that page. |
| Optional: site access | Only asked for when you turn on **Show the tab on every site** in Settings. Turning it off gives the access back. |

Unless you turn on "every site", nothing runs on a page until you click the icon there. On pages no extension may touch (`chrome://`, the Web Store) the icon opens the Vault in a small window instead.

## Try it (load unpacked)

1. Open `chrome://extensions` (or `edge://extensions`, `brave://extensions`).
2. Turn on **Developer mode**.
3. Click **Load unpacked** and pick this `extension/` folder.
4. Pin **ToSpec Vault** from the puzzle-piece menu, open any website and click it.

Coming from 0.1: your links move over by themselves the first time 0.2 starts. Documents are no longer part of the Vault; export them from 0.1 first if you need them.

## Tests

```
node extension/tests/rules.test.js
```

checks the Aadhaar, PAN and bank rules.

## Known limits

- A site with very strict rules about frames may refuse the dock. Then the icon opens the Vault in a small window.
- The shortcut can be changed at `chrome://extensions/shortcuts`.
