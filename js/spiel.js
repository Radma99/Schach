// =========================================================
//  Klemmbaustein-Schach  –  Stufe: FORTGESCHRITTEN
// =========================================================
//  Diese Datei ist das "Gehirn" des Spiels.
//  Einiges ist schon fertig, anderes baust du in den Missionen
//  selbst (siehe MISSIONEN.md). Suche nach "TODO"!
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

// Sucht das Feld auf der Webseite. Damit kannst du es markieren:
//   findeFeld(3, 5).classList.add("ausgewaehlt");
// Achtung: Nach zeichneBrett() sind alle Felder neu – Markierungen also
// immer NACH dem Zeichnen setzen.
function findeFeld(zeile, spalte) {
  return document.querySelector('.feld[data-zeile="' + zeile + '"][data-spalte="' + spalte + '"]');
}


// ---------------------------------------------------------
//  2. Das Brett zeichnen (FERTIG)
// ---------------------------------------------------------
//  Diese Funktion schaut sich das Array "brett" an und baut
//  daraus die Felder und Figuren auf der Webseite.
//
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
      // (Im Browser sieht das so aus: <div data-zeile="3" data-spalte="5">)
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
}


// ---------------------------------------------------------
//  3. Klicks auf ein Feld (FERTIG)
// ---------------------------------------------------------
//  Der Browser ruft diese Funktion bei jedem Klick auf.
//  Sie liest aus, welches Feld es war, und gibt das an
//  feldGeklickt() weiter. Hier musst du nichts ändern.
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
  // TODO Mission 1: Merke dir das angeklickte Feld und hebe es hervor.
  // TODO Mission 2: Beim zweiten Klick soll die Figur dorthin ziehen.
  // TODO Mission 3: Weiß und Schwarz sind abwechselnd dran.
  // TODO Mission 4: Gegnerische Figuren schlagen.

  // Im Moment schreiben wir nur in die Konsole, was angeklickt wurde.
  // (Konsole öffnen: F12 drücken und auf "Konsole" bzw. "Console" klicken)
  console.log("Geklickt: Zeile " + zeile + ", Spalte " + spalte + " – dort steht: " + brett[zeile][spalte]);
}


// ---------------------------------------------------------
//  Darf die Figur von (vonZeile, vonSpalte) nach
//  (nachZeile, nachSpalte) ziehen?
//  Gibt true (ja) oder false (nein) zurück.
// ---------------------------------------------------------
function istZugErlaubt(vonZeile, vonSpalte, nachZeile, nachSpalte) {
  // TODO Mission 4: Eigene Figuren dürfen nicht geschlagen werden.
  // TODO Mission 5: Jede Figur hat ihre eigenen Zugregeln.

  // Im Moment ist einfach jeder Zug erlaubt.
  return true;
}


// ---------------------------------------------------------
//  Markiert alle Felder, auf die die Figur auf
//  (zeile, spalte) ziehen darf.
// ---------------------------------------------------------
function zeigeMoeglicheZuege(zeile, spalte) {
  // TODO Mission 6: Mögliche Züge farbig markieren.
}


// ---------------------------------------------------------
//  Steht der König der Farbe "w" oder "s" im Schach?
//  Gibt true (ja) oder false (nein) zurück.
// ---------------------------------------------------------
function istKoenigImSchach(farbe) {
  // TODO Mission 7: Schach erkennen.
  return false;
}


// ---------------------------------------------------------
//  Los geht's: Beim Laden der Seite einmal das Brett zeichnen
// ---------------------------------------------------------
zeichneBrett();
