# Free up Gmail storage – without losing a single message

Is your Google storage full or almost full? With Inbox Vault, you first back up all your messages to your Mac and verify them. Then you delete selected messages from Gmail. They are gone from Gmail, but they stay on your Mac – complete, readable and searchable. You can put them back at any time.

## Why this matters

- Every Google Account has **15 GB of free storage**. Gmail, Google Drive and Google Photos share it.
- When the storage is full, Gmail can **no longer send or receive messages**.

Source: [Google – How your Google storage works](https://support.google.com/mail/answer/9312312?hl=en). Inbox Vault only takes care of the part that your messages use. You may have to tidy up Drive and Photos yourself: [Google – Manage your storage in Drive, Gmail & Photos](https://support.google.com/mail/answer/6374270?hl=en).

## The principle: back up first, then delete

1. **Back up:** All messages are saved to your Mac as standard `.eml` files, exactly as Gmail delivers them, byte for byte.
2. **Verify:** Inbox Vault checks every backed-up message with a checksum (SHA-256) and its size. Only verified messages count as backed up.
3. **Choose:** The analysis shows where the storage goes: large messages, attachments, newsletters, old years, individual senders.
4. **Delete from Gmail:** Inbox Vault deletes the selected messages permanently right away (default). The storage is free immediately, and the messages are only in the archive on your Mac.
5. **If you prefer:** You can set the app to only move the messages to Gmail's Trash. Then the storage is only freed when you empty it or after 30 days.

## Step by step

### 1. Set up your Gmail account and back up

Create an [app password](gmail-app-password.md) and set up the account in Inbox Vault: [Set up an account](set-up-an-account.md). The first backup downloads all messages. For large mailboxes, this takes several days: Google allows only a limited amount of data per day over IMAP ([Google – Gmail bandwidth limits](https://support.google.com/a/answer/1071518?hl=en)). Inbox Vault stays within this limit and automatically continues the next time. See [Back up](back-up.md).

![“Backup” page with the status of the backup and verification](../bilder/backup-en-light.png)

**Wait until the backup is complete and all messages are verified.** On the “Backup” page you can see the status; the overview of the analysis shows under “Verified” how many messages have been verified.

**Tip:** Back up your Mac with Time Machine first. Deleted messages are then only in the archive, so the archive itself should be backed up.

### 2. Find the big ones with the analysis

In the sidebar, open **“Analysis”**. The overview shows the number, size and period of your messages. These are especially worthwhile:

- **Large messages** and **attachments:** few messages, a lot of storage.
- **Newsletters:** many messages that you rarely need anymore.
- **Years:** old years that you want to keep on your Mac but no longer need in Gmail.
- **Senders** (can be grouped by domain): for example, old shop or notification messages.

The **“Only messages on the server”** switch hides messages that are only in the archive. See [Analysis](analysis.md).

![Analysis by sender with size and share](../bilder/analysis-en-light.png)

### 3. Delete from Gmail – with a preview

In the analysis, choose a row and click **“Delete from Gmail …”**. Alternatively, choose messages in a list (⌘-click for several) or, under **“Free Up Storage”**, set a rule, for example “Messages older than 3 years” (since version 22 also in days, weeks or months, at least 30 days), and click **“Apply Rule …”**. Before every step, you see a preview with the number, size and destination. The default button is **“Cancel”**; the red button is called **“Delete N from Gmail”**. The rule runs only when you trigger it – or, since version 22, if you turned on “Delete automatically” for the account (off by default, see [Delete automatically](free-up-storage.md#delete-automatically-since-version-22)).

![Preview before deleting from Gmail](../bilder/cleanup-en-light.png)

Flagged messages are left alone by default. Details: [Free up storage](free-up-storage.md).

### 4. Permanently right away (default) or Trash only

What happens after you confirm is set under **Settings** (⌘,) → **“Backup”** → **“Deleted messages:”**:

- **“Delete permanently right away (storage freed immediately)”** (default): The storage is free immediately. Afterwards, the messages are only in the archive on your Mac. You can put them back into Gmail with [“Restore”](restore.md).
- **“Move to Trash (recoverable for 30 days)”:** The messages are in Gmail's Trash and still use storage there. The storage is freed when you empty the Trash in Gmail (in the browser: “Trash” on the left → “Empty Trash now”) or when Gmail deletes the messages permanently on its own after **30 days**. For this, the app shows the **“Open Trash in Browser”** button. Until then, you can still undo your decision in Gmail.

Source: [Google – Delete messages in Gmail](https://support.google.com/mail/answer/7401?hl=en).

### 5. Keep reading, searching and putting back

Deleted messages stay completely available in Inbox Vault:

- **Read and search** (⌘F) as before. They are marked with **“Only in the archive”** (archive symbol) or **“In the server's Trash”** (trash symbol). See [Read](read.md).
- **Put back** into Gmail, single messages or all messages that are only in the archive at once. See [Restore](restore.md).
- **Export** as mbox, `.eml` files or only the attachments. See [Export](export.md).

## Why no message gets lost

- **Only what is backed up and verified** is deleted.
- **Right before,** Inbox Vault checks every message file once more and compares the message with the server: size, date received, beginning of the message and Gmail identifier. **Anything that doesn't match stays untouched.**
- A message is **deleted permanently** only if Gmail confirms it unambiguously. How that works is described under [How permanent deletion works](free-up-storage.md#how-permanent-deletion-works). If something doesn't match, the app does not delete it permanently and says how many there are.
- If Gmail reports an error along the way, the app waits, looks and continues (since version 23). What can be left then is described under [If the server reports an error](free-up-storage.md#if-the-server-reports-an-error-since-version-23). For messages for which Gmail did not report the identifier in the Trash, since version 26 the app proves each one individually at the end of the same run and deletes them right away; what cannot be proven stays in the Trash. Since version 25, such messages can also be deleted afterwards, on button press after a preview, see [Messages without a reported identifier](free-up-storage.md#messages-without-a-reported-identifier-since-version-25-gmail-only).
- Inbox Vault deletes **only exactly the messages you chose**, never others, not in the Trash either. This was tested live against a Gmail test account.
- The `.eml` files on your Mac are **never modified.** They are standard files that any mail app can open, even without Inbox Vault.
- Every run is recorded in the **Deletion Log** (“Free Up Storage” page).
- The archive is in your user folder. **Time Machine** backs it up; this is especially important now because deleted messages are only there. If you like, the archive is [encrypted](encryption.md).

**Tip:** Since version 16, Inbox Vault backs up new messages on its own while the app is running (daily by default; since version 22, you set this for each account on the “Backup” page, see [Back up](back-up.md)). In version 15 and earlier, you have to click “Back Up Now” for that. Afterwards, you can free up storage again later.

See also: [FAQ](faq.md), [Privacy](privacy.md).
