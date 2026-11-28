# Inbox Vault

Inbox Vault sichert deine E-Mails von **Gmail** und **iCloud** lokal auf deinem Mac und hilft dir danach, dein Postfach sicher aufzuräumen.

> **Status: frühe Entwicklung.** Ab Version 2 kann Inbox Vault Konten einrichten und Mails sichern (Gmail und iCloud), ab Version 4 prüft es die gesicherten Mails, ab Version 5 kannst du sie in der App lesen und durchsuchen, ab Version 6 zeigt eine Analyse, wo der Speicher steckt, ab Version 7 kannst du aufräumen, ab Version 9 Mails wiederherstellen und exportieren, ab Version 10 weist die App auf neue Versionen hin und prüft Archive regelmäßig. Alles andere unten ist noch geplant und kommt schrittweise.

## Funktionen

**Neu in Version 10**
- Hinweis auf neue Versionen: Höchstens einmal täglich fragt die App die öffentliche Versionsliste auf GitHub ab. Ist eine neuere da, erscheint unten in der Seitenleiste ein Download-Symbol. „Nach Updates suchen …“ im Menü „Inbox Vault“ prüft sofort. Es wird nichts automatisch installiert. Abschaltbar: Einstellungen → „Allgemein“. Details: [Datenschutz](docs/datenschutz.md).
- Teure Verbindungen: Über Hotspot, Mobilfunk oder bei „Geringe Datennutzung“ wartet die Sicherung („Trotzdem sichern“ möglich); bei einem Wechsel mitten im Lauf wird sie angehalten und später fortgesetzt. Abschaltbar: Einstellungen → „Sicherung“. Siehe [Sichern](docs/sichern.md).
- Regelmäßige Prüfung: Alle 30 Tage prüft die App jedes Archiv vollständig, solange sie geöffnet ist und der Mac am Netzteil hängt. Abschaltbar: Einstellungen → „Sicherung“. Siehe [Prüfen](docs/pruefen.md).
- Einstellungen mit zwei Reitern („Allgemein“, „Sicherung“), neues App-Symbol, App jetzt mit eigenem Zertifikat signiert (macOS fragt nach dem Update einmal je Konto erneut nach dem Schlüsselbund-Zugriff: „Immer erlauben“ wählen).
- Das Archivformat bleibt 5, eine Archiv-Aktualisierung ist nicht nötig.

**Ab Version 9**
- Wiederherstellen: gesicherte Mails ins Postfach beim Anbieter zurücklegen, z. B. aufgeräumte Mails, einzelne Mails, Konversationen oder ganze Postfächer: [Anleitung](docs/wiederherstellen.md). Es wird nur hinzugefügt, auf dem Server wird nichts gelöscht oder verändert. Vorher gibt es immer eine Vorschau.
- Jede Mail wird unmittelbar vorher geprüft und byte-genau mit Original-Eingangsdatum und Markierungen zurückgelegt. Bei Gmail mit den gesicherten Labels, bei iCloud in den ursprünglichen Ordner. Doppelte werden übersprungen. Wiederherstellen in ein anderes Konto ist noch nicht möglich.
- Export als mbox (z. B. für Apple Mail oder Thunderbird) für eine Auswahl, eine Liste oder das ganze Konto; einzelne Mails als .eml.
- Weniger Schlüsselbund-Abfragen: Das Passwort wird je Konto nur einmal pro App-Start gelesen. Der Knopf bei der Aufräum-Regel heißt jetzt „Regel anwenden …“.
- Neues Archivformat 5. Beim ersten Start fragt die App, ob das Archiv aktualisiert werden soll. **Danach lässt sich das Archiv nicht mehr mit Version 8 oder älter öffnen** (siehe unten).

**Ab Version 7**
- Aufräumen: Mails auf dem Server in den Papierkorb des Anbieters legen, um Speicher freizugeben: [Anleitung](docs/aufraeumen.md). Auswahl in der Analyse, in der Mailliste (⌘⌫) oder mit der Regel „Mails älter als N Jahre“ unter „Aufräumen“ in der Seitenleiste.
- Vorher gibt es immer eine Vorschau. Nur gesicherte und geprüfte Mails kommen in Frage; jede Mail wird unmittelbar vorher noch einmal mit Mail-Datei und Server verglichen. Was nicht passt, bleibt unangetastet.
- Es wird nie endgültig gelöscht. Den Papierkorb leerst du selbst, erst dann wird Speicher frei. Das Archiv auf dem Mac bleibt vollständig. Jeder Lauf steht im Löschprotokoll.
- Analyse: neuer Schalter „Nur Mails auf dem Server“ und neue Übersichtszahl „Aufgeräumt“.
- Neues Archivformat 4. Beim ersten Start fragt die App, ob das Archiv aktualisiert werden soll. **Danach lässt sich das Archiv nicht mehr mit Version 6 oder älter öffnen** (siehe unten).

**Ab Version 6**
- Analyse: Je Konto gibt es in der Seitenleiste den Eintrag „Analyse“. Er zeigt, wo der Speicher steckt: nach „Absender“ (optional nach Domain zusammengefasst), „Postfächer“, „Jahre“, „Newsletter“, „Große Mails“ und „Anhänge“: [Anleitung](docs/analyse.md).
- Oben eine Übersicht mit Mails, Größe, Zeitraum und „Geprüft“. Tabellen sind sortierbar, „Mails anzeigen“ öffnet die passenden Mails.
- Die Analyse läuft lokal, verändert nichts und braucht keinen Netzwerkzugriff. Inbox Vault meldet dich nicht von Newslettern ab. Ab Version 7 kannst du daraus aufräumen.

**Ab Version 5**
- Mails offline lesen: je Konto „Sicherung“, „Alle Mails“ und die Postfächer (bei Gmail Labels, bei iCloud Ordner) in der Seitenleiste, Mailliste mit Konversationen, Mailansicht mit Anhängen: [Anleitung](docs/lesen.md).
- Abgeschirmte Anzeige von HTML-Mails: kein JavaScript, nichts aus dem Internet (keine Zählpixel), Links öffnen erst nach Klick im Browser. „Mails an Design anpassen“ in den Einstellungen.
- Suche (⌘F) in Betreff, Beteiligten, Text und Anhangsnamen; Vorschau von Anhängen per Quick Look.
- „Gelesen“ und „Markiert“ zeigen den Stand der letzten Sicherung; beim Lesen ändert die App nichts am Postfach.
- Der Suchindex wird beim ersten Start automatisch neu aufgebaut. Das Archivformat bleibt 3, eine Archiv-Aktualisierung ist nicht nötig.

**Ab Version 4**
- Prüfung: Jede gesicherte Mail wird gegen Prüfsumme (SHA-256) und Größe geprüft, neue Mails automatisch nach jeder Sicherung, das ganze Archiv auf Knopfdruck („Archiv prüfen“). Nur geprüfte Mails gelten als gesichert: [Anleitung](docs/pruefen.md).
- Suchindex im Archiv (Ordner `index/`), lokal und jederzeit neu aufbaubar.
- Neues Archivformat 3. Beim ersten Start fragt die App, ob das Archiv aktualisiert werden soll. **Danach lässt sich das Archiv nicht mehr mit Version 2 oder 3 öffnen** (siehe unten).

**Verfügbar ab Version 2**
- Gmail- und iCloud-Konto einrichten: [Anleitung](docs/konto-einrichten.md).
- Mails per IMAP lokal sichern, jede Mail als Standard-.eml-Datei (RFC 5322), erst vollständig, danach nur Neues: [Anleitung](docs/sichern.md). Für die Sicherung verbindet sich die App nur lesend und verändert dein Postfach nicht.
- Konto wieder entfernen, ohne die gesicherten Mails zu löschen: [Anleitung](docs/konto-entfernen.md).
- Design wählbar: System, Hell, Dunkel, Dunkel Pro.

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

### Update auf Version 9: Archiv aktualisieren

Beim ersten Start von Version 9 fragt die App, ob dein Archiv aktualisiert werden soll (Archivformat 5). Vorher legt sie eine Kopie der Verwaltungsdaten an. Deine Mails bleiben unverändert. Die Aktualisierung ist schnell, der Suchindex muss nicht neu aufgebaut werden. Danach können Version 8 und älter dieses Archiv nicht mehr öffnen; sie lehnen es mit einer Begründung ab. Eine Time-Machine-Sicherung vorher ist sinnvoll.

Außerdem fragt macOS nach dem Update einmal erneut nach dem Schlüsselbund-Zugriff, weil die App nicht mit einem Apple-Entwicklerzertifikat signiert ist. Wähle „Immer erlauben“, dann fragt die App danach nur einmal pro Start.

### Update auf Version 7: Archiv aktualisieren

Beim ersten Start von Version 7 fragt die App, ob dein Archiv aktualisiert werden soll (Archivformat 4, Ordner für das Löschprotokoll). Vorher legt sie eine Kopie der Verwaltungsdaten an. Deine Mails bleiben unverändert. Danach wird der Suchindex einmal neu aufgebaut und alle Mails werden geprüft; das kann einige Minuten dauern. Danach können Version 6 und älter dieses Archiv nicht mehr öffnen; sie lehnen es mit einer Begründung ab. Eine Time-Machine-Sicherung vorher ist sinnvoll.

### Update auf Version 4: Archiv aktualisieren

Beim ersten Start von Version 4 fragt die App, ob dein Archiv aktualisiert werden soll (**„Archiv aktualisieren“**). Vorher legt sie eine Kopie der Verwaltungsdaten an. Deine Mails werden nicht verändert. Danach können Version 2 und 3 dieses Archiv nicht mehr öffnen; sie lehnen es mit einer Begründung ab. Es ist sinnvoll, vorher eine Time-Machine-Sicherung zu machen.

## Einrichtung

Inbox Vault meldet sich mit einem Passwort an, das nur für diese App gilt. Es gibt keine Google-Anmeldung. Das Passwort wird im macOS-Schlüsselbund gespeichert.

- [Konto einrichten (Gmail und iCloud)](docs/konto-einrichten.md)
- [Sichern](docs/sichern.md)
- [Gesicherte Mails prüfen](docs/pruefen.md)
- [Mails lesen und suchen](docs/lesen.md)
- [Wo steckt der Speicher? – Analyse](docs/analyse.md)
- [Aufräumen: Mails in den Papierkorb legen](docs/aufraeumen.md)
- [Wiederherstellen und exportieren](docs/wiederherstellen.md)
- [Konto entfernen](docs/konto-entfernen.md)
- [Gmail: App-Passwort erstellen](docs/gmail-app-passwort.md)
- [iCloud: App-spezifisches Passwort erstellen](docs/icloud-app-passwort.md)

## Datenschutz

Keine Telemetrie, kein Server des Entwicklers. Die App verbindet sich nur mit dem Mailserver deines Anbieters (für die Sicherung nur lesend, beim Aufräumen nur zum Verschieben in den Papierkorb, beim Wiederherstellen nur zum Hinzufügen von Mails) und prüft bei GitHub auf neue Versionen. Details: [Datenschutz](docs/datenschutz.md).

## Fehler melden

Bitte als [Issue](https://github.com/semmara/inbox-vault/issues) melden und die Vorlage nutzen. **Poste keine persönlichen Daten, keine Mailinhalte und keine Passwörter**, auch nicht in Screenshots. Dieses Repository ist öffentlich.

## Lizenz und Autor

Autor: Rainer Semma. Alle Rechte vorbehalten, der Quellcode ist nicht öffentlich. Siehe [LICENSE](LICENSE). Die Lizenzhinweise der verwendeten Fremdbibliotheken stehen in der App unter **Hilfe → „Lizenzhinweise“**.

---

## English (short)

**Inbox Vault** is a macOS app that backs up your Gmail and iCloud mail locally via IMAP (one standard .eml file per message, byte-exact), and lets you clean up your mailbox (from version 7). Only messages that are backed up and verified by checksum are moved, and only to the provider's trash, which you empty yourself. It requires a Mac with Apple Silicon and macOS 15 or newer (from version 2; version 1 ran on macOS 14).

Status: early development. From version 2 you can add Gmail and iCloud accounts and back up mail (the backup connection is read-only and never changes your mailbox). New in version 4: every backed-up message is verified against its checksum (SHA-256) and size, automatically after each backup or for the whole archive via "Archiv prüfen"; only verified messages count as backed up. Version 4 uses archive format 3: on first launch the app asks whether to update your archive (a copy of the management data is made first, mail files are not changed). Afterwards versions 2 and 3 can no longer open that archive, so a Time Machine backup beforehand is advisable. New in version 5: you can read and search your backed-up mail offline in the app (sidebar per account with "Sicherung", "Alle Mails" and the mailboxes: Gmail labels or iCloud folders; conversation view; full-text search with Cmd-F; attachment preview via Quick Look). HTML mail is shown shielded: no JavaScript and nothing loaded from the internet (no remote images or tracking pixels); links open in your default browser only after you click. Read and flagged states reflect the last backup; reading never changes your mailbox. On first launch of version 5 the search index is rebuilt automatically; the archive format stays 3, so no archive update is needed (version 4 can still open the archive but reports that the search index comes from a newer version). New in version 6: an analysis per account ("Analyse" in the sidebar) shows where your storage goes: by sender (optionally grouped by domain), mailbox (labels/folders; a message counts in every mailbox it is in, so the sum can exceed the total), year (with bar chart), newsletters (detected via the List-Id or List-Unsubscribe headers; an icon shows that the sender offers unsubscribing, but Inbox Vault does not unsubscribe for you), large messages and attachments. An overview shows messages, size, date range and how many are verified. Tables are sortable and show at most the 1000 largest entries; "Mails anzeigen" opens the matching messages. Size means the size of the backed-up messages. The analysis is local, changes nothing and needs no network access. New in version 7: cleanup. You can move messages on the server to your provider's trash to free up space, chosen from the analysis, from a message list (Cmd-Backspace) or with a rule "older than N years" under "Aufräumen" in the sidebar (the rule never runs automatically). A preview always comes first and shows count, size, affected mailboxes and exclusions (not yet verified, already cleaned up, starred; starred messages are excluded by default). Only backed-up and verified messages qualify; right before moving, each message file is checked again (SHA-256 and size) and compared with the server (size, internal date, start of the message, Gmail ID for Gmail). Anything that does not match is left untouched and reported with a reason. Messages are only moved to the provider's trash, never deleted permanently; you empty the trash yourself, and only then storage is freed (Gmail and iCloud empty the trash after 30 days). The archive on your Mac stays complete, cleaned-up messages remain readable and searchable, and each run is recorded in a deletion log (log/cleanup.jsonl). Backup still connects read-only; only cleanup opens a separate connection that can do nothing but move the selected messages to the trash. Version 7 uses archive format 4: on first launch the app asks whether to update your archive (a copy of the management data is made first, mail files are not changed), then rebuilds the search index and verifies all messages, which can take a few minutes. Afterwards version 6 and older can no longer open that archive. New in version 9: restore and export. Restore puts backed-up messages back into your mailbox (cleaned-up messages, a selection, conversations or whole mailboxes; a preview comes first). It only adds: nothing on the server is deleted, moved or changed. Each message is verified (SHA-256 and size) right before and restored byte-exact with its original date and the read, flagged and answered states. Gmail: "All Mail" with the backed-up labels; iCloud: the original folder. Duplicates are skipped; restoring into a different account is not possible yet. Export: mbox (for Apple Mail, Thunderbird) for a selection, a list or the whole account, and single messages as .eml. Version 9 also reads the keychain password only once per account and app launch, and uses archive format 5 (the app asks before updating; afterwards version 8 and older can no longer open the archive). Guides (German): [docs/konto-einrichten.md](docs/konto-einrichten.md), [docs/sichern.md](docs/sichern.md), [docs/pruefen.md](docs/pruefen.md), [docs/lesen.md](docs/lesen.md), [docs/analyse.md](docs/analyse.md), [docs/aufraeumen.md](docs/aufraeumen.md), [docs/wiederherstellen.md](docs/wiederherstellen.md). Third-party license notices are in the app under Help. No telemetry and no developer server: the app only talks to your mail provider's IMAP server and checks GitHub for new versions. Version 10 adds a download hint for new versions (at most one daily request to GitHub's public release list, nothing installed automatically), pauses backups on expensive connections (hotspot, cellular, Low Data Mode) and verifies each archive in full every 30 days while the app is open and the Mac is on power; both can be switched off in Settings. The archive format stays 5. Sign-in uses an app password (Gmail) or app-specific password (iCloud), stored in the macOS Keychain.

The app is not yet notarized by Apple; see [docs/app-oeffnen.md](docs/app-oeffnen.md) (German). Download: [Releases](https://github.com/semmara/inbox-vault/releases). Please do not post personal data, mail content or passwords in issues.

Author: Rainer Semma. All rights reserved; source code is not public.
