# Inbox Vault

Inbox Vault sichert deine E-Mails von **Gmail** und **iCloud** lokal auf deinem Mac und hilft dir danach, dein Postfach sicher aufzuräumen.

> **Status: frühe Entwicklung.** Ab Version 2 kann Inbox Vault Konten einrichten und Mails sichern (Gmail und iCloud), ab Version 4 prüft es die gesicherten Mails, ab Version 5 kannst du sie in der App lesen und durchsuchen, ab Version 6 zeigt eine Analyse, wo der Speicher steckt, ab Version 7 kannst du aufräumen, ab Version 9 Mails wiederherstellen und exportieren, ab Version 10 weist die App auf neue Versionen hin und prüft Archive regelmäßig, ab Version 11 lässt sich das Archiv eines neuen Kontos verschlüsseln. Alles andere unten ist noch geplant und kommt schrittweise.

## Funktionen

**Neu in Version 11**
- Archiv verschlüsseln: Bei der Einrichtung eines neuen Kontos kannst du das Archiv mit einem eigenen Passwort verschlüsseln (verschlüsseltes macOS-Disk-Image, AES-256). Standardmäßig aus, nur bei der Einrichtung wählbar. **Ohne das Passwort sind die gesicherten Mails nicht mehr lesbar.** Anleitung: [Archiv verschlüsseln](docs/verschluesselung.md).
- Neu: [Häufige Fragen (FAQ)](docs/faq.md). Die README ist gestrafft.
- Neues Archivformat 6. Beim ersten Start fragt die App, ob die Archive aktualisiert werden sollen. **Danach lassen sich die Archive nicht mehr mit Version 10 oder älter öffnen** (siehe unten).

**Ab Version 10**
- Hinweis auf neue Versionen: Höchstens einmal täglich fragt die App die öffentliche Versionsliste auf GitHub ab. Ist eine neuere da, erscheint unten in der Seitenleiste ein Download-Symbol. „Nach Updates suchen …“ im Menü „Inbox Vault“ prüft sofort. Es wird nichts automatisch installiert. Abschaltbar: Einstellungen → „Allgemein“. Details: [Datenschutz](docs/datenschutz.md).
- Teure Verbindungen: Über Hotspot, Mobilfunk oder bei „Geringe Datennutzung“ wartet die Sicherung („Trotzdem sichern“ möglich); bei einem Wechsel mitten im Lauf wird sie angehalten und später fortgesetzt. Abschaltbar: Einstellungen → „Sicherung“. Siehe [Sichern](docs/sichern.md).
- Regelmäßige Prüfung: Alle 30 Tage prüft die App jedes Archiv vollständig, solange sie geöffnet ist und der Mac am Netzteil hängt. Abschaltbar: Einstellungen → „Sicherung“. Siehe [Prüfen](docs/pruefen.md).
- Einstellungen mit zwei Reitern („Allgemein“, „Sicherung“), neues App-Symbol, App jetzt mit eigenem Zertifikat signiert (macOS fragt nach dem Update einmal je Konto erneut nach dem Schlüsselbund-Zugriff: „Immer erlauben“ wählen).

**Ab Version 9**
- Wiederherstellen: gesicherte Mails ins Postfach beim Anbieter zurücklegen, z. B. aufgeräumte Mails, einzelne Mails, Konversationen oder ganze Postfächer: [Anleitung](docs/wiederherstellen.md). Es wird nur hinzugefügt, auf dem Server wird nichts gelöscht oder verändert. Vorher gibt es immer eine Vorschau.
- Jede Mail wird unmittelbar vorher geprüft und byte-genau mit Original-Eingangsdatum und Markierungen zurückgelegt. Bei Gmail mit den gesicherten Labels, bei iCloud in den ursprünglichen Ordner. Doppelte werden übersprungen. Wiederherstellen in ein anderes Konto ist noch nicht möglich.
- Export als mbox (z. B. für Apple Mail oder Thunderbird) für eine Auswahl, eine Liste oder das ganze Konto; einzelne Mails als .eml.
- Weniger Schlüsselbund-Abfragen: Das Passwort wird je Konto nur einmal pro App-Start gelesen. Der Knopf bei der Aufräum-Regel heißt jetzt „Regel anwenden …“.

**Ab Version 7**
- Aufräumen: Mails auf dem Server in den Papierkorb des Anbieters legen, um Speicher freizugeben: [Anleitung](docs/aufraeumen.md). Auswahl in der Analyse, in der Mailliste (⌘⌫) oder mit der Regel „Mails älter als N Jahre“ unter „Aufräumen“ in der Seitenleiste.
- Vorher gibt es immer eine Vorschau. Nur gesicherte und geprüfte Mails kommen in Frage; jede Mail wird unmittelbar vorher noch einmal mit Mail-Datei und Server verglichen. Was nicht passt, bleibt unangetastet.
- Es wird nie endgültig gelöscht. Den Papierkorb leerst du selbst, erst dann wird Speicher frei. Das Archiv auf dem Mac bleibt vollständig. Jeder Lauf steht im Löschprotokoll.
- Analyse: neuer Schalter „Nur Mails auf dem Server“ und neue Übersichtszahl „Aufgeräumt“.

**Ab Version 6**
- Analyse: Je Konto gibt es in der Seitenleiste den Eintrag „Analyse“. Er zeigt, wo der Speicher steckt: nach „Absender“ (optional nach Domain zusammengefasst), „Postfächer“, „Jahre“, „Newsletter“, „Große Mails“ und „Anhänge“: [Anleitung](docs/analyse.md).
- Oben eine Übersicht mit Mails, Größe, Zeitraum und „Geprüft“. Tabellen sind sortierbar, „Mails anzeigen“ öffnet die passenden Mails.
- Die Analyse läuft lokal, verändert nichts und braucht keinen Netzwerkzugriff. Inbox Vault meldet dich nicht von Newslettern ab.

**Ab Version 5**
- Mails offline lesen: je Konto „Sicherung“, „Alle Mails“ und die Postfächer (bei Gmail Labels, bei iCloud Ordner) in der Seitenleiste, Mailliste mit Konversationen, Mailansicht mit Anhängen: [Anleitung](docs/lesen.md).
- Abgeschirmte Anzeige von HTML-Mails: kein JavaScript, nichts aus dem Internet (keine Zählpixel), Links öffnen erst nach Klick im Browser. „Mails an Design anpassen“ in den Einstellungen.
- Suche (⌘F) in Betreff, Beteiligten, Text und Anhangsnamen; Vorschau von Anhängen per Quick Look.
- „Gelesen“ und „Markiert“ zeigen den Stand der letzten Sicherung; beim Lesen ändert die App nichts am Postfach.

**Ab Version 4**
- Prüfung: Jede gesicherte Mail wird gegen Prüfsumme (SHA-256) und Größe geprüft, neue Mails automatisch nach jeder Sicherung, das ganze Archiv auf Knopfdruck („Archiv prüfen“). Nur geprüfte Mails gelten als gesichert: [Anleitung](docs/pruefen.md).
- Suchindex im Archiv (Ordner `index/`), lokal und jederzeit neu aufbaubar.

**Ab Version 2**
- Gmail- und iCloud-Konto einrichten: [Anleitung](docs/konto-einrichten.md).
- Mails per IMAP lokal sichern, jede Mail als Standard-.eml-Datei (RFC 5322), erst vollständig, danach nur Neues: [Anleitung](docs/sichern.md). Für die Sicherung verbindet sich die App nur lesend und verändert dein Postfach nicht.
- Konto wieder entfernen, ohne die gesicherten Mails zu löschen: [Anleitung](docs/konto-entfernen.md).
- Design wählbar: System, Hell, Dunkel, Dunkel Pro.

**Weiteres**
- Jedes Konto hat ein eigenes, unabhängiges Archiv. Optional verschlüsselt (ab Version 11, nur bei der Einrichtung wählbar, standardmäßig aus).
- Archive sind abwärtskompatibel: Neuere Versionen übernehmen ältere Archive (mit Rückfrage), ältere Versionen lehnen Archive neuerer Versionen mit Begründung ab.
- Lizenzhinweise der Fremdbibliotheken stehen in der App unter „Hilfe“.

## Voraussetzungen

- Mac mit Apple Silicon
- macOS 15 oder neuer (ab Version 2; Version 1 lief ab macOS 14)
- Gmail-Konto (mit App-Passwort) und/oder iCloud-Konto (mit app-spezifischem Passwort)

## Download und Installation

1. Lade die neueste `.dmg`-Datei unter [Releases](https://github.com/semmara/inbox-vault/releases) herunter.
2. Öffne die DMG-Datei und ziehe Inbox Vault in den Ordner **Programme**.
3. Die App ist noch nicht von Apple notarisiert. Beim ersten Öffnen musst du sie in den Systemeinstellungen freigeben: [Anleitung](docs/app-oeffnen.md).

Versionen sind einfache fortlaufende Nummern (1, 2, 3 …). Die Änderungen stehen im [Changelog](CHANGELOG.md).

### Update auf Version 11: Archiv aktualisieren

Beim ersten Start von Version 11 fragt die App, ob deine Archive aktualisiert werden sollen (Archivformat 6). Vorher legt sie eine Kopie der Verwaltungsdaten an. Deine Mails bleiben unverändert. Die Aktualisierung ist schnell; bei unverschlüsselten Archiven ändert sich nur die Formatnummer, der Suchindex wird nicht neu aufgebaut. Danach können Version 10 und älter diese Archive nicht mehr öffnen; sie lehnen sie mit einer Begründung ab. Eine Time-Machine-Sicherung vorher ist sinnvoll.

Außerdem fragt macOS nach dem Update wie bei jedem Update einmal je Konto nach dem Schlüsselbund-Zugriff. Wähle „Immer erlauben“.

Frühere Updates (Versionen 4, 7 und 9) funktionierten genauso: Die App fragt vor dem Aktualisieren nach, die Mails bleiben unverändert. Mehr dazu in den [FAQ](docs/faq.md) und im [Changelog](CHANGELOG.md).

## Einrichtung

Inbox Vault meldet sich mit einem Passwort an, das nur für diese App gilt. Es gibt keine Google-Anmeldung. Das Passwort wird im macOS-Schlüsselbund gespeichert.

- [Konto einrichten (Gmail und iCloud)](docs/konto-einrichten.md)
- [Archiv verschlüsseln](docs/verschluesselung.md)
- [Sichern](docs/sichern.md)
- [Gesicherte Mails prüfen](docs/pruefen.md)
- [Mails lesen und suchen](docs/lesen.md)
- [Wo steckt der Speicher? – Analyse](docs/analyse.md)
- [Aufräumen: Mails in den Papierkorb legen](docs/aufraeumen.md)
- [Wiederherstellen und exportieren](docs/wiederherstellen.md)
- [Konto entfernen](docs/konto-entfernen.md)
- [Gmail: App-Passwort erstellen](docs/gmail-app-passwort.md)
- [iCloud: App-spezifisches Passwort erstellen](docs/icloud-app-passwort.md)
- [Häufige Fragen (FAQ)](docs/faq.md)

## Datenschutz

Keine Telemetrie, kein Server des Entwicklers. Die App verbindet sich nur mit dem Mailserver deines Anbieters (für die Sicherung nur lesend, beim Aufräumen nur zum Verschieben in den Papierkorb, beim Wiederherstellen nur zum Hinzufügen von Mails) und prüft bei GitHub auf neue Versionen. Details: [Datenschutz](docs/datenschutz.md).

## Fehler melden

Bitte als [Issue](https://github.com/semmara/inbox-vault/issues) melden und die Vorlage nutzen. **Poste keine persönlichen Daten, keine Mailinhalte und keine Passwörter**, auch nicht in Screenshots. Dieses Repository ist öffentlich.

## Lizenz und Autor

Autor: Rainer Semma. Alle Rechte vorbehalten, der Quellcode ist nicht öffentlich. Siehe [LICENSE](LICENSE). Die Lizenzhinweise der verwendeten Fremdbibliotheken stehen in der App unter **Hilfe → „Lizenzhinweise“**.

---

## English (short)

**Inbox Vault** is a macOS app that backs up your Gmail and iCloud mail locally via IMAP, one standard .eml file per message, byte-exact. Every message is verified by checksum (SHA-256) and size. You can read and search your backups offline, see where your storage goes (analysis by sender, mailbox, year, newsletters, large messages), restore messages to your mailbox, and export them as mbox or .eml. Cleanup moves only backed-up, verified messages to your provider's trash, never deletes permanently, and always shows a preview first. From version 11 you can optionally encrypt the archive of a new account (encrypted macOS disk image, AES-256; chosen during account setup only). Without its password the backed-up mail cannot be read.

Requirements: a Mac with Apple Silicon and macOS 15 or newer; a Gmail app password and/or an iCloud app-specific password. The app is not yet notarized by Apple; see [docs/app-oeffnen.md](docs/app-oeffnen.md) (German).

Privacy: no telemetry and no developer server; the app only talks to your mail provider's IMAP server and checks GitHub for new versions (can be switched off).

Guides (German): [docs/konto-einrichten.md](docs/konto-einrichten.md), [docs/verschluesselung.md](docs/verschluesselung.md), [docs/faq.md](docs/faq.md). Download: [Releases](https://github.com/semmara/inbox-vault/releases). Please do not post personal data, mail content or passwords in issues.

Author: Rainer Semma. All rights reserved; source code is not public.
