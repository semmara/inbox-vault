# Wo steckt der Speicher? – Analyse

Ab Version 6 zeigt Inbox Vault, wo in deinem Postfach der Speicher steckt: nach Absendern, Postfächern, Jahren, Newslettern, großen Mails und großen Anhängen. Ab Version 7 kannst du aus der Analyse heraus Speicher freigeben: [Speicher freigeben](aufraeumen.md).

Alles passiert lokal auf deinem Mac. Die Analyse selbst verändert nichts, weder die gesicherten Mails noch dein Postfach, und braucht keine Internetverbindung. Erst der Knopf „Aus Gmail löschen …“ (siehe unten) verbindet sich mit dem Server, und auch das nur nach einer Vorschau und deiner Bestätigung.

## Analyse öffnen

In der Seitenleiste gibt es für jedes Konto den Eintrag **„Analyse“**, unter „Sicherung“ und „Alle Mails“.

**Die Größe ist die Größe der gesicherten Mails** auf deinem Mac.

## Übersicht

Oben steht eine Übersicht über das Konto:

- **Mails**: Anzahl der gesicherten Mails,
- **Größe**: Gesamtgröße,
- **Zeitraum**: von der ältesten bis zur neuesten Mail,
- **Geprüft**: „X von Y“, also wie viele Mails bereits per Prüfsumme geprüft sind (siehe [Gesicherte Mails prüfen](pruefen.md)),
- **Nur im Archiv** (bis Version 13 „Aufgeräumt“): Anzahl und Größe der Mails, die du bereits vom Server gelöscht hast und die nur noch im Archiv liegen (siehe [Speicher freigeben](aufraeumen.md)).

Der Schalter **„Nur Mails auf dem Server“** ist standardmäßig an. Dann zählt die Analyse nur, was noch beim Anbieter liegt. Schaltest du ihn aus, zählen auch Mails mit, die nur noch im Archiv liegen.

## Bereiche

Du schaltest zwischen diesen Bereichen um:

- **„Absender“**: wer dir am meisten Speicher belegt. Mit **„Nach Domain zusammenfassen“** werden Absender derselben Domain zu einer Zeile (z. B. alles von `example.com`).
- **„Postfächer“**: die Labels (Gmail) bzw. Ordner (iCloud). Eine Mail zählt in jedem Postfach, in dem sie liegt. Die Summe kann deshalb größer sein als die Gesamtgröße.
- **„Jahre“**: Speicher je Jahr, mit Balkendiagramm.
- **„Newsletter“**: erkannt an den Kopfzeilen `List-Id` oder `List-Unsubscribe`. Ein Symbol zeigt, dass der Absender eine Abmeldung anbietet. Inbox Vault meldet dich selbst nicht ab.
- **„Große Mails“**: die größten einzelnen Mails.
- **„Anhänge“**: die größten Anhänge, auch im Text eingebettete Bilder.

## Tabellen

Die Tabellen zeigen je Zeile die Zahl der Mails, die Größe, den Anteil am Gesamtspeicher und das neueste Datum. Ein Klick auf eine Spaltenüberschrift sortiert die Tabelle.

Es werden höchstens die **1000 größten Einträge** gezeigt. Wenn es mehr gibt, steht das unten.

## Mails anzeigen

Wähle eine Zeile und öffne die passenden Mails mit **„Mails anzeigen“**: per Knopf unten, Doppelklick, Return oder Kontextmenü. Die Mails erscheinen als Liste einzelner Mails (nicht nach Konversationen geordnet). Lesen und Suchen funktionieren wie in [Mails lesen und suchen](lesen.md).

Zurück kommst du mit **„Zurück zur Analyse“** in der Symbolleiste oder mit **⌘[**.

Bei **„Große Mails“** und **„Anhänge“** öffnet ein Doppelklick die Mail in einem eigenen Fenster. Mit **„Alle Mails ab <Größe>“** siehst du alle Mails ab dieser Größe.

## Aus Gmail löschen

Mit **„Aus Gmail löschen …“** (bei iCloud „Aus iCloud löschen …“, sonst „Aus dem Postfach löschen …“) gibst du den Speicher der gewählten Zeile frei (Absender, Domain, Postfach, Jahr, Newsletter …). Bei großen Mails heißt der Knopf **„Alle ab … aus Gmail löschen …“**. Es öffnet sich zuerst eine Vorschau, es passiert noch nichts. Alles Weitere steht unter [Speicher freigeben](aufraeumen.md).

## Siehe auch

- [Speicher freigeben](aufraeumen.md)
- [Mails lesen und suchen](lesen.md)
- [Gesicherte Mails prüfen](pruefen.md)
- [Sichern](sichern.md)
