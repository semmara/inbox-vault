# Inbox Vault

Inbox Vault sichert deine E-Mails von **Gmail** und **iCloud** lokal auf deinem Mac und hilft dir danach, dein Postfach sicher aufzuräumen.

> **Status: frühe Entwicklung.** Release 1 ist nur ein Grundgerüst (Seitenleiste, Design-Auswahl, Versionsanzeige) und hat noch keine Sicherungsfunktion. Die Funktionen unten kommen schrittweise.

## Funktionen (geplant, in Entwicklung)

**Sichern**
- Mails per IMAP lokal sichern, jede Mail als Standard-.eml-Datei (RFC 5322), byte-genau.
- Offline lesbar und durchsuchbar.
- Wiederherstellen ins Postfach.
- Export als mbox, z. B. für Thunderbird oder Apple Mail.

**Aufräumen**
- Analyse nach Absender, Ordner/Label, Jahr, großen Anhängen und Newslettern.
- Gelöscht wird nur, was gesichert **und** per Prüfsumme geprüft ist, und nur in den Papierkorb des Anbieters. Den Papierkorb leerst du selbst.
- Löschprotokoll.

**Weiteres**
- Jedes Konto hat ein eigenes, unabhängiges Archiv. Optional verschlüsselt (verschlüsseltes macOS-Disk-Image), standardmäßig aus.
- Design wählbar: System, Hell, Dunkel, Dunkel Pro.
- Archive sind abwärtskompatibel: Neuere Versionen übernehmen ältere Archive automatisch (mit Rückfrage), ältere Versionen lehnen Archive neuerer Versionen mit Begründung ab.

## Voraussetzungen

- Mac mit Apple Silicon
- macOS 14 oder neuer
- Gmail-Konto (mit App-Passwort) und/oder iCloud-Konto (mit app-spezifischem Passwort)

## Download und Installation

1. Lade die neueste `.dmg`-Datei unter [Releases](https://github.com/semmara/inbox-vault/releases) herunter.
2. Öffne die DMG-Datei und ziehe Inbox Vault in den Ordner **Programme**.
3. Die App ist noch nicht von Apple notarisiert. Beim ersten Öffnen musst du sie in den Systemeinstellungen freigeben: [Anleitung](docs/app-oeffnen.md).

Versionen sind einfache fortlaufende Nummern (1, 2, 3 …). Die Änderungen stehen im [Changelog](CHANGELOG.md).

## Einrichtung

Inbox Vault meldet sich mit einem Passwort an, das nur für diese App gilt. Es gibt keine Google-Anmeldung. Das Passwort wird im macOS-Schlüsselbund gespeichert.

- [Gmail: App-Passwort erstellen](docs/gmail-app-passwort.md)
- [iCloud: App-spezifisches Passwort erstellen](docs/icloud-app-passwort.md)

## Datenschutz

Keine Telemetrie, kein Server des Entwicklers. Die App verbindet sich nur mit dem Mailserver deines Anbieters und prüft bei GitHub auf neue Versionen. Details: [Datenschutz](docs/datenschutz.md).

## Fehler melden

Bitte als [Issue](https://github.com/semmara/inbox-vault/issues) melden und die Vorlage nutzen. **Poste keine persönlichen Daten, keine Mailinhalte und keine Passwörter**, auch nicht in Screenshots. Dieses Repository ist öffentlich.

## Lizenz und Autor

Autor: Rainer Semma. Alle Rechte vorbehalten, der Quellcode ist nicht öffentlich. Siehe [LICENSE](LICENSE).

---

## English (short)

**Inbox Vault** is a macOS app that backs up your Gmail and iCloud mail locally via IMAP (one standard .eml file per message, byte-exact), and later lets you clean up your mailbox. Only items that are backed up and verified by checksum are moved, and only to the provider's trash, which you empty yourself. It requires a Mac with Apple Silicon and macOS 14 or newer.

Status: early development. Release 1 is only an app skeleton with no backup function yet. No telemetry and no developer server: the app only talks to your mail provider's IMAP server and checks GitHub for new versions. Sign-in uses an app password (Gmail) or app-specific password (iCloud), stored in the macOS Keychain.

The app is not yet notarized by Apple; see [docs/app-oeffnen.md](docs/app-oeffnen.md) (German). Download: [Releases](https://github.com/semmara/inbox-vault/releases). Please do not post personal data, mail content or passwords in issues.

Author: Rainer Semma. All rights reserved; source code is not public.
