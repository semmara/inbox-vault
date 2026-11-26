# Datenschutz

Kurz gesagt: Deine Mails bleiben auf deinem Mac. Es gibt keine Telemetrie und keinen Server des Entwicklers.

## Wo liegen deine Daten?

- **Archive:** Jedes Konto hat ein eigenes, unabhängiges Archiv unter `~/Library/Application Support/Inbox Vault/`. Jede Mail liegt als Standard-.eml-Datei vor.
- **Verschlüsselung:** Optional kann ein Archiv in einem verschlüsselten macOS-Disk-Image liegen. Standardmäßig ist das aus.
- **Passwörter:** Das App-Passwort (Gmail) bzw. app-spezifische Passwort (iCloud) wird im macOS-Schlüsselbund gespeichert, nicht im Archiv.

## Was wird übertragen?

- **Mailserver des Anbieters:** Die App verbindet sich per IMAP nur mit `imap.gmail.com` (Gmail) bzw. `imap.mail.me.com` (iCloud).
- **Update-Prüfung:** Die App fragt bei GitHub die öffentliche Release-Liste ab, um zu sehen, ob es eine neue Version gibt. Dabei sieht GitHub deine IP-Adresse.
- Sonst nichts. Keine Telemetrie, keine Nutzungsstatistik, kein Server des Entwicklers.

## Weitergabe

Es erfolgt keine Weitergabe deiner Daten an den Entwickler oder an Dritte.

## Daten löschen

1. Beende Inbox Vault.
2. Lösche den Ordner `~/Library/Application Support/Inbox Vault/` (im Finder: Menü „Gehe zu“ → „Gehe zum Ordner…“ und den Pfad eingeben). Dadurch gehen die gesicherten Mails unwiderruflich verloren, sofern du keine eigene Kopie hast.
3. Öffne die **Schlüsselbundverwaltung** und lösche die Einträge von Inbox Vault.
4. Widerrufe bei Bedarf das App-Passwort bei [Google](https://myaccount.google.com/apppasswords) bzw. [Apple](https://account.apple.com).

## Fragen

Fragen zum Datenschutz kannst du als Issue in diesem Repository stellen. Bitte ohne persönliche Daten.
