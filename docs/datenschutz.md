# Datenschutz

Kurz gesagt: Deine Mails bleiben auf deinem Mac. Es gibt keine Telemetrie und keinen Server des Entwicklers.

## Wo liegen deine Daten?

- **Archive:** Jedes Konto hat ein eigenes, unabhängiges Archiv unter `~/Library/Application Support/Inbox Vault/Konten/<Adresse>/`. Jede Mail liegt als Standard-.eml-Datei vor. Mails werden nur lokal gespeichert.
- **Suchindex (ab Version 4):** Im Archiv liegt der Ordner `index/` mit Daten, die aus deinen Mails abgeleitet sind (z. B. Absender, Betreff, Text, Prüfergebnisse). Er bleibt auf deinem Mac, wird nirgends hin übertragen und ist von Time Machine ausgenommen. Er lässt sich jederzeit neu aufbauen.
- **Mails lesen (ab Version 5):** HTML-Mails werden abgeschirmt angezeigt: ohne JavaScript und ohne Inhalte aus dem Internet. Externe Bilder, Schriften und Zählpixel werden nie geladen, nichts wird gespeichert. Vorschaudateien von Anhängen liegen nur vorübergehend im temporären Ordner deines Macs und werden beim Beenden der App entfernt. Details: [Mails lesen und suchen](lesen.md).
- **Löschprotokoll (ab Version 7):** Wenn du Speicher freigibst, hält Inbox Vault jeden Lauf im Archiv fest (Datei `log/cleanup.jsonl`). Das Protokoll bleibt auf deinem Mac. Details: [Speicher freigeben](aufraeumen.md).
- **Wiederherstellungsprotokoll (ab Version 9):** Jeder Wiederherstellungslauf wird im Archiv festgehalten und bleibt auf deinem Mac. Details: [Wiederherstellen und exportieren](wiederherstellen.md).
- **Exportierte Dateien (ab Version 9):** mbox- und .eml-Dateien, die du exportierst, liegen dort, wo du sie speicherst. Sie sind nur für deinen eigenen Benutzer lesbar. Was du danach damit machst (z. B. weitergeben oder in der Cloud ablegen), liegt bei dir.
- **Drucken und PDF (ab Version 12):** Beim Drucken oder Sichern als PDF lädt die App nichts aus dem Netz. Gedruckt wird nur, was in der Mail selbst steckt. Die PDF-Datei liegt dort, wo du sie speicherst.
- **Diagnoseprotokoll (ab Version 24):** Für jedes Sichern, Löschen und Wiederherstellen hält die App anonym fest, welche Befehle scheiterten oder lange dauerten, was der Server antwortete und wie viele Mails betroffen waren. Es liegt nur auf deinem Mac (`~/Library/Logs/Inbox Vault/`), höchstens 30 Tage und 10 MB, und lässt sich unter Einstellungen → „Allgemein“ abschalten. Es enthält **nur Zahlen und feste Begriffe**: keine Adressen, Namen, Ordner, Labels, Betreffe, Inhalte, Prüfsummen, Kennungen oder Dateipfade. Servertexte stehen nur darin, wenn ihr Anfang wörtlich bekannt ist, und dann nur dieser Anfang; sonst nur ihre ungefähre Länge. Zeiten zählen ab Beginn des Laufs, dazu kommt das Datum; Größen sind auf MB gerundet. Die App sendet es nicht: Unter Hilfe → „Diagnoseprotokoll …“ siehst du den Text, sicherst ihn als Datei und hängst sie selbst an ein Formular auf GitHub. **Dort ist sie öffentlich**, zusammen mit deinem GitHub-Namen.
- **Rechnungen (ab Version 12):** Die Suche nach Rechnungen läuft nur lokal im Archiv. Die mit „Belege sichern …“ gespeicherten Dateien liegen dort, wo du sie speicherst. Details: [Rechnungen](rechnungen.md).
- **Verschlüsselung (ab Version 11):** Optional je Konto (bei der Einrichtung wählbar) liegt das Archiv in einem verschlüsselten macOS-Disk-Image (AES-256). Das Archiv-Passwort liegt nur im macOS-Schlüsselbund, wenn du es dort merken lässt, sonst nur bei dir. Das geöffnete Archiv wird von Spotlight nicht indexiert. Time Machine sichert das Image verschlüsselt. Details: [Archiv verschlüsseln](verschluesselung.md).
- **Zeitpunkte der Sicherung (ab Version 16):** Wann ein Konto zuletzt gesichert wurde und ob das gelang, merkt sich die App in ihren Einstellungen auf diesem Mac.
- **Einstellungen der Regel und der Automatik (ab Version 22):** Die Regel „Mails älter als …“, „Automatisch löschen“ samt Häufigkeit und „Automatisch sichern“ je Konto liegen nur in den Einstellungen dieses Macs, nicht im Archiv. Ein kopiertes Archiv löscht deshalb nie von selbst.
- **Passwörter:** Das App-Passwort (Gmail) bzw. app-spezifische Passwort (iCloud) wird im macOS-Schlüsselbund gespeichert, nicht im Archiv. Ab Version 9 liest die App es je Konto nur einmal pro App-Start und behält es bis zum Beenden im Arbeitsspeicher.

## Was wird übertragen?

- **Mailserver des Anbieters:** Die App verbindet sich per IMAP nur mit `imap.gmail.com` (Gmail) bzw. `imap.mail.me.com` (iCloud). Bei einem [eigenen IMAP-Server](eigener-imap-server.md) (ab Version 12) verbindet sie sich nur mit dem Server, den du eingetragen hast. Die Verbindung ist immer per TLS verschlüsselt; unverschlüsselte Verbindungen und STARTTLS gibt es nicht. Stellst du in ein anderes Konto wieder her, verbindet sich die App mit dessen Server und meldet sich mit dessen Zugangsdaten an.
- **Nur lesend, außer beim Löschen und Wiederherstellen:** Für die Sicherung verbindet sich die App nur lesend und verändert nichts am Postfach. Nur beim [Speicher freigeben](aufraeumen.md) (ab Version 7) öffnet sie eine eigene Verbindung, die ausschließlich die von dir ausgewählten Mails (ab Version 22 auch die Mails, auf die die von dir eingeschaltete Regel „Automatisch löschen“ zutrifft) in den Papierkorb des Anbieters verschieben kann. Ab Version 14 kann diese Verbindung im Standard („Sofort endgültig löschen“) genau diese Mails im Papierkorb auch endgültig löschen, aber nur gesicherte und unmittelbar vorher geprüfte; andere Mails im Papierkorb fasst sie nie an. Ab Version 23 kann die App auf Knopfdruck und nach einer Vorschau auch nachträglich endgültig löschen, was ein früherer Lauf im Papierkorb gelassen hat; diese Verbindung kann nichts verschieben. Bis Version 12 konnte die App nichts endgültig löschen. Ab Version 9 gibt es beim [Wiederherstellen](wiederherstellen.md) ebenfalls eine eigene Verbindung, die ausschließlich Mails hinzufügen und hinzugefügten Mails Labels geben kann. [Exportieren](exportieren.md) braucht keine Verbindung.
- **Update-Prüfung:** Inbox Vault fragt höchstens einmal täglich die öffentliche Liste der Versionen auf GitHub ab (nur veröffentlichte Versionen der App). Ist eine neuere da, erscheint unten in der Seitenleiste neben der Versionsnummer ein Download-Symbol; ein Klick öffnet die Seite zum Herunterladen. Über das Menü „Inbox Vault“ → „Nach Updates suchen …“ prüfst du sofort. Installiert wird nichts automatisch. Übertragen wird nur die Anfrage selbst: GitHub sieht deine IP-Adresse und die Versionsnummer der App, keine Cookies, keine Kennung, keine Daten aus der App. Abschaltbar unter Einstellungen → „Allgemein“ → „Automatisch nach neuen Versionen suchen“.
- **Teure Verbindungen und regelmäßige Prüfung (ab Version 10):** Dass der Mac über Hotspot oder Mobilfunk verbunden ist, erkennt die App über macOS selbst, ohne zusätzliche Verbindung. Auch die regelmäßige Prüfung der Archive läuft nur lokal. Beides überträgt nichts.
- **Mitteilungen (ab Version 22):** Mitteilungen bei wichtigen Ereignissen erzeugt die App nur lokal über macOS. Es gibt keinen Push-Dienst und keine Übertragung. Sie nennen nur den Namen des Anbieters, nie Adresse, Betreff oder Server, weil sie je nach Einstellung von macOS auf dem Sperrbildschirm erscheinen können. Welche Mitteilung schon gezeigt wurde, merkt sich die App in ihren Einstellungen auf diesem Mac. Abschaltbar unter Einstellungen → „Allgemein“. Details: [Sichern](sichern.md#mitteilungen-ab-version-22).
- **Feedback (ab Version 20):** **Hilfe → „Feedback …“** sendet nichts selbst. Die App öffnet das ausgefüllte Formular auf GitHub in deinem Browser, abgeschickt wird es dort von dir mit deinem GitHub-Konto, und es ist dann öffentlich. Angehängt werden auf Wunsch nur App- und macOS-Version, nie Konten, Adressen, Ordner oder Protokolle. Dein Text steht in der geöffneten Adresse und damit im Verlauf deines Browsers. Ist er dafür zu lang, kopiert die App ihn nach Ankündigung in die Zwischenablage. Sieht der Text nach einer E-Mail-Adresse, einem App-Passwort oder einem Pfad mit Benutzernamen aus, fragt die App vorher nach.
- Sonst nichts. Keine Telemetrie, keine Nutzungsstatistik, kein Server des Entwicklers.

## Diese Website

Die Website setzt keine Cookies und bindet keine fremden Inhalte ein. Für die Sprachwahl liest ein kleines Skript die Sprachliste deines Browsers und merkt sich nur in deinem Browser, welche Sprache du oben gewählt hast (lokaler Speicher) und dass in diesem Tab schon eine Seite offen war. Davon wird nichts übertragen. Gehostet wird die Website von GitHub; GitHub kann beim Abruf technische Daten wie deine IP-Adresse verarbeiten ([GitHub Privacy Statement](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement)).

## Weitergabe

Es erfolgt keine Weitergabe deiner Daten an den Entwickler oder an Dritte.

## Daten löschen

1. Beende Inbox Vault.
2. Entfernte Konten liegen im Ordner „Entfernte Konten“ und werden nicht automatisch gelöscht. Lösche den Ordner `~/Library/Application Support/Inbox Vault/` (im Finder: Menü „Gehe zu“ → „Gehe zum Ordner…“ und den Pfad eingeben). Dadurch gehen die gesicherten Mails unwiderruflich verloren, sofern du keine eigene Kopie hast.
3. Öffne die **Schlüsselbundverwaltung** und lösche die Einträge von Inbox Vault.
4. Widerrufe bei Bedarf das App-Passwort bei [Google](https://myaccount.google.com/apppasswords) bzw. [Apple](https://account.apple.com).

## Fragen

Fragen zum Datenschutz kannst du als Issue in diesem Repository stellen. Bitte ohne persönliche Daten.
