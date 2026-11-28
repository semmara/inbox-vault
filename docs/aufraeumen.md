# Aufräumen

Ab Version 7 kann Inbox Vault Mails auf dem Server in den **Papierkorb deines Anbieters** legen, damit du Speicher freigeben kannst. Vorher musst du Mails [gesichert](sichern.md) und [geprüft](pruefen.md) haben. Das Archiv auf deinem Mac bleibt dabei vollständig.

Du willst vor allem Gmail-Speicher freigeben? Die Anleitung [Gmail-Speicher freigeben](gmail-speicher-freigeben.md) führt dich vom Sichern bis zum Leeren des Papierkorbs.

**Wichtig:** Inbox Vault löscht nie endgültig. Den Papierkorb leerst du selbst. Erst danach wird beim Anbieter Speicher frei.

## Vor dem ersten Aufräumen: Archiv aktualisieren

Beim ersten Start von Version 7 fragt die App, ob das Archiv aktualisiert werden soll (Archivformat 4, neuer Ordner für das Löschprotokoll). Vorher legt sie eine Kopie der Verwaltungsdaten an. Deine Mails bleiben unverändert. Danach wird der Suchindex einmal neu aufgebaut und alle Mails werden geprüft. Das kann einige Minuten dauern.

**Ein so aktualisiertes Archiv lässt sich mit Version 6 oder älter nicht mehr öffnen.** Die alte App sagt das mit Begründung. Eine Time-Machine-Sicherung vorher ist sinnvoll.

## Mails auswählen

Du hast drei Wege:

- **In der Analyse:** Wähle eine Zeile (Absender, Domain, Postfach, Jahr, Newsletter, große Mails …) und klicke auf **„In den Papierkorb legen …“**. Siehe [Analyse](analyse.md).
- **In einer Mailliste:** Wähle eine oder mehrere Mails oder Konversationen (ab Version 12 mehrere mit ⌘-Klick oder ⇧-Klick; gewählte Konversationen zählen immer mit allen Mails) und klicke in der Symbolleiste auf den Papierkorb-Knopf oder drücke **⌘⌫**. Bei einer Liste, die du aus der Analyse geöffnet hast, gibt es außerdem **„Alle in den Papierkorb legen …“**.
- **Mit einer Regel:** In der Seitenleiste gibt es je Konto den Eintrag **„Aufräumen“**. Stelle dort „Mails älter als N Jahre“ ein und wähle, ob die Regel für **„Alle Mails“** oder für ein Postfach gilt. Dann klicke auf **„Regel anwenden …“** (bis Version 8 hieß der Knopf „Vorschau …“). Es öffnet sich die Vorschau. Die Regel wird gespeichert, aber **nie automatisch ausgeführt**, sondern nur, wenn du es auslöst.

## Vorschau

Bevor etwas passiert, zeigt Inbox Vault eine Vorschau:

- Anzahl und Größe der Mails,
- die betroffenen Postfächer,
- was **ausgenommen** wird, zum Beispiel Mails, die noch nicht geprüft sind, schon aufgeräumte Mails oder Mails mit Stern.

Mit Stern markierte Mails werden standardmäßig ausgenommen. Mit dem Schalter **„Mit Stern markierte Mails einschließen“** nimmst du sie dazu.

**„Abbrechen“** ist der Standardknopf (Return). Der rote Knopf **„N in den Papierkorb legen“** führt das Aufräumen aus.

## Sicherheit

- Nur Mails, die **gesichert und geprüft** sind, kommen in Frage.
- Unmittelbar vor dem Verschieben prüft Inbox Vault jede Mail-Datei noch einmal (Prüfsumme SHA-256 und Größe).
- Außerdem vergleicht es die Mail mit dem Server: Größe, Eingangsdatum und Anfang der Mail, bei Gmail zusätzlich die Gmail-Kennung.
- **Was nicht passt, bleibt unangetastet.** Im Ergebnis steht dann, warum.
- Mails werden nur in den **Papierkorb des Anbieters** verschoben, nie endgültig gelöscht.
- Bei Gmail verschwindet eine Mail damit aus allen Labels.
- Für die Sicherung verbindet sich Inbox Vault weiterhin nur lesend. Nur beim Aufräumen öffnet die App eine eigene Verbindung, die ausschließlich die ausgewählten Mails in den Papierkorb verschieben kann.

## Während des Aufräumens abbrechen

Mit **„Aufräumen abbrechen“** wird der Block, der gerade läuft, noch fertig. Der Rest bleibt unberührt auf dem Server.

## Ergebnis

Nach dem Aufräumen zeigt Inbox Vault:

- Anzahl und Größe der verschobenen Mails,
- den Papierkorb-Ordner des Servers,
- übersprungene Mails mit Grund,
- aufklappbar **„Technische Angaben“**.

## Speicher wird erst nach Leeren des Papierkorbs frei

Verschobene Mails liegen weiter im Papierkorb und belegen dort Speicher. Leere den Papierkorb selbst im Webmail oder in der Mail-App. Gmail und iCloud löschen Mails im Papierkorb nach 30 Tagen automatisch (eine Mail-App kann ihn je nach Einstellung auch früher leeren). Erst dann ist der Speicher frei, und die Mails sind beim Anbieter endgültig weg. Auf deinem Mac bleiben sie erhalten.

## Aufgeräumte Mails ansehen

- Das Archiv bleibt vollständig. Aufgeräumte Mails sind weiter les- und durchsuchbar.
- In der Mailliste kennzeichnet ein **Papierkorb-Symbol** aufgeräumte Mails.
- Im Mailkopf steht **„Server: Am … in „…“ verschoben“**.
- In der [Analyse](analyse.md) zeigt der Schalter **„Nur Mails auf dem Server“** (standardmäßig an) nur, was noch beim Anbieter liegt.

## Rückgängig machen

Hole die Mail im Webmail (oder in der Mail-App) aus dem Papierkorb zurück, solange sie dort noch liegt. Nach der nächsten [Sicherung](sichern.md) gilt sie in Inbox Vault wieder als auf dem Server.

Ab Version 9 kann Inbox Vault aufgeräumte Mails auch selbst zurücklegen: Seitenleiste → **„Wiederherstellen“** → **„Aufgeräumte Mails“**. Siehe [Wiederherstellen und exportieren](wiederherstellen.md).

## Löschprotokoll

Jeder Lauf wird im Archiv protokolliert, in der Datei `log/cleanup.jsonl` im Kontoordner. Auf der Seite **„Aufräumen“** siehst du die Läufe als aufklappbare Liste. Mit **„Im Finder zeigen“** öffnest du den Ordner.

## Eigene IMAP-Server

Bei Konten auf einem [eigenen IMAP-Server](eigener-imap-server.md) funktioniert Aufräumen wie bei iCloud, aber nur, wenn die App genau einen Papierkorb erkennt.

## Siehe auch

- [Wiederherstellen und exportieren](wiederherstellen.md)
- [Analyse](analyse.md)
- [Gesicherte Mails prüfen](pruefen.md)
- [Sichern](sichern.md)
- [Datenschutz](datenschutz.md)
