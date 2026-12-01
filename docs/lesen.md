# Mails lesen und suchen

Ab Version 5 kannst du die gesicherten Mails direkt in Inbox Vault lesen, auch ohne Internetverbindung. Beim Lesen verändert die App weder dein Postfach noch die gesicherten Mail-Dateien.

## Seitenleiste

Für jedes Konto gibt es einen Abschnitt mit der Kontoadresse als Überschrift. Ab Version 12 stehen darunter zuerst die Funktionen:

- **„Sicherung“**: die [Sicherungsansicht](sichern.md),
- **„Analyse“**: zeigt, wo der Speicher steckt ([Anleitung](analyse.md)),
- **„Speicher freigeben“** (bis Version 12 „Aufräumen“): Mails aus dem Postfach löschen, damit beim Anbieter Speicher frei wird ([Anleitung](aufraeumen.md)),
- **„Wiederherstellen“**: Mails zurück ins Postfach legen oder exportieren ([Anleitung](wiederherstellen.md)).

Darunter folgt die Zwischenüberschrift **„Postfächer“** (bei Gmail **„Labels“**) mit:

- **„Alle Mails“**: alle gesicherten Mails des Kontos,
- **„Extern gelöscht“** (ab Version 17, nur wenn es solche Mails gibt): Mails, die nicht mehr auf dem Server liegen und nicht von Inbox Vault gelöscht wurden,
- den **Ordnern** bzw. bei Gmail den **Labels**. Die Systemlabels von Gmail heißen „Posteingang“, „Markiert“, „Wichtig“, „Gesendet“ und „Entwürfe“.

(In Version 12 bis 22 gab es hier auch den Eintrag „Rechnungen“. Ab Version 23 ist das ein [Filter](#filtern-ab-version-19). Bis Version 11 standen „Sicherung“ und „Alle Mails“ oben, die Funktionen „Analyse“, „Aufräumen“ (heute „Speicher freigeben“) und „Wiederherstellen“ unter den Postfächern.)

Die Zahl der ungelesenen Mails steht als Kennzeichen daneben.

**Einklappen (ab Version 18):** Ein Klick auf „Labels“ bzw. „Postfächer“ klappt die Liste ein oder aus, für jedes Konto einzeln. „Alle Mails“ und „Extern gelöscht“ bleiben immer sichtbar. Das geht auch im Menü **Konto** → **„Labels einklappen“** bzw. **„Postfächer einklappen“** (⌥⌘L). Die App merkt sich den Stand.

## Postfach und Mailliste

Links steht die Liste, rechts die gewählte Mail. Die neuesten Mails stehen oben. Jede Zeile zeigt Absender, Betreff und Datum sowie:

- einen **blauen Punkt**: ungelesen,
- ein **Fähnchen**: markiert,
- eine **Büroklammer**: die Mail hat Anhänge,
- ein **Archiv-Symbol** (ab Version 14): **„Nur noch im Archiv“**, die Mail wurde endgültig vom Server gelöscht. Hier bleibt sie les- und durchsuchbar.
- ein **Papierkorb-Symbol**: **„Im Papierkorb des Servers“**, die Mail liegt beim Anbieter noch im Papierkorb (Version 7 bis 12 kennzeichnete es alle gelöschten Mails).
- ein **Brief-Symbol mit Schild** (ab Version 17): **„Extern gelöscht“**, die Mail liegt nicht mehr auf dem Server, Inbox Vault hat sie nicht gelöscht.

**„Gelesen“ und „Markiert“ zeigen den Stand der letzten Sicherung.** Beim Lesen ändert Inbox Vault am Postfach nichts. Wenn du eine Mail in Inbox Vault öffnest, wird sie also nicht im Postfach als gelesen markiert.

### Während einer Sicherung (ab Version 18)

Neue Mails erscheinen laufend. Solange du eine Mail gewählt oder die Liste gescrollt hast, bleibt sie ruhig stehen. Unten steht dann **„Weitere Mails gesichert“**, und **„Aktualisieren“** holt die neuen Mails in die Liste. Bis dahin sind Befehle für die ganze Liste (exportieren, alle wiederherstellen) gesperrt, damit sie nicht auf Mails wirken, die du noch nicht siehst (ab Version 19). Nach dem Ende der Sicherung aktualisiert sie sich von selbst.

### Mehrere Mails wählen (ab Version 12)

Mit **⌘-Klick** wählst du einzelne Mails dazu, mit **⇧-Klick** einen ganzen Bereich. [Speicher freigeben](aufraeumen.md), [Wiederherstellen](wiederherstellen.md) und [Exportieren](exportieren.md) wirken dann auf alle gewählten Mails. Gewählte Konversationen zählen immer mit allen Mails.

### Leiste über der Liste (ab Version 23)

Direkt über der Liste steht eine Leiste. Links nennt sie die geltende Reihenfolge, zum Beispiel „Neueste zuerst“, rechts stehen „Filtern“ und „Nach Konversationen ordnen“. Bis Version 22 lagen diese drei in der Symbolleiste. Dort sind jetzt nur noch Löschen, „Aktionen“ und die Suche.

### Sortieren (ab Version 19)

Ein Klick auf die Reihenfolge in der Leiste öffnet das Menü zum Sortieren. Es ordnet die Liste nach **Datum**, **Absender**, **Betreff** oder **Größe**, jeweils in beiden Richtungen. Standard ist Datum, neueste zuerst. Beim Betreff stehen Antworten („Re:“, „AW:“) beim ursprünglichen Betreff, und Zahlen werden nach ihrem Wert sortiert. Die Reihenfolge gilt für alle Postfächer und bleibt erhalten. Beim Sortieren nach Größe zeigt die Liste einzelne Mails.

### Filtern (ab Version 19)

Das Menü **„Filtern“** (Kreis mit drei Linien) zeigt nur bestimmte Mails:

- **„Ungelesen“**, **„Markiert“**, **„Mit Anhang“**,
- **„Rechnungen und Belege“** (ab Version 23, siehe [Rechnungen](rechnungen.md)),
- **„Ort“**: auf dem Server, im Papierkorb des Servers, nur noch im Archiv oder extern gelöscht,
- **„Zeitraum“**: letzte 7 Tage, letzte 30 Tage, letzte 12 Monate oder älter als 1 Jahr,
- **„Größe“**: ab 1, 5, 10 oder 25 MB.

Mehrere Bedingungen müssen zusammen zutreffen. Solange ein Filter wirkt, ist das Symbol ausgefüllt, und eine Zeile darunter zeigt die Bedingungen und die Zahl der sichtbaren Mails. **„Zurücksetzen“** hebt ihn auf. Er gilt nur für das gerade gewählte Postfach, auch zusammen mit der Suche. Die Liste zeigt dann einzelne Mails, und Löschen, Wiederherstellen und Exportieren wirken nur auf die sichtbaren.

### Nach Konversationen ordnen

Standardmäßig sind die Mails nach Konversationen geordnet. Neben dem Absender steht dann die Zahl der Mails der Konversation. Wählst du eine Konversation, stehen ihre Mails oben, und die neueste ist ausgewählt. Mit dem Knopf **„Nach Konversationen ordnen“** in der Leiste über der Liste schaltest du die Ordnung ein und aus.

## Mailansicht

Die Mail zeigt Betreff, **Von**, **An**, **Kopie**, Datum, **„Abgelegt in“** (die Labels bzw. der Ordner), die Anhänge und den Inhalt. Wurde die Mail vom Server gelöscht, steht im Kopf z. B. **„Nur noch im Archiv – am 28.11.2026 aus Gmail gelöscht“**; liegt sie noch im Papierkorb, steht dort **„Am … in den Papierkorb „…“ gelegt – noch auf dem Server“**. Zwei Knöpfe stehen zur Verfügung:

- **„Original anzeigen“**: zeigt den Quelltext der Mail.
- **„Mail-Datei im Finder zeigen“**: zeigt die .eml-Datei im Finder.

Ab Version 12 stehen im Kopf der Mail außerdem ein Drucker-Symbol und daneben **„Als PDF sichern …“**.

### Drucken und als PDF sichern

Mit **⌘P**, dem Menü **Ablage** → **„Drucken …“** oder dem Drucker-Symbol druckst du die Mail. Mit **„Als PDF sichern …“** speicherst du sie als PDF-Datei. Gedruckt wird mit Kopf (Betreff, Von, An, Kopie, Datum), immer hell, und **ohne Inhalte aus dem Netz**.

## Menü „Aktionen“ (ab Version 9)

In jeder Mailliste gibt es das Menü **„Aktionen“**. Dort kannst du die Auswahl oder die ganze Liste wiederherstellen oder exportieren und eine einzelne Mail als .eml sichern. Eine Mail lässt sich auch aus der Liste in den Finder ziehen. Details: [Wiederherstellen](wiederherstellen.md) und [Exportieren](exportieren.md).

## Sicherheit: abgeschirmte Anzeige

HTML-Mails werden abgeschirmt angezeigt:

- Es wird **kein JavaScript** ausgeführt.
- **Nichts aus dem Internet wird geladen**: externe Bilder, Schriften und Zählpixel (Tracking) bleiben immer draußen. Absender erfahren so nicht, dass und wann du eine Mail liest.
- Es wird **nichts gespeichert**.
- Bilder, die in der Mail selbst eingebettet sind, erscheinen normal.
- **Links** öffnen sich erst nach einem Klick im Standardbrowser.

## Darstellung und Design

HTML-Mails erscheinen standardmäßig im Original (hell). Wenn du in den dunklen Designs (Dunkel, Dunkel Pro) dunkle Mails möchtest, öffne **Einstellungen** (⌘,) → Reiter **„Allgemein“** und schalte **„Mails an Design anpassen“** ein. Dann werden HTML-Mails abgedunkelt, Bilder bleiben unverändert. Reine Text-Mails folgen immer dem Design.

## Suchen

Das Suchfeld oben erreichst du mit **⌘F** (Menü **„Bearbeiten“ → „Suchen“**). Gesucht wird in Betreff, Beteiligten (Absender und Empfänger), Text und den Namen der Anhänge.

- Du kannst wählen zwischen **„Dieses Postfach“** und **„Alle Mails“**.
- Wortanfänge genügen: „rech“ findet „Rechnung“.
- Groß-/Kleinschreibung und Akzente spielen keine Rolle.
- Angezeigt werden höchstens die **neuesten 2000 Treffer**. Wenn es mehr gibt, grenze die Suche ein.

## Anhänge

Ein Klick auf einen Anhang zeigt eine Vorschau (Quick Look). Das geht für PDF, Bilder, Text, Audio und Video. Andere Dateitypen, z. B. HTML-Dateien oder Programme, lassen sich nur über **„Sichern unter …“** speichern (Kontextmenü oder Klick).

Anhänge werden nie direkt geöffnet oder ausgeführt. Vorschaudateien liegen nur vorübergehend im temporären Ordner deines Macs und werden beim Beenden der App entfernt.

## Suchindex

Die Suche nutzt den Suchindex im Archiv (Ordner `index/`). Beim ersten Start von Version 5 baut die App ihn automatisch neu auf, weil sich das Indexformat geändert hat. Das kann bei großen Archiven etwas dauern. Deine Mails bleiben dabei unverändert, und das Archivformat bleibt 3. Du musst das Archiv also nicht aktualisieren. Version 4 kann das Archiv weiterhin öffnen, meldet aber, dass der Suchindex von einer neueren Version stammt.

## Siehe auch

- [Sichern](sichern.md)
- [Gesicherte Mails prüfen](pruefen.md)
- [Analyse: Wo steckt der Speicher?](analyse.md)
- [Rechnungen finden und sichern](rechnungen.md)
- [Wiederherstellen](wiederherstellen.md)
- [Exportieren](exportieren.md)
- [Datenschutz](datenschutz.md)
