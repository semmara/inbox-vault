# Häufige Fragen

## Mein Gmail-Speicher ist voll. Wie hilft Inbox Vault?
Es sichert und prüft zuerst alle Mails auf deinem Mac. Danach legst du gezielt große, alte oder unwichtige Mails in den Gmail-Papierkorb; nach dem Leeren ist der Speicher frei. Die Mails bleiben auf dem Mac lesbar und lassen sich jederzeit zurücklegen. Schritt für Schritt: [Gmail-Speicher freigeben](gmail-speicher-freigeben.md).

## Kann dabei eine Mail verloren gehen?
Inbox Vault räumt nur Mails auf, die gesichert und geprüft sind, vergleicht jede unmittelbar vorher noch einmal mit Datei und Server und legt sie nur in den Papierkorb – endgültig gelöscht wird erst, wenn du den Papierkorb leerst. Die gesicherten `.eml`-Dateien werden nie verändert. Sichere deinen Mac zusätzlich mit Time Machine, dann ist das Archiv selbst auch geschützt. Details: [Aufräumen](aufraeumen.md).

## Welche Anbieter werden unterstützt?
Gmail und iCloud, jeweils per IMAP mit einem App-Passwort. Ab Version 12 auch andere Anbieter mit IMAP, z. B. GMX, WEB.DE, Telekom, mailbox.org und STRATO. Siehe [Konto einrichten](konto-einrichten.md).

## Kann ich GMX, WEB.DE oder andere Anbieter sichern?
Ja, ab Version 12 über „Anderer Anbieter (IMAP)“. Bei GMX und WEB.DE schaltest du IMAP vorher in den Einstellungen ein, bei der Telekom brauchst du ein eigenes „Passwort für E-Mail-Programme“. Siehe [Eigener IMAP-Server](eigener-imap-server.md).

## Wie finde ich meine Rechnungen?
Ab Version 12 über den Eintrag „Rechnungen“ in der Seitenleiste. Die App sucht lokal nach Stichwörtern wie „Rechnung“ oder „Invoice“ in Betreff und Anhangsnamen. Das ist eine Heuristik, prüfe das Ergebnis selbst. Siehe [Rechnungen](rechnungen.md).

## Kann ich von Gmail nach iCloud umziehen?
Ja, ab Version 12: Richte das iCloud-Konto in der App ein und wähle beim Wiederherstellen aus dem Gmail-Archiv unter „Ziel:“ das iCloud-Konto. Die Mails kommen in Unterordner von „Inbox Vault Wiederhergestellt“; vorhandene Postfächer bleiben unberührt. Siehe [Wiederherstellen](wiederherstellen.md).

## Kann ich Mails als Dateien herausgeben oder drucken?
Ja: als mbox, als .eml-Dateien oder nur die Anhänge ([Exportieren](exportieren.md)). Einzelne Mails druckst du mit ⌘P oder sicherst sie als PDF ([Mails lesen](lesen.md)).

## Warum brauche ich ein App-Passwort?
Inbox Vault meldet sich nicht über Google oder Apple an, sondern mit einem Passwort, das nur für diese App gilt. Es lässt sich jederzeit widerrufen. Anleitungen: [Gmail](gmail-app-passwort.md), [iCloud](icloud-app-passwort.md).

## Wo liegen meine Mails?
Auf deinem Mac unter `~/Library/Application Support/Inbox Vault/Konten/<Adresse>/` (im Finder: **„Im Finder zeigen“**). Time Machine sichert den Ordner mit. Nur der Suchindex ist ausgenommen; er wird bei Bedarf neu aufgebaut. Siehe [Sichern](sichern.md).

## Kann ich die Mails auch ohne Inbox Vault lesen?
Ja. Jede Mail ist eine normale .eml-Datei. Außerdem kannst du als mbox exportieren (z. B. für Apple Mail oder Thunderbird): [Wiederherstellen und exportieren](wiederherstellen.md). Ein verschlüsseltes Archiv öffnest du per Doppelklick: [Verschlüsselung](verschluesselung.md).

## Löscht Inbox Vault Mails?
Nie endgültig. Nur wenn du selbst aufräumst, legt die App ausgewählte Mails in den Papierkorb des Anbieters, und zwar nur gesicherte und geprüfte. Den Papierkorb leerst du selbst. Siehe [Aufräumen](aufraeumen.md).

## Kann ich Aufgeräumtes zurückholen?
Ja, solange die Mail im Archiv liegt: Mit „Wiederherstellen“ legt die App sie ins Postfach zurück. Siehe [Wiederherstellen](wiederherstellen.md).

## Warum muss ich „Dennoch öffnen“ wählen?
Die App ist nicht von Apple notarisiert. Siehe [App öffnen](app-oeffnen.md).

## Warum fragt macOS nach einem Update nach dem Schlüsselbund?
Die App ist nicht mit einem Apple-Entwicklerzertifikat signiert. macOS fragt deshalb nach jedem Update einmal je Konto. Wähle **„Immer erlauben“**.

## Wie bekomme ich Updates?
Ist eine neue Version da, erscheint unten in der Seitenleiste ein Download-Symbol. Du kannst auch im Menü „Inbox Vault“ **„Nach Updates suchen …“** wählen. Lade die neue Version unter [Releases](https://github.com/semmara/inbox-vault/releases) herunter und ersetze die App im Ordner Programme. Es wird nichts automatisch installiert.

## Was passiert bei einem Update mit meinem Archiv?
Wenn sich das Archivformat ändert, fragt die App beim ersten Start nach. Vorher legt sie eine Kopie der Verwaltungsdaten an; die Mails bleiben unverändert. Ältere Versionen lehnen ein neueres Archiv mit Begründung ab. Eine Time-Machine-Sicherung vorher ist sinnvoll. Siehe [Änderungen](../CHANGELOG.md).

## Sichert die App über Hotspot oder Mobilfunk?
Nein, dort wartet die Sicherung, bis eine normale Verbindung besteht. Mit „Trotzdem sichern“ startest du sie dennoch. Siehe [Sichern](sichern.md).

## Kann ich die Verschlüsselung nachträglich einschalten?
Nein. Sie lässt sich nur bei der Einrichtung eines neuen Kontos wählen. Als Alternative verschlüsselt FileVault den ganzen Mac. Siehe [Verschlüsselung](verschluesselung.md).

## Ich habe das Archiv-Passwort vergessen.
Es lässt sich nicht wiederherstellen. Ohne Passwort sind die gesicherten Mails nicht lesbar. Mails, die noch beim Anbieter liegen, kannst du neu sichern: das gesperrte Konto [entfernen](konto-entfernen.md) und neu einrichten. **Aufgeräumte Mails, die beim Anbieter nicht mehr liegen, sind dann verloren** – deshalb das Passwort unbedingt sicher notieren.

## Sendet die App Daten?
Nein. Es gibt keine Telemetrie. Die App verbindet sich nur mit dem Mailserver deines Anbieters und prüft bei GitHub auf neue Versionen (abschaltbar). Siehe [Datenschutz](datenschutz.md).
