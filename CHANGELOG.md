# Änderungen

## Version 3 – 27.11.2026

Fehlerbehebung für große Postfächer:
- Die Sicherung großer Postfächer (mehrere zehntausend Mails) brach mit „Keine Verbindung“ ab. Sie läuft jetzt durch. Bereits Gesichertes bleibt erhalten, und die nächste Sicherung macht dort weiter.
- Kontoeinrichtung: Lange Ordnerlisten in der Übersicht scrollen jetzt. Vorher waren bei vielen Ordnern die Knöpfe nicht mehr erreichbar.

Weiterhin macOS 15 (Sequoia) oder neuer. Die App ist nicht notarisiert: Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

[Download](https://github.com/semmara/inbox-vault/releases/tag/3)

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

[Download](https://github.com/semmara/inbox-vault/releases/tag/2)

## Version 1 – 26.11.2026

Erstes Release von Inbox Vault – ein erster Blick auf die App:
- Seitenleiste mit den künftigen Bereichen Sichern, Archiv, Analyse, Aufräumen und Wiederherstellen (noch ohne Funktion)
- Vier Designs: System, Hell, Dunkel und Dunkel Pro (Einstellungen ⌘,)
- Oberfläche auf Deutsch und Englisch
- Versionsanzeige in der Seitenleiste und im Über-Dialog

Noch keine Sicherungsfunktion. Die App ist nicht notarisiert. Beim ersten Start in den Systemeinstellungen unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken.

[Download](https://github.com/semmara/inbox-vault/releases/tag/1)
