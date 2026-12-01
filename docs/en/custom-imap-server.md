# Custom IMAP server (GMX, WEB.DE, Telekom, mailbox.org, STRATO and others)

Since version 12, Inbox Vault can also back up accounts that aren't with Gmail or iCloud. The requirement is that your provider offers **IMAP**.

## Add an account

1. Choose **File** → **“Add Account…”** (⌘N) and then **“Other Provider (IMAP)”**.
2. Fill in the fields:
   - **Preset**: choose your provider, and the app enters server and port. Without a matching preset, you enter both yourself.
   - **Server (IMAP)**: e.g. `imap.example.com`.
   - **Port**: usually 993.
   - **Email Address**: e.g. `max.mustermann@example.com`.
   - **User Name**: leave empty if it is the same as the email address.
   - **Password**: the password for the mailbox or the password for email programs, if your provider requires one.
3. Click **“Connect”** and then **“Add Account”**. As with the other accounts, you can [encrypt](encryption.md) the archive.

The password is stored only in the macOS keychain.

## Encrypted connection only

Inbox Vault connects only with **SSL/TLS from the start** (port 993). There is no STARTTLS (e.g. on port 143) and no unencrypted connections. If your provider offers only that, the account can't be set up.

## Presets and official information

| Provider | Server | Note | Source |
|---|---|---|---|
| GMX | `imap.gmx.net` | Turn on IMAP in the GMX settings first | [GMX Help](https://hilfe.gmx.net/pop-imap/imap/imap-serverdaten.html) |
| WEB.DE | `imap.web.de` | Turn on IMAP in the WEB.DE settings first | [WEB.DE Help](https://hilfe.web.de/pop-imap/imap/imap-serverdaten.html) |
| Telekom (t-online.de) | `secureimap.t-online.de` | Use the separate “password for email programs” from the customer center | [Telekom Help](https://www.telekom.de/hilfe/apps-dienste/e-mail/einstellungen/posteingang-postausgang-server) |
| mailbox.org | `imap.mailbox.org` | | [mailbox.org guide](https://kb.mailbox.org/en/private/e-mail/e-mail-configuration/) |
| STRATO | `imap.strato.de` | | [STRATO FAQ](https://www.strato.de/faq/mail/so-lauten-die-strato-e-mail-server) |

The details may change. If in doubt, the provider's page applies.

## What is backed up?

All folders **except Trash and Junk**, as with iCloud. The app recognizes special folders (Trash, Junk, Sent …) from the server's information, otherwise from common names.

## Free up storage and restore

Both work as with iCloud:

- **[Free up storage](free-up-storage.md)** (“Delete from the Mailbox …”) deletes messages permanently right away (default) or only moves them to the Trash, depending on the “Deleted messages” setting. This only works if the app recognizes **exactly one Trash**. Otherwise it stays blocked for this account.
- **[Restore](restore.md)** only adds messages, preferably to the original folder.

Unlike Gmail, there are no labels, but folders. Otherwise, the process and the safety rules are the same.

## Privacy

The app connects only to the server you entered. See [Privacy](privacy.md).

## See also

- [Set up an account](set-up-an-account.md)
- [Back up](back-up.md)
- [FAQ](faq.md)
