# Gmail-Speicher freigeben – ohne eine Mail zu verlieren

Dein Google-Speicher ist voll oder fast voll? Mit Inbox Vault sicherst du zuerst alle Mails auf deinem Mac, prüfst sie und löschst danach gezielt Mails aus Gmail. Sie sind dann aus Gmail verschwunden, liegen aber weiter vollständig, lesbar und durchsuchbar auf deinem Mac. Bei Bedarf legst du sie jederzeit zurück.

## Warum das wichtig ist

- Jedes Google-Konto hat **15 GB kostenlosen Speicher**. Gmail, Google Drive und Google Fotos teilen ihn sich.
- Ist der Speicher voll, kann Gmail **keine Mails mehr senden oder empfangen**.

Quelle: [Google – So funktioniert dein Google-Speicher](https://support.google.com/mail/answer/9312312). Inbox Vault kümmert sich nur um den Teil, den deine Mails belegen. Drive und Fotos musst du gegebenenfalls selbst aufräumen: [Google – Speicher in Drive, Gmail und Fotos verwalten](https://support.google.com/mail/answer/6374270).

## Das Prinzip: erst sichern, dann löschen

1. **Sichern:** Alle Mails kommen als normale `.eml`-Dateien auf deinen Mac, so wie Gmail sie liefert, byte-genau.
2. **Prüfen:** Inbox Vault prüft jede gesicherte Mail mit Prüfsumme (SHA-256) und Größe. Nur geprüfte Mails gelten als gesichert.
3. **Aussuchen:** Die Analyse zeigt, wo der Speicher steckt: große Mails, Anhänge, Newsletter, alte Jahrgänge, einzelne Absender.
4. **Aus Gmail löschen:** Inbox Vault löscht die ausgewählten Mails sofort endgültig (Standard). Der Speicher ist gleich frei, und die Mails liegen nur noch im Archiv auf deinem Mac.
5. **Auf Wunsch anders:** Du kannst einstellen, dass die Mails nur in den Papierkorb von Gmail kommen. Dann wird der Speicher erst frei, wenn du ihn leerst oder nach 30 Tagen.

## Schritt für Schritt

### 1. Gmail-Konto einrichten und sichern

Lege ein [App-Passwort](gmail-app-passwort.md) an und richte das Konto in Inbox Vault ein: [Konto einrichten](konto-einrichten.md). Die erste Sicherung lädt alle Mails. Bei großen Postfächern dauert das mehrere Tage: Google erlaubt nur eine begrenzte Datenmenge pro Tag über IMAP ([Google – Bandbreitenlimits](https://support.google.com/a/answer/1071518)). Inbox Vault hält sich daran und macht beim nächsten Mal automatisch weiter. Siehe [Sichern](sichern.md).

![Seite „Sicherung“ mit Stand der Sicherung und Prüfung](bilder/backup-de-light.png)

**Warte, bis die Sicherung vollständig ist und alle Mails geprüft sind.** Auf der Seite „Sicherung“ siehst du den Stand; die Übersicht der Analyse zeigt unter „Geprüft“, wie viele Mails geprüft sind.

**Tipp:** Sichere deinen Mac vorher mit Time Machine. Gelöschte Mails liegen danach nur noch im Archiv, das Archiv sollte also selbst gesichert sein.

### 2. Mit der Analyse die großen Brocken finden

Öffne in der Seitenleiste **„Analyse“**. Die Übersicht zeigt Anzahl, Größe und Zeitraum deiner Mails. Besonders lohnend sind:

- **Große Mails** und **Anhänge:** wenige Mails, viel Speicher.
- **Newsletter:** viele Mails, die du selten noch brauchst.
- **Jahre:** alte Jahrgänge, die du auf dem Mac behalten, aber nicht mehr in Gmail brauchst.
- **Absender** (nach Domain zusammenfassbar): z. B. alte Shop- oder Benachrichtigungsmails.

Der Schalter **„Nur Mails auf dem Server“** blendet Mails aus, die nur noch im Archiv liegen. Siehe [Analyse](analyse.md).

![Analyse nach Absendern mit Größe und Anteil](bilder/analysis-de-light.png)

### 3. Aus Gmail löschen – mit Vorschau

Wähle in der Analyse eine Zeile und klicke auf **„Aus Gmail löschen …“**. Alternativ wählst du Mails in einer Liste (⌘-Klick für mehrere) oder stellst unter **„Speicher freigeben“** eine Regel ein, z. B. „Mails älter als 3 Jahre“ (ab Version 22 auch in Tagen, Wochen oder Monaten, mindestens 30 Tage), und klickst auf **„Regel anwenden …“**. Vor jedem Schritt siehst du eine Vorschau mit Anzahl, Größe und Ziel. Der Standardknopf ist **„Abbrechen“**; der rote Knopf heißt **„N aus Gmail löschen“**. Die Regel läuft nur, wenn du es auslöst – oder ab Version 22, wenn du „Automatisch löschen“ für das Konto eingeschaltet hast (standardmäßig aus, siehe [Automatisch löschen](aufraeumen.md#automatisch-löschen-ab-version-22)).

![Vorschau vor dem Löschen aus Gmail](bilder/cleanup-de-light.png)

Mit Stern markierte Mails bleiben standardmäßig verschont. Details: [Speicher freigeben](aufraeumen.md).

### 4. Sofort endgültig (Standard) oder nur Papierkorb

Was nach dem Bestätigen passiert, stellst du unter **Einstellungen** (⌘,) → **„Sicherung“** → **„Gelöschte Mails:“** ein:

- **„Sofort endgültig löschen (Speicher gleich frei)“** (Standard): Der Speicher ist gleich frei. Die Mails liegen danach nur noch im Archiv auf deinem Mac. Zurück nach Gmail kommen sie über [„Wiederherstellen“](wiederherstellen.md).
- **„In den Papierkorb legen (30 Tage zurückholbar)“:** Die Mails liegen im Papierkorb von Gmail und belegen dort weiter Speicher. Frei wird er, wenn du den Papierkorb in Gmail leerst (im Browser: links „Papierkorb“ → „Papierkorb jetzt leeren“) oder Gmail die Mails nach **30 Tagen** von selbst endgültig löscht. Die App zeigt dazu den Knopf **„Papierkorb im Browser öffnen“**. Bis dahin kannst du deine Entscheidung in Gmail noch rückgängig machen.

Quelle: [Google – Nachrichten löschen oder wiederherstellen](https://support.google.com/mail/answer/7401).

### 5. Weiter lesen, suchen, zurückholen

Gelöschte Mails bleiben in Inbox Vault vollständig erhalten:

- **Lesen und suchen** (⌘F) wie vorher. Sie sind mit **„Nur noch im Archiv“** (Archiv-Symbol) bzw. **„Im Papierkorb des Servers“** (Papierkorb-Symbol) markiert. Siehe [Lesen](lesen.md).
- **Zurücklegen** nach Gmail, einzelne Mails oder alle Mails, die nur noch im Archiv liegen, auf einmal. Siehe [Wiederherstellen](wiederherstellen.md).
- **Exportieren** als mbox, `.eml`-Dateien oder nur die Anhänge. Siehe [Exportieren](exportieren.md).

## Warum dabei keine Mail verloren geht

- Gelöscht wird **nur, was gesichert und geprüft ist.**
- **Unmittelbar vorher** prüft Inbox Vault jede Mail-Datei noch einmal und vergleicht die Mail mit dem Server: Größe, Eingangsdatum, Anfang der Mail und Gmail-Kennung. **Was nicht passt, bleibt unangetastet.**
- **Endgültig gelöscht** wird eine Mail nur, wenn Gmail sie eindeutig bestätigt. Wie das geht, steht unter [So läuft das endgültige Löschen ab](aufraeumen.md#so-läuft-das-endgültige-löschen-ab). Passt etwas nicht, löscht die App sie nicht endgültig und sagt, wie viele es sind.
- Meldet Gmail unterwegs einen Fehler, wartet die App ab Version 23, sieht nach und macht weiter. Was dabei übrig bleiben kann, steht unter [Wenn der Server einen Fehler meldet](aufraeumen.md#wenn-der-server-einen-fehler-meldet-ab-version-23). Bei Mails, bei denen Gmail die Kennung im Papierkorb nicht gemeldet hat, weist die App ab Version 26 jede einzeln am Ende desselben Laufs nach und löscht sie gleich; was sich nicht nachweisen lässt, bleibt im Papierkorb. Ab Version 25 lassen sich solche Mails auch nachträglich löschen, auf Knopfdruck nach Vorschau, siehe [Mails ohne gemeldete Kennung](aufraeumen.md#mails-ohne-gemeldete-kennung-ab-version-25-nur-gmail).
- Inbox Vault löscht **nur genau die gewählten Mails**, nie andere, auch nicht im Papierkorb. Das wurde live gegen ein Gmail-Testkonto geprüft.
- Die `.eml`-Dateien auf deinem Mac werden **nie verändert**. Sie sind Standarddateien, die auch ohne Inbox Vault jedes Mailprogramm öffnet.
- Jeder Lauf steht im **Löschprotokoll** (Seite „Speicher freigeben“).
- Das Archiv liegt in deinem Benutzerordner. **Time Machine** sichert es mit; das ist jetzt besonders wichtig, weil gelöschte Mails nur noch dort liegen. Auf Wunsch ist das Archiv [verschlüsselt](verschluesselung.md).

**Tipp:** Ab Version 16 sichert Inbox Vault neue Mails von selbst, solange die App läuft (standardmäßig täglich; ab Version 22 stellst du das je Konto auf der Seite „Sicherung“ ein, siehe [Sichern](sichern.md)). In Version 15 und älter musst du dafür auf „Jetzt sichern“ klicken. Danach kannst du später wieder Speicher freigeben.

Siehe auch: [Häufige Fragen](faq.md), [Datenschutz](datenschutz.md).
