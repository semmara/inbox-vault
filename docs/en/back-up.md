# Back up

Inbox Vault copies the messages of an account to your Mac as standard .eml files. For this, the account must be [set up](set-up-an-account.md).

## Start a backup

1. Choose the account in the sidebar.
2. Click **“Back Up Now”** (⇧⌘B).
3. To stop: **⌘.**

The first backup is complete and can take a long time for large mailboxes. After that, Inbox Vault downloads only what is new.

**Since version 18**, messages and labels appear while the backup is still running: the first ones shortly after the download starts, then more about every 30 seconds. Up to version 17, you could see them only after the backup had ended. Deleting and restoring are possible only once the backup is finished or stopped, as before.

Since version 19, the “Backup” page shows the speed and the approximate time remaining during the download, and the average afterwards. The app fetches up to 250 messages at once and adapts the amount to the connection.

During the first backup, a note on the “Backup” page recommends turning on the [menu bar icon](#menu-bar-icon-since-version-16) and “Open at login”, so that the backup continues without a window and after a restart. Use the ✕ to hide it permanently.

## Back up automatically (since version 16)

While Inbox Vault is running, the app backs up new messages on its own. Since version 22, you set **“Back up automatically:”** **for each account separately** on the **“Backup”** page. Choose **“Off”**, **“When the app starts”**, **“Hourly”** or **“Daily”** (default, also for new accounts). Your previous setting is carried over to all accounts. In versions 16 to 21, one shared setting applied, under **Settings** (⌘,) → **“Backup”**.

- It is the same read-only backup as “Back Up Now”. Nothing is deleted, unless you have turned on [“Delete automatically”](free-up-storage.md#delete-automatically-since-version-22) for this account (since version 22). “Off” turns off both: the app then asks and, with **“Turn Off Both”**, also turns off “Delete automatically”.
- One account at a time, not over costly connections, and not while something else is running or a dialog is open.
- If the connection fails, the app tries again after an hour. If the sign-in is rejected, it waits for you.
- Locked [encrypted](encryption.md) accounts are skipped.
- Up to version 15, a backup was made only when you clicked “Back Up Now”.

**Warning:** If an account has not been backed up completely for 7 days, a note appears on the “Backup” page and the sidebar shows a warning symbol.

## Notifications (since version 22)

For important events, macOS shows a notification, even if Inbox Vault is running in the background:

- sign-in rejected,
- backup out of date or not possible,
- many messages gone from the server,
- problems in the archive,
- automatic deletion paused,
- after every automatic deletion that deleted something (can be turned off separately),
- “Messages Left in the Trash” (since version 26): A run with “Delete permanently right away” finished, but messages are still in the Trash, see [Left in the Trash](free-up-storage.md#left-in-the-trash-since-version-23). This notification also appears if “Also after every automatic deletion” is off.

How it works:

- There is **one** notification per event. The app notifies you again only if it gets worse (an out-of-date backup weekly). Once the event is resolved, the notification disappears.
- A click opens the matching page.
- They exist only **while Inbox Vault is running**. They are created only on your Mac; there is no push service.
- They name only the **provider**, no address and no message, because they can appear on the lock screen.
- macOS asks for permission once. If you decline, the settings show a note with “Open System Settings …”.
- To turn them off: **Settings** → **“General”** → **“Notifications for important events”**. Below it is **“Also after every automatic deletion”**. Both are on by default.

## Comparison with the server (since version 17)

At the end of the backup, Inbox Vault compares the archive with the server, normally at most once every 20 hours, otherwise right away if messages are missing. This is **read-only**; the backed-up messages are never changed or deleted.

- **Labels, read, star:** Changes to messages that are already backed up are brought up to date.
- **Deleted elsewhere:** Messages that you (or someone else) deleted at the provider appear in the sidebar under **“Deleted elsewhere”**. This applies only once two backups at least 12 hours apart do not find them. They stay complete in the archive, and you can [restore](restore.md) them.
- **Moved** is not deleted: If the message is in another backed-up folder, the app shows it there. Trash and spam are not backed up; messages there count as deleted elsewhere.
- A message that you delete **before** it is backed up is missing from the archive.

## Alarm for unusual loss (since version 17)

If at least 100 messages and at least 20% of the messages disappear within 7 days, or if a folder with at least 20 messages suddenly becomes empty, the app warns you on the “Backup” page, in the sidebar and in the menu bar. What you deleted with Inbox Vault yourself does not count. **Until you respond, the app deletes nothing from this account.** Backups continue.

- **“That was me”** lifts the block.
- **“That was not me…”** shows the next steps: change your password, check Trash and spam, put missing messages back.

With Gmail, the reason can also be the setting “Forwarding and POP/IMAP” → “Folder size limits”: In that case, Gmail shows the app only some of the messages.

## Menu bar icon (since version 16)

With **Settings** → **“General”** → **“Show icon in the menu bar”** (off by default), Inbox Vault keeps running without a window and backs up in the background. If you close the window, the Dock icon disappears. The menu shows the status of each account, starts backups and opens the app. With **“Open at login”**, Inbox Vault starts without a window when you log in to your Mac.

Open encrypted archives stay open until you choose **“Eject Encrypted Archives”** in the menu or quit the app.

## Costly connections (hotspot, cellular)

Since version 10, Inbox Vault protects your data allowance:

- If the Mac is connected through a Personal Hotspot (e.g. iPhone) or cellular network, or if “Low Data Mode” is on, the backup does not start but waits. You see the note “Backup Is Waiting for a Regular Connection” with the buttons **“Back Up Anyway”** and **“Don’t Back Up”**.
- If the connection changes in the middle of a backup, the backup is stopped in an orderly way. Anything already backed up is kept. The backup continues on its own as soon as a regular connection is available again.
- Free Up Storage and Restore are not affected.
- This is detected by macOS itself, without an additional connection.
- To turn it off: **Settings** (⌘,) → tab **“Backup”** → **“Don’t back up over costly connections”** (on by default).

## Verification after the backup

Since version 4, Inbox Vault automatically verifies the newly backed-up messages (checksum and size). You can verify the whole archive at any time with **“Verify Archive”**. More: [Verify backed-up messages](verify.md).

## Stop and continue

- If you stop or quit the app, nothing is lost. The next backup continues where the last one stopped.
- During a backup, the app prevents your Mac from sleeping.
- With Gmail, the daily limit for IMAP downloads can end a backup early. See [Set up an account](set-up-an-account.md).

## What the app changes in the mailbox

Nothing. For the backup, Inbox Vault connects read-only. Nothing is moved or deleted, and the read status of your messages stays unchanged.

Only when you **free up storage** yourself does the app delete the messages you selected on the server, by default permanently right away, over a separate connection and only after a preview. Since version 22, it also does this on its own, but only if you have confirmed [“Delete automatically”](free-up-storage.md#delete-automatically-since-version-22) with a rule for an account. See [Free Up Storage](free-up-storage.md). And only when you [restore](restore.md) does it add messages.

## Where are the messages?

- In the Finder: choose the account and **“Show in Finder”** (⇧⌘R).
- Location: `~/Library/Application Support/Inbox Vault/Konten/<address>/`
- One `.eml` file per message in the standard format. You can open them without Inbox Vault, too.
- Time Machine backs up the folder. Only the subfolder `index/` (search index, can be rebuilt at any time) is excluded.

## Remove an account

See [Remove an account](remove-an-account.md).
