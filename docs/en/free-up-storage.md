# Free up storage (delete messages from Gmail)

Since version 14, the feature is called **“Free Up Storage”** (up to version 12 “Clean Up”). With it, Inbox Vault deletes selected messages on the server so that storage is freed at your provider. Before that, the messages must be [backed up](back-up.md) and [verified](verify.md). The archive on your Mac stays complete. The app deletes automatically only if you turn that on yourself, since version 22 (see [Delete automatically](#delete-automatically-since-version-22)).

Mainly want to free up Gmail storage? The guide [Free up Gmail storage](free-up-gmail-storage.md) takes you from backing up to the finished result.

**Important:** By default, the messages on the server are **deleted permanently right away**. Afterwards, they are only in the archive on your Mac and can only be put back into the mailbox with [“Restore”](restore.md). So also back up your Mac with **Time Machine**. If you want them moved to the Trash only, change the setting (see “Deleted messages”).

## Before the first deletion: update the archive

If a new version has changed the archive format, the app asks on first start whether to update the archive. Before that, it makes a copy of the management data. Your messages stay unchanged. This last happened with version 22 (archive format 10): Version 21 and earlier can no longer open these archives afterwards and explain why. A Time Machine backup beforehand makes sense.

## The “Deleted messages” setting

**Settings** (⌘,) → **“Backup”** tab → **“Deleted messages:”**

- **“Delete permanently right away (storage freed immediately)”** – default. Inbox Vault deletes the messages on the server permanently, and the storage is free immediately. This only happens if they are backed up and verified right before. Afterwards, the messages are only in the archive.
- **“Move to Trash (recoverable for 30 days)”** – if you prefer. The messages stay in the provider's Trash. The storage is only freed when you empty the Trash or after 30 days. After the deletion, the app shows a note and the **“Open Trash in Browser”** button.

The preview shows which mode applies: **“Destination: Permanently – afterwards only in the archive”** or **“Destination: Gmail Trash (recoverable for 30 days)”**.

## Choose messages

You have three ways:

- **In the analysis:** Choose a row (sender, domain, mailbox, year, newsletter, large messages …) and click **“Delete from Gmail …”**. For large messages, the button is called **“Delete All … or Larger from Gmail …”**. See [Analysis](analysis.md).
- **In a message list:** Choose one or more messages or conversations (several with ⌘-click or ⇧-click; chosen conversations always count with all their messages) and click the delete button in the toolbar or press **⌘⌫**. For a list that you opened from the analysis, there is also **“Delete All from Gmail …”**.
- **With a rule:** In the sidebar, each account has the **“Free Up Storage”** item. There, set “Messages older than …” and choose whether the rule applies to **“All Mail”** or to one mailbox. Since version 22, you enter the age in **days, weeks, months or years**, at least 30 days (up to version 21, in years only). Then click **“Apply Rule …”**. The preview opens. The rule is saved and runs **only when you trigger it**, unless you turn on [“Delete automatically”](#delete-automatically-since-version-22) (since version 22). If the rule’s mailbox is missing (since version 22), the rule applies to no message.

For iCloud, the buttons are called “Delete from iCloud …”; for [custom IMAP servers](custom-imap-server.md), “Delete from the Mailbox …”.

![“Free Up Storage” page with the rule “Messages older than …” and the Deletion Log](../bilder/cleanup-page-en-light.png)

## Preview

Before anything happens when you delete by hand, Inbox Vault shows a preview with the title **“Delete from Gmail”**:

- number and size of the messages,
- the mailboxes affected,
- the destination (permanently or Trash, see above),
- what is **excluded**, for example messages that are not yet verified, messages that are only in the archive, or flagged messages.

Flagged messages are excluded by default. With the **“Include flagged messages”** switch, you include them.

**“Cancel”** is the default button (Return). The red button **“Delete N from Gmail”** carries out the deletion.

![Preview “Delete from Gmail”: destination “Permanently – afterwards only in the archive”, red button, “Cancel” as default](../bilder/cleanup-en-light.png)

## Safety

- Only messages that are **backed up and verified** qualify.
- Right before, Inbox Vault checks every message file once more (SHA-256 checksum and size).
- It also compares the message with the server: size, date received and beginning of the message, and for Gmail also the Gmail identifier.
- **Anything that doesn't match stays untouched.** The result then says why.
- **Only exactly the messages you chose are deleted**, never others, not in the Trash either. This was tested live against a Gmail test account: Only the app's own messages disappeared; messages that had been in the Trash before stayed. With iCloud and other providers, deleting has only been tested against a simulated server.
- In Gmail, a message thereby leaves all its labels.
- If an [alarm for unusual loss](back-up.md) is open (since version 17), deleting is blocked until you have answered.
- Right before deleting, the app saves the current labels and flags (since version 17). If that fails, the message stays on the server.
- For backing up, Inbox Vault still connects read-only. Only for deleting does the app open a connection of its own, which can only delete the selected messages (or those covered by the rule you turned on).

### How permanent deletion works

By default, Inbox Vault works in batches of at most 100 messages. Each batch is completed right away:

1. The messages go to the provider's Trash for a moment. The server reports which identifier each message has there.
2. Inbox Vault compares each of these messages with the file in the archive once more.
3. Exactly the messages that match are deleted permanently. Afterwards, the app checks that they are really gone.

So the Trash is only a stopover. A message stays there only if the server reports no identifier and it cannot be proven either, the comparison doesn't match, the connection is lost, or the app ends in the middle. The result gives the number. With Gmail, since version 26 the app usually deletes messages without a reported identifier right at the end of the same run (see [below](#messages-without-a-reported-identifier-since-version-25-gmail-only)); what is left can be deleted afterwards since version 25, see [Left in the Trash](#left-in-the-trash-since-version-23).

## If the server reports an error (since version 23)

- If the server rejects a command during deletion or the connection is lost, the app **waits** (10, 30, then 120 seconds) and reconnects. It looks on the server for what has already happened and continues in smaller steps. Until then, the window says “The server rejected a command or the connection was lost. Continuing shortly …”.
- Without progress, it stops after three attempts, and after ten in total. If the sign-in is rejected, it does not try again.
- If the server carries out a command but reports an error anyway, the app lacks the identifiers of the moved messages. It then does **not** delete them permanently right away because it could not identify them safely: at most one batch per error (100 messages, 25 after the first error). With **Gmail**, since version 26 the app proves them at the end of the same run and deletes them right away (see below); since version 25 they can be deleted afterwards under “Left in the Trash”. With other providers, and for what cannot be proven with Gmail, the provider deletes them along with its Trash. They are in the archive in any case.
- **Faster after an error (since version 26):** After an error, the app deletes in batches of 25 messages. After every 20 error-free batches, the batch size grows again: first 50, then 100. After the second error in the same run, it stays at 25.
- Up to version 22, the app first moved all messages to the Trash and deleted them afterwards. If the run ended before, they stayed there.
- **Tested and not tested:** No server error occurred in the tests with a Gmail test account. Continuing has therefore only been tested with a simulated server.

## Left in the Trash (since version 23)

If an earlier run with “Delete permanently right away” only got as far as moving messages to the Trash (with Gmail, since version 25 also without a reported identifier, see below), the **“Free Up Storage”** page shows the section **“Left in the Trash”**. This also applies to runs from older versions (since version 14).

Since version 26, the app points this out: If messages are left in the Trash after a run, the deletion log shows an orange trash symbol instead of the green checkmark for that run (tooltip “Messages still in the Trash”), for at most 30 days, and macOS shows a notification (see [Notifications](back-up.md#notifications-since-version-22)).

- **“Delete Permanently …”** first shows a preview. Deletion only happens after you confirm, **never automatically**.
- Only messages that Inbox Vault itself moved to the Trash and whose identifier is in the deletion log are deleted (for Gmail messages without an identifier, see the following section). Each one is verified again and compared with the Trash first. This connection cannot move anything.
- **Starred messages, messages you brought back and all other messages in the Trash stay.** Anything that doesn't match stays there, too, and continues to be shown.
- If it is **unclear** for messages whether they were deleted, the app looks on the server without deleting these messages. If that is all there is to do, the button is called **“Find Out …”**. If the app finds a message neither in its old place nor unambiguously in the Trash, it stays unclear.
- Afterwards, the messages are only in the archive. If you want to keep them instead, bring them back from the Trash in webmail before the provider empties it.
- **Tested and not tested:** Deleting what was left has been tested with a Gmail test account and a few messages, **not** with iCloud and other providers.

### Messages without a reported identifier (since version 25, Gmail only)

Gmail sometimes answers the move to the Trash with “System Error” but carries it out anyway. The server then does not report under which identifier the messages are in the Trash. Up to version 24, they stayed there until Gmail deleted them itself after 30 days, and “Left in the Trash” did not offer them. Since version 25, this section offers them for Gmail as well: **“Delete Permanently …”** shows a preview as above, deletion only happens after you confirm.

**Since version 26, this usually happens by itself, at the end of the same run** (only with “Delete permanently right away”, also with the [automatic deletion rule](#delete-automatically-since-version-22)):

- The app waits at least 60 seconds after the last server error, because Gmail may still be tidying up.
- Then it proves the messages as described below, and a connection that cannot move anything deletes exactly these messages after checking again.
- This only happens if the run ended normally, not after a cancellation and not if the app gave up because of server errors.
- Anything that cannot be proven stays in the Trash and can be caught up as before under “Left in the Trash”; otherwise Gmail deletes it after 30 days. The messages are in the archive in any case.

Because the identifier is missing, the app proves **each message individually** first, over a separate connection that can only read:

- The entire content is byte-identical to the file in the archive and the Gmail identifier matches.
- The message sits directly behind messages whose identifier the server reported in the same run, with no gap.
- It is not starred, not a draft and not back in “All Mail”.

Only then does a second connection delete exactly these messages, after checking again. **Anything that cannot be proven beyond doubt stays in the Trash** and is not offered again. Exceptions are a star, a draft and “All Mail”, because these can change. If the error affects the first batch of a run, there is no point of comparison: these messages stay, and Gmail deletes them after 30 days.

Deleting in the same run has been tested with a simulated server, with tests that operate the app itself, and in a live test with a Gmail test account. There, the test really moves the messages and then reports an error to the app, the way Gmail does.

**Tested and not tested:** Proving and deleting 100 affected messages has been tested with real Gmail in the developer's account (no other messages were there). That other messages in the Trash stay has been tested with a simulated server and in the live test with a Gmail test account. iCloud and other providers do not have this feature.

![Preview “Permanently delete what was left in the Trash”](../bilder/leftovers-en-light.png)

## Stop during deletion

With **“Cancel”**, the batch that is currently running is still finished. The rest stays untouched on the server.

## Result

After the deletion, Inbox Vault shows:

- number and size of the messages deleted or moved to the Trash,
- skipped messages with the reason,
- after a server error or an interruption: how many messages are still in the Trash and for how many it is unclear whether they were deleted (since version 23, you can find out on the “Free Up Storage” page; they are in the archive in any case),
- in Trash mode, a note and the **“Open Trash in Browser”** button,
- expandable **“Technical Details”**.

## When is storage freed?

- **Permanently right away (default):** immediately.
- **Trash mode:** The messages stay in the Trash and still use storage there. Empty the Trash yourself in webmail or in the mail app. Gmail and iCloud automatically delete messages in the Trash after 30 days (a mail app can also empty it sooner, depending on its settings). The messages are kept on your Mac.

## View messages that are only in the archive

- The archive stays complete. Deleted messages can still be read and searched.
- In the message list and in the message view, there is a marker: **“Only in the archive”** (archive symbol) for messages deleted permanently from the server, **“In the server's Trash”** (trash symbol) for messages that are still in the Trash. See [Read](read.md).
- In the [analysis](analysis.md), the **“Only messages on the server”** switch (on by default) shows only what is still at the provider.

## Undo

- **Messages that are only in the archive:** Inbox Vault puts them back itself: sidebar → **“Restore”** → **“All messages that are only in the archive”**. See [Restore and export](restore.md).
- **Messages that are still in the Trash:** Get them back in webmail (or in the mail app) as long as they are still there. After the next [backup](back-up.md), Inbox Vault treats them as on the server again.

## Deletion Log

Every run is recorded in the archive, in the file `log/cleanup.jsonl` in the account folder. On the **“Free Up Storage”** page, you see the runs as an expandable list. Each run shows how many messages were **permanently deleted** (only in the archive), **moved to the Trash**, or have an **unknown outcome** (server error or connection interrupted). With **“Show in Finder”**, you open the folder. Since version 22, runs of the automatic deletion are marked **“Automatic”** in the log.

Since version 26, a run shows an orange trash symbol (“Messages still in the Trash”) instead of the green checkmark as long as messages from it are still in the Trash that “Left in the Trash” offers – for at most 30 days.

Since version 25, the log is more accurate:
- If you catch up on messages via “Left in the Trash”, they count with the run that moved them (expanded, it says how many were deleted only by a later run), and the catch-up run says “N deleted later”. So the same messages don't look doubled. Up to version 24, the catch-up run wrongly said “nothing deleted”.
- Errors appear as an understandable sentence; the technical detail shows as a tooltip.
- Messages that were no longer in the Trash later are shown as “no longer in the Trash” once “Left in the Trash” has looked. Before, they kept showing as “in the Trash”.

## Delete automatically (since version 22)

If you like, Inbox Vault applies the rule “Messages older than …” by itself for each account. This is **off by default**. You turn it on on the **“Free Up Storage”** page in the “Rule” section with **“Delete automatically”**.

**Requirements and turning it on**

- The account must be **backed up automatically** (“Backup” page, see [Back up](back-up.md)). Otherwise the switch is locked. If you later set “Back up automatically” to “Off”, the app asks and, with **“Turn Off Both”**, also turns off automatic deletion. You can turn it on again only here, after a new preview.
- You can turn it on **only after a preview and a confirmation** (“Turn on automatic deletion?”). Your consent applies only to the rule you confirmed: **Any change to the rule turns the automatic deletion off** until you confirm again.
- If the rule currently affects too many messages at once (see “Brake”), you can’t turn it on. Delete them first with “Apply Rule …”.

**When it runs**

- Under **“Frequency”**, choose **“After every backup”**, **“Hourly”**, **“Daily”** (default), **“Weekly”** or **“Monthly”**.
- It runs only **while Inbox Vault is running**. Without a window, this works with the [menu bar icon](back-up.md#menu-bar-icon-since-version-16).
- The first run follows shortly after you turn it on, with “After every backup” after the next backup. From then on, the app deletes **without asking again**.
- **Every time: back up, verify and compare with the server first, then delete.** If the backup is not complete, the comparison failed, the archive could not be verified without errors, or your Mac’s date is more than 90 days after the newest message, the app skips the run and tries again later.

**What is deleted**

- The [“Deleted messages”](#the-deleted-messages-setting) setting **at the time of the run** applies: permanently right away (default) or Trash, exactly as with “Apply Rule …”. For iCloud and other providers that have not been tested (see below), it is best to start with **“Move to Trash”**.
- The age counts from the **date received according to the server**.
- **Never deleted automatically:** starred messages, drafts, messages you brought back or restored, and those that have been in the archive for less than 7 days or were in another place less than 30 days ago. On top of that come the same checks as for deleting by hand (backed up, verified, compared with the server).
- Everything stays in the archive.

**Counter**

- While automatic deletion is off or paused, **“Currently affected”** shows how many messages the rule for automatic deletion applies to right now.
- While it is on, **“In the next run”** shows how many messages will **probably** be deleted, and when. The actual number can differ, for example because new messages arrive or the comparison turns out differently.

**Brake and pausing**

- If it would be **more than 500 messages** at once or (from 50 messages) **more than 10% of the account**, the app deletes nothing and asks you.
- It also pauses if an unusual number of messages disappeared from the server (see [Alarm for unusual loss](back-up.md#alarm-for-unusual-loss-since-version-17)), the rule’s mailbox is missing, a result is unclear, deleting failed, or the deletion log or restore log is incomplete.
- You then see **“Automatic deletion paused”** with the reason. **“Review and Resume …”** opens the preview again; it continues only after you confirm.
- **Skipped** runs (backup incomplete, comparison failed and the like) are different: The app doesn’t wait for you but tries again next time. The reason is shown on the page as “Skipped last time: …”.

**Settings and archive**

- The rule and the automatic deletion settings (also “Back up automatically” per account) are stored in the **settings on this Mac**, not in the archive. An archive copied to another Mac therefore **never deletes by itself**.
- macOS shows a notification when deletion is paused, and after every run that deleted something. Both can be turned off (see [Notifications](back-up.md#notifications-since-version-22)).

**Tested and not tested:** Automatic deletion was tested with a Gmail test account, **not** with iCloud or other providers. For those, first back up your Mac with **Time Machine** and start with “Move to Trash”. In one of several test runs, three messages that had been brought back shortly before stayed in the Trash during permanent deletion. Nothing was lost; the cause is unknown, and it could not be reproduced.

## Custom IMAP servers

For accounts on a [custom IMAP server](custom-imap-server.md), deleting works as with iCloud, but only if the app recognizes exactly one Trash.

## See also

- [Restore and export](restore.md)
- [Analysis](analysis.md)
- [Verify backed-up messages](verify.md)
- [Back up](back-up.md)
- [Privacy](privacy.md)
