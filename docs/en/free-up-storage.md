# Free up storage (delete messages from Gmail)

Since version 14, the feature is called **“Free Up Storage”** (up to version 12 “Clean Up”). With it, Inbox Vault deletes selected messages on the server so that storage is freed at your provider. Before that, the messages must be [backed up](back-up.md) and [verified](verify.md). The archive on your Mac stays complete.

Mainly want to free up Gmail storage? The guide [Free up Gmail storage](free-up-gmail-storage.md) takes you from backing up to the finished result.

**Important:** By default (since version 14), the messages on the server are **deleted permanently right away**. Afterwards, they are only in the archive on your Mac and can only be put back into the mailbox with [“Restore”](restore.md). So also back up your Mac with **Time Machine**. If you prefer to use the Trash, change the setting (see “Deleted messages”).

## Before the first deletion: update the archive

When you first start a new version, the app asks whether to update the archive if the archive format has changed. Before that, it makes a copy of the management data. Your messages stay unchanged. With version 14, archive format 8 applies: The search index is rebuilt once (this can take a while for large archives), and version 12 and earlier can no longer open these archives afterwards. With version 17, archive format 9 applies; version 16 and earlier can no longer open these archives afterwards. The old app tells you this and explains why. A Time Machine backup beforehand makes sense.

## The “Deleted messages” setting

**Settings** (⌘,) → **“Backup”** tab → **“Deleted messages:”**

- **“Delete permanently right away (storage freed immediately)”** – default since version 14. Inbox Vault moves the messages to the provider's Trash and deletes exactly those messages there permanently right away. This only happens if they are backed up and verified right before. Other messages in the Trash are never touched. Afterwards, the messages are only in the archive.
- **“Move to Trash (recoverable for 30 days)”** – this is how it worked up to version 12. The storage is only freed when you empty the Trash or after 30 days. After the deletion, the app shows a note and the **“Open Trash in Browser”** button.

The preview shows which mode applies: **“Destination: Permanently – afterwards only in the archive”** or **“Destination: Gmail Trash (recoverable for 30 days)”**.

## Choose messages

You have three ways:

- **In the analysis:** Choose a row (sender, domain, mailbox, year, newsletter, large messages …) and click **“Delete from Gmail …”**. For large messages, the button is called **“Delete All … or Larger from Gmail …”**. See [Analysis](analysis.md).
- **In a message list:** Choose one or more messages or conversations (several with ⌘-click or ⇧-click; chosen conversations always count with all their messages) and click the delete button in the toolbar or press **⌘⌫**. For a list that you opened from the analysis, there is also **“Delete All from Gmail …”**.
- **With a rule:** In the sidebar, each account has the **“Free Up Storage”** item. There, set “Messages older than N years” and choose whether the rule applies to **“All Mail”** or to one mailbox. Then click **“Apply Rule …”**. The preview opens. The rule is saved but **never runs automatically**; it only runs when you trigger it.

For iCloud, the buttons are called “Delete from iCloud …”; for [custom IMAP servers](custom-imap-server.md), “Delete from the Mailbox …”.

![“Free Up Storage” page with the rule “Messages older than N years” and the Deletion Log](../bilder/cleanup-page-en-light.png)

## Preview

Before anything happens, Inbox Vault shows a preview with the title **“Delete from Gmail”**:

- number and size of the messages,
- the mailboxes affected,
- the destination (permanently or Trash, see above),
- what is **excluded**, for example messages that are not yet verified, messages that are only in the archive, or flagged messages.

Flagged messages are excluded by default. With the **“Include flagged messages”** switch, you include them.

**“Cancel”** is the default button (Return). The red button **“Delete N from Gmail”** carries out the deletion.

![Preview “Delete from Gmail”: destination “Permanently – afterwards only in the archive”, red button, “Cancel” as default](../bilder/cleanup-en-light.png)

## Safety

- Only messages that are **backed up and verified** qualify.
- Right before, Inbox Vault checks every message file once more (SHA-256 checksum and size).
- It also compares the message with the server: size, date received and beginning of the message, and for Gmail also the Gmail identifier.
- **Anything that doesn't match stays untouched.** The result then says why.
- Messages **always go to the provider's Trash first.** By default, Inbox Vault then permanently deletes exactly those messages there, but only if the server reports the identifier of the moved message and the check in the Trash matches. Otherwise the message stays in the Trash; the result says how many.
- Inbox Vault never touches other messages in the Trash. This was tested live against a Gmail test account: Only the app's own messages disappeared from the Trash; messages that had been there before stayed.
- In Gmail, a message thereby leaves all its labels.
- If an [alarm for unusual loss](back-up.md) is open (since version 17), deleting is blocked until you have answered.
- Right before deleting, the app saves the current labels and flags (since version 17). If that fails, the message stays on the server.
- For backing up, Inbox Vault still connects read-only. Only for deleting does the app open a connection of its own, which can only move the selected messages and delete exactly those messages in the Trash.

## Stop during deletion

With **“Cancel”**, the batch that is currently running is still finished. The rest stays untouched on the server.

## Result

After the deletion, Inbox Vault shows:

- number and size of the messages deleted or moved to the Trash,
- skipped messages with the reason,
- if the connection was interrupted: how many messages are unclear (at most they are still in the Trash; in the archive they are in any case),
- in Trash mode, a note and the **“Open Trash in Browser”** button,
- expandable **“Technical Details”**.

## When is storage freed?

- **Permanently right away (default):** immediately.
- **Trash mode:** The messages stay in the Trash and still use storage there. Empty the Trash yourself in webmail or in the mail app. Gmail and iCloud automatically delete messages in the Trash after 30 days (a mail app can also empty it sooner, depending on its settings). The messages are kept on your Mac.

## View messages that are only in the archive

- The archive stays complete. Deleted messages can still be read and searched.
- In the message list and in the message view, there is a marker: **“Only in the archive”** (archive symbol) for messages deleted permanently from the server, **“In the server's Trash”** (trash symbol) for messages that are still in the Trash. See [Read](read.md).
- In the [analysis](analysis.md), the **“Only messages on the server”** switch (on by default) shows only what is still at the provider.

## Undo

- **Messages that are only in the archive:** Inbox Vault puts them back itself: sidebar → **“Restore”** → **“All messages that are only in the archive”**. See [Restore and export](restore.md).
- **Messages that are still in the Trash:** Get them back in webmail (or in the mail app) as long as they are still there. After the next [backup](back-up.md), Inbox Vault treats them as on the server again.

## Deletion Log

Every run is recorded in the archive, in the file `log/cleanup.jsonl` in the account folder. On the **“Free Up Storage”** page, you see the runs as an expandable list. Since version 19, each run shows how many messages were **permanently deleted** (only in the archive), **moved to the Trash**, or have an **unknown outcome** (connection interrupted). Up to version 18, it only said “deleted” and always named the Trash, even after permanent deletion. With **“Show in Finder”**, you open the folder.

## Custom IMAP servers

For accounts on a [custom IMAP server](custom-imap-server.md), deleting works as with iCloud, but only if the app recognizes exactly one Trash.

## See also

- [Restore and export](restore.md)
- [Analysis](analysis.md)
- [Verify backed-up messages](verify.md)
- [Back up](back-up.md)
- [Privacy](privacy.md)
