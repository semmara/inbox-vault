# Konto einrichten (Gmail, iCloud und andere)

Inbox Vault meldet sich mit einem Passwort an, das nur für diese App gilt. Du brauchst es, bevor du ein Konto hinzufügst. Wie du es erstellst, steht in diesen Anleitungen:

- [Gmail: App-Passwort erstellen](gmail-app-passwort.md)
- [iCloud: App-spezifisches Passwort erstellen](icloud-app-passwort.md)

Voraussetzung: macOS 15 oder neuer auf einem Mac mit Apple Silicon oder, ab Version 21, mit Intel-Prozessor. Die Intel-Fassung wurde bisher nur unter Rosetta geprüft, noch nicht auf einem echten Intel-Mac.

## Konto in der App hinzufügen

1. Wähle im Menü **Ablage** den Eintrag **„Konto hinzufügen …“** (⌘N) oder klicke unten in der Seitenleiste auf **„+“**.
2. Wähle den Anbieter: Gmail, iCloud oder ab Version 12 **„Anderer Anbieter (IMAP)“** (z. B. GMX, WEB.DE, Telekom, mailbox.org, STRATO; siehe [Eigener IMAP-Server](eigener-imap-server.md)).
3. Die App zeigt eine kurze Anleitung zum Passwort. Erstelle das Passwort wie oben verlinkt.
4. Gib deine Adresse (z. B. `max.mustermann@example.com`) und das Passwort ein.
5. Klicke auf **„Verbinden“**. Inbox Vault testet die Verbindung zum Mailserver.
6. Prüfe die Übersicht und klicke auf **„Konto hinzufügen“**.

Ab Version 11 kannst du in der Übersicht den Schalter **„Archiv verschlüsseln“** einschalten (standardmäßig aus, nur bei der Einrichtung wählbar). Dann legst du ein eigenes Archiv-Passwort fest, ohne das die Mails nicht mehr lesbar sind. Siehe [Archiv verschlüsseln](verschluesselung.md).

Danach erscheint das Konto in der Seitenleiste. Wie du die erste Sicherung startest, steht unter [Sichern](sichern.md).

**Schreibweise der Adresse:** Inbox Vault speichert die Adresse immer in Kleinbuchstaben. Wurde ein Konto früher mit Großbuchstaben eingerichtet, berichtigt Version 23 das beim ersten Start einmalig, auch im Namen des Kontoordners. Die Mails bleiben unverändert. Klappt es dabei nicht, versucht die App es beim nächsten Start wieder. Bei einem verschlüsselten Konto wird der Ordner nur umbenannt, wenn das Archiv dabei nicht geöffnet ist. Time Machine sichert einen umbenannten Ordner möglicherweise einmal vollständig neu.

## Das Passwort

Das Passwort wird nur im macOS-Schlüsselbund dieses Macs gespeichert, nicht im Archiv und nicht in Dateien.

Inbox Vault ist mit einem eigenen Zertifikat signiert, aber nicht mit einem Apple-Entwicklerzertifikat. Deshalb fragt macOS nach einem Update der App einmal je Konto, ob Inbox Vault auf den Schlüsselbund-Eintrag zugreifen darf. Wähle dann **„Immer erlauben“**.

## Gmail: Besonderheiten

- Die 2-Schritt-Bestätigung muss eingeschaltet sein. Bei Firmen-, Schul- und Organisationskonten, bei aktivem Erweitertem Schutz und wenn die 2-Schritt-Bestätigung nur mit Sicherheitsschlüsseln eingerichtet ist, bietet Google keine App-Passwörter an. Dann lässt sich das Konto mit Inbox Vault nicht nutzen. Wird dein Google-Passwort geändert, werden App-Passwörter widerrufen. Quelle: [Google: App-Passwörter verwenden](https://support.google.com/accounts/answer/185833?hl=de)
- IMAP ist bei Gmail seit Januar 2025 immer eingeschaltet und muss nicht mehr aktiviert werden. Quelle: [Google: Gmail mit einem E-Mail-Programm über IMAP abrufen](https://support.google.com/mail/answer/7126229?hl=de)
- Inbox Vault sichert den Ordner **„Alle Nachrichten“** samt Labels.
- Hinweis: Meldet die App, dass „Alle Nachrichten“ nicht sichtbar ist, öffne Gmail im Browser und gehe zu **Einstellungen → Alle Einstellungen → Labels**. Schalte bei „Alle Nachrichten“ **„In IMAP anzeigen“** ein und versuche es erneut.
- Tageslimit: Gmail begrenzt den IMAP-Download pro Tag. Google nennt 2500 MB. Quelle: [Google: Bandbreitenbegrenzungen](https://support.google.com/a/answer/1071518?hl=de). Inbox Vault stoppt eine Sicherung vorher geordnet und macht beim nächsten Mal an derselben Stelle weiter. Bei einem großen Postfach kann die erste Sicherung deshalb mehrere Tage dauern.

## iCloud: Besonderheiten

- Die Zwei-Faktor-Authentifizierung muss für deinen Apple Account eingeschaltet sein. Quelle: [Apple: App-spezifische Passwörter verwenden](https://support.apple.com/de-de/102654)
- Du brauchst eine iCloud-Mail-Adresse (`@icloud.com`, ältere auch `@me.com` oder `@mac.com`). Quelle: [Apple: iCloud Mail einrichten](https://support.apple.com/de-de/guide/icloud/mmdd8d1c5c/icloud)
- Gesichert werden alle Ordner außer Papierkorb und Spam.

## Anderer Anbieter (IMAP)

Ab Version 12 kannst du auch Konten bei anderen Anbietern sichern, sofern sie IMAP anbieten. Es gibt Vorlagen für GMX, mailbox.org, STRATO, Telekom und WEB.DE. Bei manchen musst du IMAP vorher einschalten oder ein eigenes Passwort für E-Mail-Programme anlegen. Verbunden wird nur verschlüsselt (SSL/TLS, meist Port 993). Alle Einzelheiten: [Eigener IMAP-Server](eigener-imap-server.md).

## Nach einem Update

Hat sich das Archivformat geändert, fragt die App beim ersten Start, ob die Archive aktualisiert werden (zuletzt mit Version 22, Archivformat 10). Ältere Versionen können sie danach nicht mehr öffnen. macOS fragt einmal je Konto nach dem Schlüsselbund-Zugriff: **„Immer erlauben“**.
