# Klemmbaustein-Schach – Startpaket fürs Schülerpraktikum

Ein Schachspiel im Browser, gestaltet im Look von Klemmbausteinen.
Die komplette Optik (HTML, CSS, SVG-Grafiken) ist fertig – die Praktikantin bzw. der Praktikant
programmiert die Spiellogik Schritt für Schritt in „Missionen“ (siehe [MISSIONEN.md](MISSIONEN.md)).

Nur HTML, CSS und Vanilla JavaScript. Kein Framework, kein Build-Tool, kein npm.

---

## Starten

**Variante A – Doppelklick:** `index.html` doppelklicken. Fertig. (Funktioniert ohne Server, da kein `fetch` und keine ES-Module verwendet werden.)

**Variante B – VS Code + Live Server (empfohlen):**
1. Ordner in VS Code öffnen.
2. Erweiterung **„Live Server“** (Ritwick Dey) installieren.
3. Rechtsklick auf `index.html` → **„Open with Live Server“**.
   Der Browser lädt jetzt bei jedem Speichern automatisch neu.

`vorschau.html` zeigt alle Grafiken in verschiedenen Größen – praktisch zum Prüfen von Änderungen an den SVGs.

---

## Ordnerstruktur

```
klemmbaustein-schach/
├─ index.html          Spielseite
├─ css/style.css       Gestaltung (inkl. fertiger Klassen für Auswahl, Zughilfe, Schach)
├─ js/spiel.js         Spiellogik – hier arbeitet der/die Schüler:in
├─ assets/             Feld- und Figuren-SVGs
├─ vorschau.html       Übersicht aller SVGs
├─ MISSIONEN.md        Aufgabenblatt für den/die Schüler:in
└─ README.md           diese Datei (für Betreuer)
```

---

## Branches

| Branch | Für wen | Was ist schon fertig? |
|--------|---------|-----------------------|
| `main` | Standard-Startpaket (keine Vorkenntnisse) | Brett-Array, `zeichneBrett()`, Klick-Verdrahtung. Alle Spielfunktionen leer mit TODO. |
| `anfaenger` | Keine Vorkenntnisse, braucht mehr Führung | Wie `main`, plus Hilfsfunktionen, Spiel-Variablen und ein vorbereitetes Grundgerüst mit Lücken – viele Missionen sind „Lücken füllen“. |
| `fortgeschritten` | Erste Erfahrung (z. B. Scratch, Informatik-Unterricht) | Wie `main`, plus ein paar Hilfsfunktionen (`farbeVon`, `artVon`, `findeFeld`). |
| `profi` | Kann schon programmieren | Nur Brett-Array und Optik. Auch `zeichneBrett()` wird selbst geschrieben; Bonus-Missionen sind Pflicht. |
| `musterloesung` | **Nur für Betreuer** | Vollständige Lösung der Missionen 1–7 plus Schachmatt/Patt und Bauernumwandlung. |

Die Stufe am ersten Tag nach dem Warm-up festlegen (oder kurz fragen: „Hast du schon mal programmiert?“).
Die Musterlösung bitte **nicht** auf den Rechner des Schülers auschecken – sie dient den Betreuern als Referenz und zum Nachschlagen bei Fragen.

---

## Wochenplan

| Tag | Inhalt |
|-----|--------|
| **Montag** | Begrüßung, Rechner einrichten, Mission 0 (Warm-up), Mission 1 + 2 |
| **Dienstag** | Mission 3 + 4 |
| **Mittwoch – Donnerstag** | Mission 5 (Zugregeln) + Mission 6 (Zughilfe) |
| **Freitag vormittags** | Mission 7 (Schach) und/oder Bonus-Missionen |
| **Freitag nachmittags** | 10-Minuten-Demo vor dem Team |

Puffer ist bewusst eingeplant: Mission 5 dauert erfahrungsgemäß am längsten. Wer schneller ist, macht Bonus-Missionen.

---

## Tipps für Betreuer

- **Ein Commit pro Mission.** So sieht man am Ende den Fortschritt und kann bei Problemen zurückspringen.
  Commit-Messages auf Deutsch, z. B. `Mission 3: Abwechselnd ziehen`.
- Die Tipps in `MISSIONEN.md` sind gestaffelt (Tipp 1 vage, Tipp 3 fast die Lösung). Erst selbst probieren lassen.
- KI-Tools sind erlaubt – aber jede übernommene Zeile muss erklärt werden können. Einfach ab und zu auf eine Zeile zeigen und fragen: „Was macht die?“
- Wichtigstes Konzept: **Array ändern → `zeichneBrett()` aufrufen.** Wenn „nichts passiert“, fehlt fast immer der Aufruf von `zeichneBrett()`.
- Browser-Konsole (F12) früh zeigen – dort stehen Fehlermeldungen mit Zeilennummer.
- Alle CSS-Klassen für die Missionen sind schon fertig: `ausgewaehlt`, `moeglicher-zug`, `schlagbar`, `im-schach` (auf `.feld`) sowie `schwarz-am-zug` (auf `#am-zug-anzeige`).

---

## Hinweis zu Marken

Im gesamten Projekt wird neutral von „Klemmbausteinen“ gesprochen, Markennamen kommen nicht vor. Die Figuren sind eigene, selbst gezeichnete Spielfiguren im Klemmbaustein-Stil.
