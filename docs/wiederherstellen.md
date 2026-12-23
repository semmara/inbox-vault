# Wiederherstellen und exportieren

Ab Version 9 kann Inbox Vault gesicherte Mails ins Postfach beim Anbieter **zurücklegen** und als Datei **exportieren**. Das Archiv auf deinem Mac bleibt dabei unverändert.

> **Sicherheitshinweis zu Version 9 bis 14:** Dort konnten beim Wiederherstellen in Ordner mit langem Namen Zeilen aus einer Mail beim Mailserver als Befehle ankommen; „nur hinzufügen“ war dann nicht gewährleistet. Stelle Mails nur mit **Version 15 oder neuer** wieder her. Details: [Änderungen](https://github.com/semmara/inbox-vault/blob/main/CHANGELOG.md).

## Wiederherstellen

Wiederherstellen **fügt nur hinzu**: Auf dem Server wird nichts gelöscht, verschoben oder verändert. Jede Mail wird unmittelbar vorher geprüft (Prüfsumme SHA-256 und Größe) und **byte-genau** so zurückgelegt, wie sie gesichert wurde, mit dem ursprünglichen Eingangsdatum und den Markierungen gelesen, markiert (Stern bzw. Fähnchen) und beantwortet.

### Mails auswählen

Du hast drei Wege:

- **Mails, die nur noch im Archiv liegen:** In der Seitenleiste gibt es je Konto den Eintrag **„Wiederherstellen“**. Dort steht der Abschnitt **„Wiederherstellen“** mit **„Alle Mails, die nur noch im Archiv liegen“** (bis Version 12 „Alle aufgeräumten Mails“), das sind alle Mails, die Inbox Vault vom Server gelöscht oder in den Papierkorb gelegt hat (siehe [Speicher freigeben](aufraeumen.md)), und ab Version 17 auch die extern gelöschten. Klicke auf **„Wiederherstellen …“**.
- **Extern gelöschte Mails (ab Version 17):** Wähle in der Seitenleiste **„Extern gelöscht“** und dann im Menü **„Aktionen“** **„Alle in dieser Liste wiederherstellen …“**. Siehe [Sichern](sichern.md).
- **Einzelne Mails, Konversationen oder ganze Postfächer:** Wähle in einer Mailliste das Menü **„Aktionen“** und dann **„Auswahl wiederherstellen …“** oder **„Alle in dieser Liste wiederherstellen …“**. Ab Version 12 kannst du in der Liste mehrere Mails mit ⌘-Klick oder ⇧-Klick wählen. Wiederherstellen wirkt dann auf alle gewählten Mails; gewählte Konversationen zählen immer mit allen Mails.

### Vorschau

Bevor etwas passiert, zeigt Inbox Vault eine Vorschau:

- Anzahl und Größe der Mails,
- das Ziel,
- was **ausgenommen** wird, jeweils mit Grund.

Mit dem Schalter **„Nur Mails, die nur noch im Archiv liegen“** beschränkst du die Auswahl auf Mails, die nicht mehr auf dem Server liegen.

Mit **„… wiederherstellen“** (Return) startest du, mit **„Abbrechen“** (Esc) schließt du die Vorschau, ohne dass etwas passiert. Auch während des Laufs kannst du abbrechen; ab Version 27 wird dabei nur die laufende Mail noch fertig.

### Wohin kommen die Mails?

- **Gmail:** nach „Alle Nachrichten“, mit den gesicherten Labels.
- **iCloud:** in den ursprünglichen Ordner.
- Fehlt der ursprüngliche Ordner bzw. ein Label oder ist der Ordnername zu lang (über 70 Zeichen, Umlaute zählen mehrfach), kommt die Mail in den Ordner bzw. das Label **„Inbox Vault Wiederhergestellt“**. Inbox Vault legt es bei Bedarf an.

### In ein anderes Konto wiederherstellen (ab Version 12)

Du kannst Mails auch in ein anderes Konto legen, zum Beispiel ein Gmail-Archiv nach iCloud. In der Vorschau gibt es dafür **„Ziel:“**. Zur Wahl stehen **„Dieses Konto (…)“** und jedes andere in der App eingerichtete, geöffnete Konto.

Bei einem anderen Ziel gilt:

- Die Mails landen nur unter **„Inbox Vault Wiederhergestellt/&lt;Quelladresse&gt;/&lt;Ordner&gt;“**, je Ordner ein Unterordner. Bei Gmail-Quellen heißt der Unterordner wie das erste eigene Label. Weitere Labels gehen am Ziel nicht mit. Ohne eigenes Label heißt er „Posteingang“, „Gesendet“, „Entwürfe“ bzw. „Alle Nachrichten“.
- Zu lange Namen werden ab Version 15 gekürzt: der Anfang und eine kurze Prüfsumme, zum Beispiel „Alle N-4d569c“.
- Ab Version 15: Vorhandene Postfächer des Zielkontos bleiben unberührt. Es wird nur hinzugefügt. Zu Version 12 und 14 siehe den Sicherheitshinweis oben.
- Doppelte werden übersprungen (Message-ID). Mails ohne Message-ID führt das Protokoll auf.
- Angemeldet wird mit den Zugangsdaten des Zielkontos.
- Das Protokoll steht im Archiv der Quelle, als „In anderes Konto: …“.
- Zielserver, die keine Unterordner anbieten, lehnt die App ab.

So ziehst du auch von einem Anbieter zum anderen um: Konto des neuen Anbieters einrichten, dann aus dem alten Archiv dorthin wiederherstellen.

### Keine Doppelten

Liegt im Zielordner schon dieselbe Mail (gleiche Message-ID und Größe), wird sie übersprungen. Mails ohne Message-ID lassen sich so nicht prüfen. Sie werden nur zurückgelegt, wenn Inbox Vault sie vom Server gelöscht hat oder (ab Version 17) wenn feststeht, dass sie extern gelöscht wurden, und nur einmal.

### Mails, die noch im Papierkorb liegen

Mails im Papierkorb des Anbieters werden **nicht zurückverschoben**, sondern als Kopie neu hinzugefügt. Bei Gmail verschwand in unseren Tests die alte Fassung aus dem Papierkorb, sobald dieselbe Mail zurückgelegt war (beobachtet mit einem Gmail-Testkonto). Bei anderen Anbietern kann sie dort bleiben, bis der Papierkorb geleert wird. Das Leeren löscht dann nur diese alte Fassung.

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
- Lehnt der Server eine einzelne Mail ab, z. B. weil sie zu groß ist, wird sie als gescheitert gemeldet und der Lauf geht weiter (ab Version 16 auch, wenn der Server schon vor der Übertragung ablehnt).
- **Protokoll:** Jeder Lauf wird im Archiv festgehalten und auf der Seite **„Wiederherstellen“** aufgelistet. Mit **„Im Finder zeigen“** öffnest du den Ordner.
- Wird ein Lauf unterbrochen, steht das bis dahin Wiederhergestellte im Protokoll. Starte einfach erneut: Was schon da ist, wird übersprungen.

### Sicherheit

Die Sicherung verbindet sich weiterhin nur lesend. Beim Wiederherstellen nutzt die App eine eigene Verbindung, die ausschließlich Mails hinzufügen und hinzugefügten Mails Labels geben kann.

## Exportieren

Ab Version 12 gibt es mehr Exportarten (.eml-Dateien, nur Anhänge, Suchergebnis). Alles dazu steht unter [Exportieren](exportieren.md). Hier das Wichtigste:

### Als mbox

Das Format **mbox** (Variante „mboxrd“) können zum Beispiel Apple Mail und Thunderbird lesen.

- **Auswahl oder ganze Liste:** Menü **„Aktionen“** → **„Auswahl als mbox exportieren …“** bzw. **„Liste als mbox exportieren …“**.
- **Ganzes Konto:** Seite **„Wiederherstellen“** → Abschnitt **„Exportieren“** → **„Ganzes Konto als mbox“** → **„Exportieren …“**. Es entsteht ein neuer Ordner mit je einer mbox-Datei pro Postfach (Ordner bzw. Label).

### Einzelne Mail als .eml

Wähle die Mail, dann Menü **„Aktionen“** → Abschnitt **„Auswahl exportieren“** → **„Als .eml-Dateien …“**. Oder ziehe die Mail aus der Liste in den Finder.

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

- [Exportieren](exportieren.md)
- [Speicher freigeben](aufraeumen.md)
- [Mails lesen und suchen](lesen.md)
- [Sichern](sichern.md)
- [Datenschutz](datenschutz.md)
