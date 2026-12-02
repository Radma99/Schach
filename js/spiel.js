// =========================================================
//  Klemmbaustein-Schach  –  Stufe: ANFÄNGER
// =========================================================
//  Diese Datei ist das "Gehirn" des Spiels.
//  Vieles ist schon vorbereitet. Du füllst die Lücken,
//  die mit "TODO" markiert sind (siehe MISSIONEN.md).
//
//  Tipp: Suche mit Strg+F (Mac: Cmd+F) nach "TODO Mission 1".
// =========================================================


// ---------------------------------------------------------
//  1. Das Brett
// ---------------------------------------------------------
//  Das Brett ist eine Liste aus 8 Zeilen.
//  Jede Zeile ist wieder eine Liste aus 8 Feldern.
//
//  So liest man ein Feld aus:   brett[zeile][spalte]
//  Zeile 0 ist ganz oben (Schwarz), Zeile 7 ganz unten (Weiß).
//  Spalte 0 ist ganz links, Spalte 7 ganz rechts.
//
//  Jede Figur ist ein Text aus Farbe und Name:
//    "w-..." = weiße Figur,  "s-..." = schwarze Figur
//  null bedeutet: Das Feld ist leer.
// ---------------------------------------------------------
let brett = [
  ["s-turm",  "s-springer", "s-laeufer", "s-dame",  "s-koenig", "s-laeufer", "s-springer", "s-turm"],
  ["s-bauer", "s-bauer",    "s-bauer",   "s-bauer", "s-bauer",  "s-bauer",   "s-bauer",    "s-bauer"],
  [null,      null,         null,        null,      null,       null,        null,         null],
  [null,      null,         null,        null,      null,       null,        null,         null],
  [null,      null,         null,        null,      null,       null,        null,         null],
  [null,      null,         null,        null,      null,       null,        null,         null],
  ["w-bauer", "w-bauer",    "w-bauer",   "w-bauer", "w-bauer",  "w-bauer",   "w-bauer",    "w-bauer"],
  ["w-turm",  "w-springer", "w-laeufer", "w-dame",  "w-koenig", "w-laeufer", "w-springer", "w-turm"]
];


// ---------------------------------------------------------
//  Spiel-Variablen: Was muss sich das Spiel merken? (FERTIG)
// ---------------------------------------------------------

// Welches Feld ist gerade ausgewählt? null bedeutet: keins
let ausgewaehlteZeile = null;
let ausgewaehlteSpalte = null;

// Wer ist am Zug? "w" = Weiß, "s" = Schwarz
let amZug = "w";

// Liste aller geschlagenen Figuren, z. B. ["s-bauer", "w-springer"]
let geschlageneFiguren = [];


// ---------------------------------------------------------
//  Hilfsfunktionen (FERTIG) – die darfst du überall benutzen!
// ---------------------------------------------------------

// Gibt die Farbe einer Figur zurück:   farbeVon("w-turm")  →  "w"
function farbeVon(figur) {
  return figur.charAt(0);
}

// Gibt die Art einer Figur zurück:     artVon("w-turm")  →  "turm"
function artVon(figur) {
  return figur.substring(2);
}

// Gibt die andere Farbe zurück:        andereFarbe("w")  →  "s"
function andereFarbe(farbe) {
  if (farbe === "w") {
    return "s";
  } else {
    return "w";
  }
}

// Sucht das Feld auf der Webseite. Damit kannst du es markieren:
//   findeFeld(3, 5).classList.add("ausgewaehlt");
function findeFeld(zeile, spalte) {
  return document.querySelector('.feld[data-zeile="' + zeile + '"][data-spalte="' + spalte + '"]');
}

// Prüft, ob zwischen Start und Ziel alle Felder leer sind.
// Funktioniert für gerade und schräge Linien (Turm, Läufer, Dame).
function istWegFrei(vonZeile, vonSpalte, nachZeile, nachSpalte) {
  // In welche Richtung geht es? -1, 0 oder +1
  let schrittZeile = 0;
  if (nachZeile > vonZeile) {
    schrittZeile = 1;
  }
  if (nachZeile < vonZeile) {
    schrittZeile = -1;
  }

  let schrittSpalte = 0;
  if (nachSpalte > vonSpalte) {
    schrittSpalte = 1;
  }
  if (nachSpalte < vonSpalte) {
    schrittSpalte = -1;
  }

  // Vom ersten Feld nach dem Start bis kurz vor das Ziel gehen
  let zeile = vonZeile + schrittZeile;
  let spalte = vonSpalte + schrittSpalte;
  while (zeile !== nachZeile || spalte !== nachSpalte) {
    if (brett[zeile][spalte] !== null) {
      return false;   // Da steht etwas im Weg!
    }
    zeile = zeile + schrittZeile;
    spalte = spalte + schrittSpalte;
  }
  return true;
}

// Sucht den König einer Farbe und gibt seine Position zurück,
// z. B. { zeile: 7, spalte: 4 }. Benutzen:  findeKoenig("w").zeile
function findeKoenig(farbe) {
  for (let zeile = 0; zeile < 8; zeile++) {
    for (let spalte = 0; spalte < 8; spalte++) {
      if (brett[zeile][spalte] === farbe + "-koenig") {
        return { zeile: zeile, spalte: spalte };
      }
    }
  }
  return null;
}


// ---------------------------------------------------------
//  2. Das Brett zeichnen (FERTIG – bis auf das Ende)
// ---------------------------------------------------------
//  Wichtig: Wenn du das Array änderst, musst du danach
//  zeichneBrett() aufrufen – sonst sieht man die Änderung nicht!
// ---------------------------------------------------------
function zeichneBrett() {
  // Den Bereich holen, in den das Brett gebaut wird
  const brettBereich = document.getElementById("brett");

  // Alles Alte wegwerfen, damit wir neu bauen können
  brettBereich.innerHTML = "";

  // Für jede Zeile ...
  for (let zeile = 0; zeile < 8; zeile++) {
    // ... und für jede Spalte in dieser Zeile ...
    for (let spalte = 0; spalte < 8; spalte++) {

      // ... ein neues Feld bauen
      const feld = document.createElement("div");
      feld.classList.add("feld");

      // Wir merken uns im Feld, wo es liegt.
      feld.dataset.zeile = zeile;
      feld.dataset.spalte = spalte;

      // Hell oder dunkel? Wenn zeile + spalte gerade ist, ist das Feld hell.
      const feldBild = document.createElement("img");
      if ((zeile + spalte) % 2 === 0) {
        feldBild.src = "assets/feld-hell.svg";
      } else {
        feldBild.src = "assets/feld-dunkel.svg";
      }
      feldBild.alt = "";
      feld.appendChild(feldBild);

      // Steht auf diesem Feld eine Figur? Dann ihr Bild obendrauf legen.
      const figur = brett[zeile][spalte];
      if (figur !== null) {
        const figurBild = document.createElement("img");
        figurBild.classList.add("figur");
        figurBild.src = "assets/figuren/" + figur + ".svg";
        figurBild.alt = figur;
        feld.appendChild(figurBild);
      }

      // Wenn jemand auf das Feld klickt, wird feldKlickVerarbeiten aufgerufen
      feld.addEventListener("click", feldKlickVerarbeiten);

      // Das fertige Feld ins Brett stecken
      brettBereich.appendChild(feld);
    }
  }

  // ----- Ab hier kommen deine Ergänzungen -----

  // Wenn ein Feld ausgewählt ist ...
  if (ausgewaehlteZeile !== null) {
    // TODO Mission 1: Markiere das ausgewählte Feld mit der Klasse "ausgewaehlt".
    //                 (Benutze findeFeld!)

    // TODO Mission 6: Rufe hier zeigeMoeglicheZuege(...) für das ausgewählte Feld auf.
  }

  // Die Seitenleiste aktualisieren
  zeigeAmZug();
  zeigeGeschlageneFiguren();
  zeigeSchach();
}


// ---------------------------------------------------------
//  3. Klicks auf ein Feld (FERTIG)
// ---------------------------------------------------------
function feldKlickVerarbeiten(ereignis) {
  const feld = ereignis.currentTarget;
  const zeile = Number(feld.dataset.zeile);
  const spalte = Number(feld.dataset.spalte);
  feldGeklickt(zeile, spalte);
}


// =========================================================
//  AB HIER BIST DU DRAN!
// =========================================================


// ---------------------------------------------------------
//  Wird aufgerufen, wenn ein Feld angeklickt wurde.
// ---------------------------------------------------------
function feldGeklickt(zeile, spalte) {
  console.log("Geklickt: Zeile " + zeile + ", Spalte " + spalte + " – dort steht: " + brett[zeile][spalte]);

  const figur = brett[zeile][spalte];

  // ----- Fall 1: Es ist noch NICHTS ausgewählt -----
  if (ausgewaehlteZeile === null) {

    // TODO Mission 1: Wenn auf dem Feld eine Figur steht (figur !== null),
    //                 speichere zeile und spalte in ausgewaehlteZeile und ausgewaehlteSpalte.
    // TODO Mission 3: Erweitere die Bedingung: Die Figur muss auch die Farbe von amZug haben.
    //                 (Benutze farbeVon!)

    zeichneBrett();
    return;   // "return" beendet die Funktion hier
  }

  // ----- Fall 2: Es ist SCHON eine Figur ausgewählt -----

  // TODO Mission 4: Wenn eine eigene Figur angeklickt wird, wechsle einfach die Auswahl
  //                 auf diese Figur, rufe zeichneBrett() auf und beende mit return.

  if (istZugErlaubt(ausgewaehlteZeile, ausgewaehlteSpalte, zeile, spalte)) {

    // TODO Mission 4: Steht auf dem Zielfeld eine Figur? Dann füge sie zu
    //                 geschlageneFiguren hinzu (mit .push).

    // TODO Mission 2: Figur im Array umsetzen:
    //                 1. Das Zielfeld bekommt die ausgewählte Figur.
    //                 2. Das alte Feld wird leer (null).

    // TODO Mission 3: Jetzt ist der andere Spieler dran (Benutze andereFarbe!).

  }

  // Auswahl aufheben und neu zeichnen
  ausgewaehlteZeile = null;
  ausgewaehlteSpalte = null;
  zeichneBrett();
}


// ---------------------------------------------------------
//  Mission 3: Anzeigen, wer am Zug ist
// ---------------------------------------------------------
function zeigeAmZug() {
  const text = document.getElementById("am-zug");
  const anzeige = document.getElementById("am-zug-anzeige");

  // TODO Mission 3: Wenn amZug "w" ist, schreibe "Weiß" in text.textContent,
  //                 sonst "Schwarz".
  //                 Bonus: Bei Schwarz an "anzeige" die Klasse "schwarz-am-zug" hängen
  //                 (und bei Weiß wieder entfernen mit classList.remove).
}


// ---------------------------------------------------------
//  Mission 4: Geschlagene Figuren anzeigen (FERTIG)
// ---------------------------------------------------------
//  Diese Funktion zeigt alles an, was in der Liste
//  geschlageneFiguren steht. Du musst die Liste nur füllen!
// ---------------------------------------------------------
function zeigeGeschlageneFiguren() {
  const bereich = document.getElementById("geschlagene-figuren");
  bereich.innerHTML = "";

  for (let i = 0; i < geschlageneFiguren.length; i++) {
    const bild = document.createElement("img");
    bild.src = "assets/figuren/" + geschlageneFiguren[i] + ".svg";
    bild.alt = geschlageneFiguren[i];
    bereich.appendChild(bild);
  }
}


// ---------------------------------------------------------
//  Darf die Figur von (vonZeile, vonSpalte) nach
//  (nachZeile, nachSpalte) ziehen?
// ---------------------------------------------------------
function istZugErlaubt(vonZeile, vonSpalte, nachZeile, nachSpalte) {
  const figur = brett[vonZeile][vonSpalte];
  const ziel = brett[nachZeile][nachSpalte];

  // Stehenbleiben ist kein Zug (FERTIG)
  if (vonZeile === nachZeile && vonSpalte === nachSpalte) {
    return false;
  }

  // TODO Mission 4: Wenn auf dem Ziel eine Figur steht UND sie dieselbe Farbe
  //                 hat wie figur, gib false zurück.

  // Mission 5: Jede Figur fragt ihre eigene Regel (FERTIG)
  const art = artVon(figur);
  if (art === "turm") {
    return istTurmZugErlaubt(vonZeile, vonSpalte, nachZeile, nachSpalte);
  }
  if (art === "laeufer") {
    return istLaeuferZugErlaubt(vonZeile, vonSpalte, nachZeile, nachSpalte);
  }
  if (art === "dame") {
    return istDameZugErlaubt(vonZeile, vonSpalte, nachZeile, nachSpalte);
  }
  if (art === "koenig") {
    return istKoenigZugErlaubt(vonZeile, vonSpalte, nachZeile, nachSpalte);
  }
  if (art === "springer") {
    return istSpringerZugErlaubt(vonZeile, vonSpalte, nachZeile, nachSpalte);
  }
  if (art === "bauer") {
    return istBauerZugErlaubt(vonZeile, vonSpalte, nachZeile, nachSpalte);
  }
  return false;
}


// ---------------------------------------------------------
//  Mission 5: Die Zugregeln
// ---------------------------------------------------------
//  Jede Funktion gibt true zurück, wenn der Zug passt.
//  Solange da "return true;" steht, darf die Figur überall hin.
// ---------------------------------------------------------

// 5a Turm – FERTIG, als Beispiel für dich!
function istTurmZugErlaubt(vonZeile, vonSpalte, nachZeile, nachSpalte) {
  // Der Turm zieht nur gerade: Entweder bleibt die Zeile gleich ODER die Spalte.
  // Wenn sich BEIDE ändern, ist es ein schräger Zug → verboten.
  if (vonZeile !== nachZeile && vonSpalte !== nachSpalte) {
    return false;
  }
  // Der Turm darf nicht über andere Figuren springen.
  return istWegFrei(vonZeile, vonSpalte, nachZeile, nachSpalte);
}

// 5b Läufer: nur schräg, Weg muss frei sein
function istLaeuferZugErlaubt(vonZeile, vonSpalte, nachZeile, nachSpalte) {
  // Math.abs macht aus einer negativen Zahl eine positive: Math.abs(-3) → 3
  const zeilenAbstand = Math.abs(nachZeile - vonZeile);
  const spaltenAbstand = Math.abs(nachSpalte - vonSpalte);

  // TODO Mission 5b: Schräg heißt: zeilenAbstand und spaltenAbstand sind gleich.
  //                  Wenn nicht → false. Danach wie beim Turm istWegFrei fragen.
  return true;
}

// 5c Dame: darf alles, was Turm ODER Läufer dürfen
function istDameZugErlaubt(vonZeile, vonSpalte, nachZeile, nachSpalte) {
  // TODO Mission 5c: Frage istTurmZugErlaubt und istLaeuferZugErlaubt.
  //                  Wenn eine davon true sagt → true.
  return true;
}

// 5d König: genau ein Feld in jede Richtung
function istKoenigZugErlaubt(vonZeile, vonSpalte, nachZeile, nachSpalte) {
  const zeilenAbstand = Math.abs(nachZeile - vonZeile);
  const spaltenAbstand = Math.abs(nachSpalte - vonSpalte);

  // TODO Mission 5d: Beide Abstände müssen höchstens 1 sein (<= 1).
  return true;
}

// 5e Springer: L-Form, darf über Figuren springen
function istSpringerZugErlaubt(vonZeile, vonSpalte, nachZeile, nachSpalte) {
  const zeilenAbstand = Math.abs(nachZeile - vonZeile);
  const spaltenAbstand = Math.abs(nachSpalte - vonSpalte);

  // TODO Mission 5e: Erlaubt ist (2 Zeilen und 1 Spalte) oder (1 Zeile und 2 Spalten).
  return true;
}

// 5f Bauer: vorwärts ziehen, schräg schlagen
function istBauerZugErlaubt(vonZeile, vonSpalte, nachZeile, nachSpalte) {
  const figur = brett[vonZeile][vonSpalte];
  const ziel = brett[nachZeile][nachSpalte];

  // Weiß zieht nach oben (Zeile wird kleiner), Schwarz nach unten (Zeile wird größer)
  let richtung = 1;
  let startZeile = 1;
  if (farbeVon(figur) === "w") {
    richtung = -1;
    startZeile = 6;
  }

  const spaltenAbstand = Math.abs(nachSpalte - vonSpalte);

  // TODO Mission 5f: Gib true zurück, wenn einer dieser Fälle passt:
  //   1. Gleiche Spalte, nachZeile === vonZeile + richtung, und das Ziel ist leer.
  //   2. Gleiche Spalte, Bauer steht auf startZeile, nachZeile === vonZeile + 2 * richtung,
  //      und beide Felder davor sind leer.
  //   3. spaltenAbstand ist 1, nachZeile === vonZeile + richtung, und auf dem Ziel steht eine Figur.
  // Sonst: false.
  return true;
}


// ---------------------------------------------------------
//  Mission 6: Mögliche Züge markieren
// ---------------------------------------------------------
function zeigeMoeglicheZuege(zeile, spalte) {
  // Für jedes Feld des Bretts ...
  for (let nachZeile = 0; nachZeile < 8; nachZeile++) {
    for (let nachSpalte = 0; nachSpalte < 8; nachSpalte++) {

      // TODO Mission 6: Frage istZugErlaubt(zeile, spalte, nachZeile, nachSpalte).
      //                 Wenn ja: Ist das Zielfeld leer → Klasse "moeglicher-zug",
      //                          sonst → Klasse "schlagbar".

    }
  }
}


// ---------------------------------------------------------
//  Mission 7: Schach erkennen
// ---------------------------------------------------------
function istKoenigImSchach(farbe) {
  const koenig = findeKoenig(farbe);

  // Für jedes Feld des Bretts ...
  for (let zeile = 0; zeile < 8; zeile++) {
    for (let spalte = 0; spalte < 8; spalte++) {
      const figur = brett[zeile][spalte];

      // TODO Mission 7: Steht hier eine GEGNERISCHE Figur, die auf das Feld des Königs
      //                 ziehen dürfte (istZugErlaubt mit koenig.zeile und koenig.spalte)?
      //                 Dann gib true zurück.

    }
  }
  return false;
}

// Zeigt "Schach!" an, wenn der König des Spielers am Zug angegriffen wird
function zeigeSchach() {
  const meldung = document.getElementById("meldung");
  meldung.textContent = "";

  // TODO Mission 7: Wenn istKoenigImSchach(amZug) true ist:
  //   1. meldung.textContent = "Schach!";
  //   2. Das Feld des Königs bekommt die Klasse "im-schach" (findeKoenig + findeFeld).
}


// ---------------------------------------------------------
//  Los geht's: Beim Laden der Seite einmal das Brett zeichnen
// ---------------------------------------------------------
zeichneBrett();
