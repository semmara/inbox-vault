# Wiederherstellen und exportieren

Ab Version 9 kann Inbox Vault gesicherte Mails ins Postfach beim Anbieter **zurücklegen** und als Datei **exportieren**. Das Archiv auf deinem Mac bleibt dabei unverändert.

## Wiederherstellen

Wiederherstellen **fügt nur hinzu**: Auf dem Server wird nichts gelöscht, verschoben oder verändert. Jede Mail wird unmittelbar vorher geprüft (Prüfsumme SHA-256 und Größe) und **byte-genau** so zurückgelegt, wie sie gesichert wurde, mit dem ursprünglichen Eingangsdatum und den Markierungen gelesen, markiert (Stern bzw. Fähnchen) und beantwortet.

### Mails auswählen

Du hast zwei Wege:

- **Aufgeräumte Mails:** In der Seitenleiste gibt es je Konto den Eintrag **„Wiederherstellen“**. Dort steht der Abschnitt **„Wiederherstellen“** mit **„Aufgeräumte Mails“**, das sind alle Mails, die Inbox Vault in den Papierkorb gelegt hat (siehe [Aufräumen](aufraeumen.md)). Klicke auf **„Wiederherstellen …“**.
- **Einzelne Mails, Konversationen oder ganze Postfächer:** Wähle in einer Mailliste das Menü **„Aktionen“** und dann **„Auswahl wiederherstellen …“** oder **„Alle in dieser Liste wiederherstellen …“**.

### Vorschau

Bevor etwas passiert, zeigt Inbox Vault eine Vorschau:

- Anzahl und Größe der Mails,
- das Ziel,
- was **ausgenommen** wird, jeweils mit Grund.

Mit dem Schalter **„Nur aufgeräumte Mails“** beschränkst du die Auswahl auf Mails, die Inbox Vault aufgeräumt hat.

Mit **„… wiederherstellen“** (Return) startest du, mit **„Abbrechen“** (Esc) schließt du die Vorschau, ohne dass etwas passiert. Auch während des Laufs kannst du abbrechen.

### Wohin kommen die Mails?

- **Gmail:** nach „Alle Nachrichten“, mit den gesicherten Labels.
- **iCloud:** in den ursprünglichen Ordner.
- Fehlt der ursprüngliche Ordner bzw. ein Label, kommt die Mail in den Ordner bzw. das Label **„Inbox Vault Wiederhergestellt“**. Inbox Vault legt es bei Bedarf an.

Wiederherstellen in ein **anderes** Konto ist noch nicht möglich.

### Keine Doppelten

Liegt im Zielordner schon dieselbe Mail (gleiche Message-ID und Größe), wird sie übersprungen. Mails ohne Message-ID lassen sich so nicht prüfen. Sie werden nur zurückgelegt, wenn Inbox Vault sie aufgeräumt hat, und nur einmal.

### Mails, die noch im Papierkorb liegen

Mails im Papierkorb des Anbieters werden **nicht zurückverschoben**, sondern als Kopie neu hinzugefügt. Die alte Fassung bleibt im Papierkorb, bis du ihn leerst (bei Gmail leert Google den Papierkorb nach 30 Tagen automatisch). Das Leeren löscht dann nur diese alte Fassung.

### Was ausgenommen wird

Diese Mails lässt Inbox Vault aus und nennt den Grund:

- nicht geprüft,
- Datei nicht mehr unversehrt,
- schon auf dem Server,
- ohne Message-ID (nicht prüfbar),
- nicht prüfbar, ob schon auf dem Server,
- schon früher wiederhergestellt.

### Nach dem Wiederherstellen

- Danach startet automatisch eine [Sicherung](sichern.md), damit das Archiv den neuen Stand kennt.
- Ist das Postfach beim Anbieter voll, bricht der Lauf ab und sagt das.
- **Protokoll:** Jeder Lauf wird im Archiv festgehalten und auf der Seite **„Wiederherstellen“** aufgelistet. Mit **„Im Finder zeigen“** öffnest du den Ordner.
- Wird ein Lauf unterbrochen, steht das bis dahin Wiederhergestellte im Protokoll. Starte einfach erneut: Was schon da ist, wird übersprungen.

### Sicherheit

Die Sicherung verbindet sich weiterhin nur lesend. Beim Wiederherstellen nutzt die App eine eigene Verbindung, die ausschließlich Mails hinzufügen und hinzugefügten Mails Labels geben kann.

## Exportieren

### Als mbox

Das Format **mbox** (Variante „mboxrd“) können zum Beispiel Apple Mail und Thunderbird lesen.

- **Auswahl oder ganze Liste:** Menü **„Aktionen“** → **„Auswahl als mbox exportieren …“** bzw. **„Liste als mbox exportieren …“**.
- **Ganzes Konto:** Seite **„Wiederherstellen“** → Abschnitt **„Exportieren“** → **„Ganzes Konto als mbox“** → **„Exportieren …“**. Es entsteht ein neuer Ordner mit je einer mbox-Datei pro Postfach (Ordner bzw. Label).

### Einzelne Mail als .eml

Menü **„Aktionen“** → **„Mail als .eml sichern …“**. Oder ziehe die Mail aus der Liste in den Finder.

### Hinweise zum Export

- Jede Mail wird vor dem Export geprüft. Beschädigte werden ausgelassen und gezählt.
- Das Archiv bleibt unverändert. Speichern in den Archivordner lehnt die App ab.
- Exportierte Dateien sind nur für deinen eigenen Benutzer lesbar.

### In Apple Mail importieren

1. Öffne **Mail**.
2. Wähle **„Ablage“** → **„Postfächer importieren …“**.
3. Wähle **„Dateien im mbox-Format“** und klicke auf **„Fortfahren“**.
4. Wähle die exportierten mbox-Dateien.
5. Die Mails erscheinen in einem neuen Postfach **„Importiert“**. Verschiebe sie von dort in deine Postfächer.

Quelle: [Apple, Mail-Benutzerhandbuch: Postfächer importieren oder exportieren](https://support.apple.com/de-de/guide/mail/mlhlp1030/mac)

## Siehe auch

- [Aufräumen](aufraeumen.md)
- [Mails lesen und suchen](lesen.md)
- [Sichern](sichern.md)
- [Datenschutz](datenschutz.md)
