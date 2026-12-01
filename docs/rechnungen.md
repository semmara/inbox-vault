# Rechnungen finden und sichern

Mit dem Filter **„Rechnungen und Belege“** suchst du Rechnungen und Belege aus dem Archiv zusammen, zum Beispiel für die Steuer.

1. Wähle in der Seitenleiste ein Postfach, zum Beispiel **„Alle Mails“**.
2. Klicke in der Leiste über der Liste auf **„Filtern“** (Kreis mit drei Linien).
3. Wähle **„Rechnungen und Belege“**.

Der Filter lässt sich mit anderen Filtern verbinden, zum Beispiel mit „Zeitraum“. Mit **„Zurücksetzen“** siehst du wieder alle Mails.

So ist es ab Version 23. In Version 12 bis 22 gab es dafür je Konto den Eintrag „Rechnungen“ in der Seitenleiste.

![Mailliste mit dem Filter „Rechnungen und Belege“ und „Belege sichern …“](bilder/invoices-de-light.png)

## Wie wird gesucht?

Inbox Vault sucht **nur lokal in deinem Archiv** Mails, deren **Betreff** oder der **Dateiname eines Anhangs** eines dieser Stichwörter enthält:

Rechnung, Invoice, Quittung, Receipt, Beleg, Gutschrift, Abrechnung, Zahlungsbestätigung, Facture, Factura, Fattura.

Das ist eine **Heuristik**, keine Garantie:

- Sie findet auch Mails wie „Ihre Rechnung ist online“, in denen die Rechnung gar nicht angehängt ist.
- Sie übersieht Rechnungen, in deren Betreff und Anhangsnamen keines der Wörter vorkommt.

Prüfe das Ergebnis deshalb selbst. Die normale [Suche](lesen.md) (⌘F) und die Mehrfachauswahl (⌘-Klick, ⇧-Klick) funktionieren auch hier.

## Belege sichern

Solange der Filter eingeschaltet ist und die Liste Treffer hat, steht unter der Liste **„Belege sichern …“**. Es wirkt auf die sichtbaren Mails. Bei einer Suche mit 2000 oder mehr Treffern fehlt es, grenze sie dann ein. Du wählst einen Ort, und die App legt dort einen **neuen Ordner** an. Darin liegen die **PDFs und Anhänge mit passendem Namen** der gefundenen Mails (keine Logos und eingebetteten Bilder). Jede Mail wird vorher geprüft. Das Archiv bleibt unverändert, vorhandene Dateien werden nicht überschrieben.

Weitere Möglichkeiten, Mails und Anhänge herauszubekommen, stehen unter [Exportieren](exportieren.md).

## Siehe auch

- [Mails lesen und suchen](lesen.md)
- [Exportieren](exportieren.md)
- [Analyse](analyse.md)
