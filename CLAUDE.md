# To-do-App

Lernprojekt: Eine Web-App, in der man Aufgaben anlegen, abhaken und löschen kann.
Der Nutzer lernt dabei programmieren und ist Anfänger – **jeden Schritt kurz erklären (was und warum)**, auf Deutsch.

## Aktueller Stand (Schritt 1)

- Reines HTML, CSS und JavaScript, keine Frameworks, kein Build-Schritt
- Aufgaben werden im Browser gespeichert (`localStorage`)
- Schlichtes, aufgeräumtes Design
- Filter: Alle / Offen / Erledigt
- Fälligkeitsdatum (optional, Format `JJJJ-MM-TT`), Hervorhebung von „Heute“ und „Überfällig“

## Ziele für später

1. Kategorien
2. Login
3. Datenbank (Server), damit jeder Nutzer seine eigene Liste hat

## Struktur

```
index.html        Seitengerüst
css/style.css     Design (Farben als CSS-Variablen in :root)
js/app.js         Startpunkt, verbindet die Teile, hält den Zustand
js/todos.js       Logik: Aufgaben anlegen/abhaken/löschen (reine Funktionen, kein DOM)
js/ui.js          Darstellung: baut das HTML der Liste
js/storage.js     Speichern/Laden – einzige Stelle, die localStorage kennt
```

Regeln, damit der Ausbau leicht bleibt:
- **Speicherzugriff nur über `storage.js`.** Die Funktionen sind bewusst `async`, damit sie später durch `fetch()`-Aufrufe an eine API ersetzt werden können, ohne den Rest zu ändern.
- **Neue Felder** (z. B. `category`, `dueDate`, `userId`) in `createTodo()` in `todos.js` ergänzen.
- Logik (`todos.js`) und Darstellung (`ui.js`) getrennt halten.
- Nutzertext immer mit `textContent` einfügen, nie mit `innerHTML` (Schutz vor eingeschleustem Code).

## Git

Das Projekt ist ein Git-Repository (Branch `main`). Nach jedem fertigen, getesteten Schritt einen Commit mit kurzer deutscher Nachricht machen und dem Nutzer erklären, was gespeichert wurde.

## Starten

ES-Module (`type="module"`) funktionieren nicht per Doppelklick auf die Datei, daher einen kleinen lokalen Server nutzen:

```
cd todo-app
python -m http.server 8000
```

Dann im Browser: http://localhost:8000
