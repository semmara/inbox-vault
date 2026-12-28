# Frequently asked questions

## My Gmail storage is full. How does Inbox Vault help?
It first backs up and verifies all your messages on your Mac. Afterwards you delete large, old or unimportant messages from Gmail selectively (“Delete from Gmail …”); by default the storage is free right away. The messages stay readable on your Mac and can be put back at any time. Step by step: [Free up Gmail storage](free-up-gmail-storage.md).

## Can a message get lost?
Inbox Vault only deletes messages that are backed up and verified, and compares each one against the file and the server once more right before. Anything that doesn't match stays on the server. By default, exactly the messages you chose are permanently deleted on the server; afterwards they are only in the archive on your Mac. If you want them moved to the Trash only (recoverable for 30 days), set this under Settings → “Backup” → “Deleted messages”. The backed-up `.eml` files are never modified. Also back up your Mac with Time Machine, because deleted messages are then only in the archive. Details: [Free up storage](free-up-storage.md).

## Deleting ended with an error. What now?
Nothing is lost: The messages are in the archive. Since version 23, the app continues by itself after a server error. What an earlier run with “Delete permanently right away” left in the Trash is on the “Free Up Storage” page under “Left in the Trash”; there you can delete it permanently after a preview. Up to version 24, this only applied to messages whose identifier the server reported. Since version 25, the app also offers messages without a reported identifier for Gmail after proving each one individually; since version 26, it usually deletes them right at the end of the same run. What cannot be proven, Gmail deletes along with its Trash after 30 days. See [Left in the Trash](free-up-storage.md#left-in-the-trash-since-version-23).

## Why are there still messages in the Trash after deleting?
Gmail sometimes answers the move to the Trash with “System Error” but carries it out anyway. The app then does not know the identifier of the messages in the Trash and does not delete them permanently right away. Since version 26, with Gmail the app proves these messages individually at the end of the same run and usually deletes them right away (at least 60 seconds after the last error; also with the automatic deletion rule). If something is left, the deletion log shows an orange trash symbol and macOS notifies you. You find it under “Free Up Storage” → “Left in the Trash” and, since version 25, delete it there with “Delete Permanently …”, only after a preview. What the app cannot prove beyond doubt stays; Gmail deletes it after 30 days. The messages are in the archive in any case. See [Messages without a reported identifier](free-up-storage.md#messages-without-a-reported-identifier-since-version-25-gmail-only).

## How do I report an error during backup or deletion?
Since version 24 with the diagnostic log: Help → **“Diagnostic Log …”** (or the link of the same name next to the error message). Choose the run and look at the text; you can change and shorten it. **“Continue on GitHub …”** saves it as a file and opens a filled-in form in the browser. Drag the file into the “Log” field there and submit it. The log is anonymous, the issue is public. See [Privacy](privacy.md).

## Are messages deleted automatically when they are older than X?
Only if you turn it on (since version 22). Otherwise, the rule “Messages older than …” (sidebar → “Free Up Storage”) runs only when you click “Apply Rule …” and confirm the preview. With “Delete automatically” (off by default, only after a preview and confirmation, only for automatically backed-up accounts), the app applies the rule by itself for each account without asking again, but each time only after a complete, verified backup with a comparison. See [Delete automatically](free-up-storage.md#delete-automatically-since-version-22).

## How do I find messages deleted from Gmail in the archive?
In Inbox Vault they stay readable and searchable. In the list and in the message view, **“Only in the archive”** (archive symbol) appears on messages that have been permanently deleted from the server, and **“In the server's Trash”** (Trash symbol) on messages that are still in the Trash. In the analysis, the switch “Only messages on the server” shows what is still in Gmail. See [Read messages](read.md).

## Which providers are supported?
Gmail and iCloud, each via IMAP with an app password. Since version 12, also other providers with IMAP, e.g. GMX, WEB.DE, Telekom, mailbox.org and STRATO. See [Set up an account](set-up-an-account.md).

## Can I back up GMX, WEB.DE or other providers?
Yes, since version 12 via “Other Provider (IMAP)”. For GMX and WEB.DE, you turn on IMAP in the settings beforehand; for Telekom you need a separate “password for email programs”. See [Custom IMAP server](custom-imap-server.md).

## How do I find my invoices?
Since version 23 with the filter “Invoices and receipts” above the message list (in versions 12 to 22 via the “Invoices” item in the sidebar). The app searches locally for keywords such as “Rechnung” or “Invoice” in subjects and attachment names. This is a heuristic; check the result yourself. See [Invoices](invoices.md).

## Can I move from Gmail to iCloud?
Yes, preferably with version 15 or later (in versions 12 and 14 this feature had a security flaw): Set up the iCloud account in the app and, when restoring from the Gmail archive, choose the iCloud account under “Destination:”. The messages go into subfolders of “Inbox Vault Wiederhergestellt” (German for “Inbox Vault Restored”); existing mailboxes stay untouched. See [Restore](restore.md).

## Can I hand out messages as files or print them?
Yes: as mbox, as .eml files or just the attachments ([Export](export.md)). You print single messages with ⌘P or save them as PDF ([Read messages](read.md)).

## Why do I need an app password?
Inbox Vault doesn't sign in through Google or Apple, but with a password that is valid only for this app. You can revoke it at any time. Guides: [Gmail](gmail-app-password.md), [iCloud](icloud-app-password.md).

## Where are my messages stored?
On your Mac under `~/Library/Application Support/Inbox Vault/Konten/<address>/` (in the Finder: **“Show in Finder”**). Time Machine backs up the folder. Only the search index is excluded; it is rebuilt when needed. See [Back up](back-up.md).

## Can I read the messages without Inbox Vault?
Yes. Every message is a normal .eml file. You can also export as mbox (e.g. for Apple Mail or Thunderbird): [Restore and export](restore.md). You open an encrypted archive by double-clicking it: [Encryption](encryption.md).

## Does Inbox Vault delete messages?
Only when you free up storage yourself (“Delete from Gmail …”) or, since version 22, have turned on “Delete automatically” for an account, and only backed-up and verified messages. By hand, you see a preview every time; with “Delete automatically”, only when you turn it on. By default they are deleted on the server **permanently right away** and are only in the archive; if you prefer, the app moves them to the Trash only. It never deletes other messages, not in the Trash either. See [Free up storage](free-up-storage.md).

## Can I get deleted messages back?
Yes, as long as the message is in the archive: With “Restore”, the app puts it back into the mailbox. See [Restore](restore.md).

## Why do I have to choose “Open Anyway”?
The app is not notarized by Apple. See [Open the app](open-the-app.md).

## Why does macOS ask for the keychain after an update?
The app is not signed with an Apple developer certificate. macOS therefore asks once per account after every update. Choose **“Always Allow”**.

## How do I get updates?
When a new version is available, a download symbol appears at the bottom of the sidebar. Since version 29, the [menu bar icon](back-up.md#menu-bar-icon-since-version-16) also shows a dot, if you have turned it on. You can also choose **“Check for Updates …”** in the “Inbox Vault” menu. Download the new version under [Releases](https://github.com/semmara/inbox-vault/releases) and replace the app in the Applications folder. Nothing is installed automatically.

## What happens to my archive when I update?
If the archive format changes, the app asks on first launch. Before that, it makes a copy of the management data; the messages stay unchanged. Older versions reject a newer archive with an explanation. A Time Machine backup beforehand is a good idea. See [Changes](https://github.com/semmara/inbox-vault/blob/main/CHANGELOG.md) (German).

## What happens if I delete or move messages in Gmail myself?
They always stay in the archive. Since version 17, the app notices this: Deleted messages appear under “Deleted elsewhere”, and changed labels are brought up to date. If an unusually large number disappear, there is an alarm. Up to version 16, messages you deleted yourself still counted as “on the server”. See [Back up](back-up.md).

## Does the app back up new messages by itself?
Since version 16, yes, as long as it is running: daily by default. Since version 22, you set this for each account on the “Backup” page (in versions 16 to 21, one shared setting under Settings → “Backup”). If you like, it also runs without a window, with an icon in the menu bar. Up to version 15, it only backs up when you click “Back Up Now”. See [Back up](back-up.md).

## Does the app show notifications?
Since version 22, yes, for important events: sign-in rejected, backup out of date or not possible, many messages gone from the server, problems in the archive, automatic deletion paused. They are created only on your Mac and name only the provider, no addresses and no messages. macOS asks for permission once; you can turn them off under Settings → “General”. See [Notifications](back-up.md#notifications-since-version-22).

## Does the app back up over a hotspot or cellular?
No, there the backup waits until a regular connection is available. With “Back Up Anyway” you can start it regardless. See [Back up](back-up.md).

## Can I turn on encryption later?
No. You can only choose it when you set up a new account. As an alternative, FileVault encrypts the whole Mac. See [Encryption](encryption.md).

## I forgot the archive password.
It can't be recovered. Without the password, the backed-up messages can't be read. Messages that are still with your provider can be backed up again: [Remove](remove-an-account.md) the locked account and set it up again. **Messages that are only in the archive are then lost** – so be sure to write the password down somewhere safe.

## Does the app send data?
No. There is no telemetry. The app only connects to your provider's mail server and checks GitHub for new versions (can be turned off). See [Privacy](privacy.md).

## How can I suggest an idea or report a bug?
Since version 20, in the app through **Help → “Feedback…”**, otherwise directly on [GitHub](https://github.com/semmara/inbox-vault/issues/new/choose). Both require a free GitHub account and are public: Please don’t include email addresses, message contents, passwords or screenshots showing them. What the app does is described under [Privacy](privacy.md).
