# Where does the storage go? – Analysis

Since version 6, Inbox Vault shows where the storage in your mailbox goes: by sender, mailbox, year, newsletter, large messages and large attachments. Since version 7, you can free up storage from the analysis: [Free up storage](free-up-storage.md).

Everything happens locally on your Mac. The analysis itself changes nothing, neither the backed-up messages nor your mailbox, and needs no internet connection. Only the “Delete from Gmail …” button (see below) connects to the server, and even that only after a preview and your confirmation.

## Open the analysis

In the sidebar, each account has the **“Analysis”** item, directly below “Backup”.

**The size is the size of the backed-up messages** on your Mac.

## Overview

At the top, there is an overview of the account:

- **Messages**: number of backed-up messages,
- **Size**: total size,
- **Period**: from the oldest to the newest message,
- **Verified**: “X of Y”, that is, how many messages have already been verified by checksum (see [Verify backed-up messages](verify.md)),
- **Archive only** (up to version 12 “Cleaned up”): number and size of the messages that you have already deleted from the server and that are only in the archive (see [Free up storage](free-up-storage.md)).

The **“Only messages on the server”** switch is on by default. Then the analysis counts only what is still at the provider. If you turn it off, messages that are only in the archive are counted as well.

## Sections

You switch between these sections:

- **“Senders”**: who uses the most of your storage. With **“Group by domain”**, senders from the same domain become one row (for example, everything from `example.com`).
- **“Mailboxes”**: the labels (Gmail) or folders (iCloud). A message counts in every mailbox it is in. The total can therefore be larger than the overall size.
- **“Years”**: storage per year, with a bar chart.
- **“Newsletters”**: detected by the `List-Id` or `List-Unsubscribe` headers. A symbol shows that the sender offers unsubscribing. Inbox Vault does not unsubscribe you itself.
- **“Large Messages”**: the largest individual messages.
- **“Attachments”**: the largest attachments, including images embedded in the text.

## Tables

For each row, the tables show the number of messages, the size, the share of total storage and the newest date. Clicking a column heading sorts the table.

At most the **1,000 largest entries** are shown. If there are more, a note at the bottom says so.

## Show messages

Choose a row and open the matching messages with **“Show Messages”**: with the button at the bottom, double-click, Return or the context menu. The messages appear as a list of individual messages (not organized by conversation). Reading and searching work as in [Read and search messages](read.md).

You get back with **“Back to Analysis”** in the toolbar or with **⌘[**.

For **“Large Messages”** and **“Attachments”**, a double-click opens the message in a window of its own. With **“All Messages of &lt;size&gt; or Larger”**, you see all messages of that size or larger.

## Delete from Gmail

With **“Delete from Gmail …”** (for iCloud “Delete from iCloud …”, otherwise “Delete from the Mailbox …”), you free the storage of the chosen row (sender, domain, mailbox, year, newsletter …). For large messages, the button is called **“Delete All … or Larger from Gmail …”**. A preview opens first; nothing happens yet. Everything else is under [Free up storage](free-up-storage.md).

## See also

- [Free up storage](free-up-storage.md)
- [Read and search messages](read.md)
- [Verify backed-up messages](verify.md)
- [Back up](back-up.md)
