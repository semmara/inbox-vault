# Gmail-Speicher freigeben – ohne eine Mail zu verlieren

Dein Google-Speicher ist voll oder fast voll? Mit Inbox Vault sicherst du zuerst alle Mails auf deinem Mac, prüfst sie und räumst danach gezielt auf. Die Mails sind dann aus Gmail verschwunden, liegen aber weiter vollständig, lesbar und durchsuchbar auf deinem Mac. Bei Bedarf legst du sie jederzeit zurück.

## Warum das wichtig ist

- Jedes Google-Konto hat **15 GB kostenlosen Speicher**. Gmail, Google Drive und Google Fotos teilen ihn sich.
- Ist der Speicher voll, kann Gmail **keine Mails mehr senden oder empfangen**.

Quelle: [Google – So funktioniert dein Google-Speicher](https://support.google.com/mail/answer/9312312). Inbox Vault kümmert sich nur um den Teil, den deine Mails belegen. Drive und Fotos musst du gegebenenfalls selbst aufräumen: [Google – Speicher in Drive, Gmail und Fotos verwalten](https://support.google.com/mail/answer/6374270).

## Das Prinzip: erst sichern, dann aufräumen

1. **Sichern:** Alle Mails kommen als normale `.eml`-Dateien auf deinen Mac, so wie Gmail sie liefert, byte-genau.
2. **Prüfen:** Inbox Vault prüft jede gesicherte Mail mit Prüfsumme (SHA-256) und Größe. Nur geprüfte Mails gelten als gesichert.
3. **Aussuchen:** Die Analyse zeigt, wo der Speicher steckt: große Mails, Anhänge, Newsletter, alte Jahrgänge, einzelne Absender.
4. **Aufräumen:** Inbox Vault legt die ausgewählten Mails in den **Papierkorb von Gmail**, nie direkt ins Nichts.
5. **Papierkorb leeren:** Erst wenn du den Papierkorb in Gmail leerst (oder nach 30 Tagen automatisch), wird der Speicher frei.

## Schritt für Schritt

### 1. Gmail-Konto einrichten und sichern

Lege ein [App-Passwort](gmail-app-passwort.md) an und richte das Konto in Inbox Vault ein: [Konto einrichten](konto-einrichten.md). Die erste Sicherung lädt alle Mails. Bei großen Postfächern dauert das mehrere Tage: Google erlaubt nur eine begrenzte Datenmenge pro Tag über IMAP ([Google – Bandbreitenlimits](https://support.google.com/a/answer/1071518)). Inbox Vault hält sich daran und macht beim nächsten Mal automatisch weiter. Siehe [Sichern](sichern.md).

![Seite „Sicherung“ mit Stand der Sicherung und Prüfung](bilder/backup-de-light.png)

**Warte, bis die Sicherung vollständig ist und alle Mails geprüft sind.** Auf der Seite „Sicherung“ siehst du den Stand; die Übersicht der Analyse zeigt unter „Geprüft“, wie viele Mails geprüft sind.

### 2. Mit der Analyse die großen Brocken finden

Öffne in der Seitenleiste **„Analyse“**. Die Übersicht zeigt Anzahl, Größe und Zeitraum deiner Mails. Besonders lohnend sind:

- **Große Mails** und **Anhänge:** wenige Mails, viel Speicher.
- **Newsletter:** viele Mails, die du selten noch brauchst.
- **Jahre:** alte Jahrgänge, die du auf dem Mac behalten, aber nicht mehr in Gmail brauchst.
- **Absender** (nach Domain zusammenfassbar): z. B. alte Shop- oder Benachrichtigungsmails.

Der Schalter **„Nur Mails auf dem Server“** blendet bereits aufgeräumte Mails aus. Siehe [Analyse](analyse.md).

![Analyse nach Absendern mit Größe und Anteil](bilder/analysis-de-light.png)

### 3. Aufräumen mit Vorschau

Wähle in der Analyse eine Zeile und klicke auf **„In den Papierkorb legen …“**. Alternativ wählst du Mails in einer Liste (⌘-Klick für mehrere) oder stellst unter **„Aufräumen“** eine Regel ein, z. B. „Mails älter als 3 Jahre“. Vor jedem Schritt siehst du eine Vorschau mit Anzahl und Größe. Der Standardknopf ist **„Abbrechen“**.

![Vorschau vor dem Verschieben in den Papierkorb](bilder/cleanup-de-light.png)

Mit Stern markierte Mails bleiben standardmäßig verschont. Details: [Aufräumen](aufraeumen.md).

### 4. Papierkorb in Gmail leeren

Inbox Vault löscht **nie endgültig**. Die Mails liegen im Papierkorb von Gmail und belegen dort weiter Speicher. Frei wird er, wenn

- du den Papierkorb in Gmail leerst (im Browser: links „Papierkorb“ → „Papierkorb jetzt leeren“) oder
- Gmail die Mails nach **30 Tagen** von selbst endgültig löscht.

Quelle: [Google – Nachrichten löschen oder wiederherstellen](https://support.google.com/mail/answer/7401). Bis dahin kannst du deine Entscheidung in Gmail noch rückgängig machen.

### 5. Weiter lesen, suchen, zurückholen

Aufgeräumte Mails bleiben in Inbox Vault vollständig erhalten:

- **Lesen und suchen** (⌘F) wie vorher. In der Liste sind sie mit einem kleinen Papierkorb-Symbol markiert. Siehe [Lesen](lesen.md).
- **Zurücklegen** nach Gmail, einzelne Mails oder alle aufgeräumten auf einmal. Siehe [Wiederherstellen](wiederherstellen.md).
- **Exportieren** als mbox, `.eml`-Dateien oder nur die Anhänge. Siehe [Exportieren](exportieren.md).

## Warum dabei keine Mail verloren geht

- Aufgeräumt wird **nur, was gesichert und geprüft ist.**
- **Unmittelbar vorher** prüft Inbox Vault jede Mail-Datei noch einmal und vergleicht die Mail mit dem Server: Größe, Eingangsdatum, Anfang der Mail und Gmail-Kennung. **Was nicht passt, bleibt unangetastet.**
- Mails gehen **nur in den Papierkorb**, nie endgültig weg. Den Papierkorb leerst du selbst.
- Die `.eml`-Dateien auf deinem Mac werden **nie verändert**. Sie sind Standarddateien, die auch ohne Inbox Vault jedes Mailprogramm öffnet.
- Jeder Lauf steht im **Löschprotokoll** (Seite „Aufräumen“).
- Das Archiv liegt in deinem Benutzerordner. **Time Machine** sichert es mit. Auf Wunsch ist es [verschlüsselt](verschluesselung.md).

**Tipp:** Halte Inbox Vault danach regelmäßig geöffnet oder starte die Sicherung ab und zu. Neue Mails kommen dann automatisch dazu, und du kannst später wieder aufräumen.

Siehe auch: [Häufige Fragen](faq.md), [Datenschutz](datenschutz.md).
