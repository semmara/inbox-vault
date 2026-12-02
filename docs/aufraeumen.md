# Speicher freigeben (Mails aus Gmail löschen)

Ab Version 14 heißt die Funktion **„Speicher freigeben“** (bis Version 12 „Aufräumen“). Inbox Vault löscht damit ausgewählte Mails auf dem Server, damit beim Anbieter Speicher frei wird. Vorher müssen die Mails [gesichert](sichern.md) und [geprüft](pruefen.md) sein. Das Archiv auf deinem Mac bleibt dabei vollständig. Automatisch löscht die App nur, wenn du das ab Version 22 selbst einschaltest (siehe [Automatisch löschen](#automatisch-löschen-ab-version-22)).

Du willst vor allem Gmail-Speicher freigeben? Die Anleitung [Gmail-Speicher freigeben](gmail-speicher-freigeben.md) führt dich vom Sichern bis zum fertigen Ergebnis.

**Wichtig:** Im Standard werden die Mails auf dem Server **sofort endgültig gelöscht**. Danach liegen sie nur noch im Archiv auf deinem Mac und kommen nur über [„Wiederherstellen“](wiederherstellen.md) ins Postfach zurück. Sichere deinen Mac deshalb zusätzlich mit **Time Machine**. Sollen die Mails stattdessen nur in den Papierkorb, stellst du das um (siehe „Gelöschte Mails“).

## Vor dem ersten Löschen: Archiv aktualisieren

Hat sich mit einer neuen Version das Archivformat geändert, fragt die App beim ersten Start, ob das Archiv aktualisiert werden soll. Vorher legt sie eine Kopie der Verwaltungsdaten an. Deine Mails bleiben unverändert. Zuletzt war das mit Version 22 so (Archivformat 10): Version 21 und älter können diese Archive danach nicht mehr öffnen und sagen das mit Begründung. Eine Time-Machine-Sicherung vorher ist sinnvoll.

## Einstellung „Gelöschte Mails“

**Einstellungen** (⌘,) → Reiter **„Sicherung“** → **„Gelöschte Mails:“**

- **„Sofort endgültig löschen (Speicher gleich frei)“** – Standard. Inbox Vault löscht die Mails auf dem Server endgültig, der Speicher ist gleich frei. Das geschieht nur, wenn sie gesichert und unmittelbar vorher geprüft sind. Danach liegen die Mails nur noch im Archiv.
- **„In den Papierkorb legen (30 Tage zurückholbar)“** – auf Wunsch. Die Mails bleiben im Papierkorb des Anbieters. Der Speicher wird erst frei, wenn du den Papierkorb leerst oder nach 30 Tagen. Nach dem Löschen zeigt die App einen Hinweis und den Knopf **„Papierkorb im Browser öffnen“**.

Die Vorschau zeigt, welcher Modus gilt: **„Ziel: Endgültig – danach nur noch im Archiv“** bzw. **„Ziel: Papierkorb von Gmail (30 Tage zurückholbar)“**.

## Mails auswählen

Du hast drei Wege:

- **In der Analyse:** Wähle eine Zeile (Absender, Domain, Postfach, Jahr, Newsletter, große Mails …) und klicke auf **„Aus Gmail löschen …“**. Bei großen Mails heißt der Knopf **„Alle ab … aus Gmail löschen …“**. Siehe [Analyse](analyse.md).
- **In einer Mailliste:** Wähle eine oder mehrere Mails oder Konversationen (mehrere mit ⌘-Klick oder ⇧-Klick; gewählte Konversationen zählen immer mit allen Mails) und klicke in der Symbolleiste auf den Löschen-Knopf oder drücke **⌘⌫**. Bei einer Liste, die du aus der Analyse geöffnet hast, gibt es außerdem **„Alle aus Gmail löschen …“**.
- **Mit einer Regel:** In der Seitenleiste gibt es je Konto den Eintrag **„Speicher freigeben“**. Stelle dort „Mails älter als …“ ein und wähle, ob die Regel für **„Alle Mails“** oder für ein Postfach gilt. Ab Version 22 gibst du das Alter in **Tagen, Wochen, Monaten oder Jahren** an, mindestens 30 Tage (bis Version 21 nur in Jahren). Dann klicke auf **„Regel anwenden …“**. Es öffnet sich die Vorschau. Die Regel wird gespeichert und läuft **nur, wenn du es auslöst**, außer du schaltest ab Version 22 [„Automatisch löschen“](#automatisch-löschen-ab-version-22) ein. Fehlt das Postfach der Regel (ab Version 22), gilt sie für keine Mail.

Bei iCloud heißen die Knöpfe „Aus iCloud löschen …“, bei [eigenen IMAP-Servern](eigener-imap-server.md) „Aus dem Postfach löschen …“.

![Seite „Speicher freigeben“ mit Regel „Mails älter als …“ und Löschprotokoll](bilder/cleanup-page-de-light.png)

## Vorschau

Bevor beim Löschen von Hand etwas passiert, zeigt Inbox Vault eine Vorschau mit dem Titel **„Aus Gmail löschen“**:

- Anzahl und Größe der Mails,
- die betroffenen Postfächer,
- das Ziel (endgültig oder Papierkorb, siehe oben),
- was **ausgenommen** wird, zum Beispiel Mails, die noch nicht geprüft sind, Mails, die nur noch im Archiv liegen, oder Mails mit Stern.

Mit Stern markierte Mails werden standardmäßig ausgenommen. Mit dem Schalter **„Mit Stern markierte Mails einschließen“** nimmst du sie dazu.

**„Abbrechen“** ist der Standardknopf (Return). Der rote Knopf **„N aus Gmail löschen“** führt das Löschen aus.

![Vorschau „Aus Gmail löschen“: Ziel „Endgültig – danach nur noch im Archiv“, roter Knopf, „Abbrechen“ als Standard](bilder/cleanup-de-light.png)

## Sicherheit

- Nur Mails, die **gesichert und geprüft** sind, kommen in Frage.
- Unmittelbar davor prüft Inbox Vault jede Mail-Datei noch einmal (Prüfsumme SHA-256 und Größe).
- Außerdem vergleicht es die Mail mit dem Server: Größe, Eingangsdatum und Anfang der Mail, bei Gmail zusätzlich die Gmail-Kennung.
- **Was nicht passt, bleibt unangetastet.** Im Ergebnis steht dann, warum.
- **Gelöscht werden nur genau die gewählten Mails**, auch im Papierkorb nie andere. Das wurde live gegen ein Gmail-Testkonto geprüft: Nur die eigenen Mails verschwanden, vorher im Papierkorb liegende blieben. Mit iCloud und anderen Anbietern ist das Löschen nur gegen einen nachgestellten Server geprüft.
- Bei Gmail verschwindet eine Mail damit aus allen Labels.
- Ist ein [Alarm bei auffälligem Schwund](sichern.md) offen (ab Version 17), ist Löschen gesperrt, bis du geantwortet hast.
- Unmittelbar vor dem Löschen sichert die App die aktuellen Labels und Markierungen (ab Version 17). Klappt das nicht, bleibt die Mail auf dem Server.
- Für die Sicherung verbindet sich Inbox Vault weiterhin nur lesend. Nur beim Löschen öffnet die App eine eigene Verbindung, die ausschließlich die ausgewählten Mails (bzw. die der eingeschalteten Regel) löschen kann.

### So läuft das endgültige Löschen ab

Im Standard arbeitet Inbox Vault in Blöcken von höchstens 100 Mails. Jeder Block wird gleich ganz erledigt:

1. Die Mails kommen für einen Moment in den Papierkorb des Anbieters. Der Server meldet dabei, welche Kennung jede Mail dort hat.
2. Inbox Vault vergleicht jede dieser Mails noch einmal mit der Datei im Archiv.
3. Genau die Mails, die passen, werden endgültig gelöscht. Danach sieht die App nach, ob sie wirklich weg sind.

Der Papierkorb ist also nur eine Zwischenstation. Liegen bleibt eine Mail dort nur, wenn der Server keine Kennung meldet und sie sich auch nicht nachweisen lässt, der Vergleich nicht passt, die Verbindung abbricht oder die App mittendrin endet. Das Ergebnis nennt die Zahl. Bei Gmail löscht die App Mails ohne gemeldete Kennung ab Version 26 meist gleich am Ende desselben Laufs (siehe [unten](#mails-ohne-gemeldete-kennung-ab-version-25-nur-gmail)); was übrig bleibt, lässt sich ab Version 25 nachträglich löschen, siehe [Im Papierkorb verblieben](#im-papierkorb-verblieben-ab-version-23).

## Wenn der Server einen Fehler meldet (ab Version 23)

- Lehnt der Server beim Löschen einen Befehl ab oder bricht die Verbindung ab, **wartet** die App (10, 30, dann 120 Sekunden) und verbindet sich neu. Sie sieht am Server nach, was schon geschehen ist, und macht in kleineren Schritten weiter. Bis dahin steht im Fenster „Der Server hat einen Befehl abgelehnt oder die Verbindung brach ab. Gleich geht es weiter …“.
- Ohne Fortschritt hört sie nach drei Versuchen auf, insgesamt nach zehn. Wird die Anmeldung abgelehnt, versucht sie es nicht noch einmal.
- Führt der Server einen Befehl aus, meldet aber trotzdem einen Fehler, fehlt der App die Kennung der verschobenen Mails. Sie löscht diese dann **nicht** sofort endgültig, denn sie könnte sie nicht sicher bestimmen: je Fehler höchstens einen Block (100 Mails, nach dem ersten Fehler 25). Bei **Gmail** weist die App sie ab Version 26 am Ende desselben Laufs nach und löscht sie gleich (siehe unten); ab Version 25 lassen sie sich unter „Im Papierkorb verblieben“ nachträglich löschen. Bei anderen Anbietern, und was bei Gmail nicht nachweisbar ist, löscht der Anbieter mit seinem Papierkorb. Im Archiv sind sie in jedem Fall.
- **Schneller nach einem Fehler (ab Version 26):** Nach einem Fehler löscht die App in Blöcken von 25 Mails. Nach je 20 fehlerfreien Blöcken wird der Block wieder größer: erst 50, dann 100. Nach dem zweiten Fehler im selben Lauf bleibt es bei 25.
- Bis Version 22 legte die App erst alle Mails in den Papierkorb und löschte sie danach. Endete der Lauf vorher, blieben sie dort liegen.
- **Geprüft und nicht geprüft:** Bei den Tests mit einem Gmail-Testkonto trat kein Serverfehler auf. Das Weitermachen ist deshalb nur mit einem nachgestellten Server geprüft.

## Im Papierkorb verblieben (ab Version 23)

Hat ein früherer Lauf mit „Sofort endgültig löschen“ Mails nur noch in den Papierkorb gelegt (bei Gmail ab Version 25 auch ohne gemeldete Kennung, siehe unten), zeigt die Seite **„Speicher freigeben“** den Abschnitt **„Im Papierkorb verblieben“**. Das gilt auch für Läufe aus älteren Versionen (ab Version 14).

Ab Version 26 weist dich die App darauf hin: Bleiben nach einem Lauf Mails im Papierkorb, zeigt das Löschprotokoll beim Lauf ein orangefarbenes Papierkorb-Zeichen statt des grünen Häkchens (Hinweistext „Mails noch im Papierkorb“), höchstens 30 Tage lang, und macOS zeigt eine Mitteilung (siehe [Mitteilungen](sichern.md#mitteilungen-ab-version-22)).

- **„Endgültig löschen …“** zeigt zuerst eine Vorschau. Gelöscht wird nur nach deiner Bestätigung, **nie automatisch**.
- Gelöscht werden nur Mails, die Inbox Vault selbst in den Papierkorb gelegt hat und deren Kennung im Löschprotokoll steht (zu Gmail-Mails ohne Kennung siehe den folgenden Abschnitt). Jede wird vorher erneut geprüft und mit dem Papierkorb verglichen. Verschieben kann diese Verbindung nichts.
- **Mails mit Stern, zurückgeholte und alle anderen Mails im Papierkorb bleiben.** Was nicht passt, bleibt ebenfalls liegen und wird weiter angezeigt.
- Ist bei Mails **offen**, ob sie gelöscht wurden, sieht die App dabei am Server nach, ohne diese Mails zu löschen. Geht es nur darum, heißt der Knopf **„Klären …“**. Findet die App eine Mail weder am alten Ort noch eindeutig im Papierkorb, bleibt sie offen.
- Danach liegen die Mails nur noch im Archiv. Willst du sie stattdessen behalten, hole sie im Webmail aus dem Papierkorb zurück, bevor der Anbieter ihn leert.
- **Geprüft und nicht geprüft:** Das Nachholen ist mit einem Gmail-Testkonto und wenigen Mails geprüft, **nicht** mit iCloud und anderen Anbietern.

### Mails ohne gemeldete Kennung (ab Version 25, nur Gmail)

Gmail beantwortet das Verschieben in den Papierkorb manchmal mit „System Error“, führt es aber trotzdem aus. Dann meldet der Server nicht, unter welcher Kennung die Mails im Papierkorb liegen. Bis Version 24 blieben sie dort, bis Gmail sie nach 30 Tagen selbst löschte, und „Im Papierkorb verblieben“ bot sie nicht an. Ab Version 25 bietet dieser Abschnitt sie bei Gmail ebenfalls an: **„Endgültig löschen …“** zeigt wie oben eine Vorschau, gelöscht wird nur nach deiner Bestätigung.

**Ab Version 26 geschieht das meist von selbst, am Ende desselben Laufs** (nur bei „Sofort endgültig löschen“, auch bei der [automatischen Löschregel](#automatisch-löschen-ab-version-22)):

- Die App wartet frühestens 60 Sekunden nach dem letzten Serverfehler, denn Gmail räumt eventuell noch um.
- Dann weist sie die Mails wie unten beschrieben nach, und eine Verbindung, die nichts verschieben kann, löscht genau diese Mails nach erneuter Prüfung.
- Das geschieht nur, wenn der Lauf normal zu Ende kam, nicht nach einem Abbruch und nicht, wenn die App wegen Serverfehlern aufgab.
- Was sich nicht nachweisen lässt, bleibt im Papierkorb und ist wie bisher unter „Im Papierkorb verblieben“ nachholbar; sonst löscht Gmail es nach 30 Tagen. Im Archiv sind die Mails in jedem Fall.

Weil die Kennung fehlt, weist die App **jede einzelne Mail** vorher nach, über eine eigene Verbindung, die nur lesen kann:

- Der ganze Inhalt ist byte-gleich mit der Datei im Archiv und die Gmail-Kennung stimmt.
- Die Mail liegt lückenlos direkt hinter Mails, deren Kennung der Server im selben Lauf gemeldet hat.
- Sie hat keinen Stern, ist kein Entwurf und liegt nicht wieder in „Alle Nachrichten“.

Erst dann löscht eine zweite Verbindung genau diese Mails, nach erneuter Prüfung. **Was nicht zweifelsfrei nachweisbar ist, bleibt im Papierkorb** und wird nicht erneut angeboten. Ausnahme sind Stern, Entwurf und „Alle Nachrichten“, denn das kann sich ändern. Betrifft der Fehler den ersten Block eines Laufs, fehlt der Vergleichspunkt: Diese Mails bleiben liegen und löscht Gmail nach 30 Tagen.

Das Löschen im selben Lauf ist mit einem nachgestellten Server, mit Tests, die die App selbst bedienen, und im Live-Test mit einem Gmail-Testkonto geprüft. Dort verschiebt der Test wirklich und meldet der App dann einen Fehler, wie Gmail es tut.

**Geprüft und nicht geprüft:** Mit echtem Gmail geprüft sind Nachweis und Löschen von 100 betroffenen Mails im Konto des Entwicklers (andere Mails lagen dort nicht). Dass fremde Mails im Papierkorb bleiben, ist mit einem nachgestellten Server und im Live-Test mit einem Gmail-Testkonto geprüft. iCloud und andere Anbieter haben diese Funktion nicht.

![Vorschau „Im Papierkorb Verbliebenes endgültig löschen“](bilder/leftovers-de-light.png)

## Während des Löschens abbrechen

Mit **„Abbrechen“** wird der Block, der gerade läuft, noch fertig. Der Rest bleibt unberührt auf dem Server.

## Ergebnis

Nach dem Löschen zeigt Inbox Vault:

- Anzahl und Größe der gelöschten bzw. in den Papierkorb gelegten Mails,
- übersprungene Mails mit Grund,
- nach einem Serverfehler oder einer Unterbrechung: wie viele Mails noch im Papierkorb liegen und bei wie vielen offen ist, ob sie gelöscht wurden (ab Version 23 lässt sich das auf der Seite „Speicher freigeben“ klären; im Archiv sind sie in jedem Fall),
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
- **Mails, die noch im Papierkorb liegen:** Hole sie im Webmail (oder in der Mail-App) zurück, solange sie dort noch liegen. Nach der nächsten [Sicherung](sichern.md) gelten sie in Inbox Vault wieder als auf dem Server.

## Löschprotokoll

Jeder Lauf wird im Archiv protokolliert, in der Datei `log/cleanup.jsonl` im Kontoordner. Auf der Seite **„Speicher freigeben“** siehst du die Läufe als aufklappbare Liste. Bei jedem Lauf steht, wie viele Mails **endgültig gelöscht** (nur noch im Archiv), **in den Papierkorb gelegt** oder **offen** sind (Serverfehler oder Verbindung unterbrochen). Mit **„Im Finder zeigen“** öffnest du den Ordner. Läufe der Automatik (ab Version 22) kennzeichnet das Protokoll mit **„Automatisch“**.

Ab Version 26 zeigt ein Lauf statt des grünen Häkchens ein orangefarbenes Papierkorb-Zeichen („Mails noch im Papierkorb“), solange von ihm noch Mails im Papierkorb liegen, die „Im Papierkorb verblieben“ anbietet – höchstens 30 Tage lang.

Ab Version 25 stimmt das Protokoll genauer:
- Holst du Mails über „Im Papierkorb verblieben“ nach, zählen sie beim Lauf, der sie verschoben hat (aufgeklappt steht dort, wie viele erst ein späterer Lauf gelöscht hat), und der Nachhol-Lauf zeigt „N nachträglich gelöscht“. So wirken dieselben Mails nicht doppelt. Bis Version 24 zeigte der Nachhol-Lauf fälschlich „nichts gelöscht“.
- Fehler stehen als verständlicher Satz da; die technische Angabe erscheint als Hinweistext (Tooltip).
- Mails, die später nicht mehr im Papierkorb lagen, stehen als „nicht mehr im Papierkorb“, sobald „Im Papierkorb verblieben“ nachgesehen hat. Vorher standen sie weiter als „im Papierkorb“.

## Automatisch löschen (ab Version 22)

Auf Wunsch wendet Inbox Vault die Regel „Mails älter als …“ je Konto von selbst an. Das ist **standardmäßig aus**. Du schaltest es auf der Seite **„Speicher freigeben“** im Bereich „Regel“ mit **„Automatisch löschen“** ein.

**Voraussetzungen und Einschalten**

- Das Konto muss **automatisch gesichert** werden (Seite „Sicherung“, siehe [Sichern](sichern.md)). Sonst ist der Schalter gesperrt. Stellst du „Automatisch sichern“ später auf „Aus“, fragt die App nach und schaltet mit **„Beides ausschalten“** auch das automatische Löschen aus. Wieder einschalten kannst du es nur hier, nach einer neuen Vorschau.
- Einschalten geht **nur nach Vorschau und Bestätigung** („Automatisch löschen einschalten?“). Die Zustimmung gilt nur für die bestätigte Regel: **Jede Änderung der Regel schaltet die Automatik aus**, bis du neu bestätigst.
- Betrifft die Regel gerade zu viele Mails auf einmal (siehe „Bremse“), lässt sich die Automatik nicht einschalten. Lösche sie zuerst mit „Regel anwenden …“.

**Wann es läuft**

- Unter **„Häufigkeit“** wählst du **„Nach jeder Sicherung“**, **„Stündlich“**, **„Täglich“** (Standard), **„Wöchentlich“** oder **„Monatlich“**.
- Es läuft nur, **solange Inbox Vault läuft**. Ohne Fenster geht das mit dem [Symbol in der Menüleiste](sichern.md#symbol-in-der-menüleiste-ab-version-16).
- Der erste Lauf folgt kurz nach dem Einschalten, bei „Nach jeder Sicherung“ nach der nächsten Sicherung. Ab dann löscht die App **ohne weitere Rückfrage**.
- **Jedes Mal erst sichern, prüfen und mit dem Server abgleichen, dann löschen.** Ist die Sicherung nicht vollständig, der Abgleich nicht gelungen, das Archiv nicht fehlerfrei prüfbar oder liegt das Datum deines Macs mehr als 90 Tage nach der neuesten Mail, lässt die App den Lauf aus und versucht es später erneut.

**Was gelöscht wird**

- Es gilt die Einstellung [„Gelöschte Mails“](#einstellung-gelöschte-mails) **zum Zeitpunkt des Laufs**: sofort endgültig (Standard) oder Papierkorb, genau wie bei „Regel anwenden …“. Gerade bei iCloud und anderen Anbietern, die nicht geprüft sind (siehe unten), beginnst du am besten mit **„In den Papierkorb legen“**.
- Das Alter zählt vom **Empfangsdatum laut Server**.
- **Nie automatisch gelöscht** werden: Mails mit Stern, Entwürfe, zurückgeholte oder wiederhergestellte Mails und solche, die erst seit weniger als 7 Tagen im Archiv oder vor weniger als 30 Tagen an einem anderen Ort waren. Dazu kommen die Prüfungen wie beim Löschen von Hand (gesichert, geprüft, Vergleich mit dem Server).
- Im Archiv bleibt alles erhalten.

**Zähler**

- Solange die Automatik aus oder angehalten ist, zeigt **„Derzeit betroffen“**, auf wie viele Mails die Regel für die Automatik gerade zutrifft.
- Ist sie an, zeigt **„Beim nächsten Lauf“**, wie viele Mails **voraussichtlich** gelöscht werden und wann. Der tatsächliche Wert kann abweichen, etwa weil neue Mails dazukommen oder der Abgleich anders ausfällt.

**Bremse und Anhalten**

- Wären es auf einmal **mehr als 500 Mails** oder (ab 50 Mails) **mehr als 10 % des Kontos**, löscht die App nichts und fragt dich.
- Sie hält auch an, wenn auf dem Server auffällig viele Mails verschwunden sind (siehe [Alarm bei auffälligem Schwund](sichern.md#alarm-bei-auffälligem-schwund-ab-version-17)), das Postfach der Regel fehlt, ein Ergebnis unklar ist, das Löschen scheiterte oder das Lösch- bzw. Wiederherstellungsprotokoll unvollständig ist.
- Dann steht **„Automatisches Löschen angehalten“** samt Grund da. **„Prüfen und fortsetzen …“** öffnet die Vorschau erneut; erst nach deiner Bestätigung geht es weiter.
- Anders bei **ausgelassenen** Läufen (Sicherung unvollständig, Abgleich gescheitert und Ähnliches): Dort wartet die App nicht auf dich, sondern versucht es beim nächsten Mal erneut. Der Grund steht als „Zuletzt ausgelassen: …“ auf der Seite.

**Einstellungen und Archiv**

- Die Regel und die Einstellung der Automatik (auch „Automatisch sichern“ je Konto) stehen in den **Einstellungen dieses Macs**, nicht im Archiv. Ein auf einen anderen Mac kopiertes Archiv löscht deshalb **nie von selbst**.
- macOS zeigt eine Mitteilung, wenn das Löschen angehalten wird, und nach jedem Lauf, der etwas gelöscht hat. Beides lässt sich abschalten (siehe [Mitteilungen](sichern.md#mitteilungen-ab-version-22)).

**Geprüft und nicht geprüft:** Das automatische Löschen wurde mit einem Gmail-Testkonto geprüft, **nicht** mit iCloud und anderen Anbietern. Sichere deinen Mac dort besonders vorher mit **Time Machine** und beginne mit „In den Papierkorb legen“. In einem von mehreren Testläufen blieben drei kurz zuvor zurückgeholte Mails beim endgültigen Löschen im Papierkorb. Verloren ging nichts; die Ursache ist nicht bekannt, und es ließ sich nicht wiederholen.

## Eigene IMAP-Server

Bei Konten auf einem [eigenen IMAP-Server](eigener-imap-server.md) funktioniert das Löschen wie bei iCloud, aber nur, wenn die App genau einen Papierkorb erkennt.

## Siehe auch

- [Wiederherstellen und exportieren](wiederherstellen.md)
- [Analyse](analyse.md)
- [Gesicherte Mails prüfen](pruefen.md)
- [Sichern](sichern.md)
- [Datenschutz](datenschutz.md)
