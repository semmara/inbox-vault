---
title: Free up Gmail storage without losing email
description: Gmail storage full? Inbox Vault backs up and verifies all your email on your Mac, then frees up Gmail storage selectively – without losing a single message.
lang: en
wide: true
---

<div class="hero">
  <img src="../bilder/icon.png" alt="" width="128" height="128">
  <h1>Gmail storage full?<br>Free up space – without losing a single email.</h1>
  <p class="lead">Inbox Vault backs up all your email to your Mac and verifies every message. Then you delete from Gmail selectively: the messages leave your Google storage but stay readable and searchable on your Mac – and can be put back at any time.</p>
  <p><a class="button" href="https://github.com/semmara/inbox-vault/releases/latest">Free download for macOS</a></p>
  <p class="meta">macOS 15 or later · Apple silicon · also for iCloud and other IMAP providers · no account, no subscription, no tracking</p>
  <img class="shot only-light" src="../bilder/mails-en-light.png" alt="Inbox Vault with message list, an open invoice and the sidebar">
  <img class="shot only-dark" src="../bilder/mails-en-dark.png" alt="Inbox Vault in dark mode">
</div>

<h2 id="how">How to free up space</h2>

<p class="muted">Every Google Account comes with 15 GB of free storage shared by Gmail, Drive and Photos. When it's full, Gmail can no longer send or receive email (<a href="https://support.google.com/mail/answer/9312312?hl=en">Google Help</a>).</p>

<ol class="steps">
  <li><strong>Back up everything.</strong> Every message is saved byte for byte as a standard .eml file on your Mac – large mailboxes over several days if needed.</li>
  <li><strong>Verify everything.</strong> Checksum (SHA-256) and size of every message are checked. Only verified messages count as backed up.</li>
  <li><strong>Find what takes up space.</strong> The analysis shows large messages, attachments, newsletters, old years and senders – sorted by size.</li>
  <li><strong>Delete from Gmail – with a preview.</strong> By default permanently right away, so the space is free immediately. Optionally to the Trash only (recoverable for 30 days).</li>
</ol>

<h2 id="safety">Why no email gets lost</h2>

<div class="grid">
  <div class="card"><h3>✅ Verified only</h3><p>Only backed-up and verified messages are deleted – each one checked again against file and server right before. Anything that doesn't match stays untouched.</p></div>
  <div class="card"><h3>🎯 Only what you chose</h3><p>First to the Trash, then exactly those messages permanently – other messages in the Trash stay untouched. Optionally Trash only (recoverable for 30 days). Every run is logged.</p></div>
  <div class="card"><h3>📂 Open format</h3><p>Standard .eml files that are never modified and that any mail app can open. Time Machine backs them up; mbox export at any time.</p></div>
  <div class="card"><h3>↩️ Put it back anytime</h3><p>Restore deleted messages to Gmail with one click – with original date, labels and flags. Or to another account.</p></div>
</div>

<h2 id="features">Features</h2>

<div class="feature">
  <div class="text">
    <h3>Analysis – where does the space go?</h3>
    <p>By sender, domain, mailbox, year, newsletter, large messages and attachments. One click shows the matching messages.</p>
  </div>
  <img src="../bilder/analysis-en-light.png" alt="Analysis by sender with size and share">
</div>

<div class="feature reverse">
  <div class="text">
    <h3>Delete from Gmail – safely, with a preview</h3>
    <p>Only backed-up and verified messages, checked again against file and server right before. Afterwards they are only in the archive on your Mac – and can be put back at any time. Every run is logged; nothing happens automatically.</p>
  </div>
  <img src="../bilder/cleanup-en-light.png" alt="Preview before deleting from Gmail">
</div>

<div class="feature">
  <div class="text">
    <h3>Restore – even to another account</h3>
    <p>Put saved messages back on the server byte for byte, with original date, flags and labels. Or move: e.g. a Gmail archive to iCloud – neatly in a folder of its own.</p>
  </div>
  <img src="../bilder/restore-en-light.png" alt="Restore page with log">
</div>

<div class="feature reverse">
  <div class="text">
    <h3>Find invoices</h3>
    <p>Invoices and receipts from all years in one place – found by subject and file names, locally. “Save Documents …” puts the PDFs into a folder.</p>
  </div>
  <img src="../bilder/invoices-en-light.png" alt="Invoices page with matching messages">
</div>

<div class="feature">
  <div class="text">
    <h3>Back up – everything, then only what's new</h3>
    <p>Gmail and iCloud with an app password, plus any IMAP provider. Read-only connection; every message is verified afterwards.</p>
  </div>
  <img src="../bilder/backup-en-light.png" alt="Backup page with status and verification">
</div>

<h2>Get started</h2>

<ol class="steps">
  <li><strong>Download and open.</strong> Get the <a href="https://github.com/semmara/inbox-vault/releases/latest">latest DMG</a> and drag the app to Applications. The app is signed but not notarized: on first launch, open System Settings → Privacy &amp; Security and click “Open Anyway”.</li>
  <li><strong>Add an account.</strong> Create an app password (Gmail, iCloud) or enter your provider's IMAP server. Optionally encrypt the archive.</li>
  <li><strong>Back up.</strong> The first backup downloads everything, later ones only new mail. Then read, analyze and free up storage.</li>
</ol>

The detailed guides are currently available in German: [Anleitungen](../index.html#anleitungen). Questions and bug reports are welcome as [GitHub issues](https://github.com/semmara/inbox-vault/issues).
