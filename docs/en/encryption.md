# Encrypt the archive

Since version 11, you can encrypt the archive of an account. Without your password, the backed-up messages are then not readable.

## The essentials

- Encryption is **optional** and **off** by default.
- You choose it **per account and only during setup**. Existing accounts cannot be switched.
- The archive password is **independent** of the app password of your mail account.
- **If you forget the password, the backed-up messages can no longer be read, not even by Inbox Vault.** There is no recovery. This is especially important if you [free up storage](free-up-storage.md): Messages that are only in the archive would then be lost for good. It is best to write the password down in a password manager.

## Turn it on during setup

In the last step of [Set up an account](set-up-an-account.md) (overview):

1. Turn on **“Encrypt archive”**.
2. Enter a password (at least 8 characters) under **“Archive Password:”** and repeat it under **“Repeat:”**.
3. **“Remember password in Keychain”** is on by default. Then the archive opens on its own at launch.
4. Read the warning and check **“I’ve written down the password safely”**. Only then can the account be added.
5. Click **“Add Account”**. Creating it takes a moment (“Creating encrypted archive …”).

Up to version 24, creating it failed on macOS 27 (probably also on macOS 26) with a message about missing permissions. This is fixed in version 25; existing encrypted accounts were not affected.

## How it works

The messages are stored in an encrypted macOS disk image (AES-256) in the account’s folder:

- `archive.json` contains only the account ID, provider and address, no messages.
- `Archiv.sparsebundle` is the encrypted image. It grows with its content. Inside is the normal archive (.eml files, search index, logs).

Inbox Vault opens the archive invisibly: It does not appear as a volume in the Finder, and Spotlight does not index it. When you **quit the app**, it is locked again. If the app keeps running without a window with the [menu bar icon](back-up.md) (since version 16), it stays open until you choose “Eject Encrypted Archives” in the menu or quit the app.

Backup, reading, analysis, Free Up Storage, Restore and export work as with unencrypted accounts. On the “Backup” page, **“Encrypted”** appears with a lock.

## Open the archive (locked)

- **Password remembered:** The archive opens on its own at launch. macOS may ask once about keychain access; choose **“Always Allow”**.
- **Password not remembered or not in the keychain:** The account appears in the sidebar with a **lock** (“Encrypted archive – locked”). Enter the password there, turn on **“Remember password in Keychain”** if you like, and click **“Open”**.

While the archive is locked, Inbox Vault can neither back up nor show the account.

## Open without Inbox Vault

1. Quit Inbox Vault.
2. In the Finder, double-click `Archiv.sparsebundle` in the account’s folder (to open the folder: choose the account, **“Show in Finder”**, ⇧⌘R).
3. Enter the password.

A volume “Inbox Vault – &lt;address&gt;” with the archive appears. The messages are in the folder `messages/` as .eml files. Eject the volume again afterward.

## Time Machine

Time Machine backs up the image as it is: encrypted.

## Remove an account

A locked account can be removed, too. Details: [Remove an account](remove-an-account.md). The archive password stays in the keychain.

## What about FileVault?

FileVault encrypts the whole Mac. The encryption in Inbox Vault additionally protects the archive itself, for example in Time Machine backups or if the folder is copied. It does not replace FileVault.

## Not possible

- Turning on encryption later: not possible. Either use FileVault, or [remove](remove-an-account.md) the account and set it up again with encryption. Then all messages are backed up again; the previous, unencrypted archive stays in “Entfernte Konten” (removed accounts) until you delete it yourself.
- Changing the password in Inbox Vault: not possible yet.

See also: [FAQ](faq.md), [Privacy](privacy.md).
