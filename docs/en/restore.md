# Restore and export

Since version 9, Inbox Vault can **put back** backed-up messages into the mailbox at your provider and **export** them as files. The archive on your Mac stays unchanged.

> **Security notice for versions 9 to 14:** In those versions, when restoring into folders with a long name, lines from a message could reach the mail server as commands; “only add” was then not guaranteed. Restore messages only with **version 15 or later**. Details: [Changes (German)](https://github.com/semmara/inbox-vault/blob/main/CHANGELOG.md).

## Restore

Restoring **only adds**: Nothing on the server is deleted, moved or changed. Right before, every message is verified (SHA-256 checksum and size) and put back **byte for byte** as it was backed up, with its original date received and the flags read, flagged (star or flag) and answered.

### Choose messages

You have three ways:

- **Messages that are only in the archive:** In the sidebar, each account has the **“Restore”** item. There you find the **“Restore”** section with **“All messages that are only in the archive”** (up to version 12 “All cleaned-up messages”), which means all messages that Inbox Vault deleted from the server or moved to the Trash (see [Free up storage](free-up-storage.md)) and, since version 17, also those deleted elsewhere. Click **“Restore …”**.
- **Messages deleted elsewhere (since version 17):** In the sidebar, choose **“Deleted elsewhere”** and then, in the **“Actions”** menu, **“Restore All in This List …”**. See [Back up](back-up.md).
- **Single messages, conversations or whole mailboxes:** In a message list, choose the **“Actions”** menu and then **“Restore Selection …”** or **“Restore All in This List …”**. Since version 12, you can choose several messages in the list with ⌘-click or ⇧-click. Restoring then applies to all chosen messages; chosen conversations always count with all their messages.

### Preview

Before anything happens, Inbox Vault shows a preview:

- number and size of the messages,
- the destination,
- what is **excluded**, each with the reason.

With the **“Only messages that are only in the archive”** switch, you limit the selection to messages that are no longer on the server.

With **“Restore N”** (Return), you start; with **“Cancel”** (Esc), you close the preview without anything happening. You can also cancel during the run; since version 27, only the current message is still finished.

### Where do the messages go?

- **Gmail:** to “All Mail”, with the saved labels.
- **iCloud:** to the original folder.
- If the original folder or a label is missing, or the folder name is too long (over 70 characters; umlauts count several times), the message goes to the folder or label **“Inbox Vault Wiederhergestellt”** (German for “Inbox Vault Restored”). Inbox Vault creates it if needed.

### Restore to another account (since version 12)

You can also put messages into another account, for example a Gmail archive into iCloud. For this, the preview has **“Destination:”**. The choices are **“This account (…)”** and every other account that is set up in the app and open.

With another destination, the following applies:

- The messages only end up under **“Inbox Vault Wiederhergestellt/&lt;source address&gt;/&lt;folder&gt;”**, with one subfolder per folder. For Gmail sources, the subfolder is named after the first label of your own. Other labels do not go along to the destination. Without a label of your own, it is called “Posteingang” (Inbox), “Gesendet” (Sent), “Entwürfe” (Drafts) or “Alle Nachrichten” (All Mail).
- Since version 15, names that are too long are shortened: the beginning and a short checksum, for example “Alle N-4d569c”.
- Since version 15: Existing mailboxes of the destination account stay untouched. Things are only added. For versions 12 and 14, see the security notice above.
- Duplicates are skipped (Message-ID). The log lists messages without a Message-ID.
- Sign-in uses the credentials of the destination account.
- The log is in the source's archive, as “To another account: …”.
- The app rejects destination servers that do not offer subfolders.

This is also how you move from one provider to another: Set up the account at the new provider, then restore from the old archive to it.

### No duplicates

If the same message (same Message-ID and size) is already in the destination folder, it is skipped. Messages without a Message-ID cannot be checked this way. They are only put back if Inbox Vault deleted them from the server or (since version 17) if it is certain that they were deleted elsewhere, and only once.

### Messages that are still in the Trash

Messages in the provider's Trash are **not moved back**, but added again as a copy. With Gmail, in our tests the old version disappeared from the Trash as soon as the same message had been put back (observed with a Gmail test account). With other providers, it can stay there until the Trash is emptied. Emptying then deletes only this old version.

### What is excluded

Inbox Vault skips these messages and names the reason:

- not verified,
- file no longer intact,
- already on the server,
- without Message-ID (can't be checked),
- can't check whether already on the server,
- already restored earlier.

### After restoring

- A [backup](back-up.md) then starts automatically so that the archive knows the new state.
- If the mailbox at the provider is full, the run stops and says so.
- If the server rejects a single message, for example because it is too large, it is reported as failed and the run continues (since version 16 also if the server already rejects it before the transfer).
- **Log:** Every run is recorded in the archive and listed on the **“Restore”** page. With **“Show in Finder”**, you open the folder.
- If a run is interrupted, what was restored up to then is in the log. Just start again: What is already there is skipped.

### Safety

Backing up still connects read-only. When restoring, the app uses a connection of its own, which can only add messages and give labels to added messages.

## Export

Since version 12, there are more kinds of export (.eml files, attachments only, search results). Everything about this is under [Export](export.md). Here are the most important points:

### As mbox

Apple Mail and Thunderbird, for example, can read the **mbox** format (“mboxrd” variant).

- **Selection or whole list:** **“Actions”** menu → **“Export Selection as mbox …”** or **“Export List as mbox …”**.
- **Whole account:** **“Restore”** page → **“Export”** section → **“Whole account as mbox”** → **“Export …”**. This creates a new folder with one mbox file per mailbox (folder or label).

### Single message as .eml

Choose the message, then **“Actions”** menu → **“Export Selection”** section → **“As .eml Files …”**. Or drag the message from the list into the Finder.

### Notes on exporting

- Every message is verified before the export. Damaged ones are left out and counted.
- The archive stays unchanged. The app refuses to save into the archive folder.
- Exported files are readable only by your own user.

### Import into Apple Mail

1. Open **Mail**.
2. Choose **“File”** → **“Import Mailboxes…”**.
3. Choose **“Files in mbox format”** and click **“Continue”**.
4. Choose the exported mbox files.
5. The messages appear in a new mailbox **“Import”**. Move them from there into your mailboxes.

Source: [Apple, Mail User Guide: Import or export mailboxes in Mail on Mac](https://support.apple.com/guide/mail/mlhlp1030/mac)

## See also

- [Export](export.md)
- [Free up storage](free-up-storage.md)
- [Read and search messages](read.md)
- [Back up](back-up.md)
- [Privacy](privacy.md)
