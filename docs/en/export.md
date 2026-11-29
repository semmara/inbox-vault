# Export

Inbox Vault can hand out backed-up messages as files, for example for Apple Mail, Thunderbird, taxes or a filing system of your own. The archive stays unchanged. No connection to the mail server is needed.

## The “…” menu in the message list

In the toolbar of every message list, there is the **“Actions”** menu (the “…” symbol). Since version 12, it has these sections for exporting:

- **“Export Selection”**: only the chosen messages. You choose several with ⌘-click or ⇧-click. Chosen conversations always count with all their messages.
- **“Export Entire List”**: all messages in the list.
- For a search, **“Export Search Results”** instead. If the search is capped at the **newest 2,000 results**, this is not possible. Narrow the search further.

In each section, there are three forms:

- **“As mbox …”**: one file in the mbox format (“mboxrd” variant), readable by Apple Mail and Thunderbird, for example.
- **“As .eml Files …”**: a new folder with one verified, byte-for-byte .eml copy per message. The file name is “YYYY-MM-DD Subject.eml”. Nothing is overwritten.
- **“Attachments Only …”**: a new folder with the attachments, with the date at the start of the name. Images embedded in the text are not included. As in Apple Mail, the attachments get the macOS quarantine flag; macOS therefore asks before opening apps.

## Whole account as mbox

**“Restore”** page → **“Export”** section → **“Whole account as mbox”** → **“Export …”**. This creates a new folder with one mbox file per mailbox (folder or label).

## Single message

You can drag a message from the list into the Finder or choose it and click **“As .eml Files …”** under “Export Selection” in the “Actions” menu.

## Print and PDF

You print a single message with ⌘P and save it as a PDF. See [Read](read.md#print-and-save-as-pdf).

## Invoices

You collect documents for invoices with [Invoices](invoices.md).

## Notes

- Every message is verified before the export. Damaged ones are left out and counted.
- The app refuses to save into the archive folder.
- Exported files are readable only by your own user. What you do with them afterwards is up to you.

## Import into Apple Mail

1. Open **Mail**.
2. Choose **“File”** → **“Import Mailboxes…”**.
3. Choose **“Files in mbox format”** and click **“Continue”**.
4. Choose the exported mbox files.
5. The messages appear in a new mailbox **“Import”**. Move them from there into your mailboxes.

Source: [Apple, Mail User Guide: Import or export mailboxes in Mail on Mac](https://support.apple.com/guide/mail/mlhlp1030/mac)

## See also

- [Restore](restore.md)
- [Read and search messages](read.md)
- [Privacy](privacy.md)
