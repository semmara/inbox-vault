# Find and save invoices

Since version 12, each account has the **“Invoices”** item in the sidebar. It helps you collect invoices and receipts from the archive, for example for taxes.

## How does the search work?

Inbox Vault searches **only locally in your archive** for messages whose **subject** or the **file name of an attachment** contains one of these keywords:

Rechnung, Invoice, Quittung, Receipt, Beleg, Gutschrift, Abrechnung, Zahlungsbestätigung, Facture, Factura, Fattura.

This is a **heuristic**, not a guarantee:

- It also finds messages such as “Your invoice is online” in which the invoice is not attached at all.
- It misses invoices whose subject and attachment names contain none of the words.

So check the result yourself. The normal [search](read.md) (⌘F) and multiple selection (⌘-click, ⇧-click) work here, too.

## Save documents

At the bottom, there is **“Save Documents …”**. You choose a location, and the app creates a **new folder** there. In it are the **PDFs and attachments with a matching name** from the messages found (no logos or embedded images). Every message is verified first. The archive stays unchanged, and existing files are not overwritten.

Other ways to get messages and attachments out are described under [Export](export.md).

## See also

- [Read and search messages](read.md)
- [Export](export.md)
- [Analysis](analysis.md)
