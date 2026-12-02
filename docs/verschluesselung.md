# Archiv verschlüsseln

Ab Version 11 kannst du das Archiv eines Kontos verschlüsseln. Ohne dein Passwort sind die gesicherten Mails dann nicht lesbar.

## Das Wichtigste

- Die Verschlüsselung ist **optional** und standardmäßig **aus**.
- Du wählst sie **je Konto und nur bei der Einrichtung**. Bestehende Konten lassen sich nicht umstellen.
- Das Archiv-Passwort ist **unabhängig** vom App-Passwort deines Mailkontos.
- **Vergisst du das Passwort, sind die gesicherten Mails nicht mehr lesbar, auch nicht für Inbox Vault.** Es gibt keine Wiederherstellung. Besonders wichtig, wenn du [Speicher freigibst](aufraeumen.md): Mails, die nur noch im Archiv liegen, wären dann endgültig verloren. Notiere das Passwort am besten in einem Passwort-Manager.

## Bei der Einrichtung einschalten

Im letzten Schritt von [Konto einrichten](konto-einrichten.md) (Übersicht):

1. Schalte **„Archiv verschlüsseln“** ein.
2. Gib bei **„Archiv-Passwort“** ein Passwort ein (mindestens 8 Zeichen) und wiederhole es bei **„Wiederholen“**.
3. **„Passwort im Schlüsselbund merken“** ist standardmäßig an. Dann öffnet sich das Archiv beim Start von selbst.
4. Lies den Warnhinweis und setze den Haken **„Ich habe das Passwort sicher notiert“**. Erst dann lässt sich das Konto hinzufügen.
5. Klicke auf **„Konto hinzufügen“**. Das Anlegen dauert einen Moment („Verschlüsseltes Archiv wird angelegt …“).

Bis Version 24 scheiterte das Anlegen unter macOS 27 (vermutlich auch unter macOS 26) mit einer Meldung zu fehlenden Zugriffsrechten. Ab Version 25 ist das behoben; bestehende verschlüsselte Konten waren nicht betroffen.

## Wie es funktioniert

Die Mails liegen in einem verschlüsselten macOS-Disk-Image (AES-256) im Ordner des Kontos:

- `archive.json` enthält nur Konto-Kennung, Anbieter und Adresse, keine Mails.
- `Archiv.sparsebundle` ist das verschlüsselte Image. Es wächst mit dem Inhalt. Darin liegt das normale Archiv (.eml-Dateien, Suchindex, Protokolle).

Inbox Vault öffnet das Archiv unsichtbar: Es erscheint nicht als Volume im Finder, und Spotlight indexiert es nicht. Beim **Beenden der App** wird es wieder verschlossen. Läuft die App mit [Symbol in der Menüleiste](sichern.md) ohne Fenster weiter (ab Version 16), bleibt es offen, bis du im Menü „Verschlüsselte Archive auswerfen“ wählst oder die App beendest.

Sichern, Lesen, Analyse, Speicher freigeben, Wiederherstellen und Export funktionieren wie bei unverschlüsselten Konten. Auf der Seite „Sicherung“ steht **„Verschlüsselt“** mit einem Schloss.

## Archiv öffnen (gesperrt)

- **Passwort gemerkt:** Das Archiv öffnet sich beim Start von selbst. macOS fragt eventuell einmal nach dem Schlüsselbund-Zugriff; wähle **„Immer erlauben“**.
- **Passwort nicht gemerkt oder nicht im Schlüsselbund:** Das Konto erscheint in der Seitenleiste mit einem **Schloss** („Verschlüsseltes Archiv – gesperrt“). Gib dort das Passwort ein, schalte nach Wunsch **„Passwort im Schlüsselbund merken“** ein und klicke auf **„Öffnen“**.

Solange das Archiv gesperrt ist, kann Inbox Vault das Konto weder sichern noch anzeigen.

## Ohne Inbox Vault öffnen

1. Beende Inbox Vault.
2. Doppelklicke im Finder im Ordner des Kontos auf `Archiv.sparsebundle` (Ordner öffnen: Konto wählen, **„Im Finder zeigen“**, ⇧⌘R).
3. Gib das Passwort ein.

Es erscheint ein Volume „Inbox Vault – &lt;Adresse&gt;“ mit dem Archiv. Die Mails liegen als .eml-Dateien im Ordner `messages/`. Wirf das Volume danach wieder aus.

## Time Machine

Time Machine sichert das Image so, wie es ist: verschlüsselt.

## Konto entfernen

Auch ein gesperrtes Konto lässt sich entfernen. Details: [Konto entfernen](konto-entfernen.md). Das Archiv-Passwort bleibt dabei im Schlüsselbund.

## Und FileVault?

FileVault verschlüsselt den ganzen Mac. Die Verschlüsselung in Inbox Vault schützt zusätzlich das Archiv selbst, etwa in Time-Machine-Sicherungen oder wenn der Ordner kopiert wird. Sie ersetzt FileVault nicht.

## Nicht möglich

- Verschlüsselung nachträglich einschalten: nicht möglich. Entweder FileVault nutzen oder das Konto [entfernen](konto-entfernen.md) und verschlüsselt neu einrichten. Dann werden alle Mails neu gesichert; das bisherige, unverschlüsselte Archiv bleibt unter „Entfernte Konten“ liegen, bis du es selbst löschst.
- Das Passwort in Inbox Vault ändern: noch nicht möglich.

Siehe auch: [FAQ](faq.md), [Datenschutz](datenschutz.md).
