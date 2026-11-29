# iCloud: Create an app-specific password

Inbox Vault signs in to iCloud Mail with an **app-specific password**, not with your Apple Account password. It is stored in the macOS keychain.

## Requirement

**Two-factor authentication** must be turned on for your Apple Account.

## Steps

1. Sign in at <https://account.apple.com> with your Apple Account.
2. In the **“Sign-In and Security”** section, choose **“App-Specific Passwords”**.
3. Choose **“Generate an app-specific password”** and follow the instructions on the screen. Enter a name you will recognize, e.g. “Inbox Vault”.
4. Copy the generated password and enter it in Inbox Vault when you add an iCloud account. The steps in the app are described under [Set up an account](set-up-an-account.md). You need an iCloud Mail address (`@icloud.com`, older ones also `@me.com` or `@mac.com`).

## Good to know

- You can have up to 25 app-specific passwords at the same time.
- To revoke one, open the same page and choose the Remove button next to the password or **“Revoke All”**. The app in question is then signed out.
- If you change or reset your Apple Account password, all app-specific passwords are revoked automatically. Then create a new one.

## Source

- Apple Support: [Sign in to apps with your Apple Account using app-specific passwords](https://support.apple.com/102654)
