# Sichern

Inbox Vault kopiert die Mails eines Kontos als Standard-.eml-Dateien auf deinen Mac. Dafür muss das Konto [eingerichtet](konto-einrichten.md) sein.

## Sicherung starten

1. Wähle das Konto in der Seitenleiste.
2. Klicke auf **„Jetzt sichern“** (⇧⌘B).
3. Zum Abbrechen: **⌘.**

Die erste Sicherung ist vollständig und kann bei großen Postfächern lange dauern. Danach lädt Inbox Vault nur noch, was neu ist.

**Ab Version 18** erscheinen die Mails und Labels schon während der Sicherung: die ersten kurz nach Beginn des Ladens, danach etwa alle 30 Sekunden weitere. Bis Version 17 waren sie erst nach dem Ende der Sicherung zu sehen. Löschen und Wiederherstellen sind wie bisher erst möglich, wenn die Sicherung fertig oder abgebrochen ist.

Ab Version 19 zeigt die Seite „Sicherung“ beim Laden das Tempo und die ungefähre Restzeit, danach den Durchschnitt. Die App holt bis zu 250 Mails auf einmal und passt die Menge der Verbindung an.

Während der ersten Sicherung empfiehlt ein Hinweis auf der Seite „Sicherung“, das [Symbol in der Menüleiste](#symbol-in-der-menüleiste-ab-version-16) und „Bei der Anmeldung öffnen“ einzuschalten, damit die Sicherung auch ohne Fenster und nach einem Neustart weitergeht. Mit dem ✕ blendest du ihn dauerhaft aus.

## Automatisch sichern (ab Version 16)

Solange Inbox Vault läuft, sichert die App neue Mails von selbst. Ab Version 22 stellst du **„Automatisch sichern:“** **für jedes Konto einzeln** auf der Seite **„Sicherung“** ein. Du wählst **„Aus“**, **„Beim Start der App“**, **„Stündlich“** oder **„Täglich“** (Standard, auch für neue Konten). Die bisherige Einstellung wird für alle Konten übernommen. In Version 16 bis 21 galt eine gemeinsame Einstellung unter **Einstellungen** (⌘,) → **„Sicherung“**.

- Es ist dieselbe nur lesende Sicherung wie „Jetzt sichern“. Gelöscht wird dabei nichts, außer du hast ab Version 22 für dieses Konto [„Automatisch löschen“](aufraeumen.md#automatisch-löschen-ab-version-22) eingeschaltet. „Aus“ schaltet beides aus: Die App fragt dann nach und schaltet mit **„Beides ausschalten“** auch „Automatisch löschen“ aus.
- Ein Konto nach dem anderen, nicht über teure Verbindungen und nicht, während etwas anderes läuft oder ein Dialog offen ist.
- Scheitert die Verbindung, versucht es die App nach einer Stunde erneut. Wird die Anmeldung abgelehnt, wartet sie auf dich.
- Gesperrte [verschlüsselte](verschluesselung.md) Konten werden ausgelassen.
- Bis Version 15 wurde nur gesichert, wenn du auf „Jetzt sichern“ geklickt hast.

**Warnung:** Wurde ein Konto seit 7 Tagen nicht vollständig gesichert, steht auf der Seite „Sicherung“ ein Hinweis, und die Seitenleiste zeigt ein Warnsymbol.

## Mitteilungen (ab Version 22)

Bei wichtigen Ereignissen zeigt macOS eine Mitteilung, auch wenn Inbox Vault im Hintergrund läuft:

- Anmeldung abgelehnt,
- Sicherung veraltet oder nicht möglich,
- viele Mails vom Server verschwunden,
- Probleme im Archiv,
- automatisches Löschen angehalten,
- nach jedem automatischen Löschen, das etwas gelöscht hat (einzeln abschaltbar),
- „Mails im Papierkorb geblieben“ (ab Version 26): Ein Lauf mit „Sofort endgültig“ kam zu Ende, aber Mails liegen noch im Papierkorb, siehe [Im Papierkorb verblieben](aufraeumen.md#im-papierkorb-verblieben-ab-version-23). Diese Mitteilung kommt auch, wenn „Auch nach jedem automatischen Löschen“ aus ist.

So funktioniert es:

- Je Ereignis gibt es **eine** Mitteilung. Erneut meldet sich die App nur, wenn es schlimmer wird (eine veraltete Sicherung wöchentlich). Ist das Ereignis behoben, verschwindet die Mitteilung.
- Ein Klick öffnet die passende Seite.
- Es gibt sie nur, **solange Inbox Vault läuft**. Sie entstehen nur auf deinem Mac; es gibt keinen Push-Dienst.
- Sie nennen nur den **Anbieter**, keine Adresse und keine Mail, denn sie können auf dem Sperrbildschirm erscheinen.
- macOS fragt einmal um Erlaubnis. Lehnst du ab, erscheint in den Einstellungen ein Hinweis mit „Systemeinstellungen öffnen …“.
- Abschalten: **Einstellungen** → **„Allgemein“** → **„Mitteilungen bei wichtigen Ereignissen“**. Darunter steht **„Auch nach jedem automatischen Löschen“**. Beide sind standardmäßig an.

## Abgleich mit dem Server (ab Version 17)

Am Ende der Sicherung vergleicht Inbox Vault das Archiv mit dem Server, normalerweise höchstens einmal in 20 Stunden, sonst sofort, wenn Mails fehlen. Das geschieht **nur lesend**; die gesicherten Mails werden nie verändert oder gelöscht.

- **Labels, gelesen, Stern:** Änderungen an schon gesicherten Mails werden nachgezogen.
- **Extern gelöscht:** Mails, die du (oder jemand anders) beim Anbieter gelöscht hast, erscheinen in der Seitenleiste unter **„Extern gelöscht“**. Das gilt erst, wenn zwei Sicherungen im Abstand von mindestens 12 Stunden sie nicht finden. Im Archiv bleiben sie vollständig, und du kannst sie [wiederherstellen](wiederherstellen.md).
- **Verschoben** ist nicht gelöscht: Liegt die Mail in einem anderen gesicherten Ordner, zeigt die App sie dort. Papierkorb und Spam werden nicht gesichert; Mails dort gelten als extern gelöscht.
- Eine Mail, die du löschst, **bevor** sie gesichert ist, fehlt im Archiv.

## Alarm bei auffälligem Schwund (ab Version 17)

Verschwinden innerhalb von 7 Tagen mindestens 100 und mindestens 20 % der Mails, oder ist ein Ordner mit mindestens 20 Mails plötzlich leer, warnt die App auf der Seite „Sicherung“, in der Seitenleiste und in der Menüleiste. Was du mit Inbox Vault selbst gelöscht hast, zählt nicht. **Bis du antwortest, löscht die App aus diesem Konto nichts.** Gesichert wird weiter.

- **„Das war ich“** hebt die Sperre auf.
- **„Das war ich nicht …“** zeigt die nächsten Schritte: Passwort ändern, Papierkorb und Spam prüfen, fehlende Mails zurücklegen.

Bei Gmail kann auch die Einstellung „Weiterleitung & POP/IMAP“ → „Limits für die Ordnergröße“ der Grund sein: Dann zeigt Gmail dem Programm nur einen Teil der Mails.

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

Nur wenn du selbst **Speicher freigibst**, löscht die App die von dir ausgewählten Mails auf dem Server, im Standard sofort endgültig, über eine eigene Verbindung und erst nach einer Vorschau. Ab Version 22 tut sie das auch von selbst, aber nur, wenn du für ein Konto [„Automatisch löschen“](aufraeumen.md#automatisch-löschen-ab-version-22) mit einer Regel bestätigt hast. Siehe [Speicher freigeben](aufraeumen.md). Und nur wenn du [wiederherstellst](wiederherstellen.md), fügt sie Mails hinzu.

## Wo liegen die Mails?

- Im Finder: Konto wählen und **„Im Finder zeigen“** (⇧⌘R).
- Ablage: `~/Library/Application Support/Inbox Vault/Konten/<Adresse>/`
- Je Mail eine `.eml`-Datei im Standardformat. Du kannst sie auch ohne Inbox Vault öffnen.
- Time Machine sichert den Ordner mit. Nur der Unterordner `index/` (Suchindex, jederzeit neu aufbaubar) ist ausgenommen.

## Konto entfernen

Siehe [Konto entfernen](konto-entfernen.md).
