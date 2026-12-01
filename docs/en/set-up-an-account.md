# Set up an account (Gmail, iCloud and others)

Inbox Vault signs in with a password that is valid only for this app. You need it before you add an account. How to create it is explained in these guides:

- [Gmail: Create an app password](gmail-app-password.md)
- [iCloud: Create an app-specific password](icloud-app-password.md)

Requirement: macOS 15 or later on a Mac with Apple silicon or, since version 21, with an Intel processor. So far, the Intel version has only been tested under Rosetta, not yet on an actual Intel Mac.

## Add an account in the app

1. In the **File** menu, choose **“Add Account…”** (⌘N), or click **“+”** at the bottom of the sidebar.
2. Choose the provider: Gmail, iCloud or, since version 12, **“Other Provider (IMAP)”** (e.g. GMX, WEB.DE, Telekom, mailbox.org, STRATO; see [Custom IMAP server](custom-imap-server.md)).
3. The app shows a short guide for the password. Create the password as linked above.
4. Enter your address (e.g. `max.mustermann@example.com`) and the password.
5. Click **“Connect”**. Inbox Vault tests the connection to the mail server.
6. Check the overview and click **“Add Account”**.

Since version 11, you can turn on the **“Encrypt archive”** switch in the overview (off by default, selectable only during setup). Then you set your own archive password; without it, the messages can no longer be read. See [Encrypt the archive](encryption.md).

After that, the account appears in the sidebar. How to start the first backup is explained in [Back up](back-up.md).

**Spelling of the address:** Inbox Vault always stores the address in lower case. If an account was set up with capital letters earlier, version 23 corrects this once at the first start, also in the name of the account folder. The messages stay unchanged. If it does not work then, the app tries again at the next start. For an encrypted account, the folder is only renamed if the archive is not open at that time. Time Machine may back up a renamed folder completely again once.

## The password

The password is stored only in the macOS keychain of this Mac, not in the archive and not in files.

Inbox Vault is signed with its own certificate, but not with an Apple developer certificate. Therefore, after an update of the app, macOS asks once per account whether Inbox Vault may access the keychain item. Then choose **“Always Allow”**.

## Gmail: special notes

- 2-Step Verification must be turned on. For work, school and organization accounts, with Advanced Protection turned on, and when 2-Step Verification is set up only with security keys, Google does not offer app passwords. In that case, the account cannot be used with Inbox Vault. If your Google password is changed, app passwords are revoked. Source: [Google: Sign in with app passwords](https://support.google.com/accounts/answer/185833?hl=en)
- Since January 2025, IMAP is always turned on in Gmail and no longer needs to be enabled. Source: [Google: Add Gmail to another email client](https://support.google.com/mail/answer/7126229?hl=en)
- Inbox Vault backs up the **“All Mail”** folder including labels.
- Note: If the app reports that “All Mail” is not visible, open Gmail in the browser and go to **Settings → See all settings → Labels**. Turn on **“Show in IMAP”** for “All Mail” and try again.
- Daily limit: Gmail limits the IMAP download per day. Google gives 2,500 MB. Source: [Google: Bandwidth limits](https://support.google.com/a/answer/1071518?hl=en). Inbox Vault stops a backup before that in an orderly way and continues at the same place next time. With a large mailbox, the first backup can therefore take several days.

## iCloud: special notes

- Two-factor authentication must be turned on for your Apple Account. Source: [Apple: Sign in to apps with your Apple Account using app-specific passwords](https://support.apple.com/en-us/102654)
- You need an iCloud Mail address (`@icloud.com`, older ones also `@me.com` or `@mac.com`). Source: [Apple: Create a primary email address for iCloud Mail](https://support.apple.com/guide/icloud/mmdd8d1c5c/icloud)
- All folders except Trash and Junk are backed up.

## Other provider (IMAP)

Since version 12, you can also back up accounts at other providers, as long as they offer IMAP. There are presets for GMX, mailbox.org, STRATO, Telekom and WEB.DE. With some, you must first turn on IMAP or create a separate password for mail apps. Connections are always encrypted (SSL/TLS, usually port 993). All details: [Custom IMAP server](custom-imap-server.md).

## After an update

If the archive format has changed, the app asks on first launch whether the archives should be updated (most recently with version 22, archive format 10). Older versions can no longer open them afterwards. macOS asks once per account about keychain access: **“Always Allow”**.
