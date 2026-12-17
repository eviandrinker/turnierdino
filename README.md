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
| Figma / Referenz-Mockup | [docs/mockup/Prototyp.pptx](docs/mockup/Prototyp.pptx) |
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
- **Weitere Stakeholder [Optional]:** Teams, Zuschauer:innen, Helfer:innen

## 2. Lösungsidee
- **Kernfunktionalität:** Turnier in drei Schritten erstellen (Allgemein, Teams, Ablauf) → Spielplan automatisch (Liga, Gruppen + K.-o., Nur K.-o.) → Resultate pro Spieltag eintragen → Live-Tabelle und Turniersieger
- **Annahmen [Optional]:** _TODO_
- **Abgrenzung [Optional]:** Keine Bezahlung, keine Schiedsrichterplanung, K.-o. nur mit 4, 8 oder 16 Teams

## 3. Vorgehen & Artefakte

### 3.1 Understand & Define
- **Zielgruppenverständnis:** _TODO: Problemräume, Analyse-Tabelle und HMW aus der Abgabe Woche 8_
- **Wesentliche Erkenntnisse:** _TODO_

### 3.2 Sketch
- **Variantenüberblick:** _TODO_
- **Skizzen:** _TODO_

### 3.3 Decide
- **Gewählte Variante & Begründung:** _TODO_
- **End-to-End-Ablauf:** _TODO_
- **Mockup:** Link siehe «Figma / Referenz-Mockup» in der [Projektübersicht](#projektübersicht--zugänge). _TODO: Screenshots_

### 3.4 Prototype

#### 3.4.1. Entwurf (Design)
- **Informationsarchitektur:** _TODO_
- **User Interface Design:** _TODO: Screenshots_
- **Designentscheidungen:** _TODO_

#### 3.4.2. Umsetzung (Technik)
- **Technologie-Stack:** SvelteKit 3 (verbindliche Vorgabe), Svelte 5, JavaScript, MongoDB (`mongodb`), `@sveltejs/adapter-netlify`
- **Tooling:** VS Code, Git/GitHub, MongoDB Atlas und Compass, Netlify, `node:test`
- **Vorgehen bei der Implementierung:** _TODO_ (KI siehe Kap. 6)
- **Struktur & Komponenten:** _TODO_
- **Daten & Schnittstellen:** _TODO_
- **Deployment:** Link siehe «Aktuelle App» in der [Projektübersicht](#projektübersicht--zugänge).
- **Besondere Entscheidungen:** _TODO_

### 3.5 Validate – Usability-Evaluation

In der Prototyping-Übung an der ZHAW testeten vier Mitstudierende die [veröffentlichte App](https://turnierdino.netlify.app). Die moderierten Tests vor Ort dauerten je rund zehn Minuten. Ziel war herauszufinden, ob die Testpersonen einen Account erstellen, ein Turnier finden, einen Spielplan erstellen, Ergebnisse veröffentlichen und ein Team per Code anmelden können.

Alle vier Personen lösten die Aufgaben 2 bis 5. Für die Registrierung (Aufgabe 1) ist keine separate Erfolgsquote dokumentiert. Ob eine Person bei der Turniervorbereitung oder Ergebniserfassung Hilfe benötigte, ist noch offen. Die Bearbeitungszeit pro Aufgabe wurde nicht gemessen. Da Mitstudierende teilnahmen, lassen sich die Ergebnisse nur bedingt auf ehrenamtliche Organisatorinnen und Organisatoren übertragen.

**Wichtigste Beobachtung** war ein Missverständnis bei der Teamerfassung. Eine Person erwartete bei «nein» automatisch erzeugte Teams. Deshalb sollten die beiden Optionen direkt benennen, wer die Teams erfasst. Weitere Empfehlungen sind kurze Erklärungen der Spielmodi, ein früh sichtbarer Passworthinweis, ein deutlicherer Einstieg zur Registrierung und eigene Teilnahmen unter «Alle».

Die [Auswertung](docs/evaluation/auswertung.md) enthält die fünf Originalaufgaben, Beobachtungen und priorisierten Empfehlungen. Das [Aufgabenblatt](docs/evaluation/aufgaben.md) enthält dieselben fünf Aufgaben ohne Auswertung.

## 4. Erweiterungen [Optional]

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

_TODO: z. B. Benutzerkonten mit Besitzerrechten, Meine Turniere, Turnier beitreten per Code, Turniersuche, automatisches Speichern, automatisierte Tests_

### 4.2 Weitere Erweiterungen

#### 4.2.1 Projekt-Skill «aenderung-umsetzen» für den Coding-Agenten
- **Beschreibung & Nutzen:** Ein Skill legt für Claude Code einen festen Ablauf für jede Code-Änderung fest: vorbereiten, in kleinen Schritten umsetzen, Haltepunkt, Tests und Build, Bericht in festem Format. Der Bericht nennt immer, was **nicht** getestet wurde, damit ich gezielt selbst prüfen kann.
- **Abgrenzung zum Mindestumfang:** Eine einfache `AGENTS.md` gehört zum empfohlenen Vorgehen. Der Skill baut den Agenten-Workflow darüber hinaus gezielt aus.
- **Umsetzung:** Datei `.claude/skills/aenderung-umsetzen/SKILL.md`, abgeleitet aus Problemen im Projekt (abgebrochene Aufträge, ungefragte Änderungen, fehlende Tests mit echter DB). Angewendet beim Aufteilen der Turnier-Seite in Komponenten.
- **Nachweise:**
  - ![Skill wird geladen](docs/screenshots/skill-geladen.png) – Claude Code lädt den Skill und beginnt mit dem Schritt «Vorbereiten».
  - ![Bericht nach Skill-Format](docs/screenshots/skill-bericht.png) – Bericht beim Haltepunkt mit «Umgesetzt», «Geprüft» und «Nicht getestet – bitte selbst prüfen».
  - Datei: [.claude/skills/aenderung-umsetzen/SKILL.md](.claude/skills/aenderung-umsetzen/SKILL.md)
- **Bezug zur Evaluation:** Nein.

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
  - MongoDB Node.js Driver – Apache-2.0
  - `@sveltejs/adapter-netlify` – MIT
  - Logo: KI-generiert mit ChatGPT (GPT-6) – Nutzungsbedingungen: https://openai.com/policies/terms-of-use
- **Testskript & Materialien:** [Fünf Testaufgaben](docs/evaluation/aufgaben.md)
- **Rohdaten/Auswertung:** [Anonymisierte Beobachtungen und Auswertung](docs/evaluation/auswertung.md)
