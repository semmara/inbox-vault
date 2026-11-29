# Gesicherte Mails prüfen

Ab Version 4 prüft Inbox Vault, ob jede gesicherte Mail noch unverändert und vollständig auf deinem Mac liegt. Nur geprüfte Mails gelten als gesichert. Diese Prüfung ist die Grundlage für das [Speicher freigeben](aufraeumen.md) (ab Version 7, bis Version 12 „Aufräumen“): Es kommt nur in Frage, was gesichert **und** geprüft ist.

## Was wird geprüft?

Für jede Mail vergleicht die App:

- die **Prüfsumme (SHA-256)** des Inhalts mit dem Wert, der im Dateinamen und in der Begleitdatei steht,
- die **Größe** der Datei mit der Größe, die in der Begleitdatei steht.

Stimmt beides, gilt die Mail als geprüft.

## Wann wird geprüft?

- **Automatisch** nach jeder Sicherung, für die neuen Mails.
- **Das ganze Archiv** auf Knopfdruck: **„Archiv prüfen“**. Du findest den Befehl
  - im Menü **„Konto“**,
  - im Kontextmenü des Kontos in der Seitenleiste,
  - als Knopf in der Sicherungsansicht.

Das ist nützlich, wenn du sicher sein willst, dass das Archiv in Ordnung ist, z. B. nach dem Zurückspielen aus Time Machine oder von einer externen Festplatte.

## Regelmäßige Prüfung

Ab Version 10 prüft Inbox Vault die Archive auch von selbst. Solange die App geöffnet ist und der Mac am Netzteil hängt (nicht im Stromsparmodus), wird alle 30 Tage jedes Archiv vollständig geprüft, also Prüfsumme und Größe jeder Mail. Das geschieht ein Konto nach dem anderen und nur, wenn gerade nichts anderes läuft. So fallen schleichende Plattenfehler früh auf. Das Ergebnis ist wie bei „Archiv prüfen“. Wird eine Prüfung abgebrochen, versucht die App es frühestens am nächsten Tag erneut.

Abschalten: **Einstellungen** (⌘,) → Reiter **„Sicherung“** → **„Archive monatlich automatisch prüfen“** (standardmäßig an).

## Was bedeuten die Anzeigen?

- **„Geprüft: X von Y Mails“**: So viele der gesicherten Mails sind schon geprüft.
- **„Ganzes Archiv geprüft: &lt;Datum&gt;“**: Zu diesem Zeitpunkt wurde das ganze Archiv vollständig geprüft.

## Abbrechen und fortsetzen

Eine laufende Prüfung kannst du mit **„Prüfung abbrechen“** beenden. Beim nächsten Mal macht die Prüfung dort weiter, wo sie aufgehört hat. Bereits geprüfte Mails werden nicht noch einmal gelesen.

## Was passiert bei Problemen?

Inbox Vault löscht dabei nie etwas.

- **Beschädigte Mail:** Die Datei wird beiseitegelegt. Ihr Name bekommt die Endung `.defekt-…`, der Inhalt bleibt unverändert. Bei der nächsten Sicherung wird die Mail neu vom Server geladen, solange sie dort noch liegt.
- **Fehlende Mail:** Auch sie wird bei der nächsten Sicherung neu geladen, solange sie auf dem Server liegt.
- **Nur die Begleitdatei passt nicht:** Die Mail selbst bleibt unangetastet, gilt aber nicht als geprüft.
- **Datei nicht lesbar:** Sie bleibt ungeprüft, und es wird nichts verändert. Die Prüfung des ganzen Archivs gilt dann als nicht abgeschlossen.
- **Fremde .eml-Dateien:** Dateien, die du selbst in das Archiv kopiert hast (z. B. per Finder), werden gemeldet, aber nie angefasst.
- **Auffällig viele Mails fehlen auf einmal:** Dann bricht die Prüfung ab, ohne etwas vorzumerken. Das deutet eher auf ein Zugriffsproblem (z. B. getrennte Festplatte) als auf echte Verluste hin.

## Suchindex

Für die Prüfung legt Inbox Vault im Archiv den Ordner `index/` an. Er enthält nur Daten, die aus den Mails abgeleitet sind, und lässt sich jederzeit neu aufbauen. Time Machine nimmt ihn aus; deine Mails, ihre Begleitdateien und der Sicherungsstand werden weiterhin gesichert. Ab Version 5 nutzt die Suche in der App diesen Index: [Mails lesen und suchen](lesen.md). Alles bleibt lokal, dafür wird kein Netzwerk benutzt.

## Siehe auch

- [Sichern](sichern.md)
- [Datenschutz](datenschutz.md)
