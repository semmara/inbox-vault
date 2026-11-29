# Sichern

Inbox Vault kopiert die Mails eines Kontos als Standard-.eml-Dateien auf deinen Mac. Dafür muss das Konto [eingerichtet](konto-einrichten.md) sein.

## Sicherung starten

1. Wähle das Konto in der Seitenleiste.
2. Klicke auf **„Jetzt sichern“** (⇧⌘B).
3. Zum Abbrechen: **⌘.**

Die erste Sicherung ist vollständig und kann bei großen Postfächern lange dauern. Danach lädt Inbox Vault nur noch, was neu ist.

## Automatisch sichern (ab Version 16)

Solange Inbox Vault läuft, sichert die App neue Mails von selbst. Unter **Einstellungen** (⌘,) → **„Sicherung“** → **„Automatisch sichern:“** wählst du **„Aus“**, **„Beim Start der App“**, **„Stündlich“** oder **„Täglich“** (Standard).

- Es ist dieselbe nur lesende Sicherung wie „Jetzt sichern“. Gelöscht wird dabei nie etwas.
- Ein Konto nach dem anderen, nicht über teure Verbindungen und nicht, während etwas anderes läuft oder ein Dialog offen ist.
- Scheitert die Verbindung, versucht es die App nach einer Stunde erneut. Wird die Anmeldung abgelehnt, wartet sie auf dich.
- Gesperrte [verschlüsselte](verschluesselung.md) Konten werden ausgelassen.
- Bis Version 15 wurde nur gesichert, wenn du auf „Jetzt sichern“ geklickt hast.

**Warnung:** Wurde ein Konto seit 7 Tagen nicht vollständig gesichert, steht auf der Seite „Sicherung“ ein Hinweis, und die Seitenleiste zeigt ein Warnsymbol.

## Symbol in der Menüleiste (ab Version 16)

Mit **Einstellungen** → **„Allgemein“** → **„Symbol in der Menüleiste zeigen“** (standardmäßig aus) läuft Inbox Vault auch ohne Fenster weiter und sichert im Hintergrund. Schließt du das Fenster, verschwindet das Dock-Symbol. Das Menü zeigt den Stand je Konto, startet Sicherungen und öffnet die App. Mit **„Bei der Anmeldung öffnen“** startet Inbox Vault beim Anmelden am Mac ohne Fenster.

Geöffnete verschlüsselte Archive bleiben dabei offen, bis du im Menü **„Verschlüsselte Archive auswerfen“** wählst oder die App beendest.

## Teure Verbindungen (Hotspot, Mobilfunk)

Ab Version 10 schont Inbox Vault dein Datenvolumen:

- Ist der Mac über einen persönlichen Hotspot (z. B. iPhone) oder Mobilfunk verbunden oder ist „Geringe Datennutzung“ eingeschaltet, startet die Sicherung nicht, sondern wartet. Du siehst den Hinweis „Sicherung wartet auf eine normale Verbindung“ mit den Knöpfen **„Trotzdem sichern“** und **„Nicht sichern“**.
- Wechselt die Verbindung mitten in einer Sicherung, wird sie geordnet angehalten. Bereits Gesichertes bleibt erhalten. Die Sicherung läuft von selbst weiter, sobald wieder eine normale Verbindung besteht.
- Speicher freigeben und Wiederherstellen sind davon nicht betroffen.
- Erkannt wird das über macOS selbst, ohne zusätzliche Verbindung.
- Abschalten: **Einstellungen** (⌘,) → Reiter **„Sicherung“** → **„Nicht über teure Verbindungen sichern“** (standardmäßig an).

## Prüfung nach der Sicherung

Ab Version 4 prüft Inbox Vault die neu gesicherten Mails automatisch (Prüfsumme und Größe). Das ganze Archiv kannst du jederzeit mit **„Archiv prüfen“** prüfen. Mehr dazu: [Gesicherte Mails prüfen](pruefen.md).

## Unterbrechen und fortsetzen

- Wenn du abbrichst oder die App beendest, geht nichts verloren. Die nächste Sicherung macht dort weiter, wo die letzte aufgehört hat.
- Während einer Sicherung verhindert die App den Ruhezustand deines Macs.
- Bei Gmail kann das Tageslimit für den IMAP-Download die Sicherung vorzeitig beenden. Siehe [Konto einrichten](konto-einrichten.md).

## Was die App am Postfach ändert

Nichts. Für die Sicherung verbindet sich Inbox Vault nur lesend. Es wird nichts verschoben oder gelöscht, und auch der Gelesen-Status deiner Mails bleibt unverändert.

Nur wenn du selbst **Speicher freigibst**, verschiebt die App die von dir ausgewählten Mails in den Papierkorb des Anbieters und löscht sie ab Version 14 im Standard dort sofort endgültig, über eine eigene Verbindung und erst nach einer Vorschau. Siehe [Speicher freigeben](aufraeumen.md).

## Wo liegen die Mails?

- Im Finder: Konto wählen und **„Im Finder zeigen“** (⇧⌘R).
- Ablage: `~/Library/Application Support/Inbox Vault/Konten/<Adresse>/`
- Je Mail eine `.eml`-Datei im Standardformat. Du kannst sie auch ohne Inbox Vault öffnen.
- Time Machine sichert den Ordner mit. Nur der Unterordner `index/` (Suchindex, jederzeit neu aufbaubar) ist ausgenommen.

## Konto entfernen

Siehe [Konto entfernen](konto-entfernen.md).
