# Systemarchitektur von Turnierdino

Turnierleitung und Publikum öffnen dieselbe Webanwendung. Die Turnierleitung erfasst Resultate, während das Publikum gespeicherte Ergebnisse auf dem Handy oder auf einer Leinwand verfolgt.

```mermaid
flowchart TB
    subgraph clients["Browser · Svelte 5"]
        editor["Turnierleitung<br/>Eingabe und Tabellenvorschau"]
        viewer["Öffentliche Turnierseite<br/>Aktualisierung alle 20 Sekunden"]
        screen["Beameransicht<br/>Aktualisierung alle 5 Sekunden"]
    end
    subgraph netlify["Netlify"]
        assets["Statische Dateien<br/>JavaScript, CSS und Logo"]
        subgraph node["SvelteKit · Node-Function"]
            hook["Server-Hook<br/>Sitzung prüfen"]
            routes["Seiten, Formularaktionen und API"]
            rules["Berechtigungen und Turnierregeln"]
            db["Datenzugriff mit MongoDB-Treiber"]
        end
    end
    atlas[("MongoDB Atlas<br/>5 Collections")]
    clients -->|Dateien laden| assets
    editor -->|HTTPS · GET, POST, PATCH| hook
    viewer -->|HTTPS · GET| hook
    screen -->|HTTPS · GET| hook
    hook -->|bei Sitzungscookie| db
    hook --> routes
    routes --> rules
    rules --> db
    db <-->|Lesen und Schreiben| atlas
```

Die Pfeile zeigen die Aufrufe vom Browser bis zur Datenbank. Die Antworten laufen über die aufrufenden Komponenten zurück. Der [Netlify-Adapter](../../vite.config.js) bündelt die dynamischen Routen in einer Node-Function, weil der MongoDB-Treiber Node-APIs verwendet. Die Verbindungsdaten bleiben auf dem Server. Pro warmer Function-Instanz verwendet [getDb](../../src/lib/server/db.js) den vorhandenen Client mit bis zu zehn Pool-Verbindungen erneut.

## Beispiel aus der Evaluation – ein 3:1 erfassen

1. **Eingabe** – Sobald beide Werte gültig sind, zeigt die [Turnierseite](../../src/routes/turnier/%5Bid%5D/+page.svelte) die vorläufige Tabelle. Der [Resultateditor](../../src/lib/result-editor.js) speichert nach 600 Millisekunden ohne weitere Eingabe oder beim Verlassen des Feldes.
2. **Berechtigung** – Der [Server-Hook](../../src/hooks.server.js) liest das Sitzungscookie und hinterlegt das Konto in `event.locals.user`. Die [PATCH-Route](../../src/routes/api/matches/%5Bid%5D/+server.js) prüft die Anmeldung und die Besitzerrechte für das betroffene Turnier.
3. **Speichern** – Die Anfrage enthält auch die bisherige Paarung und den alten Spielstand. Die [Resultatlogik](../../src/lib/server/results.js) prüft, ob die Änderung noch zum gespeicherten Stand passt. Die Datenbankschicht aktualisiert Spiele und Turnierstatus innerhalb einer Transaktion.
4. **Rückmeldung** – Bei Erfolg übernimmt der Browser den bestätigten Stand. Bei einem Konflikt antwortet die API mit HTTP 409. Die Tabelle verwendet wieder bestätigte Daten, die Eingabe bleibt zur Korrektur erhalten.
5. **Publikum** – Sichtbare Tabs fragen den aktuellen Stand periodisch ab. Die [Beameransicht](../../src/routes/turnier/%5Bid%5D/praesentation/+page.svelte) lädt häufiger nach als die normale Turnierseite. Das Publikum sieht das 3:1 deshalb zeitversetzt. Die Intervalle sind keine garantierten Antwortzeiten.

## Verteilung der Aufgaben

Die [Tabellenberechnung](../../src/lib/standings.js) ist eine gemeinsame JavaScript-Funktion. Sie läuft im Browser für die Vorschau und auf dem Server etwa zur Bestimmung der Gruppenplätze. Der [QR-Code](../../src/lib/tournament-qr.js) entsteht im Browser aus der Zieladresse. Für den [PDF-Export](../../src/routes/turnier/%5Bid%5D/spielplan.pdf/+server.js) lädt der Server den gespeicherten Spielplan. Noch offene lokale Änderungen gelangen dadurch nicht in den Ausdruck.
