# Datenschutz

Kurz gesagt: Deine Mails bleiben auf deinem Mac. Es gibt keine Telemetrie und keinen Server des Entwicklers.

## Wo liegen deine Daten?

- **Archive:** Jedes Konto hat ein eigenes, unabhängiges Archiv unter `~/Library/Application Support/Inbox Vault/Konten/<Adresse>/`. Jede Mail liegt als Standard-.eml-Datei vor. Mails werden nur lokal gespeichert.
- **Suchindex (ab Version 4):** Im Archiv liegt der Ordner `index/` mit Daten, die aus deinen Mails abgeleitet sind (z. B. Absender, Betreff, Text, Prüfergebnisse). Er bleibt auf deinem Mac, wird nirgends hin übertragen und ist von Time Machine ausgenommen. Er lässt sich jederzeit neu aufbauen.
- **Mails lesen (ab Version 5):** HTML-Mails werden abgeschirmt angezeigt: ohne JavaScript und ohne Inhalte aus dem Internet. Externe Bilder, Schriften und Zählpixel werden nie geladen, nichts wird gespeichert. Vorschaudateien von Anhängen liegen nur vorübergehend im temporären Ordner deines Macs und werden beim Beenden der App entfernt. Details: [Mails lesen und suchen](lesen.md).
- **Löschprotokoll (ab Version 7):** Wenn du aufräumst, hält Inbox Vault jeden Lauf im Archiv fest (Datei `log/cleanup.jsonl`). Das Protokoll bleibt auf deinem Mac. Details: [Aufräumen](aufraeumen.md).
- **Wiederherstellungsprotokoll (ab Version 9):** Jeder Wiederherstellungslauf wird im Archiv festgehalten und bleibt auf deinem Mac. Details: [Wiederherstellen und exportieren](wiederherstellen.md).
- **Exportierte Dateien (ab Version 9):** mbox- und .eml-Dateien, die du exportierst, liegen dort, wo du sie speicherst. Sie sind nur für deinen eigenen Benutzer lesbar. Was du danach damit machst (z. B. weitergeben oder in der Cloud ablegen), liegt bei dir.
- **Verschlüsselung (ab Version 11):** Optional je Konto (bei der Einrichtung wählbar) liegt das Archiv in einem verschlüsselten macOS-Disk-Image (AES-256). Das Archiv-Passwort liegt nur im macOS-Schlüsselbund, wenn du es dort merken lässt, sonst nur bei dir. Das geöffnete Archiv wird von Spotlight nicht indexiert. Time Machine sichert das Image verschlüsselt. Details: [Archiv verschlüsseln](verschluesselung.md).
- **Passwörter:** Das App-Passwort (Gmail) bzw. app-spezifische Passwort (iCloud) wird im macOS-Schlüsselbund gespeichert, nicht im Archiv. Ab Version 9 liest die App es je Konto nur einmal pro App-Start und behält es bis zum Beenden im Arbeitsspeicher.

## Was wird übertragen?

- **Mailserver des Anbieters:** Die App verbindet sich per IMAP nur mit `imap.gmail.com` (Gmail) bzw. `imap.mail.me.com` (iCloud). Die Verbindung ist immer per TLS verschlüsselt.
- **Nur lesend, außer beim Aufräumen:** Für die Sicherung verbindet sich die App nur lesend und verändert nichts am Postfach. Nur beim [Aufräumen](aufraeumen.md) (ab Version 7) öffnet sie eine eigene Verbindung, die ausschließlich die von dir ausgewählten Mails in den Papierkorb des Anbieters verschieben kann. Endgültig löschen kann die App nichts. Ab Version 9 gibt es beim [Wiederherstellen](wiederherstellen.md) ebenfalls eine eigene Verbindung, die ausschließlich Mails hinzufügen und hinzugefügten Mails Labels geben kann. Exportieren braucht keine Verbindung.
- **Update-Prüfung:** Inbox Vault fragt höchstens einmal täglich die öffentliche Liste der Versionen auf GitHub ab (nur veröffentlichte Versionen der App). Ist eine neuere da, erscheint unten in der Seitenleiste neben der Versionsnummer ein Download-Symbol; ein Klick öffnet die Seite zum Herunterladen. Über das Menü „Inbox Vault“ → „Nach Updates suchen …“ prüfst du sofort. Installiert wird nichts automatisch. Übertragen wird nur die Anfrage selbst: GitHub sieht deine IP-Adresse und die Versionsnummer der App, keine Cookies, keine Kennung, keine Daten aus der App. Abschaltbar unter Einstellungen → „Allgemein“ → „Automatisch nach neuen Versionen suchen“.
- **Teure Verbindungen und regelmäßige Prüfung (ab Version 10):** Dass der Mac über Hotspot oder Mobilfunk verbunden ist, erkennt die App über macOS selbst, ohne zusätzliche Verbindung. Auch die regelmäßige Prüfung der Archive läuft nur lokal. Beides überträgt nichts.
- Sonst nichts. Keine Telemetrie, keine Nutzungsstatistik, kein Server des Entwicklers.

## Weitergabe

Es erfolgt keine Weitergabe deiner Daten an den Entwickler oder an Dritte.

## Daten löschen

1. Beende Inbox Vault.
2. Entfernte Konten liegen im Ordner „Entfernte Konten“ und werden nicht automatisch gelöscht. Lösche den Ordner `~/Library/Application Support/Inbox Vault/` (im Finder: Menü „Gehe zu“ → „Gehe zum Ordner…“ und den Pfad eingeben). Dadurch gehen die gesicherten Mails unwiderruflich verloren, sofern du keine eigene Kopie hast.
3. Öffne die **Schlüsselbundverwaltung** und lösche die Einträge von Inbox Vault.
4. Widerrufe bei Bedarf das App-Passwort bei [Google](https://myaccount.google.com/apppasswords) bzw. [Apple](https://account.apple.com).

## Fragen

Fragen zum Datenschutz kannst du als Issue in diesem Repository stellen. Bitte ohne persönliche Daten.
