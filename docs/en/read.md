# Read and search messages

Since version 5, you can read the backed-up messages directly in Inbox Vault, even without an internet connection. While you read, the app changes neither your mailbox nor the backed-up message files.

## Sidebar

Each account has a section with the account address as its heading. Since version 12, the functions come first below it:

- **“Backup”**: the [backup view](back-up.md),
- **“Analysis”**: shows where the storage goes ([guide](analysis.md)),
- **“Free Up Storage”** (called “Clean Up” up to version 12): delete messages from the mailbox so that storage is freed at the provider ([guide](free-up-storage.md)),
- **“Restore”**: put messages back into the mailbox or export them ([guide](restore.md)).

Below that comes the subheading **“Mailboxes”** (with Gmail **“Labels”**) with:

- **“All Mail”**: all backed-up messages of the account,
- **“Deleted elsewhere”** (since version 17, only if there are such messages): messages that are no longer on the server and were not deleted by Inbox Vault,
- the **folders** or, with Gmail, the **labels**. The system labels of Gmail are called “Inbox”, “Starred”, “Important”, “Sent” and “Drafts”.

(In versions 12 to 22, there was also the item “Invoices” here. Since version 23, it is a [filter](#filter-since-version-19). Up to version 11, “Backup” and “All Mail” were at the top, and the functions “Analysis”, “Clean Up” (now “Free Up Storage”) and “Restore” were below the mailboxes.)

The number of unread messages appears as a badge next to it.

**Collapse (since version 18):** A click on “Labels” or “Mailboxes” collapses or expands the list, separately for each account. “All Mail” and “Deleted elsewhere” always stay visible. You can also use the menu **Account** → **“Collapse Labels”** or **“Collapse Mailboxes”** (⌥⌘L). The app remembers the state.

## Mailbox and message list

The list is on the left, the chosen message on the right. The newest messages are at the top. Each row shows sender, subject and date, as well as:

- a **blue dot**: unread,
- a **flag**: flagged,
- a **paperclip**: the message has attachments,
- an **archive symbol** (since version 14): **“Only in the archive”**, the message was permanently deleted from the server. Here it stays readable and searchable.
- a **trash symbol**: **“In the server's Trash”**, the message is still in the provider’s Trash (versions 7 to 12 marked all deleted messages with it).
- an **envelope symbol with a shield** (since version 17): **“Deleted elsewhere”**, the message is no longer on the server, and Inbox Vault did not delete it.

**“Read” and “Flagged” show the state of the last backup.** While you read, Inbox Vault changes nothing in the mailbox. So when you open a message in Inbox Vault, it is not marked as read in the mailbox.

### During a backup (since version 18)

New messages keep appearing. As long as you have chosen a message or scrolled the list, it stays still. Then **“More messages backed up”** appears at the bottom, and **“Refresh”** brings the new messages into the list. Until then, commands for the whole list (export, restore all) are disabled so that they do not affect messages you cannot see yet (since version 19). After the backup ends, the list refreshes by itself.

### Choose several messages (since version 12)

With **⌘-click** you add single messages, with **⇧-click** a whole range. [Free Up Storage](free-up-storage.md), [Restore](restore.md) and [Export](export.md) then apply to all chosen messages. Chosen conversations always count with all their messages.

### Bar above the list (since version 23)

There is a bar directly above the list. On the left, it names the current order, for example “Newest First”; on the right are “Filter” and “Organize by Conversation”. Up to version 22, these three were in the toolbar. Now only deleting, “Actions” and the search are there.

### Sort (since version 19)

A click on the order in the bar opens the menu for sorting. It orders the list by **Date**, **Sender**, **Subject** or **Size**, in either direction. The default is date, newest first. For subjects, replies (“Re:”, “AW:”) are placed with the original subject, and numbers are sorted by value. The order applies to all mailboxes and is kept. When sorting by size, the list shows single messages.

### Filter (since version 19)

The **“Filter”** menu (circle with three lines) shows only certain messages:

- **“Unread”**, **“Flagged”**, **“With Attachments”**,
- **“Invoices and receipts”** (since version 23, see [Invoices](invoices.md)),
- **“Location”**: on the server, in the server’s Trash, only in the archive, or deleted elsewhere,
- **“Period”**: last 7 days, last 30 days, last 12 months, or older than 1 year,
- **“Size”**: 1, 5, 10 or 25 MB or larger.

Several conditions must all apply. While a filter is on, the symbol is filled, and a line below it shows the conditions and the number of visible messages. **“Reset”** removes it. It applies only to the mailbox you are viewing, also together with search. The list then shows single messages, and deleting, restoring and exporting apply only to the visible ones.

### Organize by conversation

By default, messages are organized by conversation. Next to the sender, the number of messages in the conversation is shown. If you choose a conversation, its messages are at the top, and the newest one is selected. With the **“Organize by Conversation”** button in the bar above the list, you turn the organization on and off.

## Message view

The message shows subject, **From**, **To**, **Cc**, date, **“Filed in”** (the labels or the folder), the attachments and the content. If the message was deleted from the server, the header says, for example, **“Only in the archive – deleted from Gmail on Nov 28, 2026”**; if it is still in the Trash, it says **“Moved to the Trash “…” on … – still on the server”**. Two buttons are available:

- **“Show Original”**: shows the source text of the message.
- **“Show Message File in Finder”**: shows the .eml file in the Finder.

Since version 12, the message header also has a printer symbol and, next to it, **“Save as PDF …”**.

### Print and save as PDF

With **⌘P**, the menu **File** → **“Print …”** or the printer symbol, you print the message. With **“Save as PDF …”**, you save it as a PDF file. It is printed with the header (subject, From, To, Cc, date), always light, and **without content from the web**.

## “Actions” menu (since version 9)

Every message list has the **“Actions”** menu. There you can restore or export the selection or the whole list and save a single message as .eml. You can also drag a message from the list into the Finder. Details: [Restore](restore.md) and [Export](export.md).

## Security: shielded display

HTML messages are displayed shielded:

- **No JavaScript** is run.
- **Nothing is loaded from the internet**: external images, fonts and tracking pixels always stay out. This way, senders do not find out that and when you read a message.
- **Nothing is saved**.
- Images that are embedded in the message itself appear normally.
- **Links** open in your default browser only after a click.

## Appearance and design

HTML messages appear as the original (light) by default. If you want dark messages in the dark designs (Dark, Dark Pro), open **Settings** (⌘,) → tab **“General”** and turn on **“Adapt Messages to Appearance”**. Then HTML messages are darkened; images stay unchanged. Plain-text messages always follow the design.

## Search

You reach the search field at the top with **⌘F** (menu **“Edit” → “Search”**). The search covers subject, participants (sender and recipients), text and the names of the attachments.

- You can choose between **“This Mailbox”** and **“All Mail”**.
- Word beginnings are enough: “inv” finds “invoice”.
- Uppercase/lowercase and accents do not matter.
- At most the **newest 2,000 results** are shown. If there are more, narrow down the search.

## Attachments

A click on an attachment shows a preview (Quick Look). This works for PDF, images, text, audio and video. Other file types, e.g. HTML files or apps, can only be saved with **“Save As …”** (context menu or click).

Attachments are never opened or run directly. Preview files are only temporarily in your Mac’s temporary folder and are removed when you quit the app.

## Search index

The search uses the search index in the archive (folder `index/`). When version 5 starts for the first time, the app rebuilds it automatically because the index format changed. This can take a while for large archives. Your messages stay unchanged while this happens, and the archive format stays 3. So you do not need to update the archive. Version 4 can still open the archive but reports that the search index comes from a newer version.

## See also

- [Back up](back-up.md)
- [Verify backed-up messages](verify.md)
- [Analysis: Where does the storage go?](analysis.md)
- [Find and save invoices](invoices.md)
- [Restore](restore.md)
- [Export](export.md)
- [Privacy](privacy.md)
