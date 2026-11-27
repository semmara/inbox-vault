# Inbox Vault

Inbox Vault sichert deine E-Mails von **Gmail** und **iCloud** lokal auf deinem Mac und hilft dir danach, dein Postfach sicher aufzuräumen.

> **Status: frühe Entwicklung.** Ab Version 2 kann Inbox Vault Konten einrichten und Mails sichern (Gmail und iCloud), ab Version 4 prüft es die gesicherten Mails. Alles andere unten ist noch geplant und kommt schrittweise.

## Funktionen

**Neu in Version 4**
- Prüfung: Jede gesicherte Mail wird gegen Prüfsumme (SHA-256) und Größe geprüft, neue Mails automatisch nach jeder Sicherung, das ganze Archiv auf Knopfdruck („Archiv prüfen“). Nur geprüfte Mails gelten als gesichert: [Anleitung](docs/pruefen.md).
- Suchindex im Archiv (Ordner `index/`), lokal und jederzeit neu aufbaubar. Eine Suchoberfläche gibt es noch nicht.
- Neues Archivformat 3. Beim ersten Start fragt die App, ob das Archiv aktualisiert werden soll. **Danach lässt sich das Archiv nicht mehr mit Version 2 oder 3 öffnen** (siehe unten).

**Verfügbar ab Version 2**
- Gmail- und iCloud-Konto einrichten: [Anleitung](docs/konto-einrichten.md).
- Mails per IMAP lokal sichern, jede Mail als Standard-.eml-Datei (RFC 5322), erst vollständig, danach nur Neues: [Anleitung](docs/sichern.md). Die App liest nur und verändert dein Postfach nicht.
- Konto wieder entfernen, ohne die gesicherten Mails zu löschen: [Anleitung](docs/konto-entfernen.md).
- Design wählbar: System, Hell, Dunkel, Dunkel Pro.

**Geplant: Sichern**
- Offline lesbar und durchsuchbar.
- Wiederherstellen ins Postfach.
- Export als mbox, z. B. für Thunderbird oder Apple Mail.

**Geplant: Aufräumen**
- Analyse nach Absender, Ordner/Label, Jahr, großen Anhängen und Newslettern.
- Gelöscht wird nur, was gesichert **und** per Prüfsumme geprüft ist, und nur in den Papierkorb des Anbieters. Den Papierkorb leerst du selbst.
- Löschprotokoll.

**Weiteres**
- Jedes Konto hat ein eigenes, unabhängiges Archiv. Optional verschlüsselt (verschlüsseltes macOS-Disk-Image), die Verschlüsselung ist noch geplant und standardmäßig aus.
- Archive sind abwärtskompatibel: Neuere Versionen übernehmen ältere Archive (mit Rückfrage), ältere Versionen lehnen Archive neuerer Versionen mit Begründung ab.
- Lizenzhinweise: In der App sind jetzt 9 Fremdbibliotheken aufgeführt (neu: GRDB.swift, MIT-Lizenz).

## Voraussetzungen

- Mac mit Apple Silicon
- macOS 15 oder neuer (ab Version 2; Version 1 lief ab macOS 14)
- Gmail-Konto (mit App-Passwort) und/oder iCloud-Konto (mit app-spezifischem Passwort)

## Download und Installation

1. Lade die neueste `.dmg`-Datei unter [Releases](https://github.com/semmara/inbox-vault/releases) herunter.
2. Öffne die DMG-Datei und ziehe Inbox Vault in den Ordner **Programme**.
3. Die App ist noch nicht von Apple notarisiert. Beim ersten Öffnen musst du sie in den Systemeinstellungen freigeben: [Anleitung](docs/app-oeffnen.md).

Versionen sind einfache fortlaufende Nummern (1, 2, 3 …). Die Änderungen stehen im [Changelog](CHANGELOG.md).

### Update auf Version 4: Archiv aktualisieren

Beim ersten Start von Version 4 fragt die App, ob dein Archiv aktualisiert werden soll (**„Archiv aktualisieren“**). Vorher legt sie eine Kopie der Verwaltungsdaten an. Deine Mails werden nicht verändert. Danach können Version 2 und 3 dieses Archiv nicht mehr öffnen; sie lehnen es mit einer Begründung ab. Es ist sinnvoll, vorher eine Time-Machine-Sicherung zu machen.

## Einrichtung

Inbox Vault meldet sich mit einem Passwort an, das nur für diese App gilt. Es gibt keine Google-Anmeldung. Das Passwort wird im macOS-Schlüsselbund gespeichert.

- [Konto einrichten (Gmail und iCloud)](docs/konto-einrichten.md)
- [Sichern](docs/sichern.md)
- [Gesicherte Mails prüfen](docs/pruefen.md)
- [Konto entfernen](docs/konto-entfernen.md)
- [Gmail: App-Passwort erstellen](docs/gmail-app-passwort.md)
- [iCloud: App-spezifisches Passwort erstellen](docs/icloud-app-passwort.md)

## Datenschutz

Keine Telemetrie, kein Server des Entwicklers. Die App verbindet sich nur mit dem Mailserver deines Anbieters und prüft bei GitHub auf neue Versionen. Details: [Datenschutz](docs/datenschutz.md).

## Fehler melden

Bitte als [Issue](https://github.com/semmara/inbox-vault/issues) melden und die Vorlage nutzen. **Poste keine persönlichen Daten, keine Mailinhalte und keine Passwörter**, auch nicht in Screenshots. Dieses Repository ist öffentlich.

## Lizenz und Autor

Autor: Rainer Semma. Alle Rechte vorbehalten, der Quellcode ist nicht öffentlich. Siehe [LICENSE](LICENSE). Die Lizenzhinweise der verwendeten Fremdbibliotheken stehen in der App unter **Hilfe → „Lizenzhinweise“**.

---

## English (short)

**Inbox Vault** is a macOS app that backs up your Gmail and iCloud mail locally via IMAP (one standard .eml file per message, byte-exact), and later lets you clean up your mailbox. Only items that are backed up and verified by checksum are moved, and only to the provider's trash, which you empty yourself. It requires a Mac with Apple Silicon and macOS 15 or newer (from version 2; version 1 ran on macOS 14).

Status: early development. From version 2 you can add Gmail and iCloud accounts and back up mail (read-only: your mailbox is never changed). New in version 4: every backed-up message is verified against its checksum (SHA-256) and size, automatically after each backup or for the whole archive via "Archiv prüfen"; only verified messages count as backed up. A local search index is built inside the archive (no search interface yet). Version 4 uses archive format 3: on first launch the app asks whether to update your archive (a copy of the management data is made first, mail files are not changed). Afterwards versions 2 and 3 can no longer open that archive, so a Time Machine backup beforehand is advisable. Cleanup, offline reading, restore and export are still planned. Guides (German): [docs/konto-einrichten.md](docs/konto-einrichten.md), [docs/sichern.md](docs/sichern.md), [docs/pruefen.md](docs/pruefen.md). Third-party license notices are in the app under Help. No telemetry and no developer server: the app only talks to your mail provider's IMAP server and checks GitHub for new versions. Sign-in uses an app password (Gmail) or app-specific password (iCloud), stored in the macOS Keychain.

The app is not yet notarized by Apple; see [docs/app-oeffnen.md](docs/app-oeffnen.md) (German). Download: [Releases](https://github.com/semmara/inbox-vault/releases). Please do not post personal data, mail content or passwords in issues.

Author: Rainer Semma. All rights reserved; source code is not public.
