# Flip7 Scoreboard

Ein kleines, responsives Scoreboard für Flip7. Die App soll beim gemeinsamen Spielen auf dem Handy schnell zu bedienen sein und ohne Anmeldung funktionieren.

> **Entwurf:** Diese README ist eine erste Arbeitsgrundlage. Produktentscheidungen und Details sind noch anpassbar.

## Ziel

Mitspielerinnen und Mitspieler eintragen, pro Runde Punkte erfassen und die laufenden Gesamtsummen auf einen Blick sehen. Das Projekt ist zugleich ein kleines Lernprojekt für Agentic Coding: Änderungen sollen in überschaubaren Schritten entstehen, lokal prüfbar und über Git nachvollziehbar sein.

## Geplanter erster Umfang (MVP)

- Namen für eine Spielrunde hinzufügen und vor Spielbeginn bearbeiten oder entfernen
- Für jede Person und jede Runde einen Punktewert erfassen und ändern (in einer Tabelle)
- Runden dynamisch hinzufügen -> durch Anklicken einer konkreten Spalte, lässt sich ein weiterer Wert einfügen und die Gesamtsumme wird automatisch aktualisiert
- Felder können auch leer sein, dh. Spieler können auch  unausgeglichen viele Werte eingetragen haben. 
- Gesamtsumme pro Person automatisch berechnen und deutlich hervorheben (jede Person erhält eine andere Farbe) 
- die aktuell führende Person (meisten Punkte) bekommt zusätzlich ein kleines Kronen-Icon vor ihren Namen gesetzt. 
- Spielstand lokal im Browser speichern, damit ein Neuladen die Eingaben erhält
- Spielstand mit einer Bestätigung zurücksetzen
- Auf Mobiltelefonen und Desktop gut lesbar und bedienbar sein
- Auf GitHub Pages als statische Website veröffentlichbar sein

Die Punkteingabe bleibt zunächst flexibel. Die App prüft keine Flip7-Spielregeln und legt keine spezielle Wertung fest.

## Nicht Teil des ersten MVP

- Benutzerkonten oder Anmeldung
- Synchronisierung zwischen mehreren Geräten
- Gemeinsame Live-Bearbeitung durch mehrere Personen
- Server, Datenbank oder bezahlte Hosting-Dienste
- Automatische Prüfung der Spielregeln

## Technische Richtung

- Statische Frontend-Web-App
- Vite + Vue.js + TypeScript
- Speicherung zunächst mit `localStorage` im jeweiligen Browser
- Versionsverwaltung mit Git; Hosting über GitHub Pages
- Keine geheimen Schlüssel, Zugangsdaten oder privaten Informationen in Repository oder App speichern
- Der Code soll lesbar und modular aufgebaut sein und sich an Softwarearchitektur-konventionen halten. 

Falls sich beim Projektstart zeigt, dass eine einfachere technische Lösung genügt, kann der Stack vor der Implementierung angepasst werden.

## Lokale Entwicklung

Voraussetzung: eine aktuelle Node.js-Version mit npm. Im Projektordner ausführen:

```powershell
npm install
npm run dev
```

Anschließend die im Terminal angezeigte lokale Adresse öffnen (üblicherweise `http://localhost:5173`). Für einen lokalen Produktions-Build: `npm run build`; Vorschau: `npm run preview`.

### Projektstruktur

- `src/App.vue` – Einstiegskomponente
- `src/main.ts` – Vue-App starten
- `src/style.css` – globale Grundgestaltung
- `vite.config.ts` – Vite-Konfiguration
- `package.json` / `package-lock.json` – Skripte und festgehaltene Paketversionen

## Zusammenarbeit mit einem Coding-Agenten

- Pro Auftrag möglichst nur eine Funktion oder klar abgegrenzte Änderung bearbeiten.
- Vor Änderungen vorhandene Dateien und Projektkonventionen prüfen.
- Annahmen und geänderte Dateien kurz benennen.
- Änderungen lokal starten und das betroffene Verhalten prüfen.
- Keine zusätzlichen Bibliotheken, Funktionen oder Tests ohne konkreten Nutzen für den aktuellen Auftrag ergänzen.
- Bei unklaren Anforderungen erst Rückfragen stellen oder die offene Annahme sichtbar dokumentieren.
- Nach einem sinnvollen, nachvollziehbaren Stand Änderungen in Git committen.

## Vorschlag für Arbeitsschritte

1. Repository und minimales App-Gerüst einrichten.
2. Responsive Oberfläche mit Beispielinhalten erstellen.
3. Landingpage zur Eingabe der Spielerinnen-Namen erstellen. 
4. Scoreboard dynamisch mit den eingebenen Namen laden. 
5. Funktionalität des "Zurücksetzen" Buttons erstellen. Öffnet Pop-up-Window. Inhalt wird später genauer spezifiziert. .
6. GitHub Pages konfigurieren und veröffentlichen.

## Vorläufige Abnahmekriterien

- Die App lässt sich lokal starten.
- Man kann mindestens zwei Personen eintragen und mehrere Runden anlegen.
- Punkte lassen sich pro Person und Runde eingeben und korrigieren.
- Gesamtsummen passen sich bei jeder Änderung automatisch an.
- Ein Neuladen erhält den Spielstand im selben Browser.
- Zurücksetzen löscht den Spielstand erst nach Bestätigung.
- Bedienung und Tabelleninhalt sind auf einem schmalen Handybildschirm verständlich.
- Die statische App kann unter einem Repository-Unterpfad auf GitHub Pages laufen.



