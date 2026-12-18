# Usability-Evaluation – Auswertung

- **Getestete Version:** https://turnierdino.netlify.app, [Commit `7ac333d`](https://github.com/eviandrinker/turnierdino/commit/7ac333d11d32100a457b59e2ddb07c176b7d2a6d)
- **Datum des Klassentests mit P01–P04:** 16.12.2026
- **Klasse:** WIN.25HS.VZBISa
- **Ort / Form:** Übung Prototyping (ZHAW), vor Ort, moderiert, gegenseitiges Testen unter Mitstudierenden, ca. 10 Minuten pro Test
- **Testpersonen:** 4 Mitstudierende (anonymisiert als P01–P04)

## Testaufgaben

Die Aufgaben lagen den Testpersonen schriftlich vor.

**Aufgabe 1 – Account erstellen**

Sie möchten TurnierDino zum ersten Mal verwenden. Erstellen Sie dafür einen eigenen Account mit einer beliebigen E-Mail-Adresse und einem selbst gewählten Passwort.

**Aufgabe 2 – Rückblick**

Letzten Monat fand das Turnier «World Cup Mini» statt. Ein Kollege hat die Siegerehrung verpasst und möchte von Ihnen wissen, welches Team gewonnen hat.

**Aufgabe 3 – Das nächste Vereinsturnier**

Ihr Club veranstaltet am Samstag den «Vereinscup». Die Teams Rot, Blau, Gelb und Grün nehmen teil. Jedes Team soll einmal gegen jedes andere spielen. Beginn ist um 13:30 Uhr, gespielt wird auf zwei Feldern und ein Spiel dauert zwölf Minuten.

Sie übernehmen die Vorbereitung. Die Teams benötigen eine Übersicht, wer wann und wo spielt.

**Aufgabe 4 – Die ersten Ergebnisse**

Die ersten beiden Begegnungen Ihres Turniers sind beendet. In der ersten angezeigten Begegnung hat das zuerst genannte Team 3:1 gewonnen. Die zweite Begegnung endete 0:0. Die Ergebnisse sollen für alle sichtbar sein. Ein Kollege möchte wissen, welches Team aktuell führt. Anschliessend soll das Turnier mit den nächsten Begegnungen weitergehen.

**Aufgabe 5 – Bei einem anderen Verein mitmachen**

Ein befreundeter Verein schickt Ihnen folgende Nachricht: «Wir veranstalten ein Plauschturnier. Seid ihr dabei? Euer Code lautet: **887330**.»

Ihr Team «Die Dinos» möchte teilnehmen. Sie übernehmen die Anmeldung.

## Beobachtungen pro Testperson

Für die Aufgaben 2 bis 5 sind die Abschlusszahlen dokumentiert. Für die Registrierung liegen einzelne Beobachtungen vor.

| Testperson | Beobachtungen und Aussagen |
|---|---|
| P01 | Wählte beim Registrieren zuerst ein Passwort mit 4 Zeichen (verlangt sind 8). Nutzte für Aufgabe 2 das Suchformular. Erwartete in Aufgabe 3, dass bei «nein» (Teams manuell hinzufügen?) die Teams automatisch erzeugt werden; «manuell» war ihm nicht verständlich. Fand die Begriffe Liga / K.-o. schwierig. Vermisste die Turniere, an denen er teilnimmt, unter «Alle» in «Meine Turniere». Empfand das Design als fast zu minimalistisch. Fand die Aufgabenstellung teilweise unklar. |
| P02 | Versuchte sich zu Beginn einzuloggen statt zu registrieren. Danach: «sehr intuitiv, könnte ein 5-Jähriger bedienen». |
| P03 | Alles funktionierte. Idee: Animation bei der Anzeige des Turniersiegers. |
| P04 | «Wunderschöne UI». Der Pfeil in der Tabelle wirkt zu generisch («zu AI-mässig»). Das Schliessen-Kreuz im Modal ist nicht zentriert. |

## Kennzahlen

| Aufgabe | Gelöst | Auffälligkeiten |
|---|---|---|
| 1 Account erstellen | nicht separat erfasst | P01 wählte zuerst ein zu kurzes Passwort. P02 versuchte zunächst, sich einzuloggen. |
| 2 Rückblick | 4 / 4 | P01 nutzte das Suchformular. |
| 3 Das nächste Vereinsturnier | 4 / 4 | P01 erwartete bei «nein» automatisch erzeugte Teams (I1). |
| 4 Die ersten Ergebnisse | 4 / 4 | Keine separate Beobachtung dokumentiert. |
| 5 Bei einem anderen Verein mitmachen | 4 / 4 | keine |

Zeitbedarf pro Aufgabe wurde nicht gemessen.
P01 benötigte kurz Unterstützung. Die genaue Aufgabe ist nicht dokumentiert. Die Abschlusszahlen schliessen auch Lösungen mit Hilfe ein.

## Issue-Liste

Schweregrad nach Nielsen: 0 = kein Problem, 1 = kosmetisch, 2 = klein, 3 = gross, 4 = Katastrophe

| ID | Arbeitsschritt | Issue | Quelle | Schweregrad | Entscheid |
|---|---|---|---|---|---|
| I1 | Turnier erstellen 2/3 | Frage «Teams manuell hinzufügen? ja/nein» wird missverstanden: «nein» wird als «Teams automatisch erzeugen» gelesen | P01 | 3 | Ändern, hohe Priorität |
| I2 | Turnier erstellen 1/3 | Begriffe «Liga» und «K.-o.» schwer verständlich | P01 | 2 | Ändern, mittlere Priorität |
| I3 | Registrieren | Passwortregel (mind. 8 Zeichen) erst nach dem Fehler sichtbar | P01 | 2 | Ändern, mittlere Priorität |
| I4 | Einstieg / Login | Erstnutzer versucht sich einzuloggen statt zu registrieren | P02 | 2 | Ändern, mittlere Priorität |
| I5 | Meine Turniere | Turniere mit eigener Teilnahme fehlen unter «Alle» | P01 | 2 | Ändern, mittlere Priorität |
| I6 | Modal «Offene Turniere» | Schliessen-Kreuz nicht zentriert | P04 | 1 | Ändern, tiefe Priorität |
| I7 | Live-Tabelle | Pfeil-Symbol wirkt generisch | P04 | 1 | Ändern, tiefe Priorität |
| I8 | Gesamteindruck | Design fast zu minimalistisch (P01) – widerspricht P04 («wunderschön») | P01 / P04 | 1 | Vorerst nicht ändern |
| I9 | Turnier abgeschlossen | Idee: Animation beim Turniersieger | P03 | – (Idee) | Optional |

## Handlungsempfehlungen (hohe und mittlere Priorität)

- **I1:** Ja/Nein-Frage ersetzen durch zwei klar beschriftete Auswahlkarten, z. B. «Ich trage die Teams selbst ein» und «Teams melden sich selbst mit einem Code an», je mit einem Satz Erklärung
- **I2:** Unter jedem Modus ein Satz Erklärung in Alltagssprache, z. B. «Liga – jedes Team spielt einmal gegen jedes andere»
- **I3:** Passwortregel als Hinweis unter dem Feld anzeigen, bevor ein Fehler entsteht
- **I4:** Auf der Login-Seite «Noch kein Konto? Registrieren» deutlicher hervorheben (z. B. als zweiter Button)
- **I5:** Teilnahmen im Tab «Alle» von «Meine Turniere» mit anzeigen (mit Kennzeichnung «Teilnahme»)

## Methodische Erkenntnis

- Die Testpersonen waren Mitstudierende und nicht die eigentliche Zielgruppe (ehrenamtliche Organisator:innen). Ergebnisse zur Verständlichkeit der Begriffe sind deshalb nur bedingt übertragbar.
- Eine Testperson fand die Aufgabenstellung teilweise unklar. Für einen nächsten Test die Aufgaben vorher mit einer Person probelesen.

## Umsetzung nach der Evaluation

Die Beobachtungen oben beziehen sich auf den Test vom 16.12.2026. Die folgenden Änderungen wurden danach umgesetzt. Beobachtungen zur überarbeiteten Version stehen im Abschnitt [Privater Nachtest mit P05](#privater-nachtest-mit-p05).

| ID | Änderung | Prüffrage für einen Nachtest |
|---|---|---|
| I1 | [Zwei Auswahlkarten](../../src/routes/turnier/%5Bid%5D/teams/+page.svelte) ersetzen «ja» und «nein». Sie erklären, wer die Namen eingibt. | Kann die Person vor dem Weitergehen sagen, wer die Teams erfasst? |
| I2 | Die [Moduswahl](../../src/routes/turnier/neu/+page.svelte) ersetzt das Dropdown durch drei direkt anwählbare Karten mit je einem Satz. Auf breiten Bildschirmen stehen sie nebeneinander, auf dem Handy untereinander. Die Vorschau nennt passend zur Eingabe die Spiele pro Team, die benötigten Siege oder die Gruppengrössen und Qualifikationsplätze. | Welche Variante wählt die Person für den Vereinscup und wie begründet sie ihre Wahl? |
| I3 | Der vorhandene Hinweis auf acht Zeichen steht nun direkt am [Passwortlabel](../../src/routes/registrieren/+page.svelte) und bleibt bei Fehlern sichtbar. | Wird die Mindestlänge vor dem ersten Versuch erkannt? |
| I4 | Auf der [Login-Seite](../../src/routes/login/+page.svelte) hat «Registrieren» einen eigenen Button. | Findet eine neue Person die Kontoerstellung auf Anhieb? |
| I5 | [Meine Turniere](../../src/routes/meine-turniere/+page.svelte) zeigt unter «Alle» auch Teilnahmen mit Teamnamen. | Findet die Person ihr angemeldetes Team ohne Tabwechsel? |
| I6 | In [Offene Turniere](../../src/routes/beitreten/+page.svelte) steht ein zentriertes Kreuz neben «Schliessen». | Ist das Symbol auch auf kleinen Bildschirmen klar erkennbar? |
| I7 | Eine Lupe mit Plus ersetzt den Pfeil neben [Tabelle vergrössern](../../src/routes/turnier/%5Bid%5D/+page.svelte). | Ist die Aktion vor dem Anklicken verständlich? |

Das bestehende Schwarz-Weiss-Design bleibt erhalten (I8). Die Rückmeldungen zum Gesamteindruck fielen unterschiedlich aus.

### Beispiel für die Moduswahl (I2)

Für den Vereinscup aus Aufgabe 3 gilt die Vorgabe, dass jedes Team einmal gegen jedes andere spielt. Genau dieser Satz steht auf der Karte «Liga». Bei vier Teams zeigt die [Vorschau](../../src/lib/tournament-rules.js) sechs Spiele insgesamt und drei Spiele pro Team. So kann die Turnierleitung ihre Auswahl vor dem nächsten Schritt überprüfen.

Die [Tests zur Moduswahl](../../tests/creation-rules.test.js) prüfen die Zahlen für die drei Spielmodi. Im privaten Nachtest verstand P05 den Liga-Modus auf Anhieb.

### Siegerehrung nach dem letzten Resultat (I9)

P03 wünschte sich eine Animation für das Siegerteam. Die [Siegerehrung](../../src/lib/components/Award.svelte) startet beim Turnierabschluss auf der Turnierseite und in der Beameransicht. Beim späteren Öffnen eines abgeschlossenen Turniers bleibt das Ergebnis für den Rückblick aus Aufgabe 2 sofort zugänglich. Das Pokalsymbol «Siegerehrung abspielen» spielt die Szene auf dem jeweiligen Gerät erneut ab.

**Vorschlag für den Nachtest** – Das letzte Resultat bei geöffneter Beameransicht erfassen. Erkennt das Publikum das Siegerteam aus der Distanz? Kann die Turnierleitung die Ehrung auf dem Beamer wiederholen und vorzeitig schliessen? Den Ablauf zusätzlich mit reduzierter Bewegung prüfen.

## Privater Nachtest mit P05

Am 18.12.2026 bearbeitete eine Person aus meinem privaten Umfeld (P05) dieselben fünf Aufgaben. Die Kennzahlen oben beziehen sich weiterhin auf den ursprünglichen Klassentest.

| Aufgabe | Beobachtung |
|---|---|
| 1 – Konto erstellen | P05 begann beim Login. Erst beim Tippen fiel ihr auf, dass sie sich registrieren musste. Ihr erstes Passwort hatte vier Zeichen. Sie korrigierte die Eingabe auf acht Zeichen und schloss die Registrierung ohne Hilfe ab. |
| 2 – Rückblick | P05 ermittelte das richtige Siegerteam ohne Hilfe. |
| 3 – Vereinsturnier vorbereiten | Sie verstand den Liga-Modus auf Anhieb und schloss die gesamte Vorbereitung ohne Hilfe ab. |
| 4 – Erste Ergebnisse | Sie erfasste die Ergebnisse, bestimmte die Tabellenführung und wechselte ohne Hilfe zum nächsten Spieltag. |
| 5 – Beitreten | Sie fügte den Beitrittscode mit Ctrl+V ein. Der Beitritt funktionierte. Ob Hilfe nötig war, wurde für diese Aufgabe nicht festgehalten. |

**Vergleich mit dem Klassentest.** Wie P02 begann P05 beim Login. Wie P01 versuchte sie zuerst ein zu kurzes Passwort. Trotz überarbeiteter Oberfläche kamen beide Einstiegshürden erneut vor. P05 konnte sie selbst überwinden. Die Moduswahl gelang ihr direkt, und auch die Teamerfassung gelang ohne Hilfe. Ihre genaue Erwartung bei der Auswahl der Teamerfassung wurde nicht protokolliert.

**Tabelle.** P05 öffnete die vergrösserte Tabelle über das Plus-Symbol. Sie erwartete, dass der erste Platz wie im Präsentationsmodus farblich hervorgehoben wird. Seit der Umsetzung nach dem Nachtest erscheint Platz 1 in der normalen und der vergrösserten Live-Tabelle als schwarze Zeile mit weisser Fettschrift. [Issue #4](https://github.com/eviandrinker/turnierdino/issues/4) · [Commit `3dafe0e`](https://github.com/eviandrinker/turnierdino/commit/3dafe0e)

**PDF-Spielplan.** P05 lud den Spielplan herunter und beschrieb ihn als «clean». Beim Liga-Turnier mit vier Teams fragte sie, weshalb die Spalte «Gruppe» erscheint, obwohl dort nur «–» steht. Daraus ergibt sich ein konkreter Verbesserungsvorschlag: die Gruppenspalte nur bei Spielplänen mit Gruppenzuordnung anzeigen.
