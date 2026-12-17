# Datenmodell von Turnierdino

Das ER-Diagramm beschreibt die fünf MongoDB-Collections der implementierten Anwendung. Es zeigt logische Beziehungen über ObjectIds. Nicht dargestellt ist die technische Collection `loginAttempts`: Sie zählt Anmeldeversuche pro gehashter E-Mail-Adresse, hat keine Beziehungen und wird über einen TTL-Index aufgeräumt. MongoDB prüft diese Referenzen nicht automatisch wie relationale Fremdschlüssel. Die Anwendung kontrolliert Zuordnung und Berechtigungen bei Änderungen.

![ER-Diagramm in Chen-Notation](er-diagramm/Turnierdino_ER_Chen.png)

Die Rechtecke zeigen die fünf Entitätstypen, die Rauten ihre Beziehungen und die Ellipsen ihre Attribute. Am Beispiel eines Teams wird der Unterschied zwischen Turnierleitung und Teilnahme sichtbar. Eine Person kann ein Turnier organisieren und zugleich ein Team anmelden.

<details>
<summary>Technische Feldübersicht mit Referenzen und optionalen Beziehungen</summary>

```mermaid
erDiagram
    users ||..o{ sessions : "nutzt"
    users |o..o{ tournaments : "organisiert"
    users |o..o{ teams : "meldet an"
    tournaments ||..o{ teams : "umfasst"
    tournaments ||..o{ matches : "plant"
    teams |o..o{ matches : "spielt als A"
    teams |o..o{ matches : "spielt als B"

    users {
        ObjectId _id PK
        string email UK
        string name
        string passwordHash
        Date createdAt
    }
    sessions {
        ObjectId _id PK
        ObjectId userId FK
        string tokenHash UK
        Date createdAt
        Date expiresAt
    }
    tournaments {
        ObjectId _id PK
        ObjectId ownerId FK
        string name
        string mode
        int teamCount
        int groupCount
        int qualifiersPerGroup
        string teamEntry
        string joinCode
        string startTime
        int fields
        int matchDuration
        int currentRound
        string status
        int revision
        Date createdAt
        Date planCreatedAt
    }
    teams {
        ObjectId _id PK
        ObjectId tournamentId FK
        ObjectId registeredBy FK
        string name
        string nameKey
        string group
        Date createdAt
    }
    matches {
        ObjectId _id PK
        ObjectId tournamentId FK
        int matchNumber
        string phase
        string group
        int round
        string roundName
        ObjectId teamAId FK
        ObjectId teamBId FK
        object sourceA
        object sourceB
        int field
        int scheduledDay
        string scheduledTime
        int scoreA
        int scoreB
        string status
    }
```

**Leseschlüssel** – PK bezeichnet die Dokument-ID, FK eine Referenz und UK einen eindeutigen Einzelwert. Ein Kreis steht für eine optionale Zuordnung, der verzweigte Linienabschluss für mehrere Dokumente. Die Feldtypen beschreiben den befüllten Zustand. In Entwürfen können Angaben fehlen oder leer sein.

</details>

## Warum sind einige Beziehungen optional?

- **Turnierleitung und Teilnahme** – Neue Turniere erhalten eine `ownerId`. Ältere Turniere können ohne Besitzer vorliegen. Bei einem manuell erfassten Team bleibt `registeredBy` leer. Bei einer Selbstanmeldung verweist das Feld auf das Konto der anmeldenden Person.
- **Spielplan** – Ein Entwurf kann noch ohne Teams und Spiele existieren. Bei einem Spiel nach Mitternacht zählt `scheduledDay` die Tage seit dem Starttag ab 0. Bei offenen K.-o.-Paarungen kann jeder der beiden Teamplätze zunächst leer sein. Beispielsweise verweist `sourceA` mit `{ type: "winner", matchNumber: 5 }` auf den Sieger von Spiel 5 desselben Turniers.
- **Resultate** – Zwei leere Torfelder kennzeichnen ein geplantes Spiel. Ein gespeichertes 0:0 ist dagegen ein gespieltes Unentschieden in der Liga oder Gruppenphase. Die Tabelle entsteht aus beendeten Spielen. Eine Korrektur erfordert deshalb keinen zweiten Schreibvorgang in einer Tabellen-Collection.

## Welche Regeln sichert die Datenbank ab?

| Collection | Index und Wirkung |
|---|---|
| users | Die normalisierte E-Mail-Adresse ist eindeutig. |
| sessions | Der Token-Hash ist eindeutig. Ein TTL-Index räumt abgelaufene Sitzungen auf. Die Sitzungsprüfung kontrolliert die Ablaufzeit zusätzlich direkt. |
| tournaments | Der eindeutige Teilindex für `joinCode` gilt nur für Zeichenketten. Turniere ohne Code bleiben möglich. |
| teams | Je Turnier ist `nameKey` eindeutig. Ein zweiter eindeutiger Index begrenzt Selbstanmeldungen auf ein Team pro Konto und Turnier. Er greift nur bei einer ObjectId in `registeredBy`. |
| matches | Die Spielnummer ist zusammen mit der Turnier-ID eindeutig. So kann jedes Turnier bei Spiel 1 beginnen. |

Die Umsetzung findet sich in [Datenbankzugriff und Indizes](../../src/lib/server/db.js), [Konten und Sitzungen](../../src/lib/server/auth-service.js), [Spielplan](../../src/lib/server/schedule.js) und [Tabellenberechnung](../../src/lib/standings.js).
