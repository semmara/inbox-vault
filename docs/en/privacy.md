# Privacy

In short: Your messages stay on your Mac. There is no telemetry and no server run by the developer.

## Where is your data stored?

- **Archives:** Each account has its own, independent archive under `~/Library/Application Support/Inbox Vault/Konten/<address>/`. Every message is stored as a standard .eml file. Messages are only stored locally.
- **Search index (since version 4):** The archive contains the folder `index/` with data derived from your messages (e.g. sender, subject, text, verification results). It stays on your Mac, is not transmitted anywhere and is excluded from Time Machine. It can be rebuilt at any time.
- **Reading messages (since version 5):** HTML messages are displayed shielded: without JavaScript and without content from the internet. External images, fonts and tracking pixels are never loaded, and nothing is stored. Preview files of attachments are only kept temporarily in your Mac's temporary folder and are removed when you quit the app. Details: [Read and search messages](read.md).
- **Deletion log (since version 7):** When you free up storage, Inbox Vault records every run in the archive (file `log/cleanup.jsonl`). The log stays on your Mac. Details: [Free up storage](free-up-storage.md).
- **Restore log (since version 9):** Every restore run is recorded in the archive and stays on your Mac. Details: [Restore and export](restore.md).
- **Exported files (since version 9):** mbox and .eml files that you export are stored where you save them. They are readable only by your own user. What you do with them afterwards (e.g. share them or put them in the cloud) is up to you.
- **Printing and PDF (since version 12):** When printing or saving as PDF, the app loads nothing from the network. Only what is in the message itself is printed. The PDF file is stored where you save it.
- **Diagnostic log (since version 24):** For each backup, deletion and restore, the app records anonymously which commands failed or took long, what the server replied and how many messages were affected. It is only on your Mac (`~/Library/Logs/Inbox Vault/`), for at most 30 days and 10 MB, and can be turned off under Settings → “General”. It contains **only numbers and fixed terms**: no addresses, names, folders, labels, subjects, contents, checksums, identifiers or file paths. Server texts are in it only if their beginning is known word for word, and then only that beginning; otherwise only their approximate length. Times count from the start of the run, plus the date; sizes are rounded to MB. Since version 26, it also contains which type of network macOS reports (Wi-Fi, cable, cellular, other connection, no network), whether it counts as expensive or “Low Data Mode” is on – at the start, at every change and at every error (at most 50 entries per run) – and how long the sign-in took. **No** network names (Wi-Fi name), no addresses and no interface names; the app makes no connection for this, it only asks macOS. “Other connection” can be a VPN, for example. The app does not send it: Under Help → “Diagnostic Log …”, you see the text, save it as a file and attach it to a form on GitHub yourself. **There it is public**, together with your GitHub name.
- **Invoices (since version 12):** The search for invoices runs only locally in the archive. The files saved with “Save Documents …” are stored where you save them. Details: [Invoices](invoices.md).
- **Encryption (since version 11):** Optionally per account (selectable during setup), the archive is kept in an encrypted macOS disk image (AES-256). The archive password is stored in the macOS keychain only if you let it remember it there; otherwise it is only with you. Spotlight doesn't index the opened archive. Time Machine backs up the image encrypted. Details: [Encrypt the archive](encryption.md).
- **Backup times (since version 16):** The app remembers in its settings on this Mac when an account was last backed up and whether that succeeded.
- **Rule and automation settings (since version 22):** The rule “Messages older than …”, “Delete automatically” with its frequency, and “Back up automatically” per account are stored only in the settings on this Mac, not in the archive. A copied archive therefore never deletes by itself.
- **Passwords:** The app password (Gmail) or app-specific password (iCloud) is stored in the macOS keychain, not in the archive. Since version 9, the app reads it only once per account per app launch and keeps it in memory until you quit.

## What is transmitted?

- **Provider's mail server:** The app connects via IMAP only to `imap.gmail.com` (Gmail) or `imap.mail.me.com` (iCloud). With a [custom IMAP server](custom-imap-server.md) (since version 12), it connects only to the server you entered. The connection is always encrypted with TLS; there are no unencrypted connections and no STARTTLS. If you restore to another account, the app connects to that account's server and signs in with its credentials.
- **Read-only, except when deleting and restoring:** For the backup, the app connects read-only and changes nothing in the mailbox. Only when you [free up storage](free-up-storage.md) (since version 7) does it open a separate connection that can only delete the messages you selected (since version 22, also the messages covered by the “Delete automatically” rule that you turned on): by default permanently right away, or only to the provider's Trash if you prefer. Only backed-up messages that were verified right before are deleted; it never deletes others, not in the Trash either. Since version 23, at the press of a button and after a preview, the app can also permanently delete later what an earlier run left in the Trash; that connection cannot move anything. Since version 9, [restoring](restore.md) likewise uses a separate connection that can only add messages and give labels to added messages. [Exporting](export.md) needs no connection.
- **Update check:** Inbox Vault asks the public list of versions on GitHub at most once a day (only published versions of the app). If a newer one is available, a download symbol appears at the bottom of the sidebar next to the version number; a click opens the download page. Since version 29, the menu bar icon also shows a dot, and the app remembers the version it found on your Mac. Via the “Inbox Vault” menu → “Check for Updates …” you check immediately. Nothing is installed automatically. Only the request itself is transmitted: GitHub sees your IP address and the app's version number, no cookies, no identifier, no data from the app. You can turn it off under Settings → “General” → “Automatically check for new versions”.
- **Costly connections and regular verification (since version 10):** The app detects through macOS itself, without an additional connection, that your Mac is connected via a hotspot or cellular. The regular verification of the archives also runs only locally. Neither transmits anything.
- **Notifications (since version 22):** The app creates notifications for important events only locally through macOS. There is no push service and nothing is transmitted. They name only the provider, never an address, subject or server, because depending on macOS settings they can appear on the lock screen. The app remembers which notification has already been shown in its settings on this Mac. You can turn them off under Settings → “General”. Details: [Back up](back-up.md#notifications-since-version-22).
- **Feedback (since version 20):** **Help → “Feedback…”** sends nothing itself. The app opens the completed form on GitHub in your browser. You submit it there with your GitHub account, and it is then public. If you wish, only the app and macOS versions are attached, never accounts, addresses, folders or logs. Your text is part of the opened address and therefore in your browser history. If it is too long for that, the app announces this and copies it to the clipboard. If the text looks like it contains an email address, an app password or a path with a user name, the app asks first.
- Nothing else. No telemetry, no usage statistics, no server run by the developer.

## This website

The website sets no cookies and embeds no third-party content. For the language choice, a small script reads your browser's language list and remembers only in your browser which language you chose at the top (local storage) and that a page was already open in this tab. None of this is transmitted. The website is hosted by GitHub; GitHub may process technical data such as your IP address when you load it ([GitHub Privacy Statement](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement)).

## Sharing

Your data is not shared with the developer or with third parties.

## Deleting data

1. Quit Inbox Vault.
2. Removed accounts are in the folder “Entfernte Konten” (removed accounts) and are not deleted automatically. Delete the folder `~/Library/Application Support/Inbox Vault/` (in the Finder: “Go” menu → “Go to Folder…” and enter the path). This irrevocably deletes the backed-up messages unless you have a copy of your own.
3. Open **Keychain Access** and delete the Inbox Vault items.
4. If needed, revoke the app password at [Google](https://myaccount.google.com/apppasswords) or [Apple](https://account.apple.com).

## Questions

You can ask questions about privacy as an issue in this repository. Please don't include personal data.
