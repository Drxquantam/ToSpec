# ToSpec Vault (browser extension)

Keep the links and documents that job and exam forms keep asking for, and attach them in one click, already resized to what each upload field allows.

- **Links**: a nested tree you can search. Click any link to copy it.
- **GitHub import**: type your GitHub username once and the Vault adds your profile, every public repo (forks and archived repos left out) and each repo's live site, plus the website on your profile. **Sync** brings in new repos later and keeps any names you changed.
- **Documents**: degree, marksheets, certificates, photo, signature and several resume versions.
- **Fits each field**: the Vault reads the field's limits from the page (`accept`, "max 100 KB", "JPG only", "200x230") and shows what it found. You can change the limits before attaching. Images are resized and compressed with the same engine as the ToSpec web app, turned into a PDF when the field only takes PDFs, and a PDF that is too big gets a clear message instead of a broken upload.
- **What is this asking for?** On IBPS, SSC, UPSC and RRB portals the panel explains the field, using the same checked presets as the web app.
- Works in a **side panel**, so it stays open while you fill the form. The toolbar popup only opens the panel.

Chrome first; Edge works the same way. It is not on the Chrome Web Store.

## Security

- **Your documents never leave your device.** There is no server, no account and no sync. Links and files are kept in the extension's own IndexedDB on this computer. The only network request the extension ever makes is GitHub import: it sends the username you typed to `api.github.com` (no cookies, no token) and reads your public repos.
- **Aadhaar, PAN and bank details are never stored, by design.** A file or label containing "aadhaar", "aadhar" or "uidai", or a 12-digit number written 4-4-4, is refused with: *"For your safety, ToSpec Vault doesn't store Aadhaar. Use DigiLocker when a form asks for it."* PDFs are also scanned for this text before they are saved. PAN cards and bank details (passbook, cancelled cheque, IFSC, account numbers) are refused the same way. Backups are checked again when imported.
- When a form asks for Aadhaar, the Vault shows a **Use DigiLocker** link (https://www.digilocker.gov.in/) next to that field instead of an attach button. We recommend DigiLocker for any government ID check.
- **Delete everything** (Settings) removes every link, document, per-site setting and granted site permission. **Export backup** saves one ZIP (`vault.json` plus your files) that you keep; **Import backup** brings it back.

## Permissions, and why each one is needed

| Permission | Why |
| --- | --- |
| `sidePanel` | Shows the Vault next to the page so it stays open while you fill a form. |
| `storage` | Keeps the list of upload fields found on the open tab, in session storage that web pages can't read. It is cleared when the tab reloads or closes, and when the browser quits. |
| `activeTab` | Lets the Vault read the page you are on **only after you click its icon there**. No access to any other tab or site. |
| `scripting` | Adds the small "Attach from Vault" buttons to the upload fields of that page, and puts the chosen file into the field. |
| Optional: site access | Only asked for when you press **Always run on this site** in Settings, and only for that one site. Remove it any time with **Stop**. |

No content script runs on any site unless you click the icon there, or you turned on "always run" for that site.

## Try it (load unpacked)

1. Open `chrome://extensions` (or `edge://extensions`).
2. Turn on **Developer mode**.
3. Click **Load unpacked** and pick this `extension/` folder.
4. Pin **ToSpec Vault** from the puzzle-piece menu.

Test pages are in `extension/tests/`. Serve the repo root so they load over http:

```
python -m http.server 8099
```

- http://localhost:8099/extension/tests/form.html: several upload fields with different `accept` values and KB limits, a hidden input inside a drop zone, a multi-file input and an Aadhaar field. Each field prints what it received.
- http://localhost:8099/extension/tests/workday.html: a Workday-style page. The inputs are hidden, inside drop zones, and only appear after the page loads.

On a test page: click the Vault icon → **Open Vault on this page**. In **Documents** add a photo, a signature and a resume PDF. In **This page** pick a document for a field and press **Attach**, or press the blue "Attach from Vault" button on the page itself, or drag a document from the panel onto an upload field.

To check the Aadhaar rule: try adding a file named `aadhaar.jpg`, or type `1234 5678 9012` as its name. Both are refused with the DigiLocker message.

Real sites to try: a Google Form with a file-upload question (needs you to be signed in to Google), and any Workday job application.

## Keeping it in sync with the web app

`lib/engine.js` and `presets.json` are copies of the `<script id="engine">` block of `docs/index.html` and of `docs/presets.json`. After changing either, run from the repo root:

```
node tools/sync-extension.mjs
```

`lib/jszip.min.js` is JSZip 3.10.2 (MIT, see `lib/JSZIP-LICENSE.md`), bundled because extensions can't load code from a CDN.

## Tests

```
node extension/tests/rules.test.js
```

checks the limit reader and the Aadhaar, PAN and bank rules.

## Known limits

- Some sites build their upload with a cross-site picker (for example Google Drive's picker inside Google Forms). If the file input lives in a frame from another site, the Vault can't reach it without "Always run" on that site; dragging a document onto the drop area, or **Save a copy** and choosing it yourself, still works.
- Browser pages like `chrome://` and the Chrome Web Store can't be used by any extension.
- iPhone photos (HEIC) can't be converted inside the extension; convert them on the ToSpec website first.
