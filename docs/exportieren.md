# Exportieren

Inbox Vault kann gesicherte Mails als Datei herausgeben, zum Beispiel für Apple Mail, Thunderbird, die Steuer oder eine eigene Ablage. Das Archiv bleibt dabei unverändert. Es ist keine Verbindung zum Mailserver nötig.

## Das Menü „…“ in der Mailliste

In der Symbolleiste jeder Mailliste gibt es das Menü **„Aktionen“** (das „…“-Symbol). Ab Version 12 hat es für den Export die Abschnitte:

- **„Auswahl exportieren“**: nur die gewählten Mails. Mehrere wählst du mit ⌘-Klick oder ⇧-Klick. Gewählte Konversationen zählen immer mit allen Mails.
- **„Ganze Liste exportieren“**: alle Mails der Liste.
- Bei einer Suche statt dessen **„Suchergebnis exportieren“**. Ist die Suche auf die **neuesten 2000 Treffer** gekappt, geht das nicht. Grenze die Suche dann weiter ein.

In jedem Abschnitt gibt es drei Formen:

- **„Als mbox …“**: eine Datei im Format mbox (Variante „mboxrd“), lesbar z. B. von Apple Mail und Thunderbird.
- **„Als .eml-Dateien …“**: ein neuer Ordner, je Mail eine geprüfte, byte-genaue .eml-Kopie. Der Dateiname lautet „JJJJ-MM-TT Betreff.eml“. Nichts wird überschrieben.
- **„Nur Anhänge …“**: ein neuer Ordner mit den Anhängen, das Datum steht vorn im Namen. Im Text eingebettete Bilder sind nicht dabei. Die Anhänge bekommen wie bei Apple Mail die Quarantäne-Markierung von macOS; vor dem Öffnen von Programmen fragt macOS deshalb nach.

## Ganzes Konto als mbox

Seite **„Wiederherstellen“** → Abschnitt **„Exportieren“** → **„Ganzes Konto als mbox“** → **„Exportieren …“**. Es entsteht ein neuer Ordner mit je einer mbox-Datei pro Postfach (Ordner bzw. Label).

## Einzelne Mail

Du kannst eine Mail aus der Liste in den Finder ziehen oder sie wählen und im Menü „Aktionen“ unter „Auswahl exportieren“ **„Als .eml-Dateien …“** anklicken.

## Drucken und PDF

Eine einzelne Mail druckst du mit ⌘P und sicherst sie als PDF. Siehe [Mails lesen](lesen.md#drucken-und-als-pdf-sichern).

## Rechnungen

Belege zu Rechnungen sammelst du über [Rechnungen](rechnungen.md).

## Hinweise

- Jede Mail wird vor dem Export geprüft. Beschädigte werden ausgelassen und gezählt.
- Speichern in den Archivordner lehnt die App ab.
- Exportierte Dateien sind nur für deinen eigenen Benutzer lesbar. Was du danach damit machst, liegt bei dir.

## In Apple Mail importieren

1. Öffne **Mail**.
2. Wähle **„Ablage“** → **„Postfächer importieren …“**.
3. Wähle **„Dateien im mbox-Format“** und klicke auf **„Fortfahren“**.
4. Wähle die exportierten mbox-Dateien.
5. Die Mails erscheinen in einem neuen Postfach **„Importiert“**. Verschiebe sie von dort in deine Postfächer.

Quelle: [Apple, Mail-Benutzerhandbuch: Postfächer importieren oder exportieren](https://support.apple.com/de-de/guide/mail/mlhlp1030/mac)

## Siehe auch

- [Wiederherstellen](wiederherstellen.md)
- [Mails lesen und suchen](lesen.md)
- [Datenschutz](datenschutz.md)
