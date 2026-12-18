# Projektdokumentation - Turnierdino

## Projektübersicht & Zugänge

| Angabe | Inhalt |
|---|---|
| Projekttitel | Turnierdino – Turnier-Manager für Plauschturniere |
| Verfasser/in | Alexander Margraf, WIN.25HS.VZBISa |
| GitHub-Repository | https://github.com/eviandrinker/turnierdino |
| Aktuelle App | https://turnierdino.netlify.app |
| Getestete Version | 16.12.2026 · [Commit `7ac333d`](https://github.com/eviandrinker/turnierdino/commit/7ac333d11d32100a457b59e2ddb07c176b7d2a6d) |
| Testzugänge | Die öffentliche Turnieransicht ist ohne Login zugänglich. Die Zugangsdaten zum Testkonto für die Turnierverwaltung werden im Kommentarfeld der Moodle-Abgabe bereitgestellt. |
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
    5. [Validate](#35-validate)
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

Dieses Kapitel fasst die Wochenabgaben zusammen. Die Originale liegen im Repository:

- [Woche 8 – Ideenfindung](docs/wochen%C3%BCbungen/Woche%208%20Ideenfindung%20Prototyping%20Projekt-1.pdf): Problemräume, Problemraumanalyse, How-Might-We-Fragen, Recherche und Erkenntnisse
- [Woche 9 – Methodik](docs/wochen%C3%BCbungen/Woche%209%20-%20Methodik%20.pdf): Proto-Personas, Crazy-8s mit Rückmeldungen, ausgearbeitete Skizze, Reflexion und SOLL-Journey
- [Woche 10 – Mockup](docs/mockup/Prototyp.pdf): klickbarer Prototyp auf 23 Folien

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

In Woche 9 habe ich zuerst mit Crazy-8s verschiedene Einstiege und Teilabläufe skizziert und danach einen Ablauf ausgearbeitet.

| Crazy-8s | Ausgearbeitete Skizze |
|---|---|
| <img src="docs/methodik/crazy8s.jpg" width="300" alt="Crazy-8s mit Turniererstellung, Turnierkarten mit Suche, Teamanmeldung, Spieltag mit Live-Tabelle, Analyse und Teamerfassung"> | <img src="docs/methodik/skizze-ausgearbeitet.jpg" width="500" alt="Ablauf von der Startseite über Erstellung und Teams bis zu Spieltag mit Live-Tabelle und Analyse"> |
| Einzelne Ideen für verschiedene Ansichten | Die Ansichten als zusammenhängender Ablauf |

#### Variantenvergleich

Die wichtigsten Unterschiede, nachträglich am 17.12.2026 aus den beiden Blättern zusammengestellt:

| Frage | Varianten | Entscheid und Grund |
|---|---|---|
| Womit beginnt die App? | **A:** «Turnier erstellen» im Zentrum<br>**B:** Turnierkarten mit Suche | **A**, weil der Einstieg für die Turnierleitung sofort klar ist. Suche und Beitritt aus B sind über die Kopfzeile erreichbar. |
| Wie wird ein Turnier erstellt? | **A:** alles in einem Formular (Crazy-8s)<br>**B:** Schritt für Schritt (ausgearbeitete Skizze) | **B**, weil pro Ansicht weniger zu entscheiden ist. In der App sind es drei nummerierte Schritte. |

#### Rückmeldungen aus der Kleinklasse

| Rückmeldung | Einfluss auf den Entwurf |
|---|---|
| Beide Mitstudierenden begrüssten die Kombination aus Spielplan und Live-Tabelle. | Ich behielt die gemeinsame Ansicht bei. So lässt sich nach einem Resultat direkt ablesen, wie sich die Rangliste verändert. |
| Die erste Rückmeldung betraf die Trennung von Team- und Organisationsaufgaben, fehlende Spaltenüberschriften und eine Bestätigung nach der Anmeldung. | Ich arbeitete die Teamanmeldung und die Turnierverwaltung genauer aus. Für die Tabelle und den Abschluss einer Anmeldung ergaben sich konkrete Hinweise zur Orientierung. |
| Die zweite Rückmeldung lobte die Formatauswahl und fragte, wer Resultate eingibt und wie Teams beitreten. | Ich präzisierte die Einstellungen bei der Erstellung und den Einstieg für Teams. In der heutigen App darf nur die Turnierleitung Resultate ändern. |

### 3.3 Decide

- **Gewählte Variante & Begründung:** Ich entschied mich für eine Turnier-App, die Erstellung, Teamanmeldung und Durchführung verbindet. Ausschlaggebend waren die einfache Bedienung, die Wahl zwischen Liga, K.-o. und Gruppenphase mit K.-o. sowie der direkte Vergleich von Resultaten und Platzierungen. Die beiden Rückmeldungen bestärkten mich vor allem darin, Spielplan und Tabelle zusammen zu zeigen.
- **Verworfene und geänderte Ideen:** Die Skizzen der [Wochenabgabe «Methodik»](docs/wochen%C3%BCbungen/Woche%209%20-%20Methodik%20.pdf) (S. 2 und 3) enthalten Ideen, die ich nicht oder anders umgesetzt habe.

| Idee in der Skizze | Entscheid | Begründung |
|---|---|---|
| «Schnell-Modus» auf der Startseite | weggelassen | Ein einziger Ablauf ist klarer als zwei Wege zum selben Ziel. |
| «Turnier importieren» | weggelassen | Teams aus früheren Turnieren zu übernehmen deckt den Hauptnutzen ab. |
| Teamanmeldung mit Region und Trikotfarbe | nur noch der Teamname | Die Anmeldung geht schneller und erhebt weniger Daten. |
| Eigene Seite «Turnier-Analyse» | keine eigene Seite | Tabelle und Turniersieger stehen direkt in der Turnieransicht. |

- **End-to-End-Ablauf:** Die SOLL-Journey auf Seite 5 der [Wochenabgabe «Methodik»](docs/wochen%C3%BCbungen/Woche%209%20-%20Methodik%20.pdf) beschreibt vier Stationen aus Sicht der Turnierleitung. Die folgenden Ziele und Risiken stammen aus der Planungsphase. Die letzte Spalte zeigt, wie der heutige Prototyp damit umgeht.

| Station | Ziel und erwartetes Erlebnis | Risiko | Umsetzung im Prototyp |
|---|---|---|---|
| Turnier erstellen | Ohne Vorkenntnisse in zwei Minuten starten | Unklare Begriffe führen zur falschen Moduswahl. | Drei Auswahlkarten erklären die Formate. Die zwei Minuten waren ein Ziel und wurden nicht gemessen. |
| Teams und Gruppen | Teams zügig erfassen und den Überblick behalten | Doppelte Namen oder zu kleine Gruppen | Die App prüft Namen und Gruppengrössen. Bei Gruppen mit K.-o. verteilt sie die Teams zufällig. |
| Spielplan generieren | Schnell einen nachvollziehbaren Zeitplan erhalten | Ein Team könnte gleichzeitig auf zwei Feldern eingeplant sein. | Die Planung berücksichtigt die Feldzahl und verhindert parallele Einsätze desselben Teams. |
| Resultate eintragen | Am OK-Tisch sicher erkennen, ob ein Resultat übernommen wurde | Vertauschte Tore oder Unklarheit bei Punktgleichheit | Der Speicherstatus steht beim Spiel. Die Rangierungsregeln stehen unter der Tabelle. |

Die SOLL-Journey sah einen Speicherbutton und eine Vorschau der Endzeit vor. Die App speichert heute automatisch. Die Vorschau erklärt den Modus und die Spielanzahl beziehungsweise die Runden. Eine Endzeit zeigt sie nicht.

- **Mockup:** In Woche 10 reichte ich den klickbaren PowerPoint-Prototyp (siehe [Projektübersicht](#projektübersicht--zugänge)) als letzte Wochenabgabe ein. Er konkretisiert die Skizze aus Woche 9. Die Turnierleitung legt zuerst den Modus und die Teamzahl fest, wählt dann die Art der Teamerfassung und bestimmt zum Schluss den zeitlichen Ablauf. Spielplan und Live-Tabelle stehen nebeneinander, sodass nach einer Eingabe die Auswirkung auf die Platzierung sichtbar ist.

Die PDF-Fassung mit 23 Folien dokumentiert die einzelnen Ansichten. Die Folien 2–17 zeigen die Turniererstellung, die Folien 18–20 das Teilen, Suchen und Beitreten. Die Folien 21 und 22 zeigen die Turnieransicht vor und nach dem ersten Resultat. Folie 23 zeigt das Login.

| Mockup · Folie 3 | Mockup · Folie 21 |
|---|---|
| ![Moduswahl per Dropdown](docs/methodik/modus.png) | ![Resultatfelder neben der Live-Tabelle](docs/methodik/turnier.png) |
| Das Dropdown zeigt die drei Formate. Die später ergänzten Erklärungen fehlen hier noch. | Ein gemeinsamer Button speichert die Resultate. Rechts steht die Rangliste. |

### 3.4 Prototype

#### 3.4.1. Entwurf (Design)
- **Informationsarchitektur:** Die Startseite führt zur Turniererstellung. Über die Kopfzeile sind Suche, Beitritt und Login erreichbar. Angemeldete Personen gelangen dort auch zu «Meine Turniere».
- **User Interface Design:** Die Anwendung übernimmt die Schwarz-Weiss-Gestaltung, die eckigen Felder und die drei nummerierten Schritte aus dem [Mockup](docs/mockup/Prototyp.pdf). Auf der Turnierseite stehen Spiele und Tabelle am Desktop nebeneinander. Auf dem Handy erscheint zuerst die Tabelle.
- **Designentscheidungen:** Das Dropdown auf Folie 3 wurde nach der Evaluation durch drei direkt anwählbare Karten ersetzt. So lassen sich Liga, Gruppen + K.-o. und Nur K.-o. vor der Auswahl vergleichen. Jede Karte erklärt den Modus in einem Satz. Die Zahlen stehen separat in der Vorschau, damit die Karten beim Ändern der Teamzahl ruhig bleiben. Auf Folie 21 stehen alle Begegnungen untereinander. In der App begrenzen Spieltag-Tabs die Liste auf die gewählte Runde. Der Speicherstatus direkt am Spiel zeigt, ob ein Ergebnis bereits übernommen wurde.
- **Turniersuche:** Folie 19 zeigt ein Suchfeld. Die [Suchseite](src/routes/suchen/+page.svelte) ergänzt die Kategorien «Offen», «Laufend» und «Abgeschlossen» sowie eine Seitennavigation. Die [Suchlogik](src/lib/tournament-search.js) behandelt Sonderzeichen wörtlich und schliesst Entwürfe aus, was die [Suchtests](tests/search.test.js) prüfen.
- **Offene Turniere und Teilnahmen:** Neben dem Zahlencode der Folien 18 und 20 gibt es eine durchsuchbare [Liste offener Turniere](src/routes/beitreten/+page.svelte). Unter [«Teilnahmen»](src/routes/meine-turniere/+page.svelte) sehen Teams ihre Anmeldung und können sich vor der Spielplanerstellung abmelden. Der Server prüft Anmeldestatus, freie Plätze und doppelte Anmeldungen in einer Transaktion ([Anmelderegeln](src/lib/registration-rules.js), [Tests](tests/registration.test.js)).
- **Tabelle und Siegeranzeige:** «Tabelle vergrössern» öffnet die Rangliste auf der [Turnierseite](src/routes/turnier/%5Bid%5D/+page.svelte) in einem Dialog. Die Lupe ersetzt seit der Evaluation den Pfeil (I7). Bei abgeschlossenen Turnieren steht das Siegerteam im [Turnierkopf](src/lib/components/TournamentHeader.svelte). In der Liga zählt der erste Tabellenplatz, bei Turnieren mit K.-o.-Phase der Sieg im Final.

##### Screenshots der fertigen Anwendung

Die Bilder folgen den Workflows, von der Startseite über die Erstellung bis zum Spielbetrieb und zum Beitritt. Sie zeigen Testdaten.

###### Einstieg und Konto

| Startseite | Login |
|---|---|
| ![Startseite mit der Schaltfläche Turnier erstellen](docs/screenshots/seite/start.png) | ![Login mit E-Mail, Passwort und Schaltfläche Registrieren](docs/screenshots/seite/login.png) |
| Der wichtigste Einstieg «Turnier erstellen» steht in der Mitte. Suche, Beitritt und «Meine Turniere» liegen in der Kopfzeile. | Wer noch kein Konto hat, findet die Registrierung als eigene Schaltfläche (I4). |

###### Turnier erstellen in drei Schritten

| 1/3 Allgemein | 2/3 Wer trägt die Teams ein? |
|---|---|
| ![Schritt 1 mit Turniername, drei Moduskarten und Teamzahl](docs/screenshots/seite/erstellen-1.png) | ![Schritt 2 mit zwei Auswahlkarten zur Teamerfassung](docs/screenshots/seite/erstellen-2.png) |
| Jede Moduskarte erklärt das Format in einem Satz. Die Vorschau nennt die Anzahl Spiele. | Die Turnierleitung erfasst die Teams selbst oder lässt sie sich anmelden (I1). |

| 2/3 Teams erfassen | 3/3 Ablauf |
|---|---|
| ![Drei von vier Teams erfasst, mit Schaltflächen zum Hinzufügen und Entfernen](docs/screenshots/seite/erstellen-3.png) | ![Schritt 3 mit Startzeit, Spielfeldern und Spieldauer](docs/screenshots/seite/erstellen-4.png) |
| Der Zähler zeigt den Stand. «weiter» bleibt grau, solange Teams fehlen. | Startzeit, Felder und Spieldauer lassen sich anpassen oder mit Standardwerten überspringen. |

###### Spielbetrieb

| Spielplan vor dem ersten Resultat | Nach dem zweiten Spieltag |
|---|---|
| ![Turnierseite mit Spieltag 1, leeren Resultatfeldern und Tabelle](docs/screenshots/seite/turnier.png) | ![Gespeicherte Resultate, Schaltfläche Nächster Spieltag und aktualisierte Tabelle](docs/screenshots/seite/turnier-2.png) |
| Die Spiele des Spieltags stehen mit Zeit und Feld neben der Live-Tabelle. | «Gespeichert» bestätigt jedes Resultat. Sind alle Spiele eingetragen, erscheint «Nächster Spieltag». |

Auf dem Handy steht die Tabelle vor den Spielen:

<img src="docs/screenshots/seite/turnier-mobile.png" width="300" alt="Mobile Turnierseite mit Spieltag-Tabs, Live-Tabelle und Spielen">

###### Beitreten, Suchen und eigene Turniere

| Turnier beitreten | Turnier suchen |
|---|---|
| ![Sechs Eingabefelder für den Zahlencode](docs/screenshots/seite/beitreten.png) | ![Suchergebnisse für TEST, unterteilt in offene und laufende Turniere](docs/screenshots/seite/suchen.png) |
| Der sechsstellige Code wird Ziffer für Ziffer eingegeben. Darunter führt ein Link zu den offenen Turnieren. | Die Suche funktioniert ohne Konto und trennt offene von laufenden Turnieren. |

**Meine Turniere**

<img src="docs/screenshots/seite/meine-turnier.png" width="600" alt="Übersicht der eigenen Turniere mit Statusfiltern">

Die Übersicht filtert nach Status und Teilnahmen und führt zur Erstellung eines neuen Turniers.

##### Zwei Ansichten der fertigen Anwendung

| Vorbereitung am Schreibtisch | Anzeige in der Turnhalle |
|---|---|
| ![Manuelle Teamerfassung mit drei Vorschlägen und Listenimport](docs/screenshots/erweiterungen/teamvorschlaege.png) | ![Abgeschlossener Svelte Cup mit Spieltag 3 und Live-Tabelle](docs/screenshots/erweiterungen/praesentationsmodus_01.png) |
| Der Zähler zeigt, wie viele Teams noch fehlen. Unter dem Eingabefeld stehen frühere Teams zur Auswahl. | Die Beameransicht stellt die letzten Resultate und die Rangliste nebeneinander. Der schwarze Balken hebt das Siegerteam hervor. |

##### Vom Mockup zur Anwendung

Die Foliennummern beziehen sich auf die [23 Seiten des ursprünglichen Entwurfs](docs/mockup/Prototyp.pdf). Die mittlere Spalte beschreibt den Grundumfang. Die letzte Spalte nennt die Ergänzungen und verweist auf ihre Beschreibung in Kapitel 3.4 oder 4.

| Folien | Im Mockup vorgesehen | Ergänzung in der Anwendung |
|---|---|---|
| 1–3 | Startseite, Turniername, Teamzahl und Auswahl aus Liga, Gruppen + K.-o. und Nur K.-o. | Eigene Turniere verwalten und Entwürfe fortsetzen (4.1.4) |
| 4–13 | Art der Teamerfassung wählen, Teams manuell hinzufügen und entfernen | Frühere Teamnamen vorschlagen und ganze Teamlisten übernehmen (4.1.5) |
| 14–17 | Startzeit, Felder und Spieldauer festlegen oder überspringen, Spielplan erstellen | Alle Spieltage als PDF ausgeben (4.1.3) |
| 18 und 20 | Sechsstelligen Code teilen und damit beitreten | QR-Einladung, offene Turniere und eigene Teilnahmen (4.1.2, 3.4.1) |
| 19 | Nach einem Turnier suchen | Ergebnisse nach Status filtern und seitenweise anzeigen (3.4.1) |
| 21–22 | Begegnungen anzeigen, Resultate eintragen und Live-Tabelle ablesen | Spieltage freigeben (3.4.2), automatisch speichern (4.1.6), Korrekturen absichern (3.4.2), Tabelle vergrössern (3.4.1) und Siegerteam ehren (4.1.7) |
| 21–22 | Turnier am eigenen Gerät verfolgen | Beameransicht und QR-Code für das Publikum (4.1.1, 4.1.2) |
| 23 | Mit bestehendem Konto anmelden | Konto selbst erstellen und Bearbeitung auf die Turnierleitung begrenzen (3.4.2) |

#### 3.4.2. Umsetzung (Technik)
- **Technologie-Stack:** SvelteKit 3 (verbindliche Vorgabe), Svelte 5, JavaScript, MongoDB (`mongodb`), `@sveltejs/adapter-netlify`
- **Tooling:** VS Code, Git/GitHub, MongoDB Atlas und Compass, Netlify, `node:test`
- **Vorgehen bei der Implementierung:** Auf die Turniererstellung folgten der Spielbetrieb, die Benutzerkonten und der Beitritt. Nach der Evaluation kamen unter anderem die Beameransicht und der PDF-Export hinzu. Kapitel 6 beschreibt den KI-Einsatz.
- **Konten und Besitzerrechte:** Folie 23 zeigt das Login, ergänzt wurde die [Registrierung](src/routes/registrieren/+page.server.js). [Sitzungen](src/lib/server/auth-service.js) ordnen Anfragen einem Konto zu, und der Server prüft vor jeder Änderung die [Berechtigung](src/lib/server/permissions.js). Das Publikum verfolgt Spiele ohne Konto und sieht Resultate nur als Text. Die [Berechtigungstests](tests/auth.test.js) prüfen auch fremde und unangemeldete Zugriffe.
- **Spieltage und Freigabe:** Die [Spieltag-Tabs](src/lib/components/MatchdayTabs.svelte) greifen den Spieltagwechsel aus der Skizze von Woche 9 auf. In der Gruppenphase bilden die gleich nummerierten Runden aller Gruppen einen Spieltag, jede K.-o.-Runde folgt als eigener. Der Server gibt den nächsten Spieltag erst frei, wenn alle bisherigen Begegnungen beendet sind ([Freigaberegeln](src/lib/matchdays.js), [Tests der drei Modi](tests/matchdays.test.js)).
- **Resultatkorrekturen:** Ändert sich der Sieger eines Halbfinals, wird der Platz im offenen Final neu bestimmt. Ist das abhängige Spiel schon beendet, lehnt der Server die Korrektur ab ([Resultatlogik](src/lib/server/results.js), [Tests](tests/results.test.js)).
- **Struktur & Komponenten:** Die [Systemarchitektur](docs/architektur/system.md) zeigt den Weg einer Anfrage vom Browser über SvelteKit auf Netlify bis zu MongoDB Atlas. Seiten und API-Routen liegen in `src/routes`, wiederverwendbare Anzeigen in `src/lib/components` und die Datenbankzugriffe in `src/lib/server`.
- **Daten & Schnittstellen:** Das [ER-Diagramm](docs/architektur/datenmodell.md) zeigt die fünf fachlichen Collections und ihre Beziehungen. Dazu kommt die technische Collection `loginAttempts` für die Login-Sperre (4.2.6). Die Turniererstellung nutzt Formularaktionen. Einzelne Ergebnisse werden mit `PATCH /api/matches/[id]` gespeichert.
- **Deployment:** Link siehe «Aktuelle App» in der [Projektübersicht](#projektübersicht--zugänge).
- **Besondere Entscheidungen:** Die Tabelle wird aus den beendeten Spielen berechnet. Dadurch wirken sich Korrekturen direkt auf die Rangfolge aus. Die Turnierleitung sieht eine sofortige Vorschau, das Publikum erhält die gespeicherten Resultate durch periodisches Nachladen.

### 3.5 Validate

- **Getestete Version:** Klassentest mit P01–P04 vom 16.12.2026, Stand `7ac333d`. Siehe [Projektübersicht](#projektübersicht--zugänge). Die aktuelle App enthält inzwischen weitere Änderungen.
- **Ziele der Prüfung:** Finden neue Nutzerinnen und Nutzer ein Turnier und dessen Sieger? Können sie ein Turnier vorbereiten, Ergebnisse publizieren und ein Team per Code anmelden?
- **Vorgehen:** Moderierte Einzeltests vor Ort in der Prototyping-Übung der ZHAW. Die Teilnehmenden erhielten schriftliche Aufgaben. Pro Person standen ungefähr zehn Minuten zur Verfügung.
- **Stichprobe:** Vier Mitstudierende (P01–P04). Die Ergebnisse lassen sich nur bedingt auf ehrenamtliche Turnierleitungen übertragen.
- **Aufgaben/Szenarien:** [Vollständiges Aufgabenblatt](docs/evaluation/aufgaben.md) mit Registrierung, Rückblick auf den World Cup Mini, Vorbereitung des Vereinscups, Resultaterfassung und Beitritt per Code.
- **Kennzahlen & Beobachtungen:** Alle vier Personen lösten die Aufgaben 2 bis 5. Für Aufgabe 1 fehlt eine separate Erfolgsquote. P01 benötigte kurz Hilfe. Die genaue Aufgabe wurde nicht festgehalten. Die Bearbeitungszeit pro Aufgabe wurde nicht gemessen.
- **Nachweise:** [Anonymisierte Beobachtungen, Kennzahlen und Issue-Liste](docs/evaluation/auswertung.md) sowie [Änderungen und Prüffragen](docs/evaluation/auswertung.md#umsetzung-nach-der-evaluation).
- **Zusammenfassung der Resultate:** P01 erwartete bei «nein» automatisch erzeugte Teams und fand die Namen der Spielmodi schwer verständlich. P02 versuchte zuerst, sich anzumelden. P03 regte eine Siegerehrung an. Die Rückmeldungen zur minimalistischen Gestaltung fielen unterschiedlich aus.
- **Abgeleitete Verbesserungen:**
  - **Hoch (I1)** – Zwei Auswahlkarten benennen jetzt, wer die Teams erfasst. Die bisherige Frage konnte dazu führen, dass die Turnierleitung den falschen Ablauf wählte.
  - **Mittel (I2–I5)** – Kurze Moduserklärungen, eine sichtbare Passwortregel und ein eigener Registrierungsbutton erleichtern den Einstieg. «Alle» zeigt auch eigene Teilnahmen mit dem Teamnamen.
  - **Niedrig (I6–I8)** – Das Schliessen-Symbol wurde ausgerichtet und der Pfeil durch eine Lupe ersetzt. Das Schwarz-Weiss-Design blieb wegen der unterschiedlichen Rückmeldungen erhalten.
  - **Zusatzidee (I9)** – Die animierte Siegerehrung ist in Kapitel 4.1.7 beschrieben.

**Privater Nachtest:** Am 18.12.2026 bearbeitete P05 alle fünf Aufgaben. Sie verstand den Liga-Modus sofort. Beim Einstieg begann sie zunächst beim Login und korrigierte ihr zu kurzes Passwort selbst. Sie wünschte sich eine Hervorhebung des ersten Tabellenplatzes und hinterfragte die leere Gruppenspalte im Liga-PDF. [Beobachtungen zu allen fünf Aufgaben](docs/evaluation/auswertung.md#privater-nachtest-mit-p05)

## 4. Erweiterungen [Optional]

Die Abgrenzung folgt dem [Vergleich mit dem Mockup](#vom-mockup-zur-anwendung). Für die Bewertung des Mindestumfangs gelten zusätzlich die verbindlichen Übungen ab Semesterwoche 8. Kleinere Ergänzungen zum Grundumfang sind in Kapitel 3.4 beschrieben.

### 4.1 Software-Erweiterungen

#### 4.1.1 Live-Präsentationsmodus für Beamer

- **Beschreibung & Nutzen:** Die Turnierleitung kann die Spiele und Resultate in der Halle auf einer Leinwand zeigen und gleichzeitig auf dem eigenen Gerät Ergebnisse eintragen. Das Publikum sieht den aktuellen Spieltag, die nächsten Begegnungen und je nach Modus die Live-Tabelle oder den Stand der K.-o.-Runden.
- **Abgrenzung zum Mindestumfang:** Die Turnierseite dient der Verwaltung und der individuellen Abfrage. Die zusätzliche öffentliche Ansicht ist für grössere Distanzen ausgelegt. Sie zeigt grosse Resultate, blendet Navigation und Eingabefelder aus und wechselt bei längeren Listen selbstständig die Seite.
- **Umsetzung:** Sobald ein Spielplan vorliegt, öffnet «Präsentationsmodus» im Turnierkopf einen neuen Tab. Das Info-Symbol daneben erklärt den Zweck. Im sichtbaren Tab werden die Daten alle fünf Sekunden neu geladen. Gruppen und mehrseitige Listen wechseln alle zehn Sekunden. Am Turnierende wird das Siegerteam hervorgehoben. «Vollbild» nutzt die gesamte Bildschirmfläche, «Beenden» führt zur Turnierseite zurück.
- **Nachweise:**
  - [Turnierkopf mit Info-Pop-up](src/lib/components/TournamentHeader.svelte) und [Beameransicht mit Vollbildsteuerung und Aktualisierung](src/routes/turnier/%5Bid%5D/praesentation/+page.svelte)
  - [Serverseitiges Laden](src/routes/turnier/%5Bid%5D/praesentation/+page.server.js) und [Aufbereitung der Spiel- und Tabellenseiten](src/lib/presentation.js)
  - Die [automatisierten Tests](tests/presentation.test.js) prüfen unter anderem die Aufteilung langer Listen, die Darstellung eines 0:0 und die Finalvorschau. Den automatischen Wechsel kann man mit einem Gruppenturnier beobachten, indem man die Präsentation mindestens zehn Sekunden geöffnet lässt.
  - Beim [Svelte Cup](docs/screenshots/erweiterungen/praesentationsmodus_01.png) zeigt die Leinwand links beide Spiele des dritten Spieltags und rechts die Tabelle. Svelte und Alexander haben je sechs Punkte. Die bessere Tordifferenz entscheidet für Svelte.

    ![Beameransicht des Svelte Cups mit Siegerbalken, Spieltag 3 und Live-Tabelle](docs/screenshots/erweiterungen/praesentationsmodus_01.png)

  - Gestartet wird die Ansicht im Turnierkopf. Dort stehen «Präsentationsmodus» und das Info-Symbol neben PDF-Download und QR-Code.

    ![Turnierkopf mit den Schaltflächen Spielplan als PDF, QR-Code und Präsentationsmodus](docs/screenshots/erweiterungen/praesentationsmodus_02.png)

- **Bezug zur Evaluation:** Nein.

#### 4.1.2 QR-Codes für Teamanmeldung und Live-Ansicht

- **Beschreibung & Nutzen:** Teams scannen die Einladung und gelangen direkt zur Anmeldung. Zuschauerinnen und Zuschauer können den Spielplan auf dem eigenen Smartphone verfolgen, ohne den Turniernamen suchen zu müssen.
- **Abgrenzung zum Mindestumfang:** Zusätzlich zur Eingabe des sechsstelligen Codes und zur Suche gibt es zwei kontextabhängige QR-Codes. Beide lassen sich als PNG herunterladen, etwa für einen Aushang in der Turnhalle.
- **Umsetzung:** «Code zum Teilen» führt über den QR-Code zu `/beitreten/[id]`. Wer noch nicht angemeldet ist, wird zuerst zum Login geführt. Auf der Turnierseite und im Präsentationsmodus verweist der QR-Code auf `/turnier/[id]`. Die Bibliothek `qrcode` erzeugt das Bild im Browser. Die URL enthält weder den sechsstelligen Beitrittscode noch Anmeldeinformationen.
- **Nachweise:** [QR-Dialog und Download](src/lib/components/TournamentQr.svelte), [Einladungsseite](src/routes/turnier/%5Bid%5D/code/+page.svelte) und [Linkerzeugung](src/lib/tournament-qr.js). Die [Tests](tests/tournament-qr.test.js) prüfen die beiden Zieladressen und das PNG-Format. Ein Bild des Codes allein würde die unterschiedlichen Ziele nicht belegen.
  - Die beiden Dialoge unterscheiden das Ziel bereits im Titel. Links führt der Code zur öffentlichen Turnierseite, rechts zur Teamanmeldung nach dem Login. Beide Codes lassen sich als PNG herunterladen.

    | Publikum | Teams |
    |---|---|
    | ![Turnier live verfolgen mit QR-Code](docs/screenshots/erweiterungen/qr-code.png) | ![Team anmelden mit QR-Code](docs/screenshots/erweiterungen/qr-code2.png) |

- **Bezug zur Evaluation:** Nein.

#### 4.1.3 Spielplan als PDF

- **Beschreibung & Nutzen:** Die Turnierleitung kann den gesamten Spielplan ausdrucken, an den Spielfeldern aufhängen und offene Resultate von Hand ergänzen. Der Ausdruck ist auch ohne Internet lesbar.
- **Abgrenzung zum Mindestumfang:** Die Webansicht zeigt einen ausgewählten Spieltag. Das PDF enthält alle Spieltage und den gespeicherten Ergebnisstand zum Zeitpunkt des Downloads.
- **Umsetzung:** «Spielplan als PDF» lädt ein serverseitig mit `pdf-lib` erstelltes A4-Dokument herunter. Die Spiele sind nach Runde geordnet. Jede Zeile enthält Spielnummer, Zeit, Feld, Gruppe, Paarung und Resultat. Offene K.-o.-Plätze behalten ihre Herkunft, etwa «Sieger Spiel 5». Bei einem Seitenumbruch werden die Spaltenüberschriften wiederholt.
- **Nachweise:** Das Beispiel zeigt direkt im Druckformat die Resultate 3:1 und 0:0 sowie vier freie Ergebnisfelder. Es wurde mit nachgestellten Daten erzeugt. [Download-Route](src/routes/turnier/%5Bid%5D/spielplan.pdf/+server.js), [PDF-Erzeugung](src/lib/server/schedule-pdf.js) und [Tests für A4, Seitenumbrüche und Platzhalter](tests/schedule-pdf.test.js).
  - [Spielplan des Vereinscups öffnen](docs/beispiele/spielplan-vereinscup.pdf) oder auf die Vorschau klicken.

    <a href="docs/beispiele/spielplan-vereinscup.pdf"><img src="docs/beispiele/spielplan-vereinscup.png" width="600" alt="Gedruckter Spielplan des Vereinscups mit drei Spieltagen und freien Resultatfeldern"></a>

- **Bezug zur Evaluation:** Nein.

#### 4.1.4 Persönliche Turnierverwaltung und Entwürfe

- **Beschreibung & Nutzen:** Wer die Vorbereitung unterbricht, findet das Turnier unter «Meine Turniere» wieder und kann beim offenen Schritt weiterarbeiten.
- **Abgrenzung zum Mindestumfang:** Die Folien 2–17 zeigen einen durchgehenden Erstellungsablauf. «Meine Turniere» war bereits in der SOLL-Journey angedacht. Die Erweiterung besteht in den Statusfiltern und der gezielten Wiederaufnahme beim offenen Erstellungsschritt.
- **Umsetzung:** Die Übersicht sortiert eigene Turniere nach Status und Erstelldatum. «Weiter bearbeiten» bestimmt aus der gewählten Teamerfassung, der Anzahl erfasster Teams und den Ablaufdaten den nächsten Schritt.
- **Nachweise:** [Übersicht](src/routes/meine-turniere/+page.svelte), [Sortierung und Zielseite](src/lib/tournament-list.js), [Schrittprüfung](src/lib/tournament-steps.js) und [Tests für unvollständige Turniere](tests/creation-rules.test.js).
  - Der Filter «Entwürfe» zeigt das unfertige Turnier mit Modus, Teamzahl und Erstelldatum. «Weiter bearbeiten» führt zum offenen Schritt.

    ![Meine Turniere mit dem Filter Entwürfe und der Schaltfläche Weiter bearbeiten](docs/screenshots/erweiterungen/meine-turniere.png)

- **Bezug zur Evaluation:** Nein.

#### 4.1.5 Teamvorschläge und Teamimport

- **Beschreibung & Nutzen:** Bei wiederkehrenden Vereinsturnieren kann die Turnierleitung einzelne frühere Teams auswählen oder die Liste des letzten Turniers übernehmen.
- **Abgrenzung zum Mindestumfang:** Auf den Folien 7–13 wird jeder Teamname von Hand erfasst. Die App verwendet zusätzlich Namen aus früheren eigenen Turnieren.
- **Umsetzung:** Bis zu 20 Vorschläge erscheinen nach Häufigkeit und letzter Verwendung sortiert. Bereits erfasste Teams entfallen. Der Import überspringt Duplikate und endet beim Teamlimit.
- **Nachweise:** [Manuelle Teamerfassung](src/routes/turnier/%5Bid%5D/teams/manuell/+page.svelte), [Vorschlagslogik](src/lib/team-suggestions.js) und [Tests mit mehreren Konten und Turnieren](tests/my-tournaments.test.js). Die Tests zeigen, welche Namen bei unterschiedlichen Schreibweisen und bereits vorhandenen Teams übrig bleiben.
  - In der Teamerfassung stehen drei einzelne Namen zur Auswahl. Der schwarze Button darunter übernimmt die Liste des letzten Turniers. So lassen sich einzelne Rückkehrer und ganze Teamlisten getrennt erfassen.

    ![Teamerfassung mit drei Vorschlägen aus früheren Turnieren und Übernahme der letzten Teamliste](docs/screenshots/erweiterungen/teamvorschlaege.png)

- **Bezug zur Evaluation:** Nein.

#### 4.1.6 Automatisches Speichern und Synchronisation

- **Beschreibung & Nutzen:** Die Turnierleitung erfasst Resultate direkt neben der Begegnung. Die Tabelle reagiert sofort und Zuschauer erhalten regelmässig den gespeicherten Stand.
- **Abgrenzung zum Mindestumfang:** Folie 21 zeigt einen gemeinsamen Button «Resultate eintragen». In der App wird jedes Spiel einzeln gespeichert. Änderungen anderer Geräte werden im Hintergrund geladen.
- **Umsetzung:** Nach 600 Millisekunden ohne weitere Eingabe wird ein gültiges Resultat gespeichert. Bei Fehlern verwendet die Tabelle wieder den bestätigten Stand. Die sichtbare Turnierseite lädt alle 20 Sekunden nach und schützt gerade bearbeitete Felder.
- **Nachweise:** [Turnierseite](src/routes/turnier/%5Bid%5D/+page.svelte), [Speicherlogik](src/lib/result-editor.js) und [Spieltage](src/lib/matchdays.js). Die [Tests zum Bearbeitungsablauf](tests/result-editor.test.js) bilden zeitliche Abläufe ab, die ein einzelner Screenshot nicht zeigen kann.
- **Bezug zur Evaluation:** Nein.

#### 4.1.7 Animierte Siegerehrung

- **Beschreibung & Nutzen:** Sobald das Siegerteam feststeht, zeigen die Turnierseite und die Beameransicht den Turniernamen, einen goldenen Pokal und den Namen des Siegerteams. Die Turnierleitung kann die Ehrung später über das Pokalsymbol erneut abspielen, etwa wenn alle Teams vor der Leinwand versammelt sind.
- **Abgrenzung zum Mindestumfang:** Die Folien 21 und 22 zeigen den Spielbetrieb. Die Ehrung hebt den Abschluss kurz hervor. Danach bleibt die Siegeranzeige im Turnierkopf sichtbar (Kapitel 3.4.1).
- **Umsetzung:** Beim Wechsel vom laufenden zum entschiedenen Turnier öffnet sich ein Dialog. Ein SVG-Pokal steigt auf, Konfetti fliegt von beiden Seiten ins Bild und der Teamname erscheint. Sobald das letzte Konfetti aus dem Bild gefallen ist, schliesst sich der Dialog automatisch. «Schliessen» und Escape beenden ihn früher. Bei reduzierter Bewegung im Betriebssystem erscheint die Ehrung für 5,5 Sekunden ohne Animation.
- **Nachweise:** [Siegerehrung](src/lib/components/Award.svelte), [Turnierkopf](src/lib/components/TournamentHeader.svelte) und [Beameransicht](src/routes/turnier/%5Bid%5D/praesentation/+page.svelte). Die [Tests](tests/award.test.js) prüfen die [Startbedingung](src/lib/award.js) über mehrere Live-Aktualisierungen hinweg. Ein einzelnes Standbild kann diesen zeitlichen Ablauf nicht abbilden.
  - Die Aufnahme zeigt das Siegerteam «Gelb» unter dem Pokal. Der dunkle Hintergrund blendet den Spielbetrieb während der Ehrung aus.

    ![Goldener Pokal und Konfetti über dem Namen des Siegerteams Gelb](docs/screenshots/erweiterungen/siegerehrung.png)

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
- **Umsetzung:** JavaScript-Tests mit `node:test` vergleichen berechnete und erwartete Ergebnisse. Der Befehl `node --test tests/*.test.js` führt die gesamte Suite aus. Der [GitHub-Actions-Workflow «CI»](.github/workflows/ci.yml) wiederholt diese Prüfung bei jedem Push auf `main` und bei Pull Requests. Er installiert die Abhängigkeiten mit `npm ci`, führt die Tests aus und erstellt den Produktionsbuild mit Node 22, derselben Version wie auf Netlify. Für den Build erhält er Platzhalter statt echter Zugangsdaten. Der Workflow meldet Fehler, hält das Deployment auf Netlify aber nicht an.
- **Nachweise:** Die ausführbaren Testfälle für [Spielpläne](tests/schedule.test.js), [Resultatkorrekturen](tests/results.test.js) und [Tabellen](tests/standings.test.js) enthalten die Eingaben und erwarteten Ergebnisse. Damit lassen sich auch seltene Fälle reproduzieren. Die zugehörige Logik liegt in [schedule.js](src/lib/server/schedule.js), [results.js](src/lib/server/results.js) und [standings.js](src/lib/standings.js).
  - [Workflow-Datei](.github/workflows/ci.yml) und [Läufe auf GitHub](https://github.com/eviandrinker/turnierdino/actions/workflows/ci.yml). Der [erste Lauf zum Commit `d726c98`](https://github.com/eviandrinker/turnierdino/actions/runs/50084804634) war erfolgreich.
- **Bezug zur Evaluation:** Nein.

#### 4.2.3 Strukturierte Versionsverwaltung

- **Beschreibung & Nutzen:** Die Git-Historie zeigt, welche Funktionen bei der Evaluation verfügbar waren und welche später hinzukamen.
- **Abgrenzung zum Mindestumfang:** Git und GitHub sind vorgegeben. Die zusätzliche Struktur besteht aus thematisch abgegrenzten Commits, einheitlichen Präfixen und einem in der Auswertung referenzierten Teststand.
- **Umsetzung:** Präfixe wie `feat:`, `docs:` und `refactor:` unterscheiden Funktionen, Dokumentation und interne Umbauten. Die Auswertung verweist auf den konkreten Commit der getesteten Version.
- **Nachweise:** Die Änderungen für [Präsentationsmodus](https://github.com/eviandrinker/turnierdino/commit/dc86384fc3fa0e031d5f2d9a2e186db9cba87551), [QR-Codes](https://github.com/eviandrinker/turnierdino/commit/7a44b3e833863043b15d2575897b066231cb5f08) und [PDF-Export](https://github.com/eviandrinker/turnierdino/commit/a0215c7bb6c05fc12137ae18365e11c812a42a63) lassen sich einzeln bis zu den betroffenen Dateien und Tests verfolgen. Die verlinkten Änderungen zeigen auch den vollständigen Codeunterschied.
- **Bezug zur Evaluation:** Nein.

#### 4.2.4 ER-Diagramm und Datenintegrität

- **Beschreibung & Nutzen:** Das Modell macht sichtbar, wie ein Konto gleichzeitig ein Turnier organisieren und ein Team anmelden kann. Es erklärt auch, warum ein Final schon vor der Qualifikation beider Teams im Spielplan steht.
- **Abgrenzung zum Mindestumfang:** Ergänzend zur Beschreibung der Datenfelder dokumentiert das Diagramm die Anzahl möglicher Beziehungen, optionale Referenzen und die Wirkung zusammengesetzter Indizes.
- **Umsetzung:** Das Modell wurde nach der Implementierung aus den Schreibzugriffen und Indexdefinitionen abgeleitet und in Chen-Notation visualisiert. Die ergänzende Feldübersicht zeigt die gespeicherten Referenzen.
- **Nachweise:** [ER-Diagramm mit Beispielen und Indexübersicht](docs/architektur/datenmodell.md), [Turnierdaten](src/lib/server/db.js) und [Sitzungen](src/lib/server/auth-service.js).
  - Die Rechtecke zeigen die fünf Collections, die Rauten ihre Beziehungen und die Zahlen die möglichen Anzahlen. Ein Konto ist über «organisiert» mit Turnieren und über «meldet an» mit Teams verbunden. Ein Klick auf das Bild zeigt es in voller Grösse.

    ![ER-Diagramm in Chen-Notation mit users, sessions, tournaments, teams und matches](docs/architektur/er-diagramm/Turnierdino_ER_Chen.png)

- **Bezug zur Evaluation:** Nein.

#### 4.2.5 Systemarchitektur und Ablauf einer Resultateingabe

- **Beschreibung & Nutzen:** Das Diagramm zeigt, wie die Eingabe der Turnierleitung auf die Geräte des Publikums gelangt und wo Verzögerungen entstehen können.
- **Abgrenzung zum Mindestumfang:** Zusätzlich zur Auflistung der Technologien beschreibt die Analyse die Verteilung von Zuständigkeiten und das Verhalten bei widersprüchlichen Änderungen.
- **Umsetzung:** Die Architektur wurde nachträglich anhand der Deployment-Konfiguration und des Wegs eines Resultats durch Browser, Server und Datenbank rekonstruiert. Beide Diagramme sind direkt in den verlinkten Markdown-Dateien auf GitHub lesbar.
- **Nachweise:** [Architekturdiagramm mit Ablauf des 3:1](docs/architektur/system.md), [Netlify-Konfiguration](vite.config.js) und [Resultat-API](src/routes/api/matches/%5Bid%5D/+server.js).
- **Bezug zur Evaluation:** Nein.

#### 4.2.6 Sicherheit: CodeQL, Login-Sperre und Sicherheits-Header

- **Beschreibung & Nutzen:** Die App verwaltet Benutzerkonten und nimmt Eingaben von unbekannten Personen entgegen. CodeQL durchsucht den Quellcode nach bekannten Schwachstellenmustern. Die Login-Sperre erschwert das Durchprobieren von Passwörtern: Nach fünf Versuchen ohne Erfolg ist die Anmeldung für diese E-Mail-Adresse fünf Minuten gesperrt.
- **Abgrenzung zum Mindestumfang:** Die automatisierten Tests prüfen, ob sich die App wie erwartet verhält. Die statische Analyse und die Härtung des Logins richten sich zusätzlich gegen Missbrauch.
- **Umsetzung:**
  - **CodeQL:** Der [GitHub-Actions-Workflow «CodeQL»](.github/workflows/codeql.yml) analysiert den JavaScript-Code bei jedem Push auf `main`, bei Pull Requests und jeden Montag. `.svelte`-Dateien werden nicht vollständig untersucht, und ein Lauf ohne Befund belegt nicht, dass die App sicher ist.
  - **Login-Sperre:** Eine KI-gestützte Prüfung mit Claude Code fand eine Lücke, die CodeQL nicht gemeldet hatte ([Issue #1](https://github.com/eviandrinker/turnierdino/issues/1)). Die Versuche wurden nur im Arbeitsspeicher gezählt, auf Netlify hat aber jede Function-Instanz ihren eigenen. Jetzt zählt die [Sperre](src/lib/server/login-limiter.js) jeden Versuch vor der Passwortprüfung atomar in MongoDB. Gespeichert wird ein Hash der E-Mail-Adresse, abgelaufene Einträge löscht ein TTL-Index.
  - **Grenze der Sperre:** Wer eine E-Mail-Adresse kennt, kann dieses Konto durch falsche Versuche vorübergehend sperren.
  - **Sicherheits-Header:** Bei derselben KI-gestützten Prüfung fiel auf, dass keine Sicherheits-Header konfiguriert waren ([Issue #2](https://github.com/eviandrinker/turnierdino/issues/2)). Eine Content Security Policy ([Konfiguration](vite.config.js)) lässt Skripte nur von der eigenen Adresse oder mit dem von SvelteKit vergebenen Nonce zu. Der [Server-Hook](src/hooks.server.js) ergänzt Header, die unter anderem das Einbetten in fremde Seiten verbieten ([Header](src/lib/server/security-headers.js)). Inline-Stile bleiben erlaubt, weil Svelte `style`-Attribute verwendet.
  - **Weitere Vorkehrungen:** Passwörter werden mit scrypt und zufälligem Salt gehasht, von Session-Tokens wird nur der Hash gespeichert ([Kryptofunktionen](src/lib/server/auth-crypto.js)). Das Session-Cookie ist `HttpOnly`, `SameSite=Lax` und ausserhalb der Entwicklung `Secure` ([Cookie](src/lib/server/auth-http.js)). Der Server prüft bei Änderungen die [Berechtigung](src/lib/server/permissions.js), und nach dem Login sind nur [interne Weiterleitungsziele](src/lib/auth-rules.js) erlaubt.
- **Nachweise:**
  - [CodeQL-Läufe auf GitHub](https://github.com/eviandrinker/turnierdino/actions/workflows/codeql.yml). Der [erste Lauf zum Commit `00b80c5`](https://github.com/eviandrinker/turnierdino/actions/runs/50085047944) war erfolgreich und ergab keine Befunde.
  - [Tests](tests/auth.test.js) für die Sperre, auch mit zwei Instanzen und 20 parallelen Versuchen (genau fünf werden geprüft), sowie für Hashes, Berechtigungen und Weiterleitungsziele. Ein [eigener Test](tests/security-headers.test.js) prüft die Sicherheits-Header.
  - Der Screenshot zeigt die Meldung auf der Login-Seite, sobald die Sperre greift.

    <img src="docs/screenshots/erweiterungen/fehlermeldung.png" width="600" alt="Login-Seite mit hellrot hinterlegter Meldung: Zu viele Fehlversuche, die Anmeldung ist für 5 Minuten gesperrt">

- **Bezug zur Evaluation:** Nein.

## 5. Projektorganisation [Optional]
- **Repository & Struktur:** Repository-Link siehe [Projektübersicht](#projektübersicht--zugänge). `src/routes` (Seiten, API), `src/lib` (Logik, Komponenten), `src/lib/server` (DB, Auth), `tests`, `docs`
- **Issue-Management:** Die [Issue-Liste](docs/evaluation/auswertung.md#issue-liste) verbindet jede Beobachtung mit einer anonymisierten Quelle, dem Schweregrad und dem Entscheid. Die Änderungen I1–I7 sind in `aa91940` zusammengefasst. I8 blieb bewusst unverändert. Die optionale Siegerehrung I9 folgte separat in `a1307c0`.
- **Commit-Praxis:** Ich bündelte zusammengehörige Änderungen in thematischen Commits und verwendete Präfixe wie `feat:`, `fix:` und `docs:`.

## 6. KI-Deklaration
Im Projekt wurde KI eingesetzt. Laufendes Protokoll: [ki-einsatz.md](ki-einsatz.md)

### 6.1 KI-Tools
- **Eingesetzte Tools**:
  - Claude (Anthropic), Chat, Claude Opus 5.5: Ideenfindung, Recherche, Prompts, Fehlersuche, Textentwürfe
  - OpenAI Codex in VS Code, GPT-6 Astra (light): Implementierung, Entwürfe für die Usability-Tests, Überarbeitung der Dokumentation und Abgleich mit dem Bewertungsraster
  - Claude Code, Claude Opus 5.5 (medium): Implementierung
  - Claude Code, Claude Sonnet 5.5: Überarbeitung der Dokumentation, GitHub-Actions-Workflows für CI und CodeQL, Sicherheitsprüfung und Login-Sperre
  - ChatGPT (chatgpt.com), GPT-6: Logo
- **Zweck & Umfang:** KI unterstützte die Recherche, die SOLL-Journey, das Logo und die Dokumentation. Coding-Agenten erstellten grosse Teile der Svelte-Komponenten, der Serverlogik und der automatisierten Tests. Sie überarbeiteten auch bestehenden Code und halfen bei der Fehlersuche.
- **Eigene Leistung (Abgrenzung):** Ich wählte das Problem, erstellte die Skizzen und das PowerPoint-Mockup, legte die Abläufe fest und entschied über die Gestaltung. Ich führte die Evaluation durch, priorisierte die Rückmeldungen und verantwortete die manuellen Prüfungen und die Freigabe der Änderungen.

### 6.2 Vorgehen mit KI
- **Arbeitsablauf & Aufgabenverteilung:** Ich gab einzelne Funktionen in Auftrag und überprüfte die Zwischenergebnisse. Die Agenten durften lokale Dateien ändern, Tests ausführen und Builds erstellen. Neue Pakete bedurften meiner Zustimmung. Commits und Deployment blieben bei mir.
- **Prompt-Vorgehen & Kontext:** Ich stellte Mockups, Screenshots und vorhandene Projektdateien bereit. Meine Aufträge beschrieben die erwarteten Eingaben, Regeln, Zuständigkeiten und Fehlerfälle. Bei grösseren Aufgaben vereinbarte ich Haltepunkte. Beispiele enthält das [KI-Protokoll](ki-einsatz.md).
- **Konfiguration & Werkzeuge:** [AGENTS.md](AGENTS.md), Skill [aenderung-umsetzen](.claude/skills/aenderung-umsetzen/SKILL.md)
- **Prüfung & Überarbeitung:** Ich prüfte die Bedienung im Browser und gespeicherte Daten in MongoDB Compass. Die Agenten führten Node-Tests und den Produktionsbuild aus. Bei der Moduswahl liess ich mehrere Textvarianten überarbeiten und entschied mich für drei vergleichbare Karten. Unbelegte Angaben der KI zu Marktpreisen verwendete ich nicht als gesicherte Fakten. Die Herkunft der verwendeten Bibliotheken und des Logos ist in Kapitel 7 aufgeführt.

### 6.3 Reflexion

Bei der Spielplanlogik half mir die KI, viele Kombinationen von Teams, Runden und Feldern systematisch zu prüfen. Die Grenzen zeigten sich besonders bei langen Aufträgen und Versionsunterschieden. Ein Agent verwendete beispielsweise Syntax einer älteren SvelteKit-Version. Deshalb hielt ich die Projektversion und den Prüfablauf in den Agentenregeln fest.

Die Evaluation zeigte eine weitere Grenze. Die Ja/Nein-Auswahl zur Teamerfassung funktionierte technisch, führte aber zu einer falschen Erwartung. Erst die Beobachtung von P01 machte dieses Problem sichtbar. Bei einem nächsten Projekt würde ich die Regeln und Haltepunkte früher festlegen und wichtige Entscheidungen direkt während der Arbeit protokollieren.

## 7. Anhang [Optional]
- **Quellen:**
  - [SvelteKit](https://github.com/sveltejs/kit) / [Svelte](https://github.com/sveltejs/svelte) – MIT
  - [qrcode](https://www.npmjs.com/package/qrcode) – MIT
  - [pdf-lib](https://www.npmjs.com/package/pdf-lib) – MIT
  - [MongoDB Node.js Driver](https://github.com/mongodb/node-mongodb-native) – Apache-2.0
  - [Netlify-Adapter](https://www.npmjs.com/package/@sveltejs/adapter-netlify) – MIT
  - Logo: KI-generiert mit ChatGPT (GPT-6) – Nutzungsbedingungen: https://openai.com/policies/terms-of-use
- **Testskript & Materialien:** [Fünf Testaufgaben](docs/evaluation/aufgaben.md)
- **Rohdaten/Auswertung:** [Anonymisierte Beobachtungen und Auswertung](docs/evaluation/auswertung.md)
