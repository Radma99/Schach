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

## Sprachen und Werkzeuge

### Programmiersprachen

| Sprache | Wofür | Wo | Wie viel arbeitet der Schüler damit? |
|---------|-------|----|--------------------------------------|
| **JavaScript** | Spiellogik: Klicks, Züge, Regeln, Schach | `js/spiel.js` | Hauptsächlich – hier passieren alle Missionen |
| **HTML** | Aufbau der Seite (Überschrift, Brett, Seitenleiste) | `index.html` | Wenig (Warm-up, ggf. Bonus) |
| **CSS** | Gestaltung: Farben, Größen, Markierungen | `css/style.css` | Wenig (Warm-up, eigenes Farbthema) |
| SVG | Grafiken der Felder und Figuren | `assets/` | Nicht nötig – ist fertig |
| Markdown | Aufgabenblatt und diese Anleitung | `*.md` | Nur lesen |

Bewusst **nicht** verwendet: Frameworks (React, Vue …), TypeScript, Node.js/npm, Build-Tools oder Bibliotheken.
Alles läuft direkt im Browser – so bleibt jede Zeile nachvollziehbar.

### Werkzeuge

**Pflicht**
- **Visual Studio Code** (kostenlos, [code.visualstudio.com](https://code.visualstudio.com)) als Editor.
- **Ein aktueller Browser** – am besten **Chrome**, **Edge** oder **Firefox**.
  Die Entwicklertools (**F12**) sind wichtig: Im Reiter **Konsole** stehen Fehlermeldungen und `console.log`-Ausgaben,
  im Reiter **Elemente** sieht man die Felder mit `data-zeile` / `data-spalte` und den CSS-Klassen.

**Empfohlene VS-Code-Erweiterungen**
- **Live Server** (Ritwick Dey) – Browser lädt beim Speichern automatisch neu.
- **German Language Pack for Visual Studio Code** – VS Code auf Deutsch, falls gewünscht.

**Nützlich in VS Code**
- `MISSIONEN.md` in der Vorschau öffnen: Rechtsklick auf die Datei → **„Vorschau öffnen“** (oder **Strg+Umschalt+V**, Mac: **Cmd+Shift+V**).
  Nur so lassen sich die Tipps auf- und zuklappen.
- **Git** direkt in VS Code über das Symbol **„Quellcodeverwaltung“** in der linken Leiste:
  Änderungen ansehen, Commit-Nachricht eintippen, committen. Alternativ **GitHub Desktop**.
- Suchen mit **Strg+F** (Mac: **Cmd+F**), z. B. nach `TODO Mission 3`.

**KI-Tools** (z. B. ChatGPT, Claude, GitHub Copilot) sind erlaubt – aber jede übernommene Zeile muss erklärt werden können.
Empfehlung: Copilot-Autovervollständigung in den ersten Tagen ausschalten, damit der Schüler selbst tippt und denkt.

### Einrichtung am Montag (Checkliste)

- [ ] VS Code installiert, Erweiterung „Live Server“ installiert
- [ ] Repository geklont bzw. als ZIP heruntergeladen und den passenden Branch ausgecheckt (siehe [Branches](#branches))
- [ ] `index.html` mit Live Server geöffnet – das Brett ist sichtbar
- [ ] Entwicklertools (F12) geöffnet, Konsole gefunden
- [ ] `MISSIONEN.md` in der Vorschau geöffnet
- [ ] Git-Name und E-Mail eingerichtet, erster Test-Commit gemacht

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
├─ README.md           diese Datei (für Betreuer)
└─ LICENSE             Lizenz (CC BY-NC 4.0)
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

## Hinweis zur Nutzung durch Dritte

Dieses Projekt ist als **Lernmaterial für ein Schülerpraktikum** entstanden und wird nur zu diesem Zweck öffentlich bereitgestellt.

- Alle Grafiken (Felder und Figuren) sind eigene, selbst gezeichnete SVGs. Sie enthalten keine fremden Bilder oder Logos.
- Im gesamten Projekt wird neutral von „Klemmbausteinen“ gesprochen. Das Projekt steht in keiner Verbindung zu einem Hersteller von Klemmbausteinen und wird von keinem Hersteller unterstützt.
- Die Spielfiguren sind im Stil bekannter Klemmbaustein-Figuren gestaltet. Solche Figurenformen können als Marke geschützt sein.
- **Nutzung für Schule, Praktikum, Unterricht und private Lernzwecke:** gern, unter Nennung des Urhebers.
- **Kommerzielle Nutzung ist nicht erlaubt** (siehe Lizenz).

## Lizenz

© 2026 Max Radmacher. Dieses Projekt (Code, Texte und Grafiken) steht unter der Lizenz
[Creative Commons Namensnennung – Nicht kommerziell 4.0 International (CC BY-NC 4.0)](https://creativecommons.org/licenses/by-nc/4.0/deed.de).
Den vollständigen Lizenztext findest du in der Datei [LICENSE](LICENSE).

Du darfst das Material kopieren, weitergeben und verändern, solange du den Urheber nennst, auf die Lizenz hinweist und es **nicht kommerziell** nutzt.
