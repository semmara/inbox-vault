# Eigener IMAP-Server (GMX, WEB.DE, Telekom, mailbox.org, STRATO u. a.)

Ab Version 12 kann Inbox Vault auch Konten sichern, die nicht bei Gmail oder iCloud liegen. Voraussetzung ist, dass dein Anbieter **IMAP** anbietet.

## Konto hinzufügen

1. Wähle **Ablage** → **„Konto hinzufügen …“** (⌘N) und dann **„Anderer Anbieter (IMAP)“**.
2. Fülle die Felder aus:
   - **Vorlage**: wähle deinen Anbieter, dann trägt die App Server und Port ein. Ohne passende Vorlage gibst du beides selbst ein.
   - **Server (IMAP)**: z. B. `imap.example.com`.
   - **Port**: meist 993.
   - **E-Mail-Adresse**: z. B. `max.mustermann@example.com`.
   - **Benutzername**: leer lassen, wenn er der E-Mail-Adresse entspricht.
   - **Passwort**: das Passwort für das Postfach bzw. das Passwort für E-Mail-Programme, falls dein Anbieter eins verlangt.
3. Klicke auf **„Verbinden“** und danach auf **„Konto hinzufügen“**. Wie bei den anderen Konten kannst du das Archiv [verschlüsseln](verschluesselung.md).

Das Passwort wird nur im macOS-Schlüsselbund gespeichert.

## Nur verschlüsselte Verbindung

Inbox Vault verbindet sich nur mit **SSL/TLS von Anfang an** (Port 993). STARTTLS (etwa auf Port 143) und unverschlüsselte Verbindungen gibt es nicht. Bietet dein Anbieter nur das an, lässt sich das Konto nicht einrichten.

## Vorlagen und offizielle Angaben

| Anbieter | Server | Hinweis | Quelle |
|---|---|---|---|
| GMX | `imap.gmx.net` | IMAP vorher in den GMX-Einstellungen einschalten | [GMX Hilfe](https://hilfe.gmx.net/pop-imap/imap/imap-serverdaten.html) |
| WEB.DE | `imap.web.de` | IMAP vorher in den WEB.DE-Einstellungen einschalten | [WEB.DE Hilfe](https://hilfe.web.de/pop-imap/imap/imap-serverdaten.html) |
| Telekom (t-online.de) | `secureimap.t-online.de` | eigenes „Passwort für E-Mail-Programme“ aus dem Kundencenter verwenden | [Telekom Hilfe](https://www.telekom.de/hilfe/apps-dienste/e-mail/einstellungen/posteingang-postausgang-server) |
| mailbox.org | `imap.mailbox.org` | | [mailbox.org Anleitung](https://kb.mailbox.org/en/private/e-mail/e-mail-configuration/) |
| STRATO | `imap.strato.de` | | [STRATO FAQ](https://www.strato.de/faq/mail/so-lauten-die-strato-e-mail-server) |

Die Angaben können sich ändern. Im Zweifel gilt die Seite des Anbieters.

## Was wird gesichert?

Alle Ordner **außer Papierkorb und Spam**, wie bei iCloud. Sonderordner (Papierkorb, Spam, Gesendet …) erkennt die App an den Angaben des Servers, sonst an üblichen Namen.

## Speicher freigeben und Wiederherstellen

Beides funktioniert wie bei iCloud:

- **[Speicher freigeben](aufraeumen.md)** („Aus dem Postfach löschen …“) löscht Mails je nach Einstellung „Gelöschte Mails“ sofort endgültig (Standard) oder legt sie nur in den Papierkorb. Das geht nur, wenn die App **genau einen Papierkorb** erkennt. Sonst bleibt es für dieses Konto gesperrt.
- **[Wiederherstellen](wiederherstellen.md)** fügt Mails nur hinzu, am liebsten in den ursprünglichen Ordner.

Anders als bei Gmail gibt es keine Labels, sondern Ordner. Ablauf und Sicherheitsregeln sind sonst gleich.

## Datenschutz

Die App verbindet sich nur mit dem Server, den du eingetragen hast. Siehe [Datenschutz](datenschutz.md).

## Siehe auch

- [Konto einrichten](konto-einrichten.md)
- [Sichern](sichern.md)
- [Häufige Fragen](faq.md)
