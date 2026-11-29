# Remove an account

1. Choose the account in the sidebar.
2. In the **Account** menu, choose **“Remove Account…”** and confirm.

What happens:

- The archive is moved to the folder **“Entfernte Konten”** (removed accounts). Nothing is deleted.
- The password is removed from the macOS keychain.
- Your mailbox at the provider stays unchanged. Messages that you deleted earlier in Trash mode stay in the provider’s Trash until you empty it. Messages that were only in the archive are afterward only in the folder “Entfernte Konten”.

## Encrypted accounts (since version 11)

A locked encrypted account can also be removed with **“Remove Account…”**. The account folder including the encrypted archive goes to “Entfernte Konten”; nothing is deleted. The **archive password stays in the keychain** (item “Inbox Vault Archiv – &lt;address&gt;”) so that the archive stays readable. See [Encrypt the archive](encryption.md).

The app password itself stays valid at Google or Apple until you revoke it there. See [Gmail](gmail-app-password.md) and [iCloud](icloud-app-password.md).
