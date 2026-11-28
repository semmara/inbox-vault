<p align="center">
  <img src="docs/bilder/icon.png" alt="" width="128" height="128">
</p>

<h1 align="center">Inbox Vault</h1>

<p align="center">
  <strong>Deine Mails. Auf deinem Mac.</strong><br>
  E-Mails von Gmail, iCloud und anderen IMAP-Anbietern lokal sichern – geprüft, lesbar, durchsuchbar.<br>
  Danach das Postfach aufräumen, ohne eine Mail zu verlieren.
</p>

<p align="center">
  <a href="https://github.com/semmara/inbox-vault/releases/latest"><img alt="Neueste Version laden (macOS)" src="docs/bilder/laden-de.svg" width="300" height="56"></a>
</p>

<p align="center">
  <a href="https://semmara.github.io/inbox-vault/">Website</a> ·
  <a href="https://semmara.github.io/inbox-vault/#anleitungen">Anleitungen</a> ·
  <a href="docs/faq.md">FAQ</a> ·
  <a href="CHANGELOG.md">Änderungen</a> ·
  <a href="#english">English</a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/bilder/mails-de-dark.png">
  <img alt="Inbox Vault mit Mailliste, geöffneter Rechnung und Seitenleiste" src="docs/bilder/mails-de-light.png">
</picture>

## Warum Inbox Vault?

- 🔒 **Nichts geht verloren.** Jede Mail wird als normale `.eml`-Datei gesichert und per Prüfsumme kontrolliert. Aufgeräumt wird nur Gesichertes und Geprüftes – und nur in den Papierkorb des Anbieters.
- 🏠 **Alles bleibt bei dir.** Keine Cloud, kein Konto, keine Telemetrie. Die App spricht nur mit deinem Mailserver (und fragt auf Wunsch täglich nach Updates).
- 📂 **Offenes Format.** Standard-`.eml`-Dateien, Export als mbox, `.eml`-Dateien oder Anhänge.
- 🔑 **Optional verschlüsselt.** Archiv in einem verschlüsselten Disk-Image (AES-256), auch ohne App lesbar.

## Was es kann

| | |
|---|---|
| <img src="docs/bilder/analysis-de-light.png" alt="Analyse" width="420"> | **Analyse** – wo steckt der Speicher? Nach Absender, Domain, Postfach, Jahr, Newsletter, großen Mails und Anhängen. [Mehr](docs/analyse.md) |
| <img src="docs/bilder/cleanup-de-light.png" alt="Aufräumen" width="420"> | **Aufräumen** mit Vorschau – nur Geprüftes, nur in den Papierkorb, mit Löschprotokoll. [Mehr](docs/aufraeumen.md) |
| <img src="docs/bilder/invoices-de-light.png" alt="Rechnungen" width="420"> | **Rechnungen finden** und Belege als PDF sammeln – nur lokal. [Mehr](docs/rechnungen.md) |
| <img src="docs/bilder/restore-de-light.png" alt="Wiederherstellen" width="420"> | **Wiederherstellen** – zurück ins Postfach oder in ein anderes Konto (z. B. Gmail → iCloud). [Mehr](docs/wiederherstellen.md) |
| <img src="docs/bilder/setup-server-de-light.png" alt="Einrichtung" width="420"> | **Fast jeder Anbieter** – Gmail, iCloud und IMAP mit Vorlagen für GMX, WEB.DE, Telekom, STRATO, mailbox.org. [Mehr](docs/eigener-imap-server.md) |

Außerdem: offline lesen und suchen (⌘F), Konversationen, Anhänge mit Quick Look, Drucken und „Als PDF sichern“, abgeschirmte HTML-Ansicht ohne Zählpixel, regelmäßige Prüfung, Designs System/Hell/Dunkel/Dunkel Pro.

## In drei Schritten

1. **Laden:** [Neueste Version](https://github.com/semmara/inbox-vault/releases/latest) (DMG) laden und die App in „Programme“ ziehen. Beim ersten Start einmal „Dennoch öffnen“ – [so geht's](docs/app-oeffnen.md).
2. **Konto einrichten:** App-Passwort anlegen ([Gmail](docs/gmail-app-passwort.md), [iCloud](docs/icloud-app-passwort.md)) oder [Serverdaten deines Anbieters](docs/eigener-imap-server.md) eintragen – [Anleitung](docs/konto-einrichten.md).
3. **Sichern:** Die erste Sicherung lädt alles, danach nur Neues – [Anleitung](docs/sichern.md).

## Anleitungen

[Konto einrichten](docs/konto-einrichten.md) · [Sichern](docs/sichern.md) · [Prüfen](docs/pruefen.md) · [Lesen](docs/lesen.md) · [Analyse](docs/analyse.md) · [Rechnungen](docs/rechnungen.md) · [Aufräumen](docs/aufraeumen.md) · [Wiederherstellen](docs/wiederherstellen.md) · [Exportieren](docs/exportieren.md) · [Verschlüsselung](docs/verschluesselung.md) · [Konto entfernen](docs/konto-entfernen.md) · [Datenschutz](docs/datenschutz.md) · [FAQ](docs/faq.md)

## Voraussetzungen

- Mac mit Apple Silicon, **macOS 15 (Sequoia)** oder neuer
- Gmail, iCloud Mail oder ein IMAP-Postfach mit verschlüsselter Verbindung (SSL/TLS)
- Die App ist mit eigenem Zertifikat signiert, aber **nicht notarisiert** – macOS fragt beim ersten Start nach ([Anleitung](docs/app-oeffnen.md)).

## Datenschutz

Keine Telemetrie, keine Werbung, keine Konten. Passwörter liegen nur im Schlüsselbund deines Macs. Details: [Datenschutz](docs/datenschutz.md).

## English

**Inbox Vault** backs up email from Gmail, iCloud and other IMAP providers locally on your Mac – verified, readable and searchable – and then helps you clean up your mailbox without losing a single message. Free, no account, no tracking. The app is available in English and German; the detailed guides are in German. [Website (English)](https://semmara.github.io/inbox-vault/en/)

<a href="https://github.com/semmara/inbox-vault/releases/latest"><img alt="Download the latest version (macOS)" src="docs/bilder/laden-en.svg" width="300" height="56"></a>

---

© Rainer Semma · Alle Rechte vorbehalten ([Lizenz](LICENSE)) · Lizenzen der Fremdbibliotheken stehen in der App unter „Hilfe“.
