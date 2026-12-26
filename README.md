# CardGame Scoreboard

Ein kleines, responsives Scoreboard für CardGame. Die App soll beim gemeinsamen Spielen auf dem Handy schnell zu bedienen sein und ohne Anmeldung funktionieren.

## Ziel

Mitspielerinnen und Mitspieler eintragen, für jede Person unabhängig Punkte erfassen und die Gesamtsummen auf einen Blick sehen. Das Projekt ist zugleich ein Lernprojekt für Agentic Coding: Änderungen entstehen in überschaubaren Schritten, sind lokal prüfbar und über Git nachvollziehbar.

## Geplanter erster Umfang (MVP)

- Namen für eine Spielrunde hinzufügen und vor Spielbeginn bearbeiten oder entfernen
- Für jede Person eine eigene vertikale Liste aus einzelnen Punktewerten anzeigen
- Die Punktelisten dürfen unterschiedlich viele Werte enthalten oder leer sein
- Unter jeder Punkteliste einen Wert hinzufügen können
- Die Gesamtpunktzahl je Person automatisch berechnen und farbig hervorheben
- Die aktuell führende Person mit einem kleinen Kronen-Icon vor dem Namen markieren
- Spielstand lokal im Browser speichern, damit ein Neuladen die Eingaben erhält
- Spielstand mit einer Bestätigung zurücksetzen
- Auf Mobiltelefonen und Desktop gut lesbar und bedienbar sein
- Auf GitHub Pages als statische Website veröffentlichbar sein

Die Punkteingabe bleibt flexibel. Die App legt keine spezielle Wertung fest. Es gibt keine Runden-Spalte; jeder eingetragene Wert wird direkt in der Punkteliste der Person ergänzt.

## Nicht Teil des ersten MVP

- Benutzerkonten oder Anmeldung
- Synchronisierung zwischen mehreren Geräten
- Gemeinsame Live-Bearbeitung durch mehrere Personen
- Server, Datenbank oder bezahlte Hosting-Dienste
- Automatische Prüfung der Spielregeln

## Technische Richtung

- Statische Frontend-Web-App mit Vite, Vue.js und TypeScript
- Speicherung zunächst mit `localStorage` im jeweiligen Browser
- Versionsverwaltung mit Git; Hosting über GitHub Pages
- Keine geheimen Schlüssel, Zugangsdaten oder privaten Informationen in Repository oder App speichern
- Der Code soll lesbar und modular aufgebaut sein und sich an Softwarearchitektur-Konventionen halten

## Aktueller Stand

Das Scoreboard lädt die in `localStorage` gespeicherten Mitspielenden. Einzelne Punkte lassen sich über „+“ ergänzen und durch Anklicken eines Punktelabels ändern. Summen aktualisieren sich sofort; Namen und Punktelisten bleiben nach einem Neuladen erhalten. „Spiel zurücksetzen“ bietet an, nur Punkte zu löschen oder zur Landingpage mit vorausgefüllten Namen zu wechseln. Beim Start eines neuen Spiels werden die vorherigen Punktelisten geleert. Wenn jemand mehr als 200 Punkte erreicht und führt, lässt sich über die Überschrift ein Glückwunsch-Popup mit Konfetti öffnen.

## Lokal starten

Voraussetzung: Node.js und npm sind installiert. Im Projektordner ausführen:

```powershell
npm install
npm run dev
```

Öffne anschließend die im Terminal angezeigte Adresse, normalerweise `http://localhost:5173`. Der Server läuft, bis du im Terminal `Ctrl+C` drückst.

Für einen Produktions-Build:

```powershell
npm run build
```

Eine lokale Vorschau des Builds startest du mit:

```powershell
npm run preview
```

## Projektstruktur

- `src/App.vue` – Vue-Routen anzeigen
- `src/router.ts` – Landingpage- und Scoreboard-Routen
- `src/storage/playerNames.ts` – Namen in `localStorage` speichern und laden
- `src/storage/scoreboardState.ts` – Punktelisten in `localStorage` speichern und laden
- `src/views/SetupView.vue` – Eingabe der Mitspielenden-Namen
- `src/views/ScoreboardView.vue` – Scoreboard mit den gespeicherten Namen
- `src/main.ts` – Vue-App starten
- `src/style.css` – Gestaltung und responsive Layout
- `vite.config.ts` – Vite-Konfiguration
- `layout-entwurf-v4.png` – aktuelles visuelles Layoutkonzept
- `package.json` / `package-lock.json` – Skripte und festgehaltene Paketversionen

## Zusammenarbeit mit einem Coding-Agenten

- Pro Auftrag möglichst nur eine Funktion oder klar abgegrenzte Änderung bearbeiten.
- Vor Änderungen vorhandene Dateien und Projektkonventionen prüfen.
- Annahmen und geänderte Dateien kurz benennen.
- Änderungen lokal starten und das betroffene Verhalten prüfen.
- Keine zusätzlichen Bibliotheken, Funktionen oder Tests ohne konkreten Nutzen für den aktuellen Auftrag ergänzen.
- Bei unklaren Anforderungen erst Rückfragen stellen oder die offene Annahme sichtbar dokumentieren.
- Nach einem sinnvollen, nachvollziehbaren Stand Änderungen in Git committen.

## Vorgeschlagene Arbeitsschritte

1. Repository und minimales App-Gerüst einrichten. **Erledigt**
2. Responsive Oberfläche mit Beispielinhalten erstellen. **Erledigt**
3. Landingpage zur Eingabe der Mitspielenden-Namen erstellen und Namen an das Scoreboard übergeben. **Erledigt**
4. Scoreboard dynamisch mit den eingegebenen Namen laden, Punkte ergänzen und Summen berechnen. **Erledigt**
5. Punkte durch Anklicken im Dialog nachträglich ändern. **Erledigt**
6. Zurücksetzen-Dialog mit Option für dieselben oder angepasste Mitspielende ergänzen. **Erledigt**
7. GitHub Pages konfigurieren und veröffentlichen. Deployment-Workflow eingerichtet; GitHub-Pages-Quelle einmalig auf „GitHub Actions“ setzen.

## Veröffentlichung mit GitHub Pages

Der Workflow in `.github/workflows/deploy.yml` baut die App bei jedem Push auf `main` und veröffentlicht das Ergebnis automatisch. Für das Repository `ilka-info/cardgame-scoreboard` ist der erwartete Seitenpfad `https://ilka-info.github.io/cardgame-scoreboard/`.

Einmalige Einstellung auf GitHub:

1. Im Repository **Settings → Pages** öffnen.
2. Unter **Build and deployment** bei **Source** `GitHub Actions` auswählen.
3. Danach löst ein Push auf `main` die Veröffentlichung aus. Den Lauf und die Seitenadresse findest du unter **Actions** beziehungsweise **Settings → Pages**.

Zum lokalen Prüfen des Produktions-Builds:

```powershell
npm run build
npm run preview
```
## Ergänzende Arbeitsschritte über den MVP hinaus
1. Pop-up Window für den Gewinner: Hovern über die Überschrift und Spieler hat über 200 Punkte und am meisten Punkte. Erscheint ein Pop-up mit "Herzlichen Glückwunsch [Name]". Du hast allen Gemeinheiten getrotzt und dich zum/zur Sieger*in gekrönt!" Zusätzlich soll ein Konfetti-Effekt ausgelöst werden. **Erledigt**
2.

## Vorläufige Abnahmekriterien

- Die App lässt sich lokal starten.
- Mindestens zwei Personen können eingetragen werden und jede Punkteliste unabhängig wachsen.
- Punkte lassen sich pro Person eingeben und korrigieren.
- Gesamtsummen passen sich bei jeder Änderung automatisch an.
- Ein Neuladen erhält den Spielstand im selben Browser.
- Zurücksetzen löscht den Spielstand erst nach Bestätigung.
- Auf schmalen Displays sind alle Spielerspalten vollständig gleichzeitig sichtbar; es gibt kein horizontales Scrollen.
- Die statische App kann unter einem Repository-Unterpfad auf GitHub Pages laufen.
