# Häufige Fragen

## Mein Gmail-Speicher ist voll. Wie hilft Inbox Vault?
Es sichert und prüft zuerst alle Mails auf deinem Mac. Danach löschst du gezielt große, alte oder unwichtige Mails aus Gmail („Aus Gmail löschen …“); im Standard ist der Speicher gleich frei. Die Mails bleiben auf dem Mac lesbar und lassen sich jederzeit zurücklegen. Schritt für Schritt: [Gmail-Speicher freigeben](gmail-speicher-freigeben.md).

## Kann dabei eine Mail verloren gehen?
Inbox Vault löscht nur Mails, die gesichert und geprüft sind, und vergleicht jede unmittelbar vorher noch einmal mit Datei und Server. Was nicht passt, bleibt auf dem Server. Im Standard werden genau die gewählten Mails auf dem Server endgültig gelöscht; danach liegen sie nur noch im Archiv auf deinem Mac. Sollen sie stattdessen nur in den Papierkorb (30 Tage zurückholbar), stellst du das unter Einstellungen → „Sicherung“ → „Gelöschte Mails“ um. Die gesicherten `.eml`-Dateien werden nie verändert. Sichere deinen Mac zusätzlich mit Time Machine, denn gelöschte Mails liegen danach nur noch im Archiv. Details: [Speicher freigeben](aufraeumen.md).

## Das Löschen endete mit einem Fehler. Was nun?
Verloren ist nichts: Die Mails sind im Archiv. Ab Version 23 macht die App nach einem Serverfehler selbst weiter. Was ein früherer Lauf mit „Sofort endgültig löschen“ im Papierkorb gelassen hat, steht auf der Seite „Speicher freigeben“ unter „Im Papierkorb verblieben“ und lässt sich dort nach einer Vorschau endgültig löschen. Bis Version 24 galt das nur für Mails, deren Kennung der Server genannt hat. Ab Version 25 bietet die App bei Gmail auch Mails ohne gemeldete Kennung an, nachdem sie jede einzeln nachgewiesen hat; ab Version 26 löscht sie diese meist gleich am Ende desselben Laufs. Was sich nicht nachweisen lässt, löscht Gmail mit seinem Papierkorb nach 30 Tagen. Siehe [Im Papierkorb verblieben](aufraeumen.md#im-papierkorb-verblieben-ab-version-23).

## Warum liegen nach dem Löschen noch Mails im Papierkorb?
Gmail beantwortet das Verschieben in den Papierkorb manchmal mit „System Error“, führt es aber trotzdem aus. Dann kennt die App die Kennung der Mails im Papierkorb nicht und löscht sie nicht gleich endgültig. Ab Version 26 weist sie diese Mails bei Gmail am Ende desselben Laufs einzeln nach und löscht sie meist gleich (frühestens 60 Sekunden nach dem letzten Fehler; auch bei der automatischen Löschregel). Bleibt etwas liegen, zeigt das Löschprotokoll ein orangefarbenes Papierkorb-Zeichen und macOS meldet es. Du findest es unter „Speicher freigeben“ → „Im Papierkorb verblieben“ und löschst es dort ab Version 25 mit „Endgültig löschen …“, nur nach Vorschau. Was die App nicht zweifelsfrei nachweisen kann, bleibt liegen; Gmail löscht es nach 30 Tagen. Im Archiv sind die Mails in jedem Fall. Siehe [Mails ohne gemeldete Kennung](aufraeumen.md#mails-ohne-gemeldete-kennung-ab-version-25-nur-gmail).

## Wie melde ich einen Fehler beim Sichern oder Löschen?
Ab Version 24 mit dem Diagnoseprotokoll: Hilfe → **„Diagnoseprotokoll …“** (oder der gleichnamige Link bei der Fehlermeldung). Wähle den Lauf und sieh dir den Text an, du kannst ihn ändern und kürzen. **„Weiter auf GitHub …“** sichert ihn als Datei und öffnet ein vorausgefülltes Formular im Browser. Ziehe die Datei dort in das Feld „Protokoll“ und schicke es ab. Das Protokoll ist anonym, das Issue ist öffentlich. Siehe [Datenschutz](datenschutz.md).

## Werden Mails automatisch gelöscht, wenn sie älter als X sind?
Nur, wenn du es einschaltest (ab Version 22). Die Regel „Mails älter als …“ (Seitenleiste → „Speicher freigeben“) läuft sonst nur, wenn du „Regel anwenden …“ klickst und die Vorschau bestätigst. Mit „Automatisch löschen“ (standardmäßig aus, nur nach Vorschau und Bestätigung, nur bei automatisch gesicherten Konten) wendet die App die Regel je Konto von selbst und ohne weitere Rückfrage an, aber jedes Mal erst nach einer vollständigen, geprüften Sicherung mit Abgleich. Siehe [Automatisch löschen](aufraeumen.md#automatisch-löschen-ab-version-22).

## Wie finde ich in Gmail gelöschte Mails im Archiv?
In Inbox Vault sind sie weiter les- und durchsuchbar. In der Liste und in der Mailansicht steht **„Nur noch im Archiv“** (Archiv-Symbol) bei Mails, die endgültig vom Server gelöscht sind, und **„Im Papierkorb des Servers“** (Papierkorb-Symbol) bei Mails, die noch im Papierkorb liegen. In der Analyse zeigt der Schalter „Nur Mails auf dem Server“, was noch bei Gmail liegt. Siehe [Mails lesen](lesen.md).

## Welche Anbieter werden unterstützt?
Gmail und iCloud, jeweils per IMAP mit einem App-Passwort. Ab Version 12 auch andere Anbieter mit IMAP, z. B. GMX, WEB.DE, Telekom, mailbox.org und STRATO. Siehe [Konto einrichten](konto-einrichten.md).

## Kann ich GMX, WEB.DE oder andere Anbieter sichern?
Ja, ab Version 12 über „Anderer Anbieter (IMAP)“. Bei GMX und WEB.DE schaltest du IMAP vorher in den Einstellungen ein, bei der Telekom brauchst du ein eigenes „Passwort für E-Mail-Programme“. Siehe [Eigener IMAP-Server](eigener-imap-server.md).

## Wie finde ich meine Rechnungen?
Ab Version 23 mit dem Filter „Rechnungen und Belege“ über der Mailliste (in Version 12 bis 22 über den Eintrag „Rechnungen“ in der Seitenleiste). Die App sucht lokal nach Stichwörtern wie „Rechnung“ oder „Invoice“ in Betreff und Anhangsnamen. Das ist eine Heuristik, prüfe das Ergebnis selbst. Siehe [Rechnungen](rechnungen.md).

## Kann ich von Gmail nach iCloud umziehen?
Ja, am besten mit Version 15 oder neuer (in Version 12 und 14 hatte diese Funktion eine Sicherheitslücke): Richte das iCloud-Konto in der App ein und wähle beim Wiederherstellen aus dem Gmail-Archiv unter „Ziel:“ das iCloud-Konto. Die Mails kommen in Unterordner von „Inbox Vault Wiederhergestellt“; vorhandene Postfächer bleiben unberührt. Siehe [Wiederherstellen](wiederherstellen.md).

## Kann ich Mails als Dateien herausgeben oder drucken?
Ja: als mbox, als .eml-Dateien oder nur die Anhänge ([Exportieren](exportieren.md)). Einzelne Mails druckst du mit ⌘P oder sicherst sie als PDF ([Mails lesen](lesen.md)).

## Warum brauche ich ein App-Passwort?
Inbox Vault meldet sich nicht über Google oder Apple an, sondern mit einem Passwort, das nur für diese App gilt. Es lässt sich jederzeit widerrufen. Anleitungen: [Gmail](gmail-app-passwort.md), [iCloud](icloud-app-passwort.md).

## Wo liegen meine Mails?
Auf deinem Mac unter `~/Library/Application Support/Inbox Vault/Konten/<Adresse>/` (im Finder: **„Im Finder zeigen“**). Time Machine sichert den Ordner mit. Nur der Suchindex ist ausgenommen; er wird bei Bedarf neu aufgebaut. Siehe [Sichern](sichern.md).

## Kann ich die Mails auch ohne Inbox Vault lesen?
Ja. Jede Mail ist eine normale .eml-Datei. Außerdem kannst du als mbox exportieren (z. B. für Apple Mail oder Thunderbird): [Wiederherstellen und exportieren](wiederherstellen.md). Ein verschlüsseltes Archiv öffnest du per Doppelklick: [Verschlüsselung](verschluesselung.md).

## Löscht Inbox Vault Mails?
Nur, wenn du selbst Speicher freigibst („Aus Gmail löschen …“) oder ab Version 22 „Automatisch löschen“ für ein Konto eingeschaltet hast, und nur gesicherte und geprüfte Mails. Von Hand siehst du jedes Mal eine Vorschau, bei „Automatisch löschen“ nur beim Einschalten. Im Standard werden sie auf dem Server **sofort endgültig** gelöscht und liegen nur noch im Archiv; auf Wunsch legt die App sie stattdessen nur in den Papierkorb. Andere Mails löscht sie nie, auch nicht im Papierkorb. Siehe [Speicher freigeben](aufraeumen.md).

## Kann ich gelöschte Mails zurückholen?
Ja, solange die Mail im Archiv liegt: Mit „Wiederherstellen“ legt die App sie ins Postfach zurück. Siehe [Wiederherstellen](wiederherstellen.md).

## Warum muss ich „Dennoch öffnen“ wählen?
Die App ist nicht von Apple notarisiert. Siehe [App öffnen](app-oeffnen.md).

## Warum fragt macOS nach einem Update nach dem Schlüsselbund?
Die App ist nicht mit einem Apple-Entwicklerzertifikat signiert. macOS fragt deshalb nach jedem Update einmal je Konto. Wähle **„Immer erlauben“**.

## Wie bekomme ich Updates?
Ist eine neue Version da, erscheint unten in der Seitenleiste ein Download-Symbol. Ab Version 29 zeigt auch das [Symbol in der Menüleiste](sichern.md#symbol-in-der-menüleiste-ab-version-16) einen Punkt, falls du es eingeschaltet hast. Du kannst auch im Menü „Inbox Vault“ **„Nach Updates suchen …“** wählen. Lade die neue Version unter [Releases](https://github.com/semmara/inbox-vault/releases) herunter und ersetze die App im Ordner Programme. Es wird nichts automatisch installiert.

## Was passiert bei einem Update mit meinem Archiv?
Wenn sich das Archivformat ändert, fragt die App beim ersten Start nach. Vorher legt sie eine Kopie der Verwaltungsdaten an; die Mails bleiben unverändert. Ältere Versionen lehnen ein neueres Archiv mit Begründung ab. Eine Time-Machine-Sicherung vorher ist sinnvoll. Siehe [Änderungen](https://github.com/semmara/inbox-vault/blob/main/CHANGELOG.md).

## Was passiert, wenn ich selbst in Gmail Mails lösche oder verschiebe?
Im Archiv bleiben sie immer erhalten. Ab Version 17 bemerkt die App das: Gelöschte Mails erscheinen unter „Extern gelöscht“, geänderte Labels werden nachgezogen. Verschwinden auffällig viele, gibt es einen Alarm. Bis Version 16 galten selbst gelöschte Mails weiter als „auf dem Server“. Siehe [Sichern](sichern.md).

## Sichert die App neue Mails von selbst?
Ab Version 16 ja, solange sie läuft: standardmäßig täglich. Ab Version 22 stellst du das je Konto auf der Seite „Sicherung“ ein (in Version 16 bis 21 gemeinsam unter Einstellungen → „Sicherung“). Auf Wunsch läuft sie mit einem Symbol in der Menüleiste auch ohne Fenster. Bis Version 15 wird nur gesichert, wenn du auf „Jetzt sichern“ klickst. Siehe [Sichern](sichern.md).

## Zeigt die App Mitteilungen?
Ab Version 22 ja, bei wichtigen Ereignissen: Anmeldung abgelehnt, Sicherung veraltet oder nicht möglich, viele Mails vom Server verschwunden, Probleme im Archiv, automatisches Löschen angehalten. Sie entstehen nur auf deinem Mac und nennen nur den Anbieter, keine Adressen und keine Mails. macOS fragt einmal um Erlaubnis; abschaltbar unter Einstellungen → „Allgemein“. Siehe [Mitteilungen](sichern.md#mitteilungen-ab-version-22).

## Sichert die App über Hotspot oder Mobilfunk?
Nein, dort wartet die Sicherung, bis eine normale Verbindung besteht. Mit „Trotzdem sichern“ startest du sie dennoch. Siehe [Sichern](sichern.md).

## Kann ich die Verschlüsselung nachträglich einschalten?
Nein. Sie lässt sich nur bei der Einrichtung eines neuen Kontos wählen. Als Alternative verschlüsselt FileVault den ganzen Mac. Siehe [Verschlüsselung](verschluesselung.md).

## Ich habe das Archiv-Passwort vergessen.
Es lässt sich nicht wiederherstellen. Ohne Passwort sind die gesicherten Mails nicht lesbar. Mails, die noch beim Anbieter liegen, kannst du neu sichern: das gesperrte Konto [entfernen](konto-entfernen.md) und neu einrichten. **Mails, die nur noch im Archiv liegen, sind dann verloren** – deshalb das Passwort unbedingt sicher notieren.

## Sendet die App Daten?
Nein. Es gibt keine Telemetrie. Die App verbindet sich nur mit dem Mailserver deines Anbieters und prüft bei GitHub auf neue Versionen (abschaltbar). Siehe [Datenschutz](datenschutz.md).

## Wie kann ich eine Idee vorschlagen oder einen Fehler melden?
Ab Version 20 in der App über **Hilfe → „Feedback …“**, sonst direkt auf [GitHub](https://github.com/semmara/inbox-vault/issues/new/choose). Beides braucht ein kostenloses GitHub-Konto und ist öffentlich: Bitte keine E-Mail-Adressen, Mailinhalte, Passwörter oder Bildschirmfotos damit. Was die App dabei tut, steht im [Datenschutz](datenschutz.md).
