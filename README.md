<p align="center">
  <img src="docs/bilder/icon.png" alt="" width="128" height="128">
</p>

<h1 align="center">Inbox Vault</h1>

<p align="center">
  <strong>Gmail-Speicher voll? Platz schaffen – ohne eine Mail zu verlieren.</strong><br>
  Inbox Vault sichert alle Mails auf deinem Mac und prüft jede einzelne. Danach räumst du Gmail gezielt auf:<br>
  Die Mails verschwinden aus dem Google-Speicher, bleiben aber auf dem Mac lesbar, durchsuchbar und jederzeit wiederherstellbar.
</p>

<p align="center">
  <a href="https://github.com/semmara/inbox-vault/releases/latest"><img alt="Neueste Version laden (macOS)" src="docs/bilder/laden-de.svg" width="300" height="56"></a>
</p>

<p align="center">
  <a href="https://semmara.github.io/inbox-vault/">Website</a> ·
  <a href="docs/gmail-speicher-freigeben.md">So geht's</a> ·
  <a href="https://semmara.github.io/inbox-vault/#anleitungen">Anleitungen</a> ·
  <a href="docs/faq.md">FAQ</a> ·
  <a href="CHANGELOG.md">Änderungen</a> ·
  <a href="#english">English</a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/bilder/mails-de-dark.png">
  <img alt="Inbox Vault mit Mailliste, geöffneter Rechnung und Seitenleiste" src="docs/bilder/mails-de-light.png">
</picture>

## So gibst du Gmail-Speicher frei

Jedes Google-Konto hat 15 GB kostenlosen Speicher für Gmail, Drive und Fotos zusammen; ist er voll, kann Gmail keine Mails mehr senden oder empfangen ([Google-Hilfe](https://support.google.com/mail/answer/9312312)).

1. **Alles sichern** – jede Mail byte-genau als normale `.eml`-Datei auf deinem Mac.
2. **Alles prüfen** – Prüfsumme (SHA-256) und Größe jeder Mail. Nur Geprüftes gilt als gesichert.
3. **Speicherfresser finden** – große Mails, Anhänge, Newsletter, alte Jahrgänge, Absender.
4. **Aus Gmail löschen mit Vorschau** – im Standard sofort endgültig: Der Speicher ist gleich frei, die Mails liegen nur noch im Archiv auf deinem Mac. Wer möchte, stellt auf „nur in den Papierkorb“ um.

Ausführlich: [Gmail-Speicher freigeben](docs/gmail-speicher-freigeben.md)

## Warum keine Mail verloren geht

- ✅ **Nur Geprüftes.** Gelöscht wird nur, was gesichert und geprüft ist – unmittelbar vorher wird jede Mail noch einmal mit Datei und Server verglichen. Was nicht passt, bleibt unangetastet.
- 🎯 **Nur das Gewählte.** Endgültig gelöscht werden genau die gewählten Mails, keine anderen – auch im Papierkorb nicht. Jeder Lauf steht im Löschprotokoll. Automatisch nur, wenn du es einschaltest: ab Version 22 nach einer Regel („Mails älter als …“). Einschalten geht nur nach Vorschau und Bestätigung, danach löscht die App ohne Rückfrage, jedes Mal erst nach Sicherung und Prüfung.
- 📂 **Offenes Format.** Standard-`.eml`-Dateien, die nie verändert werden und die jedes Mailprogramm öffnet. Time Machine sichert sie mit.
- ↩️ **Jederzeit zurück.** Gelöschte Mails mit einem Klick wieder nach Gmail – mit Originaldatum, Labels und Markierungen.
- 🏠 **Alles bleibt bei dir.** Keine Cloud, kein Konto, keine Telemetrie. Optional verschlüsselt (AES-256).

## Was es kann

| | |
|---|---|
| <img src="docs/bilder/analysis-de-light.png" alt="Analyse" width="420"> | **Analyse** – wo steckt der Speicher? Nach Absender, Domain, Postfach, Jahr, Newsletter, großen Mails und Anhängen. [Mehr](docs/analyse.md) |
| <img src="docs/bilder/cleanup-de-light.png" alt="Aus Gmail löschen" width="420"> | **Aus Gmail löschen** mit Vorschau – nur Geprüftes, danach nur noch im Archiv, mit Löschprotokoll. [Mehr](docs/aufraeumen.md) |
| <img src="docs/bilder/invoices-de-light.png" alt="Rechnungen" width="420"> | **Rechnungen finden** und Belege als PDF sammeln – nur lokal. [Mehr](docs/rechnungen.md) |
| <img src="docs/bilder/restore-de-light.png" alt="Wiederherstellen" width="420"> | **Wiederherstellen** – zurück ins Postfach oder in ein anderes Konto (z. B. Gmail → iCloud). [Mehr](docs/wiederherstellen.md) |
| <img src="docs/bilder/setup-server-de-light.png" alt="Einrichtung" width="420"> | **Fast jeder Anbieter** – Gmail, iCloud und IMAP mit Vorlagen für GMX, WEB.DE, Telekom, STRATO, mailbox.org. [Mehr](docs/eigener-imap-server.md) |

Außerdem: offline lesen und suchen (⌘F), Konversationen, Anhänge mit Quick Look, Drucken und „Als PDF sichern“, abgeschirmte HTML-Ansicht ohne Zählpixel, regelmäßige Prüfung, Designs System/Hell/Dunkel/Dunkel Pro. Ab Version 22: „Automatisch sichern“ je Konto und Mitteilungen von macOS bei wichtigen Ereignissen (nur lokal, nur mit Anbietername).

## Loslegen

1. **Laden:** [Neueste Version](https://github.com/semmara/inbox-vault/releases/latest) (DMG) laden und die App in „Programme“ ziehen. Beim ersten Start einmal „Dennoch öffnen“ – [so geht's](docs/app-oeffnen.md).
2. **Konto einrichten:** App-Passwort anlegen ([Gmail](docs/gmail-app-passwort.md), [iCloud](docs/icloud-app-passwort.md)) oder [Serverdaten deines Anbieters](docs/eigener-imap-server.md) eintragen – [Anleitung](docs/konto-einrichten.md).
3. **Sichern:** Die erste Sicherung lädt alles, danach nur Neues – [Anleitung](docs/sichern.md).

## Anleitungen

**[Gmail-Speicher freigeben](docs/gmail-speicher-freigeben.md)** · [Konto einrichten](docs/konto-einrichten.md) · [Sichern](docs/sichern.md) · [Prüfen](docs/pruefen.md) · [Lesen](docs/lesen.md) · [Analyse](docs/analyse.md) · [Rechnungen](docs/rechnungen.md) · [Speicher freigeben](docs/aufraeumen.md) · [Wiederherstellen](docs/wiederherstellen.md) · [Exportieren](docs/exportieren.md) · [Verschlüsselung](docs/verschluesselung.md) · [Konto entfernen](docs/konto-entfernen.md) · [Datenschutz](docs/datenschutz.md) · [FAQ](docs/faq.md)

## Voraussetzungen

- Mac mit Apple Silicon oder Intel (Intel ab Version 21), **macOS 15 (Sequoia)** oder neuer
- Gmail, iCloud Mail oder ein IMAP-Postfach mit verschlüsselter Verbindung (SSL/TLS)
- Die App ist mit eigenem Zertifikat signiert, aber **nicht notarisiert** – macOS fragt beim ersten Start nach ([Anleitung](docs/app-oeffnen.md)).

## Datenschutz

Keine Telemetrie, keine Werbung, keine Konten. Passwörter liegen nur im Schlüsselbund deines Macs. Details: [Datenschutz](docs/datenschutz.md).

## English

**Gmail storage full? Free up space without losing a single email.** Inbox Vault backs up and verifies all your email on your Mac (Gmail, iCloud and other IMAP providers), then deletes what you choose from Gmail – the messages stay readable, searchable and restorable on your Mac. Free, no account, no tracking. The app and all guides are available in English and German. [Website (English)](https://semmara.github.io/inbox-vault/en/)

<a href="https://github.com/semmara/inbox-vault/releases/latest"><img alt="Download the latest version (macOS)" src="docs/bilder/laden-en.svg" width="300" height="56"></a>

---

© Rainer Semma · Alle Rechte vorbehalten ([Lizenz](LICENSE)) · Lizenzen der Fremdbibliotheken stehen in der App unter „Hilfe“.
