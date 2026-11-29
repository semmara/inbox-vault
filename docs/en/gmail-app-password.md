# Gmail: Create an app password

Inbox Vault signs in to Gmail with an **app password**, not with your regular Google password. There is no Google sign-in (OAuth) in the app. The app password is stored in the macOS keychain.

## Requirement

**2-Step Verification** must be turned on for your Google Account. Without it, you can't create app passwords.

## Steps

1. Open <https://myaccount.google.com/apppasswords> and sign in to your Google Account if needed.
2. Create a new app password there. Enter a name you will recognize later, e.g. “Inbox Vault”. (We could not officially verify the exact names of the input fields and buttons on this page, and Google changes them occasionally.)
3. Google shows you a **16-character code**. Copy it right away. According to Google, each app password can be checked **only once**. If it gets lost, you create a new one.
4. Enter the code in Inbox Vault when you add a Gmail account. The steps in the app are described under [Set up an account](set-up-an-account.md).

## Good to know

- According to Google, you usually enter an app password only once per app or device.
- If you change your Google password, existing app passwords are removed. Then create a new one.
- To revoke one, open the “App Passwords” page and choose **“Remove”** next to the entry in question.

## The option is missing?

Google doesn't offer app passwords for every account. You may not find the option if:

- 2-Step Verification is set up only with **security keys**,
- you are signed in with a **work, school or other organization account**,
- **Advanced Protection** is turned on.

In these cases, Inbox Vault can currently not be used with the account in question, because the app only supports signing in with an app password.

## Sources

- Google Help: [Sign in with app passwords](https://support.google.com/accounts/answer/185833?hl=en)
- Manage app passwords: <https://myaccount.google.com/apppasswords>
