# Find and save invoices

With the filter **“Invoices and receipts”**, you collect invoices and receipts from the archive, for example for taxes.

1. Choose a mailbox in the sidebar, for example **“All Mail”**.
2. In the bar above the list, click **“Filter”** (circle with three lines).
3. Choose **“Invoices and receipts”**.

The filter can be combined with other filters, for example with “Period”. With **“Reset”**, you see all messages again.

This is how it works since version 23. In versions 12 to 22, each account had the item “Invoices” in the sidebar for this.

![Message list with the filter “Invoices and receipts” and “Save Documents …”](../bilder/invoices-en-light.png)

## How does the search work?

Inbox Vault searches **only locally in your archive** for messages whose **subject** or the **file name of an attachment** contains one of these keywords:

Rechnung, Invoice, Quittung, Receipt, Beleg, Gutschrift, Abrechnung, Zahlungsbestätigung, Facture, Factura, Fattura.

This is a **heuristic**, not a guarantee:

- It also finds messages such as “Your invoice is online” in which the invoice is not attached at all.
- It misses invoices whose subject and attachment names contain none of the words.

So check the result yourself. The normal [search](read.md) (⌘F) and multiple selection (⌘-click, ⇧-click) work here, too.

## Save documents

As long as the filter is on and the list has matches, **“Save Documents …”** is below the list. It applies to the visible messages. For a search with 2000 or more matches, it is not shown; narrow the search down then. You choose a location, and the app creates a **new folder** there. In it are the **PDFs and attachments with a matching name** from the messages found (no logos or embedded images). Every message is verified first. The archive stays unchanged, and existing files are not overwritten.

Other ways to get messages and attachments out are described under [Export](export.md).

## See also

- [Read and search messages](read.md)
- [Export](export.md)
- [Analysis](analysis.md)
