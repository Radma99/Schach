# 🧱 Deine Missionen: Klemmbaustein-Schach

Willkommen! Diese Woche baust du dein eigenes Schachspiel – im Browser, aus Klemmbausteinen.
Die Grafiken sind schon fertig. **Du** bringst dem Spiel bei, wie Schach funktioniert.

Du brauchst keine Vorkenntnisse. Gehe die Missionen der Reihe nach durch.
Wenn du nicht weiterkommst: Klappe erst **Tipp 1** auf, dann Tipp 2, dann Tipp 3.
Und frag ruhig deine Betreuer – dafür sind sie da! 🙂

> **🤖 KI-Tools?** Du darfst KI-Tools (z. B. Chatbots) benutzen.
> Aber: **Jede Zeile, die du übernimmst, musst du erklären können.**
> Deine Betreuer fragen nach! Wenn du etwas nicht verstehst, frag die KI: „Erklär mir diese Zeile wie einem Anfänger.“

---

## 🟢 Deine Stufe: Anfänger

In deiner `js/spiel.js` ist schon **viel vorbereitet**:

- Alle Variablen, die sich das Spiel merken muss (`ausgewaehlteZeile`, `amZug`, `geschlageneFiguren` …)
- Hilfsfunktionen: `farbeVon`, `artVon`, `andereFarbe`, `findeFeld`, `istWegFrei`, `findeKoenig`
- Das Grundgerüst von `feldGeklickt` und allen anderen Funktionen
- Die Anzeige der geschlagenen Figuren
- Die Zugregel für den **Turm** – als Beispiel, wie so eine Regel aussieht

**Deine Aufgabe:** Fülle die Lücken, die mit `TODO Mission X` markiert sind.
Suche mit **Strg+F** (Mac: **Cmd+F**) nach `TODO Mission 1`, dann `TODO Mission 2` usw.
Wenn ein Tipp sagt „Lege eine Variable an“ oder „Schreibe eine Hilfsfunktion“ – die gibt es bei dir schon. Benutze sie einfach!

---

## 📖 So funktioniert unser Brett

In `js/spiel.js` steht ganz oben das **Array** `brett`. Ein Array ist eine Liste.
Unser Brett ist eine Liste mit 8 Zeilen – und jede Zeile ist eine Liste mit 8 Feldern:

```
            Spalte 0   Spalte 1     ...   Spalte 7
Zeile 0   [ "s-turm",  "s-springer", ...,  "s-turm" ]    ← Schwarz (oben)
Zeile 1   [ "s-bauer", "s-bauer",    ...,  "s-bauer" ]
Zeile 2   [ null,      null,         ...,  null ]        ← leer
  ...
Zeile 7   [ "w-turm",  "w-springer", ...,  "w-turm" ]    ← Weiß (unten)
```

- `brett[7][4]` ist das Feld in **Zeile 7, Spalte 4** – dort steht `"w-koenig"`.
- `"w-..."` ist eine weiße Figur, `"s-..."` eine schwarze.
- `null` heißt: Das Feld ist leer.

**Das Wichtigste überhaupt:** Das Array ist die Wahrheit. Die Webseite ist nur ein Bild davon.

```
  1. Array ändern               2. zeichneBrett() aufrufen       3. Browser zeigt das neue Brett
  brett[4][4] = "w-bauer";  →   zeichneBrett();             →    🧱 Der Bauer steht auf dem neuen Feld
  brett[6][4] = null;
```

Wenn du nur das Array änderst, passiert auf dem Bildschirm **nichts**.
Erst `zeichneBrett()` baut das Brett neu – mit allem, was gerade im Array steht.

---

## Mission 0: Warm-up 🔥

**Ziel:** Du lernst deine Werkzeuge kennen.

1. Öffne `index.html` im Browser. Du siehst das Brett.
2. Ändere in `index.html` die Überschrift und trage bei „Programmiert von“ deinen Namen ein. Speichern, Browser neu laden (F5).
3. Ändere in `css/style.css` eine Farbe, z. B. `--gelb` oder `--himmel`. Was passiert?
4. Drücke im Browser **F12** und öffne die **Konsole** („Console“). Klicke auf ein Feld. Was erscheint dort?

**Am Ende siehst du:** Deine Überschrift, deine Farben – und in der Konsole steht bei jedem Klick, welches Feld du angeklickt hast.

<details><summary>💡 Tipp 1</summary>

Die Überschrift steht zwischen `<h1>` und `</h1>`.
</details>

<details><summary>💡 Tipp 2</summary>

Die Farben stehen ganz oben in `style.css` im Block `:root { ... }`. Farben sind z. B. `#ff0000` (rot) oder einfach `orange`.
</details>

<details><summary>💡 Tipp 3</summary>

Die Meldung in der Konsole kommt aus `console.log(...)` in der Funktion `feldGeklickt` in `js/spiel.js`. Schreib dort mal `console.log("Hallo!");` dazu.
</details>

- [ ] Mission 0 geschafft!

---

## Mission 1: Figur auswählen 👆

**Ziel:** Wenn du auf eine Figur klickst, leuchtet das Feld auf.

**Am Ende siehst du:** Ein gelber Rahmen um das angeklickte Feld, und die Figur hebt sich ein bisschen an.

<details><summary>💡 Tipp 1</summary>

Das Spiel muss sich **merken**, welches Feld ausgewählt ist. Dafür brauchst du Variablen *außerhalb* der Funktion (ganz oben, unter dem Brett).
</details>

<details><summary>💡 Tipp 2</summary>

Lege zwei Variablen an: `let ausgewaehlteZeile = null;` und `let ausgewaehlteSpalte = null;`.
In `feldGeklickt` speicherst du dort `zeile` und `spalte`. In `style.css` gibt es schon die Klasse `ausgewaehlt` – die musst du nur an das richtige Feld hängen.
</details>

<details><summary>💡 Tipp 3</summary>

Mit dieser kleinen Funktion findest du das Feld auf der Webseite:

```js
function findeFeld(zeile, spalte) {
  return document.querySelector('.feld[data-zeile="' + zeile + '"][data-spalte="' + spalte + '"]');
}
```

Und in `feldGeklickt`:

```js
ausgewaehlteZeile = zeile;
ausgewaehlteSpalte = spalte;
zeichneBrett();
findeFeld(zeile, spalte).classList.add("ausgewaehlt");
```
Warum erst `zeichneBrett()` und dann markieren? Probier es andersherum aus!
</details>

- [ ] Mission 1 geschafft!

---

## Mission 2: Figur ziehen 🚚

**Ziel:** Erster Klick wählt eine Figur aus, zweiter Klick setzt sie auf das neue Feld. Regeln gibt es noch keine.

**Am Ende siehst du:** Du kannst jede Figur überall hinstellen.

<details><summary>💡 Tipp 1</summary>

Es gibt zwei Situationen: Es ist **noch nichts** ausgewählt (dann auswählen) – oder es ist **schon etwas** ausgewählt (dann ziehen). Das unterscheidest du mit `if`.
</details>

<details><summary>💡 Tipp 2</summary>

Ziehen heißt im Array: Die Figur an die neue Stelle schreiben, die alte Stelle auf `null` setzen. Danach die Auswahl zurücksetzen (`null`) und `zeichneBrett()` aufrufen.
Achtung: Auf ein leeres Feld zu klicken, wenn noch nichts ausgewählt ist, soll nichts tun.
</details>

<details><summary>💡 Tipp 3</summary>

```js
if (ausgewaehlteZeile === null) {
  // Erster Klick: nur auswählen, wenn dort eine Figur steht
  if (brett[zeile][spalte] !== null) {
    ausgewaehlteZeile = zeile;
    ausgewaehlteSpalte = spalte;
  }
} else {
  // Zweiter Klick: Figur ziehen
  brett[zeile][spalte] = brett[ausgewaehlteZeile][ausgewaehlteSpalte];
  brett[ausgewaehlteZeile][ausgewaehlteSpalte] = null;
  ausgewaehlteZeile = null;
  ausgewaehlteSpalte = null;
}
zeichneBrett();
```
Und die Markierung aus Mission 1? Die kannst du jetzt am Ende von `zeichneBrett()` einbauen – dann ist sie nach jedem Neuzeichnen da.
</details>

- [ ] Mission 2 geschafft!

---

## Mission 3: Abwechselnd ziehen 🔄

**Ziel:** Weiß und Schwarz sind abwechselnd dran. Man kann nur eigene Figuren auswählen.

**Am Ende siehst du:** Rechts steht „Am Zug: Weiß“ bzw. „Am Zug: Schwarz“. Klickst du auf eine Figur der falschen Farbe, passiert nichts.

<details><summary>💡 Tipp 1</summary>

Merke dir in einer Variablen, wer dran ist, z. B. `let amZug = "w";`. Nach jedem Zug wechselt sie.
</details>

<details><summary>💡 Tipp 2</summary>

Die Farbe einer Figur ist der erste Buchstabe: `"w-turm".charAt(0)` ergibt `"w"`.
Die Anzeige änderst du so: `document.getElementById("am-zug").textContent = "Schwarz";`
Bonus: Hängst du an `am-zug-anzeige` die Klasse `schwarz-am-zug`, wird der kleine Stein dunkel.
</details>

<details><summary>💡 Tipp 3</summary>

```js
function farbeVon(figur) {
  return figur.charAt(0);
}

// beim Auswählen:
if (brett[zeile][spalte] !== null && farbeVon(brett[zeile][spalte]) === amZug) { ... }

// nach dem Zug:
if (amZug === "w") {
  amZug = "s";
} else {
  amZug = "w";
}
```
</details>

- [ ] Mission 3 geschafft!

---

## Mission 4: Schlagen ⚔️

**Ziel:** Ziehst du auf eine gegnerische Figur, ist sie geschlagen. Eigene Figuren kann man nicht schlagen.

**Am Ende siehst du:** Geschlagene Figuren erscheinen rechts unter „Geschlagene Figuren“.

<details><summary>💡 Tipp 1</summary>

Bevor die Figur zieht, schau nach, was auf dem Zielfeld steht. Ist es eine gegnerische Figur, merke sie dir in einer Liste.
</details>

<details><summary>💡 Tipp 2</summary>

Eine leere Liste: `let geschlageneFiguren = [];` – etwas hinzufügen: `geschlageneFiguren.push("s-bauer");`.
Die Regel „eigene Figuren nicht schlagen“ gehört in `istZugErlaubt`. Nutze sie in `feldGeklickt` mit `if (istZugErlaubt(...)) { ... }`.
Kleiner Trick: Klickst du beim zweiten Klick auf eine eigene Figur, kannst du einfach die Auswahl auf diese Figur wechseln.
</details>

<details><summary>💡 Tipp 3</summary>

In `istZugErlaubt`:
```js
const figur = brett[vonZeile][vonSpalte];
const ziel = brett[nachZeile][nachSpalte];
if (ziel !== null && farbeVon(ziel) === farbeVon(figur)) {
  return false;
}
return true;
```
Zum Anzeigen: Bereich holen mit `document.getElementById("geschlagene-figuren")`, mit `innerHTML = ""` leeren, dann in einer `for`-Schleife für jede Figur ein `<img>` bauen (schau dir an, wie `zeichneBrett()` das macht!).
</details>

- [ ] Mission 4 geschafft!

---

## Mission 5: Zugregeln 📏

**Ziel:** Jede Figur zieht nur so, wie es im Schach erlaubt ist. Mach sie **in dieser Reihenfolge** – jede baut auf der vorigen auf:

| # | Figur | Regel |
|---|-------|-------|
| 5a | Turm | gerade: nur waagerecht oder senkrecht, nicht über andere Figuren |
| 5b | Läufer | nur schräg (diagonal), nicht über andere Figuren |
| 5c | Dame | Turm **oder** Läufer – du hast beides schon! |
| 5d | König | genau ein Feld in jede Richtung |
| 5e | Springer | „L-Form“: 2 Felder in eine Richtung, 1 zur Seite – darf springen |
| 5f | Bauer | 1 Feld vorwärts (am Anfang auch 2), schlägt schräg vorwärts |

**Am Ende siehst du:** Falsche Züge funktionieren nicht mehr.

<details><summary>💡 Tipp 1</summary>

Rechne aus, wie weit die Figur zieht: `zeilenAbstand = nachZeile - vonZeile` und `spaltenAbstand = nachSpalte - vonSpalte`.
`Math.abs(...)` macht aus `-3` eine `3`. Mach für jede Figur eine eigene kleine Funktion, z. B. `istTurmZugErlaubt(...)`.
</details>

<details><summary>💡 Tipp 2</summary>

- **Turm:** `vonZeile === nachZeile` oder `vonSpalte === nachSpalte`
- **Läufer:** Zeilen-Abstand und Spalten-Abstand sind gleich groß (mit `Math.abs`)
- **König:** beide Abstände sind höchstens 1
- **Springer:** Abstände sind 2 und 1 – oder 1 und 2
- **Bauer:** Weiß zieht nach oben (Zeile wird kleiner), Schwarz nach unten. Startzeile: Weiß 6, Schwarz 1.
- **Weg frei?** Gehe in einer Schleife Feld für Feld vom Start zum Ziel und prüfe, ob ein Feld dazwischen nicht `null` ist.
</details>

<details><summary>💡 Tipp 3</summary>

```js
function istWegFrei(vonZeile, vonSpalte, nachZeile, nachSpalte) {
  // In welche Richtung geht es? -1, 0 oder +1
  let schrittZeile = 0;
  if (nachZeile > vonZeile) { schrittZeile = 1; }
  if (nachZeile < vonZeile) { schrittZeile = -1; }
  let schrittSpalte = 0;
  if (nachSpalte > vonSpalte) { schrittSpalte = 1; }
  if (nachSpalte < vonSpalte) { schrittSpalte = -1; }

  let zeile = vonZeile + schrittZeile;
  let spalte = vonSpalte + schrittSpalte;
  while (zeile !== nachZeile || spalte !== nachSpalte) {
    if (brett[zeile][spalte] !== null) {
      return false;
    }
    zeile = zeile + schrittZeile;
    spalte = spalte + schrittSpalte;
  }
  return true;
}

function istTurmZugErlaubt(vonZeile, vonSpalte, nachZeile, nachSpalte) {
  if (vonZeile !== nachZeile && vonSpalte !== nachSpalte) {
    return false;
  }
  return istWegFrei(vonZeile, vonSpalte, nachZeile, nachSpalte);
}
```
In `istZugErlaubt` prüfst du dann den Namen der Figur: `if (figur.endsWith("turm")) { ... }`
</details>

- [ ] 5a Turm
- [ ] 5b Läufer
- [ ] 5c Dame
- [ ] 5d König
- [ ] 5e Springer
- [ ] 5f Bauer

---

## Mission 6: Hilfe – mögliche Züge zeigen 🟢

**Ziel:** Wenn du eine Figur auswählst, werden alle Felder markiert, auf die sie ziehen darf.

**Am Ende siehst du:** Grüne Punkte auf freien Feldern, rote Ringe um Figuren, die man schlagen kann.

<details><summary>💡 Tipp 1</summary>

Du hast schon `istZugErlaubt`! Frag sie einfach für **jedes** Feld des Bretts.
</details>

<details><summary>💡 Tipp 2</summary>

Zwei `for`-Schleifen (wie in `zeichneBrett`). Ist der Zug erlaubt, hänge an das Feld die Klasse `moeglicher-zug` (leeres Feld) oder `schlagbar` (dort steht eine Figur). Rufe `zeigeMoeglicheZuege` nach dem Markieren der Auswahl auf.
</details>

<details><summary>💡 Tipp 3</summary>

```js
for (let nachZeile = 0; nachZeile < 8; nachZeile++) {
  for (let nachSpalte = 0; nachSpalte < 8; nachSpalte++) {
    if (istZugErlaubt(zeile, spalte, nachZeile, nachSpalte)) {
      const feld = findeFeld(nachZeile, nachSpalte);
      if (brett[nachZeile][nachSpalte] === null) {
        feld.classList.add("moeglicher-zug");
      } else {
        feld.classList.add("schlagbar");
      }
    }
  }
}
```
Achtung: Darf eine Figur auf ihr eigenes Feld „ziehen“? Sorge dafür, dass `istZugErlaubt` dann `false` sagt.
</details>

- [ ] Mission 6 geschafft!

---

## Mission 7: Schach! ♚

**Ziel:** Das Spiel erkennt, wenn ein König angegriffen wird, und zeigt es an.

**Am Ende siehst du:** Das Feld des Königs blinkt rot und rechts erscheint „Schach!“.

<details><summary>💡 Tipp 1</summary>

Ein König steht im Schach, wenn **irgendeine** gegnerische Figur auf sein Feld ziehen könnte.
</details>

<details><summary>💡 Tipp 2</summary>

1. Suche den König im Brett (zwei Schleifen, bis du `"w-koenig"` bzw. `"s-koenig"` findest).
2. Gehe alle Felder durch. Steht dort eine gegnerische Figur, frag `istZugErlaubt(...)` mit dem Königsfeld als Ziel.
3. Zeige die Meldung mit `document.getElementById("meldung").textContent = "Schach!";` und hänge die Klasse `im-schach` an das Königsfeld.
</details>

<details><summary>💡 Tipp 3</summary>

```js
function istKoenigImSchach(farbe) {
  // 1. König suchen
  let koenigZeile = -1;
  let koenigSpalte = -1;
  for (let zeile = 0; zeile < 8; zeile++) {
    for (let spalte = 0; spalte < 8; spalte++) {
      if (brett[zeile][spalte] === farbe + "-koenig") {
        koenigZeile = zeile;
        koenigSpalte = spalte;
      }
    }
  }
  // 2. Kann ihn eine gegnerische Figur erreichen?
  for (let zeile = 0; zeile < 8; zeile++) {
    for (let spalte = 0; spalte < 8; spalte++) {
      const figur = brett[zeile][spalte];
      if (figur !== null && farbeVon(figur) !== farbe) {
        if (istZugErlaubt(zeile, spalte, koenigZeile, koenigSpalte)) {
          return true;
        }
      }
    }
  }
  return false;
}
```
Rufe sie am Ende von `zeichneBrett()` für den Spieler auf, der gerade dran ist.
</details>

- [ ] Mission 7 geschafft!

---

## ★ Bonus-Missionen

Alles geschafft? Wow! 🎉 Such dir aus, was du noch bauen willst:

- [ ] **Schachmatt:** Der König steht im Schach und es gibt keinen Zug mehr, der ihn rettet → Spiel vorbei. *(Tipp: Probiere jeden möglichen Zug im Array aus, prüfe `istKoenigImSchach` und mache den Zug wieder rückgängig.)*
- [ ] **Bauernumwandlung:** Erreicht ein Bauer die letzte Reihe, wird er zur Dame.
- [ ] **Rochade:** König und Turm tauschen in einem Zug die Plätze (wenn beide noch nicht gezogen haben).
- [ ] **Eigenes Farbthema:** Gestalte die Seite um – z. B. Weltraum, Unterwasser oder deine Lieblingsfarben.
- [ ] **Zug-Historie:** Zeige eine Liste aller bisherigen Züge an.
- [ ] **Geräusch beim Ziehen:** Ein „Klack“ bei jedem Zug. *(Tipp: `new Audio("klack.mp3").play();`)*

---

### 🏁 Am Freitag

Du zeigst dein Spiel in einer **10-Minuten-Demo** dem Team. Überlege dir:
1. Was kann dein Spiel?
2. Auf welche Stelle im Code bist du besonders stolz?
3. Was war am schwierigsten – und wie hast du es gelöst?

Viel Spaß beim Bauen! 🧱
