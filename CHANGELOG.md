# Änderungen

## Version 29 – 28.12.2026

Neu: Hinweis auf neue Versionen
- Ist eine neue Version da, zeigt das Symbol in der Menüleiste oben rechts einen Punkt, auch während einer Sicherung oder bei einer Warnung. Das Symbol in der Menüleiste schaltest du in den Einstellungen ein. Im Menü dahinter öffnet „Version … verfügbar“ die Download-Seite.
- Das Download-Symbol neben der Versionsnummer unten in der Seitenleiste ist jetzt farbig und fällt mehr auf.

Berichtigt: Hinweis fehlte nach einem Neustart
- Die App vergaß eine gefundene neue Version beim Beenden. Nach dem nächsten Start fehlte der Hinweis bis zu einem Tag lang. Jetzt bleibt er, bis du aktualisiert hast.

Geprüft und nicht geprüft
- Geprüft mit einem nachgestellten Server und mit Tests, die die App selbst bedienen (auf Deutsch und Englisch, ohne echte Konten).
- **Nicht geprüft mit echten Konten:** Der Live-Test mit Gmail wurde seit Version 27 nicht ausgeführt. Am Sichern, Löschen und Wiederherstellen ändert diese Version nichts. Ebenfalls nicht geprüft sind iCloud und andere Anbieter, macOS 15 und 26, die Sprachausgabe von VoiceOver und ein echter Intel-Mac.

Wichtig beim Update
- Das Archivformat (10) und der Suchindex (5) ändern sich nicht.
- Wie bei jedem Update fragt macOS einmal je Konto nach dem Schlüsselbund-Zugriff: „Immer erlauben“ wählen.

Weiterhin gilt: macOS 15 (Sequoia) oder neuer, Apple Silicon und Intel. Die App ist nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

[Download](https://github.com/semmara/inbox-vault/releases/tag/29)

## Version 28 – 27.12.2026

Sicherheit: Abschirmung von HTML-Mails
- Eine gezielt gebaute HTML-Mail konnte eine der Schutzschichten der Mailansicht aushebeln: die Sicherheitsrichtlinie (Content-Security-Policy), die die App in jedes angezeigte Dokument schreibt. Das galt auch beim Drucken und bei „Als PDF sichern …“.
- Die übrigen Schutzschichten blieben aktiv: kein JavaScript, eine Sperrliste für alle Ladeanfragen und gesperrte Navigation. Dass dadurch Inhalte aus dem Netz geladen wurden, ist nicht nachgewiesen.
- Gefunden bei einer Durchsicht des Codes. Betroffen sind die Versionen 5 bis 27. Jetzt steht die Richtlinie immer vor dem Inhalt der Mail.

Berichtigt: Löschprotokoll
- Meldete Gmail beim nachträglichen Löschen („Im Papierkorb verblieben“) einen Fehler und ließ sich eine Mail danach nicht erneut nachweisen, zum Beispiel weil du sie zurückgeholt hattest, stand in der Protokolldatei des Archivs (`log/cleanup.jsonl`) ein falscher Grund. Die Anzeige in der App ändert sich nicht, und gelöscht wurde dabei nichts Falsches.

Berichtigt: Exportieren und Sichern
- Die Ablage der App ist als Ziel jetzt auch dann gesperrt, wenn der Pfad in anderer Groß- und Kleinschreibung angegeben ist.

Geprüft und nicht geprüft
- Geprüft mit einem nachgestellten Server und mit Tests, die die App selbst bedienen (auf Deutsch und Englisch, ohne echte Konten).
- **Nicht geprüft mit echten Konten:** Der Live-Test mit Gmail wurde für Version 27 und 28 nicht ausgeführt. Ebenfalls nicht geprüft sind iCloud und andere Anbieter, macOS 15 und 26, die Sprachausgabe von VoiceOver und ein echter Intel-Mac.

Wichtig beim Update
- Das Archivformat (10) und der Suchindex (5) ändern sich nicht.
- Wie bei jedem Update fragt macOS einmal je Konto nach dem Schlüsselbund-Zugriff: „Immer erlauben“ wählen.

Weiterhin gilt: macOS 15 (Sequoia) oder neuer, Apple Silicon und Intel. Die App ist nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

[Download](https://github.com/semmara/inbox-vault/releases/tag/28)

## Version 27 – 23.12.2026

Berichtigt: Menü in der Menüleiste
- Die Zeitangabe zur letzten Sicherung blieb stehen („vor 8 Sekunden“). Jetzt stimmt sie bei jedem Öffnen des Menüs; in der ersten Minute steht dort „Gerade gesichert“.

Berichtigt: Löschen auf dem Server
- **„Abbrechen“ mitten im Löschen:** Bisher konnte dabei die Verbindung enden, bevor ein Block fertig war. Mails blieben dann im Papierkorb, oder ihr Stand war offen. Jetzt wird ein Block, dessen Verschieben begonnen hat, samt Kontrolle und endgültigem Löschen fertig. Wird er noch geprüft, verschiebt die App nichts mehr.
- **Mails ohne gemeldete Kennung (Gmail):** Meldet der Server beim endgültigen Löschen einen Fehler, wartet die App jetzt mindestens 60 Sekunden und weist jede dieser Mails neu nach, auch bei „Im Papierkorb verblieben“. Was du inzwischen zurückgeholt hast, bleibt und steht nicht als gelöscht im Protokoll.

Berichtigt: Wiederherstellen
- Das Ergebnis und „Fertig“ erscheinen sofort, auch wenn danach noch gesichert wird.
- „Abbrechen“ wirkt vor der nächsten Mail; die laufende wird fertig und vermerkt.
- Mails, deren Message-ID ohne spitze Klammern geschrieben ist, kamen bei iCloud und eigenen Servern bei jedem Wiederherstellen noch einmal dazu.
- Kennzeichnet ein Server Papierkorb und Spam nicht, erkennt die App sie am Namen und legt dort nichts ab.

Sicherheit: Mails und Anhänge
- Besonders gebaute HTML-Mails konnten Verweise an der Abschirmung vorbeischmuggeln. Skripte und das Laden von Inhalten waren weiter gesperrt; ob dadurch eine Verbindung zu einem fremden Server entstehen konnte, ist nicht nachgewiesen, aber auch nicht ausgeschlossen. Solche Verweise werden jetzt unwirksam gemacht.
- Die Vorschau eines Anhangs öffnet sich nur noch, wenn Dateityp **und** Dateiendung harmlos sind. Bisher zählte nur der Typ, den die Mail angibt, zum Beispiel „Text“ bei einer Skriptdatei. Vorschaudateien tragen jetzt außerdem die macOS-Kennzeichnung für Dateien aus dem Internet.
- Vorschaudateien und in den Finder gezogene Kopien werden auch beim Auswerfen eines verschlüsselten Archivs entfernt.
- Exportieren und Sichern in die Ablage der App ist gesperrt, damit kein Archiv versehentlich verändert wird.

Berichtigt: Sichern, Prüfen, Archiv
- Eine Mail mit unbrauchbarem Datum hielt die ganze Sicherung an. Jetzt bleibt nur diese Mail offen und wird gemeldet.
- War eine Datei dauerhaft nicht lesbar, prüfte die vollständige Prüfung immer nur diese. Jetzt beginnt eine unfertige Prüfung nach 14 Tagen von vorn.
- Scheitert die Umstellung auf ein neues Archivformat, stellt die App den vorherigen Stand sicherer wieder her.
- Listen mit mehr als 200.000 Mails sind jetzt vollständig, und die Analyse zählt eine Mail je Postfach nur einmal.

Berichtigt: Bedienung
- Esc schließt die Löschvorschau.
- Nach einer Suche ging Löschen (⌘⌫) nicht mehr.
- Eine geöffnete Mail zeigt nach dem Löschen gleich, dass sie nur noch im Archiv liegt.
- Lässt sich ein verschlüsseltes Archiv nicht auswerfen, bleibt das Konto benutzbar.
- VoiceOver liest in Konversationen vor, ob eine Mail ungelesen ist.

Geprüft und nicht geprüft
- Geprüft mit einem nachgestellten Server und mit Tests, die die App selbst bedienen (auf Deutsch und Englisch, ohne echte Konten).
- **Nicht geprüft mit echten Konten:** Der Live-Test mit Gmail wurde für diese Version nicht ausgeführt. Ebenfalls nicht geprüft sind iCloud und andere Anbieter, macOS 15 und 26, die Sprachausgabe von VoiceOver und ein echter Intel-Mac.

Wichtig beim Update
- Das Archivformat (10) und der Suchindex (5) ändern sich nicht.
- Wie bei jedem Update fragt macOS einmal je Konto nach dem Schlüsselbund-Zugriff: „Immer erlauben“ wählen.

Weiterhin gilt: macOS 15 (Sequoia) oder neuer, Apple Silicon und Intel. Die App ist nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

[Download](https://github.com/semmara/inbox-vault/releases/tag/27)

## Version 26 – 02.12.2026

Neu: Gmail-Mails ohne gemeldete Kennung gleich im selben Lauf löschen
- Gmail beantwortet das Verschieben in den Papierkorb manchmal mit „System Error“, führt es aber aus. Dann fehlt die Kennung der Mails im Papierkorb. In Version 25 blieben sie dort, bis du sie unter „Speicher freigeben“ → „Im Papierkorb verblieben“ → „Endgültig löschen …“ nachträglich gelöscht hast.
- Ab Version 26 weist die App sie **am Ende desselben Laufs** nach und löscht sie gleich, **nur bei Gmail und nur mit „Sofort endgültig“**, auch bei der automatischen Löschregel.
- Ablauf: frühestens 60 Sekunden nach dem letzten Serverfehler (Gmail räumt eventuell noch um). Dann weist eine eigene Verbindung, die nur lesen kann, jede Mail einzeln nach, mit denselben Prüfungen wie in Version 25: ganzer Inhalt byte-gleich mit dem Archiv, Gmail-Kennung stimmt, die Mail liegt lückenlos direkt hinter Mails, deren Kennung der Server im selben Lauf gemeldet hat, kein Stern, kein Entwurf, nicht wieder in „Alle Nachrichten“. Danach löscht eine Verbindung, die nichts verschieben kann, genau diese Mails nach erneuter Prüfung.
- Das geschieht nur, wenn der Lauf normal zu Ende kam, nicht nach einem Abbruch und nicht, wenn die App wegen Serverfehlern aufgab.
- Was sich nicht nachweisen lässt (zum Beispiel ein Fehler im allerersten Block des Laufs: kein Vergleichspunkt), bleibt im Papierkorb und ist wie bisher unter „Im Papierkorb verblieben“ nachholbar; sonst löscht Gmail es nach 30 Tagen. Im Archiv sind die Mails in jedem Fall.

Neu: Hinweise auf Mails im Papierkorb
- Im Löschprotokoll zeigt ein Lauf statt des grünen Häkchens ein orangefarbenes Papierkorb-Zeichen („Mails noch im Papierkorb“), solange von ihm Mails im Papierkorb liegen, die „Im Papierkorb verblieben“ anbietet, höchstens 30 Tage lang.
- Kommt ein Lauf mit „Sofort endgültig“ zu Ende und bleiben Mails im Papierkorb, meldet das auch macOS („Mails im Papierkorb geblieben“, nur mit dem Namen des Anbieters), auch wenn „Auch nach jedem automatischen Löschen“ aus ist. Abschaltbar wie die übrigen Mitteilungen.

Verbessert: Schneller nach einem Serverfehler
- Nach einem Fehler löscht die App in Blöcken von 25 Mails. Nach je 20 fehlerfreien Blöcken wird der Block wieder größer: erst 50, dann 100. Nach dem zweiten Fehler im selben Lauf bleibt es bei 25.

Verbessert: Diagnoseprotokoll
- Es enthält jetzt zusätzlich die Art des Netzes laut macOS (WLAN, Kabel, Mobilfunk, andere Verbindung, kein Netz), ob es als teuer gilt oder „Geringe Datennutzung“ aktiv ist – zu Beginn, bei jedem Wechsel und bei jedem Fehler (höchstens 50 Einträge je Lauf) – und wie lange die Anmeldung dauerte.
- **Anonym wie bisher:** Netznamen (WLAN-Name), Adressen und Schnittstellennamen stehen nicht darin. Die App stellt dafür keine Verbindung her. „Andere Verbindung“ kann zum Beispiel ein VPN sein.

Geprüft und nicht geprüft
- Geprüft mit einem nachgestellten Server und mit Tests, die die App selbst bedienen (auf Deutsch und Englisch, ohne echte Konten).
- Im Live-Test mit einem Gmail-Testkonto liefen alle acht Tests durch. Der neue Test verschiebt bei Gmail wirklich und meldet der App dann einen Fehler, wie Gmail es tut: Die Mails ohne Kennung wurden im selben Lauf nachgewiesen und gelöscht, fremde Mails im Papierkorb blieben unberührt. Ein echter „System Error“ von Gmail kam dabei nicht vor; dass die App nach einem echten Fehler weitermacht, zeigen Diagnoseprotokolle aus dem Konto des Entwicklers (Version 25).
- Nicht geprüft sind iCloud und andere Anbieter (dort gibt es die Funktion nicht), macOS 15 und 26, die Sprachausgabe von VoiceOver und ein echter Intel-Mac.

Wichtig beim Update
- Das Archivformat (10) und der Suchindex (5) ändern sich nicht.
- Wie bei jedem Update fragt macOS einmal je Konto nach dem Schlüsselbund-Zugriff: „Immer erlauben“ wählen.

Weiterhin gilt: macOS 15 (Sequoia) oder neuer, Apple Silicon und Intel. Die App ist nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

[Download](https://github.com/semmara/inbox-vault/releases/tag/26)

## Version 25 – 02.12.2026

Neu: Gmail-Mails ohne gemeldete Kennung im Papierkorb löschen
- Gmail beantwortet das Verschieben in den Papierkorb manchmal mit „System Error“, führt es aber trotzdem aus. Dann meldet der Server nicht, unter welcher Kennung die Mails im Papierkorb liegen. Bisher blieben solche Mails dort liegen, bis Gmail sie nach 30 Tagen selbst löschte; „Im Papierkorb verblieben“ bot sie nicht an.
- Jetzt bietet „Speicher freigeben“ → „Im Papierkorb verblieben“ → „Endgültig löschen …“ sie an, **nur bei Gmail, nur auf Knopfdruck nach Vorschau, nie automatisch**.
- Vorher weist die App jede einzelne Mail über eine eigene Verbindung nach, die nur lesen kann: Der ganze Inhalt ist byte-gleich mit dem Archiv, die Gmail-Kennung stimmt, die Mail liegt lückenlos direkt hinter Mails, deren Kennung der Server im selben Lauf gemeldet hat, sie hat keinen Stern, ist kein Entwurf und liegt nicht wieder in „Alle Nachrichten“. Erst dann löscht eine zweite Verbindung genau diese Mails, nach erneuter Prüfung.
- **Was nicht zweifelsfrei nachweisbar ist, bleibt im Papierkorb** und wird nicht erneut angeboten, außer bei Stern, Entwurf und „Alle Nachrichten“, weil sich das ändern kann. Betrifft der Fehler den ersten Block eines Laufs, fehlt der Vergleichspunkt: Diese Mails bleiben liegen.

Berichtigt: Verschlüsselte Konten unter macOS 27
- Unter macOS 27 scheiterte „Archiv verschlüsseln“ beim Hinzufügen eines Kontos mit einer Meldung zu fehlenden Zugriffsrechten; das Konto wurde nicht angelegt. Ursache: Das Archiv-Image wurde so angelegt, dass nur der Systemverwalter hineinschreiben durfte. Bestehende verschlüsselte Konten sind nicht betroffen.
- Jetzt legt die App das Image wieder wie unter macOS 15 an. Geprüft mit Tests, die echte verschlüsselte Archive anlegen, sichern, auswerfen und mit richtigem und falschem Passwort wieder öffnen.
- macOS 26 nutzte denselben Weg und war vermutlich ebenso betroffen; das ist nicht geprüft.

Berichtigt: Auswerfen und VoiceOver
- Ein verschlüsseltes Archiv ließ sich direkt nach einer Sicherung manchmal nicht auswerfen, weil die Mailansicht im Hintergrund noch las. Sie gibt das Archiv jetzt selbst frei, und die App versucht es kurz darauf noch einmal.
- Das Titelfeld unter Hilfe → „Feedback …“ und das Sortiermenü der Mailliste hatten für VoiceOver keinen Namen.

Berichtigt: Löschprotokoll
- Der Lauf „Im Papierkorb verblieben“ zeigte „nichts gelöscht“, obwohl er gelöscht hatte.
- Dieselben Mails standen in zwei Läufen und wirkten doppelt. Jetzt zählen sie beim Lauf, der sie verschoben hat; aufgeklappt steht dort, wie viele erst ein späterer Lauf gelöscht hat. Der Nachhol-Lauf zeigt „N nachträglich gelöscht“.
- Fehler standen als technischer Text („commandFailed(…)“) da. Jetzt steht ein verständlicher Satz, die technische Angabe erscheint als Hinweistext (Tooltip).
- Mails, die später nicht mehr im Papierkorb lagen, standen weiter als „im Papierkorb“. Jetzt steht dort „nicht mehr im Papierkorb“, sobald „Im Papierkorb verblieben“ nachgesehen hat.

Sicherheit: Berechtigung `get-task-allow` entfernt
- Bis Version 24 trugen die veröffentlichten Apps die Berechtigung `get-task-allow`, die nur in Entwicklungsversionen gehört. Geprüft wurden die Versionen 11, 20, 22, 23 und 24; die übrigen älteren Versionen wurden nicht einzeln geprüft.
- Damit können sich andere Programme, die unter demselben Benutzer laufen, leichter an Inbox Vault anhängen und den Arbeitsspeicher lesen, also auch das Mail-Passwort während der Nutzung.
- Aus der Ferne ist das nicht ausnutzbar: Es braucht bereits ein Programm, das unter deinem Benutzer läuft.
- Der Build prüft jetzt, dass die Berechtigung nicht wieder auftaucht.
- Empfehlung: auf Version 25 aktualisieren.

Geprüft und nicht geprüft
- Mit echtem Gmail geprüft: Nachweis und Löschen von 100 betroffenen Mails im Konto des Entwicklers (interne Vorversion). Alle 100 wurden nachgewiesen und gelöscht; andere Mails lagen dort nicht. Dass fremde Mails im Papierkorb bleiben, ist mit einem nachgestellten Server, mit Tests, die die App selbst bedienen, und im Live-Test mit einem Gmail-Testkonto geprüft. Im Live-Test liefen alle sieben Tests durch, auch der neue für Mails ohne gemeldete Kennung; in einem ersten Durchgang brach ein Test ab, weil Gmail eine Minute lang nicht antwortete.
- Neu sind Tests, die die App selbst bedienen (auf Deutsch und Englisch, ohne echte Konten). Sie prüfen auch, dass jedes Bedienelement einen Namen für VoiceOver hat; mit der Sprachausgabe selbst ist nichts geprüft.
- Nicht geprüft sind iCloud und andere Anbieter (dort gibt es das Löschen ohne gemeldete Kennung nicht), macOS 15 und 26 und ein echter Intel-Mac.

Wichtig beim Update
- Das Archivformat (10) und der Suchindex (5) ändern sich nicht.
- Wie bei jedem Update fragt macOS einmal je Konto nach dem Schlüsselbund-Zugriff: „Immer erlauben“ wählen.

Weiterhin gilt: macOS 15 (Sequoia) oder neuer, Apple Silicon und Intel. Die App ist nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

[Download](https://github.com/semmara/inbox-vault/releases/tag/25)

## Version 24 – 01.12.2026

Neu: Diagnoseprotokoll
- Für jedes Sichern, Löschen und Wiederherstellen hält Inbox Vault jetzt fest, welche Befehle der Server ablehnte oder langsam beantwortete, welchen Fehlercode er nannte, wann die App wartete und neu verband und wie viele Mails betroffen waren. Damit lassen sich Fehler besser finden, vor allem beim Löschen vieler Mails.
- **Anonym:** Das Protokoll kennt nur Zahlen und feste Begriffe. Adressen, Namen, Ordner, Labels, Betreffe, Inhalte, Prüfsummen, Kennungen und Dateipfade kann es nicht aufnehmen. Vom Text des Servers steht nur ein bekannter Anfang darin, sonst nur die ungefähre Länge. Zeiten zählen ab Beginn des Laufs, dazu kommt das Datum; Größen sind auf MB gerundet.
- **Nur auf deinem Mac**, höchstens 30 Tage und 10 MB, in `~/Library/Logs/Inbox Vault/`. Es liegt nicht im Archiv. Abschaltbar unter Einstellungen → „Allgemein“.
- **Ansehen und melden:** Hilfe → „Diagnoseprotokoll …“ oder der Link bei einer Fehlermeldung. Du siehst den Text und kannst ihn ändern und kürzen. „Weiter auf GitHub …“ sichert ihn als Datei und öffnet ein ausgefülltes Formular im Browser. Dort hängst du die Datei an und schickst es ab. **Die App sendet nichts. Auf GitHub ist das Protokoll öffentlich**, zusammen mit deinem GitHub-Namen.

Geprüft und nicht geprüft
- Diese Version ist nur mit einem nachgestellten Server geprüft, dort auch mit 25.000 erfundenen Mails und eingestreuten Fehlern. **Mit echtem Gmail ist sie noch nicht geprüft**, ebenso wenig mit iCloud und anderen Anbietern.
- Am Löschen selbst wurde nichts geändert, die Aufzeichnung läuft aber bei jedem Befehl an den Server mit.
- Nicht geprüft sind außerdem das dunkle Design des neuen Fensters, macOS 15, VoiceOver und ein echter Intel-Mac.

Wichtig beim Update
- Das Archivformat (10) und der Suchindex (5) ändern sich nicht.
- Wie bei jedem Update fragt macOS einmal je Konto nach dem Schlüsselbund-Zugriff: „Immer erlauben“ wählen.

Weiterhin gilt: macOS 15 (Sequoia) oder neuer, Apple Silicon und Intel. Die App ist nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

[Download](https://github.com/semmara/inbox-vault/releases/tag/24)

## Version 23 – 01.12.2026

Verbessert: Speicher freigeben trotz Serverfehler
- Lehnt der Server beim Löschen einen Befehl ab oder bricht die Verbindung ab, hört die App nicht mehr auf. Sie wartet (10, 30, dann 120 Sekunden), verbindet sich neu, sieht am Server nach, was schon geschehen ist, und macht in kleineren Schritten weiter. Ohne Fortschritt hört sie nach drei Versuchen auf, insgesamt nach zehn. Anlass: Gmail brach einen großen Lauf mit „System Error“ ab.
- Mit „Sofort endgültig löschen“ wird jetzt jeder Block verschoben und gleich endgültig gelöscht. Bisher wurden erst alle Mails in den Papierkorb gelegt. Endete der Lauf vorher, blieben sie dort liegen.
- Bleibt bei einer Mail offen, ob sie gelöscht wurde, lässt sich das auf der Seite „Speicher freigeben“ klären. Die Meldungen dazu sind berichtigt und genauer.

Neu: „Im Papierkorb verblieben“
- Hat ein früherer Lauf mit „Sofort endgültig löschen“ Mails nur noch in den Papierkorb gelegt, erscheinen sie auf der Seite „Speicher freigeben“. Mit „Endgültig löschen …“ holst du das nach, nur nach Vorschau und Bestätigung, **nie automatisch**.
- Gelöscht werden nur Mails, die Inbox Vault selbst in den Papierkorb gelegt hat und deren Kennung im Löschprotokoll steht. Jede wird vorher erneut geprüft und mit dem Papierkorb verglichen. **Mails mit Stern, zurückgeholte und alle anderen Mails im Papierkorb bleiben.**
- Ist bei Mails offen, wo sie liegen, sieht die App am Server nach, ohne diese Mails zu löschen.

Geändert: Mail-Ansicht
- Reihenfolge, Filter und Konversationen stehen jetzt in einer Leiste direkt über der Liste. Die Leiste nennt die geltende Reihenfolge, zum Beispiel „Neueste zuerst“.
- „Rechnungen“ ist kein eigener Eintrag in der Seitenleiste mehr, sondern ein Filter: „Rechnungen und Belege“. Er wirkt in jedem Postfach und zusammen mit der Suche. „Belege sichern …“ erscheint, solange er eingeschaltet ist und die Liste Treffer hat.

Behoben: Schreibweise der Adresse
- Wurde ein Konto mit Großbuchstaben in der Adresse eingerichtet (zum Beispiel durch die automatische Rechtschreibhilfe), berichtigt die App das beim ersten Start einmalig, auch im Namen des Kontoordners. Die Mails bleiben unverändert. Bei einem verschlüsselten Konto wird der Ordner nur umbenannt, wenn das Archiv dabei nicht geöffnet ist. Time Machine sichert einen umbenannten Ordner möglicherweise einmal vollständig neu.

Geprüft und nicht geprüft
- Löschen, Wiederherstellen, Serverabgleich, automatisches Löschen und das Nachholen aus dem Papierkorb sind mit einem Gmail-Testkonto geprüft, das Nachholen nur mit wenigen Mails. Ein Serverfehler trat dabei nicht auf: Das Weitermachen danach ist nur mit einem nachgestellten Server geprüft.
- iCloud und andere Anbieter, macOS 15, VoiceOver und ein echter Intel-Mac sind für diese Version nicht geprüft.

Wichtig beim Update
- Das Archivformat (10) und der Suchindex (5) ändern sich nicht.
- Wie bei jedem Update fragt macOS einmal je Konto nach dem Schlüsselbund-Zugriff: „Immer erlauben“ wählen.

Weiterhin gilt: macOS 15 (Sequoia) oder neuer, Apple Silicon und Intel. Die App ist nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

[Download](https://github.com/semmara/inbox-vault/releases/tag/23)

## Version 22 – 30.11.2026

Neu: Automatisch löschen (standardmäßig aus)
- Unter „Speicher freigeben“ lässt sich die Regel „Mails älter als …“ je Konto automatisch anwenden: nach jeder Sicherung, stündlich, täglich, wöchentlich oder monatlich, solange Inbox Vault läuft. Das Alter geht jetzt in Tagen, Wochen, Monaten oder Jahren, mindestens 30 Tage.
- **Einschalten nur nach Vorschau und Bestätigung.** Danach löscht die App ohne weitere Rückfrage. Änderst du die Regel, ist die Automatik aus, bis du neu bestätigst.
- **Jedes Mal erst sichern, prüfen und mit dem Server abgleichen, dann löschen.** Gelöscht wird wie bei „Regel anwenden …“, also nach der Einstellung „Gelöschte Mails“: sofort endgültig (Standard) oder in den Papierkorb. Im Archiv bleibt alles erhalten.
- **Nie automatisch gelöscht:** Mails mit Stern, Entwürfe, zurückgeholte oder wiederhergestellte Mails und solche, die erst seit weniger als 7 Tagen im Archiv oder vor weniger als 30 Tagen an einem anderen Ort waren.
- **Bremse:** Wären es auf einmal mehr als 500 Mails oder (ab 50) mehr als 10 % des Kontos, löscht die App nichts und fragt dich. Sie hält auch an, wenn viele Mails vom Server verschwunden sind, das Postfach der Regel fehlt oder ein Ergebnis unklar ist.
- **Zähler:** „Beim nächsten Lauf“ zeigt, wie viele Mails voraussichtlich gelöscht werden und wann.
- Das Löschprotokoll kennzeichnet automatische Läufe.

Geändert: Automatisch sichern je Konto
- „Automatisch sichern“ stellst du jetzt für jedes Konto einzeln auf der Seite „Sicherung“ ein. Deine bisherige Einstellung wird für alle Konten übernommen.
- Automatisch gelöscht wird nur, wenn das Konto auch automatisch gesichert wird. „Aus“ schaltet beides aus.

Neu: Mitteilungen von macOS
- Bei wichtigen Ereignissen: Anmeldung abgelehnt, Sicherung veraltet oder nicht möglich, viele Mails vom Server verschwunden, Probleme im Archiv, automatisches Löschen angehalten. Auch nach jedem automatischen Löschen, das lässt sich einzeln abschalten.
- Sie entstehen nur auf deinem Mac und nennen nur den Anbieter, keine Adressen und keine Mails. macOS fragt einmal um Erlaubnis. Abschaltbar unter Einstellungen → „Allgemein“.

Verbessert
- Fehlt das Postfach einer Regel, gilt sie für keine Mail mehr. Bisher galt sie dann für alle Mails (von der Vorschau abgefangen).
- Einstellungen: mehr Rand links und rechts.

Geprüft und nicht geprüft
- Das automatische Löschen ist mit einem Gmail-Testkonto geprüft, nicht mit iCloud und anderen Anbietern. Dort gilt besonders: erst Time Machine, dann einschalten, und lieber mit der Einstellung „In den Papierkorb legen“ beginnen.
- In einem von mehreren Testläufen blieben drei Mails, die kurz zuvor zurückgeholt worden waren, beim endgültigen Löschen im Papierkorb. Verloren ging nichts. Die Ursache ist nicht bekannt, und es ließ sich nicht wiederholen.
- macOS 15, VoiceOver und ein echter Intel-Mac sind für diese Version nicht geprüft.

Wichtig beim Update
- Nach dem Update fragt die App, ob die Archive aktualisiert werden sollen (Archivformat 10). Es ändert sich nur die Formatnummer, die Mails bleiben unverändert. Danach können Version 21 und älter diese Archive nicht mehr öffnen. Eine Time-Machine-Sicherung vorher ist sinnvoll. Der Suchindex bleibt bei Version 5.
- Wie bei jedem Update fragt macOS einmal je Konto nach dem Schlüsselbund-Zugriff: „Immer erlauben“ wählen.

Weiterhin gilt: macOS 15 (Sequoia) oder neuer, Apple Silicon und Intel. Die App ist nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

[Download](https://github.com/semmara/inbox-vault/releases/tag/22)

## Version 21 – 29.11.2026

Neu: auch für Intel-Macs
- Inbox Vault läuft jetzt auf Macs mit Apple Silicon **und** Intel, mit demselben Download. Voraussetzung bleibt macOS 15 oder neuer.
- **Noch nicht auf einem echten Intel-Mac geprüft**, nur unter Rosetta: alle Kern-Tests, verschlüsselte Verbindungen und die App mit einem erfundenen Postfach. Rückmeldungen gern über Hilfe → „Feedback …“. Bis dahin gilt auf Intel-Macs besonders: erst Time Machine, dann löschen.

Neu: Installation mit Anleitung
- Das Fenster des DMG zeigt, wohin die App gezogen wird.
- Dazu steht dort, wie du die App beim ersten Start freigibst („Dennoch öffnen“), auf Deutsch und Englisch, auch als Textdatei.

Verbessert
- Das Programm enthält keine Dateipfade des Rechners mehr, auf dem es gebaut wurde (Versionen 11 bis 20 enthielten sie). Deine Daten waren davon nie betroffen.

Wichtig beim Update
- Die Archive ändern sich nicht (Archivformat 9, Suchindex 5 wie in Version 17 bis 20).
- Der Download ist größer als bisher (rund 21 statt 11 MB), weil er beide Prozessoren unterstützt.
- Wie bei jedem Update fragt macOS einmal je Konto nach dem Schlüsselbund-Zugriff: „Immer erlauben“ wählen.

Weiterhin gilt: macOS 15 (Sequoia) oder neuer. Die App ist nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

[Download](https://github.com/semmara/inbox-vault/releases/tag/21)

## Version 20 – 29.11.2026

Neu: Feedback direkt aus der App
- **Hilfe → „Feedback …“:** Idee, Verbesserungsvorschlag, Fehler oder Sonstiges auswählen, Kurztitel und Beschreibung eingeben, fertig.
- „Weiter auf GitHub …“ öffnet das ausgefüllte Formular im Browser. Abgeschickt wird es dort von dir mit deinem GitHub-Konto. **Inbox Vault sendet nichts selbst.**
- Angehängt werden auf Wunsch nur App- und macOS-Version, nie Konten, Adressen, Ordner oder Protokolle.
- Was du auf GitHub schreibst, ist öffentlich. Sieht der Text nach einer E-Mail-Adresse, einem App-Passwort oder einem Pfad mit Benutzernamen aus, fragt die App vorher nach.
- Auf GitHub gibt es jetzt Formulare für Ideen, Fehler und Fragen, auf Deutsch und Englisch.

Wichtig beim Update
- Die Archive ändern sich nicht (Archivformat 9, Suchindex 5 wie in Version 17 bis 19).
- Wie bei jedem Update fragt macOS einmal je Konto nach dem Schlüsselbund-Zugriff: „Immer erlauben“ wählen.

Weiterhin gilt: macOS 15 (Sequoia) oder neuer. Die App ist nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

## Version 19 – 29.11.2026

Neu: Mailliste sortieren und filtern
- **Sortieren** nach Datum, Absender, Betreff oder Größe, auf- oder absteigend. Antworten („Re:“, „AW:“) stehen beim ursprünglichen Betreff, Zahlen nach ihrem Wert. Die Reihenfolge gilt für alle Postfächer und bleibt erhalten.
- **Filtern** nach ungelesen, markiert, mit Anhang, Ort (auf dem Server, im Papierkorb, nur noch im Archiv, extern gelöscht), Zeitraum und Größe. Eine Leiste über der Liste zeigt, was gilt und wie viele Mails sichtbar sind. Ein Filter gilt nur für das gerade gewählte Postfach.
- Bei einem Filter, einer Suche oder beim Sortieren nach Größe zeigt die Liste einzelne Mails statt Konversationen. Löschen, Wiederherstellen und Exportieren wirken bei einem Filter nur auf die sichtbaren Mails.

Schneller sichern
- Inbox Vault holt jetzt bis zu 250 Mails auf einmal statt 25 und passt die Menge laufend an: schnelle Verbindungen große Stapel, langsame kleine. Wie viel das bringt, hängt vom Anbieter ab.
- Während der Sicherung siehst du Tempo und ungefähre Restzeit, danach den Durchschnitt. Kommt gerade nichts an, steht das dort ebenfalls.
- Die Tagesgrenze von Google für den Download gilt weiter.

Behoben
- Während einer Sicherung konnte „Ganze Liste exportieren“ bzw. „Alle in dieser Liste wiederherstellen …“ auch Mails erfassen, die nach dem Öffnen der Liste dazukamen und noch nicht zu sehen waren (Version 18). Diese Befehle sind jetzt gesperrt, bis die Liste aktualisiert ist.

Klarer: das Löschprotokoll
- Bisher stand dort immer der Papierkorb, auch wenn die Mails danach endgültig gelöscht wurden. Jetzt steht je Lauf, wie viele Mails **endgültig gelöscht**, **in den Papierkorb gelegt** oder **offen** sind. Das gilt auch für frühere Läufe.
- In den Einstellungen war „In den Papierkorb legen …“ abgeschnitten.

Wichtig beim Update
- Die Archive ändern sich nicht (Archivformat 9, Suchindex 5 wie in Version 17 und 18).
- Geprüft gegen Test-Server, noch nicht gegen echte Gmail- oder iCloud-Konten.
- Wie bei jedem Update fragt macOS einmal je Konto nach dem Schlüsselbund-Zugriff: „Immer erlauben“ wählen.

Weiterhin gilt: macOS 15 (Sequoia) oder neuer. Die App ist nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

## Version 18 – 29.11.2026

Neu: Mails schon während der Sicherung sehen
- Bisher blieben „Alle Mails“ und die Labels leer, bis die Sicherung fertig war – bei der ersten Sicherung eines großen Postfachs sehr lange. Jetzt erscheinen die ersten Mails kurz nach Beginn des Ladens, danach etwa alle 30 Sekunden weitere. Jede ist vorher geprüft (SHA-256 und Größe).
- Hast du eine Mail gewählt oder die Liste gescrollt, rutscht sie dir nicht weg: Unten steht dann „Weitere Mails gesichert“ mit dem Knopf „Aktualisieren“.
- Nach einem Abbruch sind die schon geladenen Mails ebenfalls zu sehen.
- Löschen und Wiederherstellen sind wie bisher erst möglich, wenn die Sicherung fertig oder abgebrochen ist.

Neu: Labels einklappen
- Ein Klick auf „Labels“ bzw. „Postfächer“ klappt die Liste ein, für jedes Konto einzeln. Auch im Menü „Konto“ oder mit ⌥⌘L. „Alle Mails“ und „Extern gelöscht“ bleiben immer sichtbar.

Neu: Hinweis bei der ersten Sicherung
- Er empfiehlt, „Symbol in der Menüleiste zeigen“ und „Bei der Anmeldung öffnen“ einzuschalten, damit die Sicherung auch ohne Fenster und nach einem Neustart weitergeht. Eingeschaltet wird nichts von selbst, und der Hinweis lässt sich dauerhaft ausblenden.

Behoben
- Änderte sich die Verbindung, während die Sicherung wartete und gerade geprüft wurde, ging sie nicht von selbst weiter.
- Beim Laden stand „Ordner 0 von 1“ statt „Ordner 1 von 1“.
- Die Einrichtung nannte für iCloud nur @icloud.com-Adressen; @me.com und @mac.com gehen auch.

Wichtig beim Update
- Die Archive ändern sich nicht (Archivformat 9, Suchindex 5 wie in Version 17).
- Geprüft gegen Test-Server, noch nicht gegen echte Gmail- oder iCloud-Konten.
- Wie bei jedem Update fragt macOS einmal je Konto nach dem Schlüsselbund-Zugriff: „Immer erlauben“ wählen.

Weiterhin gilt: macOS 15 (Sequoia) oder neuer. Die App ist nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

## Version 17 – 29.11.2026

Neu: Abgleich mit dem Server
- Bisher bemerkte Inbox Vault nicht, wenn du Mails beim Anbieter selbst gelöscht, verschoben oder umsortiert hast. Jetzt gleicht die App das Archiv am Ende der Sicherung mit dem Server ab – **nur lesend**, und ohne deine gesicherten Mails zu verändern.
- **Extern gelöscht:** Was nicht mehr auf dem Server liegt und nicht von der App gelöscht wurde, erscheint in der Seitenleiste unter „Extern gelöscht“. Als fehlend gilt eine Mail erst, wenn zwei Sicherungen im Abstand von mindestens 12 Stunden sie nicht finden. Solche Mails kannst du jederzeit wiederherstellen, jetzt auch die ohne Message-ID.
- **Labels, gelesen, Stern:** Änderungen an schon gesicherten Mails werden nachgezogen – und unmittelbar vor jedem Löschen noch einmal.

Neu: Alarm bei auffälligem Schwund
- Verschwinden plötzlich viele Mails (innerhalb von 7 Tagen mindestens 100 und mindestens 20 %) oder ist ein Ordner auf einmal leer, warnt die App sofort. Bis du antwortest, löscht sie aus diesem Konto nichts mehr. Gesichert wird weiter.
- „Das war ich“ hebt die Sperre auf. „Das war ich nicht …“ zeigt, was jetzt zu tun ist: Passwort ändern, Papierkorb prüfen, Mails aus dem Archiv zurücklegen.

Behoben
- Mails, die du beim Anbieter verschoben und später mit der App gelöscht hast, galten weiter als „auf dem Server“. Die Kennzeichnung wird mit den nächsten Sicherungen richtig.
- Beim Wiederherstellen kamen Mails unter veraltete Labels zurück, wenn du sie nach der ersten Sicherung umsortiert hattest.
- Bei iCloud und eigenen Servern zeigte die App verschobene Mails im alten und im neuen Ordner.

Wichtig beim Update
- Beim ersten Start fragt die App, ob die Archive aktualisiert werden sollen (Archivformat 9). Es ändert sich nur die Formatnummer. Danach können Version 16 und älter diese Archive nicht mehr öffnen. Eine Time-Machine-Sicherung vorher ist sinnvoll. Der Suchindex wird einmal neu aufgebaut.
- Der erste Abgleich kann viele Mails als „Extern gelöscht“ finden, die du vor langer Zeit gelöscht hast. Einen Alarm löst das nicht aus.
- Labels, die vor dem Update durch endgültiges Löschen veraltet waren, lassen sich nicht nachträglich berichtigen.
- Wie bei jedem Update fragt macOS einmal je Konto nach dem Schlüsselbund-Zugriff: „Immer erlauben“ wählen.

Weiterhin gilt: macOS 15 (Sequoia) oder neuer. Die App ist nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

## Version 16 – 29.11.2026

Neu: Automatisch sichern
- Inbox Vault sichert neue Mails jetzt **von selbst, solange die App läuft** – standardmäßig einmal täglich. Einstellen unter Einstellungen → Sicherung → „Automatisch sichern“: Aus, Beim Start der App, Stündlich oder Täglich.
- Es ist dieselbe nur lesende Sicherung wie „Jetzt sichern“. **Gelöscht wird dabei nie etwas.** Ein Konto nach dem anderen, nicht über teure Verbindungen und nicht, während etwas anderes läuft. Gesperrte verschlüsselte Konten werden ausgelassen.
- **Bitte beachten:** Bis Version 15 wurden neue Mails nur auf Knopfdruck gesichert. Die Anleitung „Gmail-Speicher freigeben“ sagte fälschlich etwas anderes; das ist berichtigt.

Neu: Warnung bei veralteter Sicherung
- Wurde ein Konto seit 7 Tagen nicht vollständig gesichert, warnt die App auf der Seite „Sicherung“ und mit einem Symbol in der Seitenleiste.

Neu: Symbol in der Menüleiste (standardmäßig aus)
- Einschalten unter Einstellungen → Allgemein → „Symbol in der Menüleiste zeigen“. Inbox Vault läuft dann auch ohne Fenster und ohne Dock-Symbol weiter und sichert im Hintergrund. Das Menü zeigt den Stand je Konto und startet Sicherungen.
- Auf Wunsch „Bei der Anmeldung öffnen“.
- Geöffnete verschlüsselte Archive bleiben offen, solange die App läuft. Im Menü gibt es „Verschlüsselte Archive auswerfen“.

Verbessert
- Wiederherstellen: Lehnt der Mailserver eine Mail schon vor der Übertragung ab (z. B. weil sie zu groß ist), bricht nicht mehr der ganze Lauf ab. Die Mail wird als gescheitert gemeldet, die übrigen kommen zurück.

Behoben
- Seitenleiste: Das „+“ unten links wurde bei vielen Labels überdeckt.

Keine Formatänderung: Archive aus Version 14 und 15 werden ohne Umwandlung weiterverwendet. Wie bei jedem Update fragt macOS einmal je Konto nach dem Schlüsselbund-Zugriff: „Immer erlauben“ wählen. Wegen der automatischen Sicherung kann die Frage jetzt schon kurz nach dem Start kommen.

Weiterhin gilt: macOS 15 (Sequoia) oder neuer. Die App ist nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

## Version 15 – 29.11.2026

**Wichtiges Sicherheitsupdate.** Wer mit Version 9 bis 14 Mails wiederherstellt, sollte vorher auf Version 15 aktualisieren.

Behobene Sicherheitslücke beim Wiederherstellen (Version 9 bis 14)
- **Was passieren konnte:** War der Name des Zielordners länger als 70 Zeichen (Umlaute zählen mehrfach), konnten beim Zurücklegen Zeilen aus einer Mail beim Mailserver als Befehle ankommen. Eine dafür präparierte Mail hätte so Mails oder Ordner auf dem Server löschen können. Die Zusage „Wiederherstellen fügt nur hinzu“ galt in diesem Fall nicht. Außerdem konnte die App Mails als wiederhergestellt melden, die nicht angekommen sind.
- **Wann:** beim Wiederherstellen in ein anderes Konto (Version 12 und 14) schon mit gewöhnlichen Namen, beim Zurücklegen in das eigene iCloud-Konto oder einen eigenen Server (Version 9 bis 14, eigener Server ab 12) nur bei sehr langen Ordnernamen. Nur bei Mailservern ohne die Erweiterung LITERAL+ oder LITERAL-.
- **Nicht betroffen:** Sichern, Lesen, Speicher freigeben, Export und das Zurücklegen in das eigene Gmail-Konto mit kurzem Namen von „Alle Nachrichten“. Das Archiv auf deinem Mac wurde dabei nie verändert.
- **Ursache:** ein Fehler in der verwendeten IMAP-Bibliothek (swift-nio-imap 0.5.0), den unsere Prüfungen nicht bemerkt haben. Inbox Vault lehnt solche Namen jetzt ab, bevor etwas gesendet wird. Ein neuer Test prüft Byte für Byte, was beim Server ankommt.
- **Was du tun solltest:** Wenn du mit Version 9 bis 14 so wiederhergestellt hast, sieh im Zielpostfach nach, ob Mails oder Ordner fehlen, und prüfe, ob die wiederhergestellten Mails dort liegen. Fehlt etwas: noch einmal wiederherstellen. Mails mit Message-ID, die fehlen, legt die App dann an.

Geändert
- Wiederherstellen in ein anderes Konto: Zu lange Ordnernamen werden gekürzt (Anfang + kurze Prüfsumme). Mails, die schon im ungekürzten Ordner liegen, werden nicht doppelt angelegt.
- Zurücklegen in das eigene Konto: Ist der Name des ursprünglichen Ordners zu lang, kommt die Mail in „Inbox Vault Wiederhergestellt“.
- Sprache: Steht auf dem Mac weder Deutsch noch Englisch in der Sprachliste, erscheint die App jetzt auf Englisch.

Keine Formatänderung: Archive aus Version 14 werden ohne Umwandlung weiterverwendet. Wie bei jedem Update fragt macOS einmal je Konto nach dem Schlüsselbund-Zugriff: „Immer erlauben“ wählen.

Weiterhin gilt: macOS 15 (Sequoia) oder neuer. Die App ist nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

## Version 14 – 28.11.2026

Version 13 gibt es nicht: Auf Version 12 folgt Version 14.

Neu:
- Gelöschte Mails: Unter Einstellungen → „Sicherung“ → „Gelöschte Mails:“ wählst du, was beim Speicher freigeben passiert. **„Sofort endgültig löschen (Speicher gleich frei)“** ist der neue Standard: Inbox Vault legt die Mails in den Papierkorb und löscht genau diese Mails dort sofort endgültig – nur, wenn sie gesichert und unmittelbar vorher geprüft sind. Vorher prüft es jede Archivdatei erneut und vergleicht die Mail im Papierkorb. Andere Mails im Papierkorb werden nie angefasst. Danach liegen die Mails nur noch im Archiv; zurück ins Postfach kommen sie über „Wiederherstellen“. Meldet der Server keine Kennung der verschobenen Mail oder passt die Gegenprobe nicht, bleibt die Mail im Papierkorb, und das Ergebnis sagt, wie viele. Die Alternative **„In den Papierkorb legen (30 Tage im Postfach zurückholbar)“** verhält sich wie bisher, mit Hinweis und dem Knopf „Papierkorb im Browser öffnen“. Live gegen ein Gmail-Testkonto geprüft: Nur die eigenen Mails verschwanden aus dem Papierkorb, vorher dort liegende blieben. Siehe [Speicher freigeben](docs/aufraeumen.md).
- Die Vorschau zeigt das Ziel: „Endgültig – danach nur noch im Archiv“ bzw. „Papierkorb von Gmail (30 Tage zurückholbar)“.
- Neue Markierungen an Mails in Liste und Mailansicht: **„Nur noch im Archiv“** (Archiv-Symbol) und **„Im Papierkorb des Servers“** (Papierkorb-Symbol). Siehe [Mails lesen](docs/lesen.md).

Geändert:
- Neue Begriffe: „Aufräumen“ heißt jetzt **„Speicher freigeben“**. Die Knöpfe heißen „Aus Gmail löschen …“ (bei iCloud „Aus iCloud löschen …“, sonst „Aus dem Postfach löschen …“), „Alle aus Gmail löschen …“ und in der Analyse „Alle ab … aus Gmail löschen …“ (statt „In den Papierkorb legen …“). Die Vorschau heißt „Aus Gmail löschen“, der rote Knopf „N aus Gmail löschen“, „Abbrechen“ bleibt Standard. Das Tastenkürzel ⌘⌫ bleibt.
- In der Analyse heißt die Zahl „Aufgeräumt“ jetzt „Nur im Archiv“. Beim Wiederherstellen heißt „Alle aufgeräumten Mails“ jetzt „Alle Mails, die nur noch im Archiv liegen“.
- Die Regel „Mails älter als N Jahre“ liegt unter „Speicher freigeben“ und läuft weiterhin nie automatisch, sondern nur auf Knopfdruck mit Vorschau.
- Eine Time-Machine-Sicherung des Macs ist jetzt besonders wichtig, weil gelöschte Mails danach nur noch im Archiv liegen.

Wichtig beim Update: Beim ersten Start fragt die App, ob die Archive aktualisiert werden sollen (Archivformat 8). Es ändert sich nur die Formatnummer, die Mails bleiben unverändert. Danach können Version 12 und älter diese Archive nicht mehr öffnen. Der Suchindex wird einmal neu aufgebaut; das kann bei großen Archiven etwas dauern. Eine Time-Machine-Sicherung vor dem Update ist sinnvoll. Wie bei jedem Update fragt macOS einmal je Konto nach dem Schlüsselbund-Zugriff: „Immer erlauben“ wählen.

Weiterhin gilt: macOS 15 (Sequoia) oder neuer. Die App ist nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

## Version 12 – 28.11.2026

Neu:
- Eigene IMAP-Server: Bei der Einrichtung gibt es jetzt „Anderer Anbieter (IMAP)“, mit Vorlagen für GMX, mailbox.org, STRATO, Telekom (t-online.de) und WEB.DE. Nur verschlüsselte Verbindungen. Gesichert werden alle Ordner außer Papierkorb und Spam. Aufräumen und Wiederherstellen funktionieren wie bei iCloud. Anleitung: [Eigener IMAP-Server](docs/eigener-imap-server.md).
- Wiederherstellen in ein anderes Konto, z. B. aus einem Gmail-Archiv nach iCloud. In der Vorschau wählst du unter „Ziel:“ das Konto. Die Mails landen nur in neuen Unterordnern unter „Inbox Vault Wiederhergestellt“; vorhandene Postfächer bleiben unberührt *(Nachtrag: in Version 12 und 14 nicht gewährleistet, siehe Version 15)*. Siehe [Wiederherstellen](docs/wiederherstellen.md).
- Rechnungen: Je Konto gibt es den Eintrag „Rechnungen“. Er findet lokal im Archiv Mails mit Stichwörtern wie „Rechnung“ oder „Invoice“ im Betreff oder im Namen eines Anhangs, und „Belege sichern …“ speichert die passenden PDFs und Anhänge in einen neuen Ordner. Siehe [Rechnungen finden](docs/rechnungen.md).
- Mehrfachauswahl in der Mailliste (⌘-Klick, ⇧-Klick). Aufräumen, Wiederherstellen und Exportieren wirken auf alle gewählten Mails; gewählte Konversationen immer mit allen Mails.
- Export erweitert: Menü „Aktionen“ (…) in der Mailliste mit „Als mbox …“, „Als .eml-Dateien …“ und „Nur Anhänge …“, für die Auswahl, die ganze Liste oder das Suchergebnis. Siehe [Exportieren](docs/exportieren.md).
- Drucken (⌘P) und „Als PDF sichern …“ für einzelne Mails: mit Kopf (Betreff, Von, An, Kopie, Datum), immer hell, ohne Inhalte aus dem Netz. Siehe [Mails lesen](docs/lesen.md).
- Seitenleiste neu geordnet: je Konto zuerst die Funktionen (Sicherung, Analyse, Rechnungen, Aufräumen, Wiederherstellen), darunter die Überschrift „Postfächer“ (bei Gmail „Labels“) mit „Alle Mails“ und den Ordnern bzw. Labels.
- Neue Website mit Bildern und Anleitungen: [semmara.github.io/inbox-vault](https://semmara.github.io/inbox-vault/) – auch auf Englisch.
- Technisch: Verschlüsselte Archive legt die App ab macOS 26 mit dem neuen Systemwerkzeug „diskutil image“ an. Für dich ändert sich nichts.

Wichtig beim Update: Beim ersten Start fragt die App, ob die Archive aktualisiert werden sollen (Archivformat 7). Es ändert sich nur die Formatnummer, die Mails bleiben unverändert. Danach können Version 11 und älter diese Archive nicht mehr öffnen. Eine Time-Machine-Sicherung vor dem Update ist sinnvoll. Wie bei jedem Update fragt macOS einmal je Konto nach dem Schlüsselbund-Zugriff: „Immer erlauben“ wählen.

Weiterhin gilt: macOS 15 (Sequoia) oder neuer. Die App ist nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

## Version 11 – 28.11.2026

Neu:
- Archiv verschlüsseln: Bei der Einrichtung eines neuen Kontos kannst du im letzten Schritt den Schalter „Archiv verschlüsseln“ einschalten und ein eigenes Passwort festlegen (mindestens 8 Zeichen). Die Mails liegen dann in einem verschlüsselten macOS-Disk-Image (AES-256). Standardmäßig aus, nur bei der Einrichtung wählbar; bestehende Konten lassen sich nicht umstellen. **Ohne das Passwort sind die gesicherten Mails nicht mehr lesbar, auch nicht für Inbox Vault.** Das Passwort kannst du im Schlüsselbund merken lassen; sonst erscheint das Konto in der Seitenleiste gesperrt, bis du es eingibst. Sichern, Lesen, Analyse, Aufräumen, Wiederherstellen und Export funktionieren wie bei unverschlüsselten Konten. Anleitung: [Archiv verschlüsseln](docs/verschluesselung.md).
- Verschlüsselte Konten lassen sich auch im gesperrten Zustand entfernen. Das Archiv-Passwort bleibt dabei im Schlüsselbund. Siehe [Konto entfernen](docs/konto-entfernen.md).
- Neue Seite [Häufige Fragen (FAQ)](docs/faq.md); die README ist gestrafft.

Wichtig beim Update: Beim ersten Start fragt die App, ob die Archive aktualisiert werden sollen (Archivformat 6). Vorher legt sie eine Kopie der Verwaltungsdaten an, die Mails selbst bleiben unverändert. Die Aktualisierung ist schnell; bei unverschlüsselten Archiven ändert sich nur die Formatnummer. Danach können Version 10 und älter diese Archive nicht mehr öffnen. Eine Time-Machine-Sicherung vor dem Update ist sinnvoll. Wie bei jedem Update fragt macOS einmal je Konto nach dem Schlüsselbund-Zugriff: „Immer erlauben“ wählen.

Weiterhin gilt: macOS 15 (Sequoia) oder neuer. Die App ist nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

## Version 10 – 28.11.2026

Neu:
- Hinweis auf neue Versionen: Inbox Vault fragt höchstens einmal täglich die öffentliche Liste der Versionen auf GitHub ab. Ist eine neuere Version da, erscheint unten in der Seitenleiste neben der Versionsnummer ein Download-Symbol; ein Klick öffnet die Seite zum Herunterladen. Über das Menü „Inbox Vault“ → „Nach Updates suchen …“ prüfst du sofort. Installiert wird nichts automatisch. Abschaltbar unter Einstellungen → „Allgemein“ → „Automatisch nach neuen Versionen suchen“. Details: [Datenschutz](docs/datenschutz.md).
- Teure Verbindungen: Ist dein Mac über einen persönlichen Hotspot (z. B. iPhone) oder Mobilfunk verbunden oder ist „Geringe Datennutzung“ eingeschaltet, startet die Sicherung nicht, sondern wartet auf eine normale Verbindung (mit den Knöpfen „Trotzdem sichern“ und „Nicht sichern“). Wechselt die Verbindung mitten in einer Sicherung, wird sie geordnet angehalten und läuft von selbst weiter, sobald wieder eine normale Verbindung besteht. Abschaltbar unter Einstellungen → „Sicherung“ → „Nicht über teure Verbindungen sichern“. Mehr dazu: [Sichern](docs/sichern.md).
- Regelmäßige Prüfung: Solange Inbox Vault geöffnet ist und der Mac am Netzteil hängt, prüft die App alle 30 Tage jedes Archiv vollständig. So fallen schleichende Plattenfehler früh auf. Abschaltbar unter Einstellungen → „Sicherung“ → „Archive monatlich automatisch prüfen“. Mehr dazu: [Gesicherte Mails prüfen](docs/pruefen.md).
- Die Einstellungen sind jetzt in die zwei Reiter „Allgemein“ und „Sicherung“ gegliedert.
- Neues App-Symbol: ein weißer Briefumschlag mit goldenem Tresor-Zahlenrad auf Blau.

Geändert: Die App ist jetzt mit einem eigenen Zertifikat signiert. Weil es kein Apple-Entwicklerzertifikat ist, fragt macOS nach jedem Update einmal je Konto erneut nach dem Schlüsselbund-Zugriff. Wähle dann „Immer erlauben“.

Weiterhin gilt: macOS 15 (Sequoia) oder neuer. Die App ist nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

## Version 9 – 28.11.2026

Neu: Wiederherstellen und Export ([Anleitung](docs/wiederherstellen.md)):
- Wiederherstellen: Je Konto gibt es in der Seitenleiste den Eintrag „Wiederherstellen“ mit „Aufgeräumte Mails“ (alles, was Inbox Vault in den Papierkorb gelegt hat) und dem Knopf „Wiederherstellen …“. Einzelne Mails, Konversationen oder ganze Postfächer stellst du in jeder Mailliste über das Menü „Aktionen“ wieder her („Auswahl wiederherstellen …“ bzw. „Alle in dieser Liste wiederherstellen …“).
- Vorher zeigt eine Vorschau Anzahl, Größe und Ziel, mit dem Schalter „Nur aufgeräumte Mails“ und den ausgenommenen Mails samt Grund. Auch während des Laufs kannst du abbrechen.
- Wiederherstellen fügt nur hinzu: Auf dem Server wird nichts gelöscht, verschoben oder verändert. Jede Mail wird unmittelbar vorher geprüft (SHA-256, Größe) und byte-genau zurückgelegt, mit Original-Eingangsdatum und den Markierungen gelesen, markiert und beantwortet.
- Ziel bei Gmail: „Alle Nachrichten“ mit den gesicherten Labels. Bei iCloud: der ursprüngliche Ordner. Fehlt er, kommt die Mail in „Inbox Vault Wiederhergestellt“.
- Keine Doppelten: Ist dieselbe Mail im Zielordner schon vorhanden, wird sie übersprungen. Mails im Papierkorb des Anbieters werden als Kopie neu hinzugefügt, nicht zurückverschoben.
- Danach startet automatisch eine Sicherung. Jeder Lauf steht im Protokoll auf der Seite „Wiederherstellen“. Ist das Postfach beim Anbieter voll, bricht der Lauf ab und sagt das. Wiederherstellen in ein anderes Konto ist noch nicht möglich.
- Export als mbox (lesbar z. B. von Apple Mail und Thunderbird): für eine Auswahl oder Liste über das Menü „Aktionen“, für das ganze Konto auf der Seite „Wiederherstellen“ unter „Exportieren“ (eine mbox-Datei pro Postfach). Einzelne Mails sicherst du über „Mail als .eml sichern …“ oder ziehst sie in den Finder.
- Jede Mail wird vor dem Export geprüft; beschädigte werden ausgelassen und gezählt. Das Archiv bleibt unverändert. Exportierte Dateien sind nur für deinen Benutzer lesbar.
- Die Sicherung verbindet sich weiterhin nur lesend. Nur beim Wiederherstellen öffnet die App eine eigene Verbindung, die ausschließlich Mails hinzufügen und hinzugefügten Mails Labels geben kann.

Geändert:
- Weniger Schlüsselbund-Abfragen: Die App liest das Passwort je Konto nur noch einmal pro App-Start. Tipp: Wähle bei der Abfrage „Immer erlauben“. Weil die App nicht mit einem Apple-Entwicklerzertifikat signiert ist, fragt macOS nach jedem Update einmal erneut.
- Aufräumen: Der Knopf bei der Regel heißt jetzt „Regel anwenden …“ (vorher „Vorschau …“).

Wichtig beim Update: Beim ersten Start fragt die App, ob das Archiv aktualisiert werden soll (Archivformat 5). Vorher legt sie eine Kopie der Verwaltungsdaten an, die Mails selbst bleiben unverändert. Die Aktualisierung ist schnell, der Suchindex muss nicht neu aufgebaut werden. Danach können Version 8 und älter dieses Archiv nicht mehr öffnen. Eine Time-Machine-Sicherung vor dem Update ist sinnvoll.

Weiterhin gilt: macOS 15 (Sequoia) oder neuer. Die App ist nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

## Version 8 – 28.11.2026

Behoben: Bei der Einrichtung eines Kontos hat macOS die Adresse beim Tippen teilweise automatisch groß geschrieben, z. B. nach einem Punkt. Inbox Vault schreibt Adressen jetzt immer klein und entfernt versehentliche Leerzeichen. Bei schon eingerichteten Konten zeigt die App die Adresse ebenfalls klein an. Gmail und iCloud unterscheiden bei Adressen nicht zwischen Groß- und Kleinschreibung, an Anmeldung und Sicherung ändert sich daher nichts. Gesicherte Daten bleiben unverändert.

Weiterhin gilt: macOS 15 (Sequoia) oder neuer. Die App ist nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

## Version 7 – 27.11.2026

Neu: Aufräumen – Mails auf dem Server in den Papierkorb legen, um Speicher freizugeben:
- Auswahl in der Analyse (Knopf „In den Papierkorb legen …“), in jeder Mailliste (Papierkorb-Knopf oder ⌘⌫) oder mit einer Regel „Mails älter als N Jahre“ unter „Aufräumen“ in der Seitenleiste. Die Regel wird nie automatisch ausgeführt.
- Vorher zeigt eine Vorschau Anzahl, Größe, betroffene Postfächer und was ausgenommen wird (z. B. noch nicht geprüft, schon aufgeräumt, mit Stern markiert). „Abbrechen“ ist der Standardknopf.
- Sicherheit: Nur gesicherte und geprüfte Mails kommen in Frage. Unmittelbar vorher werden Mail-Datei (SHA-256, Größe) und Server (Größe, Eingangsdatum, Anfang der Mail, bei Gmail die Gmail-Kennung) verglichen. Was nicht passt, bleibt unangetastet und wird mit Grund genannt.
- Mails kommen nur in den Papierkorb des Anbieters und werden nie endgültig gelöscht. Den Papierkorb leerst du selbst; erst dann wird Speicher frei. Das Archiv auf dem Mac bleibt vollständig, aufgeräumte Mails bleiben les- und durchsuchbar (Papierkorb-Symbol in der Liste).
- Löschprotokoll: Jeder Lauf wird im Archiv festgehalten und auf der Seite „Aufräumen“ aufgelistet.
- Analyse: Neuer Schalter „Nur Mails auf dem Server“ und neue Übersichtszahl „Aufgeräumt“.
- Die Sicherung verbindet sich weiterhin nur lesend. Nur beim Aufräumen öffnet die App eine eigene Verbindung, die ausschließlich die ausgewählten Mails in den Papierkorb verschieben kann.

Behoben: Gelegentlicher Fehler „database is locked“ beim Öffnen eines Kontos.

Wichtig beim Update: Beim ersten Start fragt die App, ob das Archiv aktualisiert werden soll (Archivformat 4). Vorher legt sie eine Kopie der Verwaltungsdaten an, die Mails selbst bleiben unverändert. Danach wird der Suchindex einmal neu aufgebaut und alle Mails werden geprüft, das kann einige Minuten dauern. Danach können Version 6 und älter dieses Archiv nicht mehr öffnen. Eine Time-Machine-Sicherung vor dem Update ist sinnvoll.

Weiterhin gilt: macOS 15 (Sequoia) oder neuer. Die App ist nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

## Version 6 – 27.11.2026

Neu: Analyse – wo steckt der Speicher?
- Unter jedem Konto gibt es in der Seitenleiste den Eintrag „Analyse“. Oben steht eine Übersicht mit Anzahl der Mails, Größe, Zeitraum und wie viele davon geprüft sind.
- Sechs Bereiche, jeweils als sortierbare Tabelle mit Anzahl, Größe, Anteil am Speicher und dem neuesten Datum:
  - Absender, auf Wunsch nach Domain zusammengefasst
  - Postfächer
  - Jahre, mit Balkendiagramm
  - Newsletter
  - Große Mails
  - Anhänge
- „Mails anzeigen“ (Knopf, Doppelklick oder Return) öffnet genau die Mails einer Zeile als Liste. Mit ⌘[ geht es zurück zur Analyse. Große Mails und Anhänge lassen sich direkt öffnen.
- Newsletter werden an den Kopfzeilen „List-Id“ bzw. „List-Unsubscribe“ erkannt. Ein Symbol zeigt, ob der Absender eine Abmeldung anbietet; Inbox Vault meldet selbst nicht ab.
- Alles läuft lokal und ohne Netzwerk, an den gesicherten Mails wird nichts verändert. Die Analyse ist die Grundlage für das kommende Aufräumen.

Weiterhin gilt: macOS 15 (Sequoia) oder neuer. Die App ist nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

## Version 5 – 27.11.2026

Gesicherte Mails lesen und durchsuchen:
- In der Seitenleiste stehen je Konto „Sicherung“, „Alle Mails“ und die Postfächer: bei Gmail die Labels, bei iCloud die Ordner. Daneben steht jeweils die Zahl der ungelesenen Mails.
- Die Mailliste zeigt die neuesten Mails zuerst und ist nach Konversationen geordnet; das lässt sich abschalten. Ungelesene, markierte Mails und Anhänge sind gekennzeichnet.
- Die Mailansicht zeigt Absender, Empfänger, Datum, Ablageort und Anhänge. Dazu gibt es „Original anzeigen“ und „Mail-Datei im Finder zeigen“.
- HTML-Mails werden abgeschirmt angezeigt: kein JavaScript und keine Inhalte aus dem Internet, auch keine externen Bilder oder Zählpixel. Links öffnen sich erst nach einem Klick im Browser. Standardmäßig erscheinen HTML-Mails im Original (hell). Die Einstellung „Mails an Design anpassen“ dunkelt sie in den dunklen Designs ab.
- Die Suche (⌘F) findet Mails nach Betreff, Beteiligten, Text und Namen von Anhängen, wahlweise im aktuellen Postfach oder in allen Mails.
- Anhänge: Vorschau mit Quick Look für PDF, Bilder, Text, Audio und Video, außerdem „Sichern unter …“. Anhänge werden nie direkt geöffnet oder ausgeführt.

Beim ersten Start wird der Suchindex einmal neu aufgebaut. Die gesicherten Mails bleiben dabei unverändert, und eine Aktualisierung des Archivs ist nicht nötig.

Weiterhin gilt: macOS 15 (Sequoia) oder neuer. Die App ist nicht notarisiert, deshalb beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

## Version 4 – 27.11.2026

Gesicherte Mails werden jetzt geprüft:
- Jede gesicherte Mail wird mit ihrer Prüfsumme (SHA-256) und Größe verglichen. Neue Mails werden automatisch nach jeder Sicherung geprüft. Das ganze Archiv lässt sich mit „Archiv prüfen“ prüfen (im Menü „Konto“ oder per Knopf). Die Prüfung lässt sich abbrechen und macht beim nächsten Mal dort weiter.
- Die Sicherungsansicht zeigt „Geprüft: X von Y Mails“ und wann das ganze Archiv zuletzt geprüft wurde. Mails mit Problemen werden mit Erklärung aufgelistet.
- Eine beschädigte Mail wird beiseitegelegt, nicht gelöscht. Die nächste Sicherung lädt sie neu vom Server, solange sie dort noch liegt. Fehlende Mails werden ebenso neu geladen.
- Neuer Suchindex im Archiv, als Grundlage für Suche und Analyse. Er ist von Time Machine ausgenommen und lässt sich jederzeit neu aufbauen. Eine Suchfunktion in der App gibt es noch nicht.

Wichtig beim Update: Beim ersten Start bietet die App an, das Archiv zu aktualisieren. Vorher legt sie eine Kopie der Verwaltungsdaten an, die Mails selbst bleiben unverändert. Danach können Version 2 und 3 dieses Archiv nicht mehr öffnen. Eine Time-Machine-Sicherung vor dem Update ist sinnvoll.

Weiterhin macOS 15 (Sequoia) oder neuer. Die App ist nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

## Version 3 – 27.11.2026

Fehlerbehebung für große Postfächer:
- Die Sicherung großer Postfächer (mehrere zehntausend Mails) brach mit „Keine Verbindung“ ab. Sie läuft jetzt durch. Bereits Gesichertes bleibt erhalten, und die nächste Sicherung macht dort weiter.
- Kontoeinrichtung: Lange Ordnerlisten in der Übersicht scrollen jetzt. Vorher waren bei vielen Ordnern die Knöpfe nicht mehr erreichbar.

Weiterhin macOS 15 (Sequoia) oder neuer. Die App ist nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

## Version 2 – 27.11.2026

Inbox Vault sichert jetzt deine Mails:
- Gmail- und iCloud-Konten einrichten: Eine Anleitung führt mit Links zu den Hilfeseiten von Google und Apple durch das Erstellen des App-Passworts. Die Verbindung wird vor dem Speichern geprüft.
- Passwörter liegen nur im macOS-Schlüsselbund dieses Macs und werden nicht über iCloud synchronisiert.
- Sicherung: beim ersten Mal vollständig, danach nur neue Mails. Jede Mail wird als unveränderte .eml-Datei gespeichert, bei Gmail mit ihren Labels.
- Nur lesender Zugriff: Am Postfach wird nichts verändert, auch nicht der Gelesen-Status.
- Fortschrittsanzeige, Abbrechen und späteres Weitermachen. Während der Sicherung schläft der Mac nicht ein.
- „Konto entfernen“ verschiebt das Archiv in den Ordner „Entfernte Konten“. Es wird nichts gelöscht.
- Lizenzhinweise der verwendeten Bibliotheken unter Hilfe → „Lizenzhinweise“.

Ab dieser Version ist macOS 15 (Sequoia) oder neuer nötig. Die App ist weiterhin nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

## Version 1 – 26.11.2026

Erstes Release von Inbox Vault – ein erster Blick auf die App:
- Seitenleiste mit den künftigen Bereichen Sichern, Archiv, Analyse, Aufräumen und Wiederherstellen (noch ohne Funktion)
- Vier Designs: System, Hell, Dunkel und Dunkel Pro (Einstellungen ⌘,)
- Oberfläche auf Deutsch und Englisch
- Versionsanzeige in der Seitenleiste und im Über-Dialog

Noch keine Sicherungsfunktion. Die App ist nicht notarisiert. Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.
