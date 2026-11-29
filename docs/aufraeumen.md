# Speicher freigeben (Mails aus Gmail löschen)

Ab Version 14 heißt die Funktion **„Speicher freigeben“** (bis Version 12 „Aufräumen“). Inbox Vault löscht damit ausgewählte Mails auf dem Server, damit beim Anbieter Speicher frei wird. Vorher müssen die Mails [gesichert](sichern.md) und [geprüft](pruefen.md) sein. Das Archiv auf deinem Mac bleibt dabei vollständig.

Du willst vor allem Gmail-Speicher freigeben? Die Anleitung [Gmail-Speicher freigeben](gmail-speicher-freigeben.md) führt dich vom Sichern bis zum fertigen Ergebnis.

**Wichtig:** Im Standard (ab Version 14) werden die Mails auf dem Server **sofort endgültig gelöscht**. Danach liegen sie nur noch im Archiv auf deinem Mac und kommen nur über [„Wiederherstellen“](wiederherstellen.md) ins Postfach zurück. Sichere deinen Mac deshalb zusätzlich mit **Time Machine**. Wer lieber den Papierkorb nutzt, stellt das um (siehe „Gelöschte Mails“).

## Vor dem ersten Löschen: Archiv aktualisieren

Beim ersten Start einer neuen Version fragt die App, ob das Archiv aktualisiert werden soll, wenn sich das Archivformat geändert hat. Vorher legt sie eine Kopie der Verwaltungsdaten an. Deine Mails bleiben unverändert. Mit Version 14 gilt Archivformat 8: Der Suchindex wird einmal neu aufgebaut (bei großen Archiven kann das etwas dauern), und Version 12 und älter können diese Archive danach nicht mehr öffnen. Mit Version 17 gilt Archivformat 9; Version 16 und älter können diese Archive danach nicht mehr öffnen. Die alte App sagt das mit Begründung. Eine Time-Machine-Sicherung vorher ist sinnvoll.

## Einstellung „Gelöschte Mails“

**Einstellungen** (⌘,) → Reiter **„Sicherung“** → **„Gelöschte Mails:“**

- **„Sofort endgültig löschen (Speicher gleich frei)“** – Standard ab Version 14. Inbox Vault legt die Mails in den Papierkorb des Anbieters und löscht genau diese Mails dort sofort endgültig. Das geschieht nur, wenn sie gesichert und unmittelbar vorher geprüft sind. Andere Mails im Papierkorb werden nie angefasst. Danach liegen die Mails nur noch im Archiv.
- **„In den Papierkorb legen (30 Tage zurückholbar)“** – so lief es bis Version 12. Der Speicher wird erst frei, wenn du den Papierkorb leerst oder nach 30 Tagen. Nach dem Löschen zeigt die App einen Hinweis und den Knopf **„Papierkorb im Browser öffnen“**.

Die Vorschau zeigt, welcher Modus gilt: **„Ziel: Endgültig – danach nur noch im Archiv“** bzw. **„Ziel: Papierkorb von Gmail (30 Tage zurückholbar)“**.

## Mails auswählen

Du hast drei Wege:

- **In der Analyse:** Wähle eine Zeile (Absender, Domain, Postfach, Jahr, Newsletter, große Mails …) und klicke auf **„Aus Gmail löschen …“**. Bei großen Mails heißt der Knopf **„Alle ab … aus Gmail löschen …“**. Siehe [Analyse](analyse.md).
- **In einer Mailliste:** Wähle eine oder mehrere Mails oder Konversationen (mehrere mit ⌘-Klick oder ⇧-Klick; gewählte Konversationen zählen immer mit allen Mails) und klicke in der Symbolleiste auf den Löschen-Knopf oder drücke **⌘⌫**. Bei einer Liste, die du aus der Analyse geöffnet hast, gibt es außerdem **„Alle aus Gmail löschen …“**.
- **Mit einer Regel:** In der Seitenleiste gibt es je Konto den Eintrag **„Speicher freigeben“**. Stelle dort „Mails älter als N Jahre“ ein und wähle, ob die Regel für **„Alle Mails“** oder für ein Postfach gilt. Dann klicke auf **„Regel anwenden …“**. Es öffnet sich die Vorschau. Die Regel wird gespeichert, aber **nie automatisch ausgeführt**, sondern nur, wenn du es auslöst.

Bei iCloud heißen die Knöpfe „Aus iCloud löschen …“, bei [eigenen IMAP-Servern](eigener-imap-server.md) „Aus dem Postfach löschen …“.

![Seite „Speicher freigeben“ mit Regel „Mails älter als N Jahre“ und Löschprotokoll](bilder/cleanup-page-de-light.png)

## Vorschau

Bevor etwas passiert, zeigt Inbox Vault eine Vorschau mit dem Titel **„Aus Gmail löschen“**:

- Anzahl und Größe der Mails,
- die betroffenen Postfächer,
- das Ziel (Endgültig oder Papierkorb, siehe oben),
- was **ausgenommen** wird, zum Beispiel Mails, die noch nicht geprüft sind, Mails, die nur noch im Archiv liegen, oder Mails mit Stern.

Mit Stern markierte Mails werden standardmäßig ausgenommen. Mit dem Schalter **„Mit Stern markierte Mails einschließen“** nimmst du sie dazu.

**„Abbrechen“** ist der Standardknopf (Return). Der rote Knopf **„N aus Gmail löschen“** führt das Löschen aus.

![Vorschau „Aus Gmail löschen“: Ziel „Endgültig – danach nur noch im Archiv“, roter Knopf, „Abbrechen“ als Standard](bilder/cleanup-de-light.png)

## Sicherheit

- Nur Mails, die **gesichert und geprüft** sind, kommen in Frage.
- Unmittelbar davor prüft Inbox Vault jede Mail-Datei noch einmal (Prüfsumme SHA-256 und Größe).
- Außerdem vergleicht es die Mail mit dem Server: Größe, Eingangsdatum und Anfang der Mail, bei Gmail zusätzlich die Gmail-Kennung.
- **Was nicht passt, bleibt unangetastet.** Im Ergebnis steht dann, warum.
- Mails gehen **immer zuerst in den Papierkorb des Anbieters**. Im Standard löscht Inbox Vault danach genau diese Mails dort endgültig, aber nur, wenn der Server die Kennung der verschobenen Mail meldet und die Gegenprobe im Papierkorb passt. Sonst bleibt die Mail im Papierkorb; das Ergebnis sagt, wie viele.
- Andere Mails im Papierkorb fasst Inbox Vault nie an. Das wurde live gegen ein Gmail-Testkonto geprüft: Nur die eigenen Mails verschwanden aus dem Papierkorb, vorher dort liegende blieben.
- Bei Gmail verschwindet eine Mail damit aus allen Labels.
- Ist ein [Alarm bei auffälligem Schwund](sichern.md) offen (ab Version 17), ist Löschen gesperrt, bis du geantwortet hast.
- Unmittelbar vor dem Löschen sichert die App die aktuellen Labels und Markierungen (ab Version 17). Klappt das nicht, bleibt die Mail auf dem Server.
- Für die Sicherung verbindet sich Inbox Vault weiterhin nur lesend. Nur beim Löschen öffnet die App eine eigene Verbindung, die ausschließlich die ausgewählten Mails verschieben und genau diese Mails im Papierkorb löschen kann.

## Während des Löschens abbrechen

Mit **„Abbrechen“** wird der Block, der gerade läuft, noch fertig. Der Rest bleibt unberührt auf dem Server.

## Ergebnis

Nach dem Löschen zeigt Inbox Vault:

- Anzahl und Größe der gelöschten bzw. in den Papierkorb gelegten Mails,
- übersprungene Mails mit Grund,
- bei Unterbrechung der Verbindung: wie viele Mails unklar sind (sie liegen höchstens noch im Papierkorb, im Archiv in jedem Fall),
- im Papierkorb-Modus einen Hinweis und den Knopf **„Papierkorb im Browser öffnen“**,
- aufklappbar **„Technische Angaben“**.

## Wann wird Speicher frei?

- **Sofort endgültig (Standard):** gleich.
- **Papierkorb-Modus:** Die Mails liegen weiter im Papierkorb und belegen dort Speicher. Leere den Papierkorb selbst im Webmail oder in der Mail-App. Gmail und iCloud löschen Mails im Papierkorb nach 30 Tagen automatisch (eine Mail-App kann ihn je nach Einstellung auch früher leeren). Auf deinem Mac bleiben die Mails erhalten.

## Mails ansehen, die nur noch im Archiv liegen

- Das Archiv bleibt vollständig. Gelöschte Mails sind weiter les- und durchsuchbar.
- In der Mailliste und in der Mailansicht steht eine Markierung: **„Nur noch im Archiv“** (Archiv-Symbol) für endgültig vom Server gelöschte Mails, **„Im Papierkorb des Servers“** (Papierkorb-Symbol) für Mails, die noch im Papierkorb liegen. Siehe [Mails lesen](lesen.md).
- In der [Analyse](analyse.md) zeigt der Schalter **„Nur Mails auf dem Server“** (standardmäßig an) nur, was noch beim Anbieter liegt.

## Rückgängig machen

- **Mails, die nur noch im Archiv liegen:** Inbox Vault legt sie selbst zurück: Seitenleiste → **„Wiederherstellen“** → **„Alle Mails, die nur noch im Archiv liegen“**. Siehe [Wiederherstellen und exportieren](wiederherstellen.md).
- **Mails, die noch im Papierkorb liegen:** Hole sie im Webmail (oder in der Mail-App) zurück, solange sie dort noch liegen. Nach der nächsten [Sicherung](sichern.md) gilt sie in Inbox Vault wieder als auf dem Server.

## Löschprotokoll

Jeder Lauf wird im Archiv protokolliert, in der Datei `log/cleanup.jsonl` im Kontoordner. Auf der Seite **„Speicher freigeben“** siehst du die Läufe als aufklappbare Liste. Ab Version 19 steht bei jedem Lauf, wie viele Mails **endgültig gelöscht** (nur noch im Archiv), **in den Papierkorb gelegt** oder **offen** sind (Verbindung unterbrochen). Bis Version 18 stand dort nur „gelöscht“ und immer der Papierkorb, auch nach endgültigem Löschen. Mit **„Im Finder zeigen“** öffnest du den Ordner.

## Eigene IMAP-Server

Bei Konten auf einem [eigenen IMAP-Server](eigener-imap-server.md) funktioniert das Löschen wie bei iCloud, aber nur, wenn die App genau einen Papierkorb erkennt.

## Siehe auch

- [Wiederherstellen und exportieren](wiederherstellen.md)
- [Analyse](analyse.md)
- [Gesicherte Mails prüfen](pruefen.md)
- [Sichern](sichern.md)
- [Datenschutz](datenschutz.md)
