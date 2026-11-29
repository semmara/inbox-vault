# Open Inbox Vault for the first time

Inbox Vault is not (yet) notarized by Apple. That's why macOS shows a warning the first time you start it and blocks the app. You can allow it yourself once. After that, it opens normally with a double-click.

Only allow the app if you downloaded it from the official release page of this repository: <https://github.com/semmara/inbox-vault/releases>

## Steps

Since version 21, these steps are also shown in the DMG window and included there as a text file.

1. Drag Inbox Vault from the DMG into the **Applications** folder and try to open the app. macOS shows a warning. Close it.
2. Open **System Settings** (Apple menu) and choose **“Privacy & Security”** in the sidebar.
3. Scroll down to the **“Security”** section. The blocked app is named there. Click **“Open Anyway”**.
4. If needed, confirm again with **“Open”** and enter your login password (**“OK”**).

Notes:

- According to Apple, the “Open Anyway” button appears only for about an hour after the attempt to open the app. If it is gone, just try to open the app again.
- The earlier method “right-click → Open” no longer works for this purpose since macOS Sequoia.
- If the button is missing, your Mac may be managed by an administrator.

## Sources

- Apple Support: [Safely open apps on your Mac](https://support.apple.com/102445)
- Apple Support: [Open a Mac app from an unknown developer](https://support.apple.com/guide/mac-help/mh40616/mac)
