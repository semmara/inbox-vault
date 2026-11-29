# Verify backed-up messages

Since version 4, Inbox Vault checks whether every backed-up message is still unchanged and complete on your Mac. Only verified messages count as backed up. This check is the basis for [Free Up Storage](free-up-storage.md) (since version 7, called “Clean Up” up to version 12): Only what is backed up **and** verified qualifies.

## What is checked?

For every message, the app compares:

- the **checksum (SHA-256)** of the content with the value in the file name and in the metadata file,
- the **size** of the file with the size in the metadata file.

If both match, the message counts as verified.

## When is it checked?

- **Automatically** after every backup, for the new messages.
- **The whole archive** at the click of a button: **“Verify Archive”**. You find the command
  - in the **“Account”** menu,
  - in the context menu of the account in the sidebar,
  - as a button in the backup view.

This is useful if you want to be sure the archive is in good order, e.g. after restoring from Time Machine or from an external drive.

## Regular verification

Since version 10, Inbox Vault also verifies the archives on its own. While the app is open and your Mac is connected to power (not in Low Power Mode), every archive is fully verified every 30 days, that is, checksum and size of every message. This happens one account at a time and only when nothing else is running. This way, gradual disk errors are noticed early. The result is the same as with “Verify Archive”. If a verification is stopped, the app tries again no earlier than the next day.

To turn it off: **Settings** (⌘,) → tab **“Backup”** → **“Verify archives automatically every month”** (on by default).

## What do the displays mean?

- **“Verified: X of Y messages”**: This many of the backed-up messages have already been verified.
- **“Whole archive verified: &lt;date&gt;”**: At this time, the whole archive was fully verified.

## Stop and continue

You can end a running verification with **“Stop Verification”**. The next time, the verification continues where it stopped. Messages that were already verified are not read again.

## What happens if there are problems?

Inbox Vault never deletes anything during this.

- **Damaged message:** The file is set aside. Its name gets the ending `.defekt-…`; the content stays unchanged. With the next backup, the message is downloaded again from the server, as long as it is still there.
- **Missing message:** It, too, is downloaded again with the next backup, as long as it is on the server.
- **Only the metadata file doesn’t match:** The message itself is left untouched but does not count as verified.
- **File can’t be read:** It stays unverified, and nothing is changed. The verification of the whole archive then does not count as finished.
- **Foreign .eml files:** Files that you copied into the archive yourself (e.g. with the Finder) are reported but never touched.
- **An unusually large number of messages is missing at once:** Then the verification stops without queuing anything. This points more to an access problem (e.g. a disconnected drive) than to real losses.

## Search index

For the verification, Inbox Vault creates the folder `index/` in the archive. It contains only data derived from the messages and can be rebuilt at any time. Time Machine excludes it; your messages, their metadata files and the backup state are still backed up. Since version 5, the search in the app uses this index: [Read and search messages](read.md). Everything stays local; no network is used for this.

## See also

- [Back up](back-up.md)
- [Privacy](privacy.md)
