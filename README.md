# Projektdokumentation - Turnierdino

## Projektübersicht & Zugänge

| Angabe | Inhalt |
|---|---|
| Projekttitel | Turnierdino – Turnier-Manager für Plauschturniere |
| Verfasser/in | Alexander Margraf, WIN.25HS.VZBISa |
| GitHub-Repository | https://github.com/eviandrinker/turnierdino |
| Aktuelle App | https://turnierdino.netlify.app |
| Getestete Version | [Turnierdino auf Netlify](https://turnierdino.netlify.app) · 16.12.2026 · [Commit `7ac333d`](https://github.com/eviandrinker/turnierdino/commit/7ac333d11d32100a457b59e2ddb07c176b7d2a6d) |
| Testzugänge | _TODO: Testkonto, Zugangsdaten über Moodle_ |
| Figma / Referenz-Mockup | [Mockup als PDF](docs/mockup/Prototyp.pdf) · [PowerPoint](docs/mockup/Prototyp.pptx) |
| Weitere Artefakte [Optional] | [KI-Einsatz-Protokoll](ki-einsatz.md) |

## Inhaltsverzeichnis

[Projektübersicht & Zugänge](#projektübersicht--zugänge)

1. [Ausgangslage](#1-ausgangslage)
2. [Lösungsidee](#2-lösungsidee)
3. [Vorgehen & Artefakte](#3-vorgehen--artefakte)
    1. [Understand & Define](#31-understand--define)
    2. [Sketch](#32-sketch)
    3. [Decide](#33-decide)
    4. [Prototype](#34-prototype)
    5. [Validate](#35-validate--usability-evaluation)
4. [Erweiterungen [Optional]](#4-erweiterungen-optional)
5. [Projektorganisation [Optional]](#5-projektorganisation-optional)
6. [KI-Deklaration](#6-ki-deklaration)
7. [Anhang [Optional]](#7-anhang-optional)

## 1. Ausgangslage
- **Problem:** Plauschturniere (Grümpel-, Unihockey-, Jassturniere) werden von Freiwilligen mit Excel oder Papier organisiert. Spielpläne sind aufwendig, Resultate kommen per Zettel, Teams wissen nicht, wann sie spielen.
- **Ziele:** Turnier in wenigen Minuten aufsetzen, Spielplan automatisch, Resultate schnell eintragen, Tabelle sofort aktuell und für alle sichtbar.
- **Primäre Zielgruppe:** Ehrenamtliche Organisator:innen von Plauschturnieren
- **Weitere Stakeholder:** Teams, Zuschauer:innen, Helfer:innen

## 2. Lösungsidee
- **Kernfunktionalität:** Turnier in drei Schritten erstellen (Allgemein, Teams, Ablauf) → Spielplan automatisch (Liga, Gruppen + K.-o., Nur K.-o.) → Resultate pro Spieltag eintragen → Live-Tabelle und Turniersieger
- **Annahmen [Optional]:** Ein automatisch erstellter Spielplan könnte die Vorbereitung gegenüber einer eigenen Excel-Vorlage verkürzen. Eine öffentliche Turnierseite auf dem Handy könnte Rückfragen zu Spielzeiten und Resultaten reduzieren.
- **Abgrenzung [Optional]:** Keine Bezahlung, keine Schiedsrichterplanung, K.-o. nur mit 4, 8 oder 16 Teams

## 3. Vorgehen & Artefakte

### 3.1 Understand & Define
- **Zielgruppenverständnis:** In Woche 8 betrachtete ich drei Alltagssituationen – ein Plauschturnier organisieren, ein passendes Gericht finden und ungenutzte Smartphone-Apps verwalten. Für das Turnier untersuchte ich, welche Informationen die ehrenamtliche Turnierleitung, die Teams und das Publikum benötigen.

| Nutzergruppe | Bedürfnisse | Kontext und Herausforderungen |
|---|---|---|
| Ehrenamtliche Organisator:innen | Mit wenig Zeit und möglichst ohne Zusatzkosten einen Spielplan erstellen, Resultate nachführen und kurzfristig reagieren | Eigene Excel-Vorlagen erfordern Kenntnisse. Auf Papier müssen Ranglisten nachgerechnet werden. Zu prüfen war, wie flexibel bestehende Werkzeuge mit unterschiedlichen Teamzahlen und Spielmodi umgehen. |
| Teams | Das nächste Spiel und die Länge der Pause kennen | Die Informationen müssen zwischen zwei Spielen schnell auffindbar sein. |
| Zuschauer:innen | Ergebnisse und Ranglisten auf dem Handy verfolgen, ohne nachfragen zu müssen | Bei einem Aushang muss man immer wieder vor Ort nachsehen. Eine App-Installation oder eine lange Turniersuche kann den Zugang erschweren. |

#### How Might We

1. Wie können wir Organisator:innen, die nur gelegentlich und meist ehrenamtlich Turniere veranstalten, dabei unterstützen, ein Plauschturnier einfach und effizient zu planen und durchzuführen?
2. Wie können wir Teams ermöglichen, jederzeit einzusehen, wann ihre nächsten Spiele stattfinden und wie lange ihre Pausen dazwischen dauern?
3. Wie können wir Zuschauer:innen die aktuellen Spielresultate und Ranglisten einfach, übersichtlich und in Echtzeit zugänglich machen?

- **Wesentliche Erkenntnisse:** Die Turnierleitung möchte mit wenig Aufwand planen und Resultate erfassen. Teams brauchen die nächsten Spielzeiten und Pausen, das Publikum aktuelle Ranglisten. Daraus entstand die Idee, Spielplan und Resultate auf einer gemeinsamen Weboberfläche zugänglich zu machen. Die KI-Recherche lieferte Hypothesen zu Kosten und Bedienhürden. Wie verbreitet diese Probleme in Schweizer Vereinen sind, blieb offen.

#### Proto-Personas aus Woche 9

Die drei Proto-Personas beschreiben angenommene Nutzungssituationen. Sie sind von den vier Testpersonen der späteren Evaluation zu unterscheiden.

| Person | Situation | Zentrale Herausforderung |
|---|---|---|
| Marco, Vereinsorganisator | Jährliches Grümpelturnier mit 16–24 Teams auf zwei bis drei Plätzen, bisher mit einer Excel-Vorlage | Bei Punktgleichheit möchte er am OK-Tisch schnell erklären können, wer weiterkommt. |
| Sandra, Sportlehrerin | Acht bis zwölf Klassenteams in einer Doppellektion | Die Planung kostet Spielzeit. Sie möchte keine persönlichen Schülerdaten in fremden Apps erfassen. |
| Luca, Organisator eines Firmenanlasses | Erstes Plauschturnier mit sechs bis acht Teams | Er braucht Unterstützung bei der Wahl des Formats und kennt Begriffe wie «Direktbegegnung» nicht. |

### 3.2 Sketch

- **Variantenüberblick:** Die Crazy-8s aus Woche 9 zeigen verschiedene Einstiege und Teilabläufe. Eine Skizze stellt «Turnier erstellen» und das Login in den Mittelpunkt, eine weitere kombiniert Turnierkarten mit einem Suchfeld. Für den Spielbetrieb stehen zwei Perspektiven nebeneinander – die laufende Runde mit Resultaten und Tabelle sowie eine abschliessende Auswertung.
- **Skizzen:** Das fotografierte Blatt in der Wochenabgabe «Methodik» (S. 2) zeigt ausserdem die Anmeldung, die Wahl des Turnierformats und die manuelle Teamerfassung. Die ausgearbeitete Skizze (S. 3) verbindet die einzelnen Ansichten zu einem Ablauf von der Startseite bis zur Turnierauswertung.

#### Rückmeldungen aus der Kleinklasse

| Rückmeldung | Einfluss auf den Entwurf |
|---|---|
| Beide Mitstudierenden begrüssten die Kombination aus Spielplan und Live-Tabelle. | Ich behielt die gemeinsame Ansicht bei. So lässt sich nach einem Resultat direkt ablesen, wie sich die Rangliste verändert. |
| Die erste Rückmeldung betraf die Trennung von Team- und Organisationsaufgaben, fehlende Spaltenüberschriften und eine Bestätigung nach der Anmeldung. | Ich arbeitete die Teamanmeldung und die Turnierverwaltung genauer aus. Für die Tabelle und den Abschluss einer Anmeldung ergaben sich konkrete Hinweise zur Orientierung. |
| Die zweite Rückmeldung lobte die Formatauswahl und fragte, wer Resultate eingibt und wie Teams beitreten. | Ich präzisierte die Einstellungen bei der Erstellung und den Einstieg für Teams. In der heutigen App darf nur die Turnierleitung Resultate ändern. |

### 3.3 Decide

- **Gewählte Variante & Begründung:** Ich entschied mich für eine Turnier-App, die Erstellung, Teamanmeldung und Durchführung verbindet. Ausschlaggebend waren die einfache Bedienung, die Wahl zwischen Liga, K.-o. und Gruppenphase mit K.-o. sowie der direkte Vergleich von Resultaten und Platzierungen. Die beiden Rückmeldungen bestärkten mich vor allem darin, Spielplan und Tabelle zusammen zu zeigen.
- **End-to-End-Ablauf:** Die SOLL-Journey auf Seite 5 der Wochenabgabe beschreibt vier Stationen aus Sicht der Turnierleitung. Die folgenden Ziele und Risiken stammen aus der Planungsphase. Die letzte Spalte zeigt, wie der heutige Prototyp damit umgeht.

| Station | Ziel und erwartetes Erlebnis | Risiko | Umsetzung im Prototyp |
|---|---|---|---|
| Turnier erstellen | Ohne Vorkenntnisse in zwei Minuten starten | Unklare Begriffe führen zur falschen Moduswahl. | Drei Auswahlkarten erklären die Formate. Die zwei Minuten waren ein Ziel und wurden nicht gemessen. |
| Teams und Gruppen | Teams zügig erfassen und den Überblick behalten | Doppelte Namen oder zu kleine Gruppen | Die App prüft Namen und Gruppengrössen. Bei Gruppen mit K.-o. verteilt sie die Teams zufällig. |
| Spielplan generieren | Schnell einen nachvollziehbaren Zeitplan erhalten | Ein Team könnte gleichzeitig auf zwei Feldern eingeplant sein. | Die Planung berücksichtigt die Feldzahl und verhindert parallele Einsätze desselben Teams. |
| Resultate eintragen | Am OK-Tisch sicher erkennen, ob ein Resultat übernommen wurde | Vertauschte Tore oder Unklarheit bei Punktgleichheit | Der Speicherstatus steht beim Spiel. Die Rangierungsregeln stehen unter der Tabelle. |

Die SOLL-Journey sah einen Speicherbutton und eine Vorschau der Endzeit vor. Die App speichert heute automatisch. Die Vorschau erklärt den Modus und die Spielanzahl beziehungsweise die Runden. Eine Endzeit zeigt sie nicht.

- **Mockup:** In Woche 10 reichte ich den [klickbaren PowerPoint-Prototyp](docs/mockup/Prototyp.pptx) als letzte Wochenabgabe ein. Er konkretisiert die Skizze aus Woche 9. Die Turnierleitung legt zuerst den Modus und die Teamzahl fest, wählt dann die Art der Teamerfassung und bestimmt zum Schluss den zeitlichen Ablauf. Spielplan und Live-Tabelle stehen nebeneinander, sodass nach einer Eingabe die Auswirkung auf die Platzierung sichtbar ist.

Die [PDF-Fassung mit 23 Folien](docs/mockup/Prototyp.pdf) dokumentiert die einzelnen Ansichten. Die Folien 2–17 zeigen die Turniererstellung, die Folien 18–20 das Teilen, Suchen und Beitreten. Die Folien 21 und 22 zeigen die Turnieransicht vor und nach dem ersten Resultat. Folie 23 zeigt das Login.

### 3.4 Prototype

#### 3.4.1. Entwurf (Design)
- **Informationsarchitektur:** Die Startseite führt zur Turniererstellung. Über die Kopfzeile sind Suche, Beitritt und Login erreichbar. Angemeldete Personen gelangen dort auch zu «Meine Turniere».
- **User Interface Design:** Die Anwendung übernimmt die Schwarz-Weiss-Gestaltung, die eckigen Felder und die drei nummerierten Schritte aus dem [Mockup](docs/mockup/Prototyp.pdf). Auf der Turnierseite stehen Spiele und Tabelle am Desktop nebeneinander. Auf dem Handy erscheint zuerst die Tabelle.
- **Designentscheidungen:** Das Dropdown auf Folie 3 wurde nach der Evaluation durch drei direkt anwählbare Karten ersetzt. So lassen sich Liga, Gruppen + K.-o. und Nur K.-o. vor der Auswahl vergleichen. Jede Karte erklärt den Modus in einem Satz. Die Zahlen stehen separat in der Vorschau, damit die Karten beim Ändern der Teamzahl ruhig bleiben. Auf Folie 21 stehen alle Begegnungen untereinander. In der App begrenzen Spieltag-Tabs die Liste auf die gewählte Runde. Der Speicherstatus direkt am Spiel zeigt, ob ein Ergebnis bereits übernommen wurde.

##### Vom Mockup zur Anwendung

Die Foliennummern beziehen sich auf die [23 Seiten des ursprünglichen Entwurfs](docs/mockup/Prototyp.pdf). Die mittlere Spalte beschreibt den Grundumfang. Die letzte Spalte verweist auf die zusätzliche Funktion in Kapitel 4.

| Folien | Im Mockup vorgesehen | Ergänzung in der Anwendung |
|---|---|---|
| 1–3 | Startseite, Turniername, Teamzahl und Auswahl aus Liga, Gruppen + K.-o. und Nur K.-o. | Eigene Turniere verwalten und Entwürfe fortsetzen (4.1.5) |
| 4–13 | Art der Teamerfassung wählen, Teams manuell hinzufügen und entfernen | Frühere Teamnamen vorschlagen und ganze Teamlisten übernehmen (4.1.6) |
| 14–17 | Startzeit, Felder und Spieldauer festlegen oder überspringen, Spielplan erstellen | Alle Spieltage als PDF ausgeben (4.1.3) |
| 18 und 20 | Sechsstelligen Code teilen und damit beitreten | QR-Einladung, offene Turniere und eigene Teilnahmen (4.1.2, 4.1.7) |
| 19 | Nach einem Turnier suchen | Ergebnisse nach Status filtern und seitenweise anzeigen (4.1.8) |
| 21–22 | Begegnungen anzeigen, Resultate eintragen und Live-Tabelle ablesen | Spieltage freigeben, automatisch speichern, Korrekturen absichern und Tabelle vergrössern (4.1.9–4.1.13) |
| 21–22 | Turnier am eigenen Gerät verfolgen | Beameransicht und QR-Code für das Publikum (4.1.1, 4.1.2) |
| 23 | Mit bestehendem Konto anmelden | Konto selbst erstellen und Bearbeitung auf die Turnierleitung begrenzen (4.1.4) |

#### 3.4.2. Umsetzung (Technik)
- **Technologie-Stack:** SvelteKit 3 (verbindliche Vorgabe), Svelte 5, JavaScript, MongoDB (`mongodb`), `@sveltejs/adapter-netlify`
- **Tooling:** VS Code, Git/GitHub, MongoDB Atlas und Compass, Netlify, `node:test`
- **Vorgehen bei der Implementierung:** Auf die Turniererstellung folgten der Spielbetrieb, die Benutzerkonten und der Beitritt. Nach der Evaluation kamen unter anderem die Beameransicht und der PDF-Export hinzu. Kapitel 6 beschreibt den KI-Einsatz.
- **Struktur & Komponenten:** Die [Systemarchitektur](docs/architektur/system.md) zeigt den Weg einer Anfrage vom Browser über SvelteKit auf Netlify bis zu MongoDB Atlas. Seiten und API-Routen liegen in `src/routes`, wiederverwendbare Anzeigen in `src/lib/components` und die Datenbankzugriffe in `src/lib/server`.
- **Daten & Schnittstellen:** Das [ER-Diagramm](docs/architektur/datenmodell.md) zeigt die fünf Collections und ihre Beziehungen. Die Turniererstellung nutzt Formularaktionen. Einzelne Ergebnisse werden mit `PATCH /api/matches/[id]` gespeichert.
- **Deployment:** Link siehe «Aktuelle App» in der [Projektübersicht](#projektübersicht--zugänge).
- **Besondere Entscheidungen:** Die Tabelle wird aus den beendeten Spielen berechnet. Dadurch wirken sich Korrekturen direkt auf die Rangfolge aus. Die Turnierleitung sieht eine sofortige Vorschau, das Publikum erhält die gespeicherten Resultate durch periodisches Nachladen.

### 3.5 Validate – Usability-Evaluation

In der Prototyping-Übung an der ZHAW testeten vier Mitstudierende die [veröffentlichte App](https://turnierdino.netlify.app). Die moderierten Tests vor Ort dauerten je rund zehn Minuten. Ziel war herauszufinden, ob die Testpersonen einen Account erstellen, ein Turnier finden, einen Spielplan erstellen, Ergebnisse veröffentlichen und ein Team per Code anmelden können.

Alle vier Personen lösten die Aufgaben 2 bis 5. Für die Registrierung (Aufgabe 1) ist keine separate Erfolgsquote dokumentiert. Ob eine Person bei der Turniervorbereitung oder Ergebniserfassung Hilfe benötigte, ist noch offen. Die Bearbeitungszeit pro Aufgabe wurde nicht gemessen. Da Mitstudierende teilnahmen, lassen sich die Ergebnisse nur bedingt auf ehrenamtliche Organisatorinnen und Organisatoren übertragen.

**Änderungen nach der Evaluation**

- **Turnier erstellen (I1–I2)** – P01 erwartete bei «nein» automatisch erzeugte Teams. Zwei Karten zeigen jetzt, wer die Teamnamen erfasst. Bei der Moduswahl stehen alle drei Spielvarianten mit Erklärung zur Auswahl.
- **Konto und Übersicht (I3–I5)** – Die Mindestlänge steht am Passwortfeld. «Registrieren» hat einen eigenen Button. «Alle» zeigt auch Teilnahmen mit Teamnamen und fasst doppelte Einträge zusammen.
- **Dialoge (I6–I7)** – Ein zentriertes Kreuz ergänzt «Schliessen». Eine Lupe mit Plus ersetzt den Pfeil bei «Tabelle vergrössern».

Das Schwarz-Weiss-Design bleibt erhalten (I8). Die [Auswertung mit Prüffragen](docs/evaluation/auswertung.md#umsetzung-nach-der-evaluation) beschreibt, wie sich die Änderungen in einem Nachtest überprüfen lassen. Dieser steht noch aus.

Die [Auswertung](docs/evaluation/auswertung.md) enthält die fünf Originalaufgaben, Beobachtungen und priorisierten Empfehlungen. Das [Aufgabenblatt](docs/evaluation/aufgaben.md) enthält dieselben fünf Aufgaben ohne Auswertung.

## 4. Erweiterungen [Optional]

Die Abgrenzung folgt dem [Vergleich mit dem Mockup](#vom-mockup-zur-anwendung). Für die Bewertung des Mindestumfangs gelten zusätzlich die verbindlichen Übungen ab Semesterwoche 8.

### 4.1 Software-Erweiterungen

#### 4.1.1 Live-Präsentationsmodus für Beamer

- **Beschreibung & Nutzen:** Die Turnierleitung kann die Spiele und Resultate in der Halle auf einer Leinwand zeigen und gleichzeitig auf dem eigenen Gerät Ergebnisse eintragen. Das Publikum sieht den aktuellen Spieltag, die nächsten Begegnungen und je nach Modus die Live-Tabelle oder den Stand der K.-o.-Runden.
- **Abgrenzung zum Mindestumfang:** Die Turnierseite dient der Verwaltung und der individuellen Abfrage. Die zusätzliche öffentliche Ansicht ist für grössere Distanzen ausgelegt. Sie zeigt grosse Resultate, blendet Navigation und Eingabefelder aus und wechselt bei längeren Listen selbstständig die Seite.
- **Umsetzung:** Sobald ein Spielplan vorliegt, öffnet «Präsentationsmodus» im Turnierkopf einen neuen Tab. Das Info-Symbol daneben erklärt den Zweck. Im sichtbaren Tab werden die Daten alle fünf Sekunden neu geladen. Gruppen und mehrseitige Listen wechseln alle zehn Sekunden. Am Turnierende wird das Siegerteam hervorgehoben. «Vollbild» nutzt die gesamte Bildschirmfläche, «Beenden» führt zur Turnierseite zurück.
- **Nachweise:**
  - [Turnierkopf mit Info-Pop-up](src/lib/components/TournamentHeader.svelte) und [Beameransicht mit Vollbildsteuerung und Aktualisierung](src/routes/turnier/%5Bid%5D/praesentation/+page.svelte)
  - [Serverseitiges Laden](src/routes/turnier/%5Bid%5D/praesentation/+page.server.js) und [Aufbereitung der Spiel- und Tabellenseiten](src/lib/presentation.js)
  - Die [automatisierten Tests](tests/presentation.test.js) prüfen unter anderem die Aufteilung langer Listen, die Darstellung eines 0:0 und die Finalvorschau. Den automatischen Wechsel kann man mit einem Gruppenturnier beobachten, indem man die Präsentation mindestens zehn Sekunden geöffnet lässt.
- **Bezug zur Evaluation:** Der Präsentationsmodus entstand nach der Evaluation vom 16.12.2026. Er erweitert Aufgabe 4 («Die ersten Ergebnisse») um die gemeinsame Anzeige für das Publikum. Die Testpersonen haben diese Ansicht damals noch nicht bewertet.

#### 4.1.2 QR-Codes für Teamanmeldung und Live-Ansicht

- **Beschreibung & Nutzen:** Teams scannen die Einladung und gelangen direkt zur Anmeldung. Zuschauerinnen und Zuschauer können den Spielplan auf dem eigenen Smartphone verfolgen, ohne den Turniernamen suchen zu müssen.
- **Abgrenzung zum Mindestumfang:** Zusätzlich zur Eingabe des sechsstelligen Codes und zur Suche gibt es zwei kontextabhängige QR-Codes. Beide lassen sich als PNG herunterladen, etwa für einen Aushang in der Turnhalle.
- **Umsetzung:** «Code zum Teilen» führt über den QR-Code zu `/beitreten/[id]`. Wer noch nicht angemeldet ist, wird zuerst zum Login geführt. Auf der Turnierseite und im Präsentationsmodus verweist der QR-Code auf `/turnier/[id]`. Die Bibliothek `qrcode` erzeugt das Bild im Browser. Die URL enthält weder den sechsstelligen Beitrittscode noch Anmeldeinformationen.
- **Nachweise:** [QR-Dialog und Download](src/lib/components/TournamentQr.svelte), [Einladungsseite](src/routes/turnier/%5Bid%5D/code/+page.svelte) und [Linkerzeugung](src/lib/tournament-qr.js). Die [Tests](tests/tournament-qr.test.js) prüfen die beiden Zieladressen und das PNG-Format. Ein Bild des Codes allein würde die unterschiedlichen Ziele nicht belegen.
- **Bezug zur Evaluation:** Aufgabe 5 verlangte die Anmeldung per Zahlencode. Die Scan-Option kam nach dem Test hinzu. Ob sie den Beitritt beschleunigt, wurde noch nicht gemessen.

#### 4.1.3 Spielplan als PDF

- **Beschreibung & Nutzen:** Die Turnierleitung kann den gesamten Spielplan ausdrucken, an den Spielfeldern aufhängen und offene Resultate von Hand ergänzen. Der Ausdruck ist auch ohne Internet lesbar.
- **Abgrenzung zum Mindestumfang:** Die Webansicht zeigt einen ausgewählten Spieltag. Das PDF enthält alle Spieltage und den gespeicherten Ergebnisstand zum Zeitpunkt des Downloads.
- **Umsetzung:** «Spielplan als PDF» lädt ein serverseitig mit `pdf-lib` erstelltes A4-Dokument herunter. Die Spiele sind nach Runde geordnet. Jede Zeile enthält Spielnummer, Zeit, Feld, Gruppe, Paarung und Resultat. Offene K.-o.-Plätze behalten ihre Herkunft, etwa «Sieger Spiel 5». Bei einem Seitenumbruch werden die Spaltenüberschriften wiederholt.
- **Nachweise:** Der [Beispielspielplan des Vereinscups](docs/beispiele/spielplan-vereinscup.pdf) zeigt direkt im Druckformat die Resultate 3:1 und 0:0 sowie vier freie Ergebnisfelder. Das Beispiel wurde mit nachgestellten Daten erzeugt. [Download-Route](src/routes/turnier/%5Bid%5D/spielplan.pdf/+server.js), [PDF-Erzeugung](src/lib/server/schedule-pdf.js) und [Tests für A4, Seitenumbrüche und Platzhalter](tests/schedule-pdf.test.js).
- **Bezug zur Evaluation:** In Aufgabe 3 sollten Teams erfahren, wer wann und wo spielt. Der Export ergänzt diese Übersicht um eine Druckversion. Er entstand nach der Evaluation.

#### 4.1.4 Selbstregistrierung und Besitzerrechte

- **Beschreibung & Nutzen:** Die Turnierleitung behält die Kontrolle über Resultate und Ablauf. Das Publikum kann Spiele ohne Konto verfolgen.
- **Abgrenzung zum Mindestumfang:** Folie 23 zeigt das Login. Ergänzt wurden die Registrierung und die Prüfung, wem ein Turnier gehört.
- **Umsetzung:** Nach der [Registrierung](src/routes/registrieren/+page.server.js) oder dem Login ordnet eine Sitzung die Anfrage einem Konto zu. Der Server prüft vor Änderungen die Berechtigung. In der öffentlichen Ansicht erscheinen Resultate als Text.
- **Nachweise:** [Sitzungen](src/lib/server/auth-service.js), [Berechtigungen](src/lib/server/permissions.js) und [Resultat-API](src/routes/api/matches/%5Bid%5D/+server.js). Die [Berechtigungstests](tests/auth.test.js) prüfen auch fremde und unangemeldete Zugriffe, die in einer einzelnen Ansicht nicht erkennbar sind.
- **Bezug zur Evaluation:** Bei Aufgabe 1 wählte P01 zunächst ein zu kurzes Passwort. P02 versuchte zuerst, sich einzuloggen. Daraus entstanden die Empfehlungen I3 und I4.

#### 4.1.5 Persönliche Turnierverwaltung und Entwürfe

- **Beschreibung & Nutzen:** Wer die Vorbereitung unterbricht, findet das Turnier unter «Meine Turniere» wieder und kann beim offenen Schritt weiterarbeiten.
- **Abgrenzung zum Mindestumfang:** Die Folien 2–17 zeigen einen durchgehenden Erstellungsablauf. «Meine Turniere» war bereits in der SOLL-Journey angedacht. Die Erweiterung besteht in den Statusfiltern und der gezielten Wiederaufnahme beim offenen Erstellungsschritt.
- **Umsetzung:** Die Übersicht sortiert eigene Turniere nach Status und Erstelldatum. «Weiter bearbeiten» bestimmt aus der gewählten Teamerfassung, der Anzahl erfasster Teams und den Ablaufdaten den nächsten Schritt.
- **Nachweise:** [Übersicht](src/routes/meine-turniere/+page.svelte), [Sortierung und Zielseite](src/lib/tournament-list.js), [Schrittprüfung](src/lib/tournament-steps.js) und [Tests für unvollständige Turniere](tests/creation-rules.test.js).
- **Bezug zur Evaluation:** Aufgabe 3 umfasste die Vorbereitung eines Vereinscups. Das Unterbrechen und spätere Fortsetzen wurde dabei nicht gesondert geprüft.

#### 4.1.6 Teamvorschläge und Teamimport

- **Beschreibung & Nutzen:** Bei wiederkehrenden Vereinsturnieren kann die Turnierleitung einzelne frühere Teams auswählen oder die Liste des letzten Turniers übernehmen.
- **Abgrenzung zum Mindestumfang:** Auf den Folien 7–13 wird jeder Teamname von Hand erfasst. Die App verwendet zusätzlich Namen aus früheren eigenen Turnieren.
- **Umsetzung:** Bis zu 20 Vorschläge erscheinen nach Häufigkeit und letzter Verwendung sortiert. Bereits erfasste Teams entfallen. Der Import überspringt Duplikate und endet beim Teamlimit.
- **Nachweise:** [Manuelle Teamerfassung](src/routes/turnier/%5Bid%5D/teams/manuell/+page.svelte), [Vorschlagslogik](src/lib/team-suggestions.js) und [Tests mit mehreren Konten und Turnieren](tests/my-tournaments.test.js). Die Tests zeigen, welche Namen bei unterschiedlichen Schreibweisen und bereits vorhandenen Teams übrig bleiben.
- **Bezug zur Evaluation:** In Aufgabe 3 waren vier Teamnamen vorgegeben. Die Wiederverwendung früherer Listen war kein eigenes Testziel.

#### 4.1.7 Offene Turniere und eigene Teilnahmen

- **Beschreibung & Nutzen:** Teams finden Turniere mit freien Plätzen auch ohne Einladung. Unter «Teilnahmen» sehen sie ihre Anmeldung mit Teamnamen und können sich vor der Spielplanerstellung wieder abmelden.
- **Abgrenzung zum Mindestumfang:** Der Beitritt per Zahlencode gehört zu den Folien 18 und 20. Zusätzlich gibt es eine durchsuchbare Liste offener Turniere und eine persönliche Teilnahmeübersicht.
- **Umsetzung:** Der Einstieg erfolgt über den Zahlencode oder die Liste offener Turniere. Der Server prüft den Anmeldestatus, freie Plätze und bestehende Anmeldungen innerhalb einer Transaktion.
- **Nachweise:** [Offene Turniere](src/routes/beitreten/+page.svelte), [Teilnahmen](src/routes/meine-turniere/+page.svelte), [Anmelderegeln](src/lib/registration-rules.js) und [Datenbankzugriff](src/lib/server/db.js). Die [Tests](tests/registration.test.js) prüfen auch abgewiesene Anmeldungen und die öffentlichen Datenfelder.
- **Bezug zur Evaluation:** Alle vier Personen lösten Aufgabe 5 mit dem Zahlencode. Auf Wunsch von P01 zeigt «Alle» auch eigene Teilnahmen mit Teamnamen. Wer ein Turnier zugleich organisiert und daran teilnimmt, sieht eine gemeinsame Karte (I5).

#### 4.1.8 Erweiterte Turniersuche mit Statusfiltern und Seitennavigation

- **Beschreibung & Nutzen:** Wer den Namen eines früheren Turniers kennt, kann den Sieger nachschlagen. Teilnehmende können auch nach offenen oder laufenden Turnieren suchen.
- **Abgrenzung zum Mindestumfang:** Folie 19 zeigt ein Suchfeld. Ergänzt wurden die Kategorien «Offen», «Laufend» und «Abgeschlossen» sowie die Aufteilung längerer Trefferlisten auf mehrere Seiten.
- **Umsetzung:** Die Anwendung kombiniert Namenssuche, Kategorien und Seitennavigation. Sie behandelt Sonderzeichen im Suchtext wörtlich und schliesst Entwürfe aus.
- **Nachweise:** [Suchseite](src/routes/suchen/+page.svelte) und [Suchlogik](src/lib/tournament-search.js). Die [Suchtests](tests/search.test.js) dokumentieren insbesondere die Filtergrenzen und den Umgang mit Sonderzeichen.
- **Bezug zur Evaluation:** P01 nutzte bei Aufgabe 2 das Suchformular, um den Sieger des «World Cup Mini» zu finden.

#### 4.1.9 Spieltag-Navigation und Freigabelogik

- **Beschreibung & Nutzen:** Die Turnierleitung sieht die Begegnungen der laufenden Runde und kann frühere Spieltage gezielt aufrufen.
- **Abgrenzung zum Mindestumfang:** Auf den Folien 21 und 22 erscheinen alle Begegnungen in einer Liste. Die Skizze aus Woche 9 zeigte bereits einen Spieltagwechsel. Die App ergänzt die serverseitige Freigabe und sperrt künftige Runden, solange Resultate fehlen.
- **Umsetzung:** In der Gruppenphase bilden die gleich nummerierten Runden aller Gruppen einen Spieltag. Jede K.-o.-Runde folgt als eigener Spieltag. Der Server erlaubt den Wechsel erst, wenn alle bisherigen Begegnungen beendet sind.
- **Nachweise:** [Spieltag-Tabs](src/lib/components/MatchdayTabs.svelte), [Freigaberegeln](src/lib/matchdays.js) und [Tests der drei Turniermodi](tests/matchdays.test.js).
- **Bezug zur Evaluation:** In Aufgabe 4 sollten die Testpersonen nach den ersten beiden Resultaten mit den nächsten Begegnungen fortfahren. Alle vier lösten die Gesamtaufgabe.

#### 4.1.10 Automatisches Speichern und Synchronisation

- **Beschreibung & Nutzen:** Die Turnierleitung erfasst Resultate direkt neben der Begegnung. Die Tabelle reagiert sofort und Zuschauer erhalten regelmässig den gespeicherten Stand.
- **Abgrenzung zum Mindestumfang:** Folie 21 zeigt einen gemeinsamen Button «Resultate eintragen». In der App wird jedes Spiel einzeln gespeichert. Änderungen anderer Geräte werden im Hintergrund geladen.
- **Umsetzung:** Nach 600 Millisekunden ohne weitere Eingabe wird ein gültiges Resultat gespeichert. Bei Fehlern verwendet die Tabelle wieder den bestätigten Stand. Die sichtbare Turnierseite lädt alle 20 Sekunden nach und schützt gerade bearbeitete Felder.
- **Nachweise:** [Turnierseite](src/routes/turnier/%5Bid%5D/+page.svelte), [Speicherlogik](src/lib/result-editor.js) und [Spieltage](src/lib/matchdays.js). Die [Tests zum Bearbeitungsablauf](tests/result-editor.test.js) bilden zeitliche Abläufe ab, die ein einzelner Screenshot nicht zeigen kann.
- **Bezug zur Evaluation:** Alle vier Personen lösten Aufgabe 4 mit der Ergebniserfassung, dem Ablesen der Tabellenführung und dem Wechsel zum nächsten Spieltag. Die Synchronisation mehrerer Geräte wurde dabei nicht separat gemessen.

#### 4.1.11 Resultatkorrekturen mit Abhängigkeitsschutz

- **Beschreibung & Nutzen:** Die Turnierleitung kann Fehler berichtigen, ohne dadurch bereits ausgetragene K.-o.-Begegnungen nachträglich zu verändern.
- **Abgrenzung zum Mindestumfang:** Die Folien 21 und 22 zeigen die erste Eingabe eines Ergebnisses. Die App prüft zusätzlich, welche späteren Spiele von einer Korrektur abhängen.
- **Umsetzung:** Ändert sich der Sieger eines Halbfinals, wird der Platz im noch offenen Final neu bestimmt. Ist das abhängige Spiel bereits beendet, lehnt der Server die Korrektur ab. Er prüft zudem, ob die Paarung und das bisherige Ergebnis noch dem bearbeiteten Stand entsprechen.
- **Nachweise:** [Resultatlogik](src/lib/server/results.js), [Speicherroute](src/routes/api/matches/%5Bid%5D/+server.js) und [Tests](tests/results.test.js). Die Tests vergleichen den Zustand vor und nach Korrekturen über mehrere Runden.
- **Bezug zur Evaluation:** Aufgabe 4 umfasste die erste Eingabe. Korrekturen nach dem Weiterkommen eines Teams wurden nicht geprüft.

#### 4.1.12 Vergrösserbare Tabelle und Siegeranzeige

- **Beschreibung & Nutzen:** Das Publikum kann die Rangliste vergrössern und bei abgeschlossenen Turnieren das Siegerteam direkt unter dem Titel ablesen.
- **Abgrenzung zum Mindestumfang:** Die Live-Tabelle ist auf den Folien 21 und 22 bereits vorhanden. Hinzu kommen die separate Grossansicht und die Hervorhebung des Turniersiegers.
- **Umsetzung:** «Tabelle vergrössern» öffnet einen Dialog. Bei Abschluss der Liga zählt der erste Tabellenplatz, bei Turnieren mit K.-o.-Phase der Sieg im Final.
- **Nachweise:** [Tabellendialog und Siegerermittlung](src/routes/turnier/%5Bid%5D/+page.svelte), [Siegeranzeige](src/lib/components/TournamentHeader.svelte) und [Tabellenberechnung](src/lib/standings.js).
- **Bezug zur Evaluation:** Aufgabe 2 betraf den Sieger eines früheren Turniers. P03 schlug zusätzlich eine Siegeranimation vor (I9). P04 kommentierte das Symbol der Tabellenvergrösserung (I7).

#### 4.1.13 Animierte Siegerehrung

- **Beschreibung & Nutzen:** Sobald das Siegerteam feststeht, zeigen die Turnierseite und die Beameransicht den Turniernamen, einen goldenen Pokal und den Namen des Siegerteams. Die Turnierleitung kann die Ehrung später über das Pokalsymbol erneut abspielen, etwa wenn alle Teams vor der Leinwand versammelt sind.
- **Abgrenzung zum Mindestumfang:** Die Folien 21 und 22 zeigen den Spielbetrieb. Die Ehrung hebt den Abschluss kurz hervor. Danach bleibt die Siegeranzeige aus Abschnitt 4.1.12 sichtbar.
- **Umsetzung:** Beim Wechsel vom laufenden zum entschiedenen Turnier öffnet sich ein Dialog. Ein SVG-Pokal steigt auf, Konfetti fliegt von beiden Seiten ins Bild und der Teamname erscheint. Sobald das letzte Konfetti aus dem Bild gefallen ist, schliesst sich der Dialog automatisch. «Schliessen» und Escape beenden ihn früher. Bei reduzierter Bewegung im Betriebssystem erscheint die Ehrung für 5,5 Sekunden ohne Animation.
- **Nachweise:** [Siegerehrung](src/lib/components/Award.svelte), [Turnierkopf](src/lib/components/TournamentHeader.svelte) und [Beameransicht](src/routes/turnier/%5Bid%5D/praesentation/+page.svelte). Die [Tests](tests/award.test.js) prüfen die [Startbedingung](src/lib/award.js) über mehrere Live-Aktualisierungen hinweg. Ein einzelnes Standbild kann diesen zeitlichen Ablauf nicht abbilden.
- **Bezug zur Evaluation:** P03 schlug die Animation in der Evaluation vom 16.12.2026 vor (I9). Die Umsetzung entstand danach und wurde noch nicht mit Testpersonen evaluiert.

### 4.2 Weitere Erweiterungen

#### 4.2.1 Eigener KI-Agenten-Skill und AGENTS.md
- **Beschreibung & Nutzen:** Ein Skill legt für Claude Code einen festen Ablauf für jede Code-Änderung fest: vorbereiten, in kleinen Schritten umsetzen, Haltepunkt, Tests und Build, Bericht in festem Format. Der Bericht nennt immer, was **nicht** getestet wurde, damit ich gezielt selbst prüfen kann.
- **Abgrenzung zum Mindestumfang:** Die [AGENTS.md](AGENTS.md) bündelt die Vorgaben zu Technik, Berechtigungen und Tests. Der Skill baut den Agenten-Workflow darüber hinaus gezielt aus.
- **Umsetzung:** Datei `.claude/skills/aenderung-umsetzen/SKILL.md`, abgeleitet aus Problemen im Projekt (abgebrochene Aufträge, ungefragte Änderungen, fehlende Tests mit echter DB). Angewendet beim Aufteilen der Turnier-Seite in Komponenten.
- **Nachweise:**
  - ![Skill wird geladen](docs/screenshots/skill-geladen.png) – Claude Code lädt den Skill und beginnt mit dem Schritt «Vorbereiten».
  - ![Bericht nach Skill-Format](docs/screenshots/skill-bericht.png) – Bericht beim Haltepunkt mit «Umgesetzt», «Geprüft» und «Nicht getestet – bitte selbst prüfen».
  - Datei: [.claude/skills/aenderung-umsetzen/SKILL.md](.claude/skills/aenderung-umsetzen/SKILL.md)
- **Bezug zur Evaluation:** Nein.

#### 4.2.2 Automatisierte Qualitätssicherung

- **Beschreibung & Nutzen:** Wiederholbare Prüfungen helfen, unbeabsichtigte Änderungen an Spielplänen, Resultaten und Tabellen vor der Veröffentlichung zu erkennen.
- **Abgrenzung zum Mindestumfang:** Neben der Evaluation mit Personen werden fachliche Grenzfälle bei jeder erneuten Ausführung mit denselben Eingabedaten geprüft.
- **Umsetzung:** JavaScript-Tests mit `node:test` vergleichen berechnete und erwartete Ergebnisse. Der Befehl `node --test tests/*.test.js` führt die gesamte Suite aus.
- **Nachweise:** Die ausführbaren Testfälle für [Spielpläne](tests/schedule.test.js), [Resultatkorrekturen](tests/results.test.js) und [Tabellen](tests/standings.test.js) enthalten die Eingaben und erwarteten Ergebnisse. Damit lassen sich auch seltene Fälle reproduzieren. Die zugehörige Logik liegt in [schedule.js](src/lib/server/schedule.js), [results.js](src/lib/server/results.js) und [standings.js](src/lib/standings.js).
- **Bezug zur Evaluation:** Die Tests ergänzen die Aufgaben 3 und 4 um fachliche Prüfungen. Sie treffen keine Aussage über die Verständlichkeit der Bedienung.

#### 4.2.3 Strukturierte Versionsverwaltung

- **Beschreibung & Nutzen:** Die Git-Historie zeigt, welche Funktionen bei der Evaluation verfügbar waren und welche später hinzukamen.
- **Abgrenzung zum Mindestumfang:** Git und GitHub sind vorgegeben. Die zusätzliche Struktur besteht aus thematisch abgegrenzten Commits, einheitlichen Präfixen und einem in der Auswertung referenzierten Teststand.
- **Umsetzung:** Präfixe wie `feat:`, `docs:` und `refactor:` unterscheiden Funktionen, Dokumentation und interne Umbauten. Die Auswertung verweist auf den konkreten Commit der getesteten Version.
- **Nachweise:** Die Änderungen für [Präsentationsmodus](https://github.com/eviandrinker/turnierdino/commit/dc86384fc3fa0e031d5f2d9a2e186db9cba87551), [QR-Codes](https://github.com/eviandrinker/turnierdino/commit/7a44b3e833863043b15d2575897b066231cb5f08) und [PDF-Export](https://github.com/eviandrinker/turnierdino/commit/a0215c7bb6c05fc12137ae18365e11c812a42a63) lassen sich einzeln bis zu den betroffenen Dateien und Tests verfolgen. Die verlinkten Änderungen zeigen auch den vollständigen Codeunterschied.
- **Bezug zur Evaluation:** Der [Teststand vom 16.12.2026](docs/evaluation/auswertung.md) liegt vor diesen drei Erweiterungen. Die damaligen Beobachtungen beziehen sich auf diesen früheren Stand.

#### 4.2.4 ER-Diagramm und Datenintegrität

- **Beschreibung & Nutzen:** Das Modell macht sichtbar, wie ein Konto gleichzeitig ein Turnier organisieren und ein Team anmelden kann. Es erklärt auch, warum ein Final schon vor der Qualifikation beider Teams im Spielplan steht.
- **Abgrenzung zum Mindestumfang:** Ergänzend zur Beschreibung der Datenfelder dokumentiert das Diagramm die Anzahl möglicher Beziehungen, optionale Referenzen und die Wirkung zusammengesetzter Indizes.
- **Umsetzung:** Das Modell wurde nach der Implementierung aus den Schreibzugriffen und Indexdefinitionen abgeleitet und als Mermaid-Diagramm versioniert.
- **Nachweise:** [ER-Diagramm mit Beispielen und Indexübersicht](docs/architektur/datenmodell.md), [Turnierdaten](src/lib/server/db.js) und [Sitzungen](src/lib/server/auth-service.js).
- **Bezug zur Evaluation:** Die Unterscheidung zwischen Besitz und Teilnahme erklärt, warum für «Alle» zwei Datenquellen zusammengeführt werden müssen (I5).

#### 4.2.5 Systemarchitektur und Ablauf einer Resultateingabe

- **Beschreibung & Nutzen:** Das Diagramm zeigt, wie die Eingabe der Turnierleitung auf die Geräte des Publikums gelangt und wo Verzögerungen entstehen können.
- **Abgrenzung zum Mindestumfang:** Zusätzlich zur Auflistung der Technologien beschreibt die Analyse die Verteilung von Zuständigkeiten und das Verhalten bei widersprüchlichen Änderungen.
- **Umsetzung:** Die Architektur wurde nachträglich anhand der Deployment-Konfiguration und des Wegs eines Resultats durch Browser, Server und Datenbank rekonstruiert. Beide Diagramme sind direkt in den verlinkten Markdown-Dateien auf GitHub lesbar.
- **Nachweise:** [Architekturdiagramm mit Ablauf des 3:1](docs/architektur/system.md), [Netlify-Konfiguration](vite.config.js) und [Resultat-API](src/routes/api/matches/%5Bid%5D/+server.js).
- **Bezug zur Evaluation:** Das Beispiel greift Aufgabe 4 auf. Es erläutert den technischen Ablauf. Die Verzögerung auf Zuschauergeräten wurde im Test nicht gemessen.

## 5. Projektorganisation [Optional]
- **Repository & Struktur:** Repository-Link siehe [Projektübersicht](#projektübersicht--zugänge). `src/routes` (Seiten, API), `src/lib` (Logik, Komponenten), `src/lib/server` (DB, Auth), `tests`, `docs`
- **Issue-Management:** _TODO_
- **Commit-Praxis:** Ein Commit pro Funktion, Conventional Commits (`feat:`, `docs:`, `chore:`, `refactor:`)

## 6. KI-Deklaration
Im Projekt wurde KI eingesetzt. Laufendes Protokoll: [ki-einsatz.md](ki-einsatz.md)

### 6.1 KI-Tools
- **Eingesetzte Tools**:
  - Claude (Anthropic), Chat, Claude Opus 5.5: Ideenfindung, Recherche, Prompts, Fehlersuche, Textentwürfe
  - OpenAI Codex in VS Code, GPT-6 Astra (light): Implementierung
  - Claude Code, Claude Opus 5.5 (medium): Implementierung
  - ChatGPT (chatgpt.com), GPT-6: Logo
- **Zweck & Umfang**: _TODO_
- **Eigene Leistung (Abgrenzung):** _TODO_

### 6.2 Vorgehen mit KI
- **Arbeitsablauf & Aufgabenverteilung:** _TODO_
- **Prompt-Vorgehen & Kontext:** _TODO_
- **Konfiguration & Werkzeuge:** [AGENTS.md](AGENTS.md), Skill [aenderung-umsetzen](.claude/skills/aenderung-umsetzen/SKILL.md)
- **Prüfung & Überarbeitung:** _TODO_

### 6.3 Reflexion
_TODO_

## 7. Anhang [Optional]
- **Quellen:**
  - SvelteKit / Svelte – MIT
  - [qrcode](https://www.npmjs.com/package/qrcode) – MIT
  - [pdf-lib](https://www.npmjs.com/package/pdf-lib) – MIT
  - MongoDB Node.js Driver – Apache-2.0
  - `@sveltejs/adapter-netlify` – MIT
  - Logo: KI-generiert mit ChatGPT (GPT-6) – Nutzungsbedingungen: https://openai.com/policies/terms-of-use
- **Testskript & Materialien:** [Fünf Testaufgaben](docs/evaluation/aufgaben.md)
- **Rohdaten/Auswertung:** [Anonymisierte Beobachtungen und Auswertung](docs/evaluation/auswertung.md)
