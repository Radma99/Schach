// =========================================================
//  Klemmbaustein-Schach – MUSTERLÖSUNG
// =========================================================
//  Diese Datei enthält die komplette Lösung der Missionen 1–7
//  plus Schachmatt/Patt und Bauernumwandlung.
//  Sie ist für die Betreuer gedacht.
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
//  Spiel-Variablen: Was muss sich das Spiel merken?
// ---------------------------------------------------------

// Mission 1: Welches Feld ist gerade ausgewählt? (null = keins)
let ausgewaehlteZeile = null;
let ausgewaehlteSpalte = null;

// Mission 3: Wer ist am Zug? "w" = Weiß, "s" = Schwarz
let amZug = "w";

// Mission 4: Liste aller geschlagenen Figuren
let geschlageneFiguren = [];

// Bonus Schachmatt: Ist das Spiel vorbei? Und was soll dann angezeigt werden?
let spielVorbei = false;
let endMeldung = "";


// ---------------------------------------------------------
//  Kleine Hilfsfunktionen
// ---------------------------------------------------------

// Gibt die Farbe einer Figur zurück: "w-turm" → "w"
function farbeVon(figur) {
  return figur.charAt(0);
}

// Gibt die Art einer Figur zurück: "w-turm" → "turm"
// (Wir schneiden die ersten zwei Zeichen "w-" ab.)
function artVon(figur) {
  return figur.substring(2);
}

// Gibt die andere Farbe zurück: "w" → "s" und "s" → "w"
function andereFarbe(farbe) {
  if (farbe === "w") {
    return "s";
  } else {
    return "w";
  }
}

// Sucht das Feld (das <div>) auf der Webseite zu einer Zeile und Spalte
function findeFeld(zeile, spalte) {
  return document.querySelector('.feld[data-zeile="' + zeile + '"][data-spalte="' + spalte + '"]');
}


// ---------------------------------------------------------
//  2. Das Brett zeichnen
// ---------------------------------------------------------
//  Diese Funktion schaut sich das Array "brett" an und baut
//  daraus die Felder und Figuren auf der Webseite.
//  Am Ende kommen die Ergänzungen aus den Missionen dazu.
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

  // ----- Ergänzungen aus den Missionen -----

  // Mission 1 + 6: Ausgewähltes Feld und mögliche Züge markieren
  if (ausgewaehlteZeile !== null) {
    findeFeld(ausgewaehlteZeile, ausgewaehlteSpalte).classList.add("ausgewaehlt");
    zeigeMoeglicheZuege(ausgewaehlteZeile, ausgewaehlteSpalte);
  }

  // Mission 3: Anzeigen, wer am Zug ist
  zeigeAmZug();

  // Mission 4: Geschlagene Figuren anzeigen
  zeigeGeschlageneFiguren();

  // Mission 7: Schach anzeigen (und Bonus: Spielende)
  zeigeMeldung();
}


// ---------------------------------------------------------
//  3. Klicks auf ein Feld
// ---------------------------------------------------------
function feldKlickVerarbeiten(ereignis) {
  const feld = ereignis.currentTarget;
  const zeile = Number(feld.dataset.zeile);
  const spalte = Number(feld.dataset.spalte);
  feldGeklickt(zeile, spalte);
}


// ---------------------------------------------------------
//  Wird aufgerufen, wenn ein Feld angeklickt wurde.
//  (Mission 1, 2, 3, 4)
// ---------------------------------------------------------
function feldGeklickt(zeile, spalte) {
  // Nach Schachmatt oder Patt darf niemand mehr ziehen
  if (spielVorbei) {
    return;
  }

  const figur = brett[zeile][spalte];

  // Ist hier eine eigene Figur? (Figur vorhanden UND richtige Farbe)
  let istEigeneFigur = false;
  if (figur !== null && farbeVon(figur) === amZug) {
    istEigeneFigur = true;
  }

  // Fall 1: Es ist noch nichts ausgewählt
  if (ausgewaehlteZeile === null) {
    // Nur eigene Figuren dürfen ausgewählt werden (Mission 3)
    if (istEigeneFigur) {
      ausgewaehlteZeile = zeile;
      ausgewaehlteSpalte = spalte;
      zeichneBrett();
    }
    return;
  }

  // Fall 2: Dieselbe Figur noch einmal angeklickt → Auswahl aufheben
  if (zeile === ausgewaehlteZeile && spalte === ausgewaehlteSpalte) {
    ausgewaehlteZeile = null;
    ausgewaehlteSpalte = null;
    zeichneBrett();
    return;
  }

  // Fall 3: Eine andere eigene Figur angeklickt → Auswahl wechseln
  if (istEigeneFigur) {
    ausgewaehlteZeile = zeile;
    ausgewaehlteSpalte = spalte;
    zeichneBrett();
    return;
  }

  // Fall 4: Ein anderes Feld angeklickt → Zug versuchen
  if (istZugErlaubt(ausgewaehlteZeile, ausgewaehlteSpalte, zeile, spalte)) {
    zieheFigur(ausgewaehlteZeile, ausgewaehlteSpalte, zeile, spalte);

    // Auswahl aufheben
    ausgewaehlteZeile = null;
    ausgewaehlteSpalte = null;

    // Der andere Spieler ist dran (Mission 3)
    amZug = andereFarbe(amZug);

    // Bonus: Ist das Spiel jetzt vorbei?
    pruefeSpielende();

    zeichneBrett();
  }
  // Ist der Zug nicht erlaubt, passiert nichts – die Figur bleibt ausgewählt.
}


// ---------------------------------------------------------
//  Bewegt eine Figur im Array (Mission 2 + 4)
// ---------------------------------------------------------
function zieheFigur(vonZeile, vonSpalte, nachZeile, nachSpalte) {
  const figur = brett[vonZeile][vonSpalte];
  const ziel = brett[nachZeile][nachSpalte];

  // Mission 4: Steht auf dem Ziel eine Figur, ist sie geschlagen
  if (ziel !== null) {
    geschlageneFiguren.push(ziel);
  }

  // Figur umsetzen: neues Feld bekommt die Figur, altes Feld wird leer
  brett[nachZeile][nachSpalte] = figur;
  brett[vonZeile][vonSpalte] = null;

  // Bonus Bauernumwandlung: Bauer auf der letzten Reihe wird zur Dame
  if (figur === "w-bauer" && nachZeile === 0) {
    brett[nachZeile][nachSpalte] = "w-dame";
  }
  if (figur === "s-bauer" && nachZeile === 7) {
    brett[nachZeile][nachSpalte] = "s-dame";
  }
}


// ---------------------------------------------------------
//  Darf die Figur von (vonZeile, vonSpalte) nach
//  (nachZeile, nachSpalte) ziehen?
// ---------------------------------------------------------
function istZugErlaubt(vonZeile, vonSpalte, nachZeile, nachSpalte) {
  const figur = brett[vonZeile][vonSpalte];
  const ziel = brett[nachZeile][nachSpalte];

  // Auf dem Startfeld steht gar keine Figur
  if (figur === null) {
    return false;
  }

  // Stehenbleiben ist kein Zug
  if (vonZeile === nachZeile && vonSpalte === nachSpalte) {
    return false;
  }

  // Mission 4: Eigene Figuren dürfen nicht geschlagen werden
  if (ziel !== null && farbeVon(ziel) === farbeVon(figur)) {
    return false;
  }

  // Mission 5: Zieht die Figur so, wie es ihre Regel erlaubt?
  if (passtZurFigur(vonZeile, vonSpalte, nachZeile, nachSpalte) === false) {
    return false;
  }

  // Bonus Schachmatt: Man darf seinen eigenen König nicht im Schach stehen lassen
  if (wuerdeEigenerKoenigImSchachStehen(vonZeile, vonSpalte, nachZeile, nachSpalte)) {
    return false;
  }

  return true;
}


// ---------------------------------------------------------
//  Mission 5: Zugregeln der einzelnen Figuren
// ---------------------------------------------------------

// Schaut nach, welche Figur es ist, und fragt die passende Regel
function passtZurFigur(vonZeile, vonSpalte, nachZeile, nachSpalte) {
  const art = artVon(brett[vonZeile][vonSpalte]);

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

// Prüft, ob zwischen Start und Ziel alle Felder leer sind.
// Funktioniert für gerade und schräge Linien.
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

// 5a Turm: nur waagerecht oder senkrecht, Weg muss frei sein
function istTurmZugErlaubt(vonZeile, vonSpalte, nachZeile, nachSpalte) {
  if (vonZeile !== nachZeile && vonSpalte !== nachSpalte) {
    return false;
  }
  return istWegFrei(vonZeile, vonSpalte, nachZeile, nachSpalte);
}

// 5b Läufer: nur schräg, Weg muss frei sein
function istLaeuferZugErlaubt(vonZeile, vonSpalte, nachZeile, nachSpalte) {
  const zeilenAbstand = Math.abs(nachZeile - vonZeile);
  const spaltenAbstand = Math.abs(nachSpalte - vonSpalte);
  if (zeilenAbstand !== spaltenAbstand) {
    return false;
  }
  return istWegFrei(vonZeile, vonSpalte, nachZeile, nachSpalte);
}

// 5c Dame: darf alles, was Turm oder Läufer dürfen
function istDameZugErlaubt(vonZeile, vonSpalte, nachZeile, nachSpalte) {
  if (istTurmZugErlaubt(vonZeile, vonSpalte, nachZeile, nachSpalte)) {
    return true;
  }
  if (istLaeuferZugErlaubt(vonZeile, vonSpalte, nachZeile, nachSpalte)) {
    return true;
  }
  return false;
}

// 5d König: genau ein Feld in jede Richtung
function istKoenigZugErlaubt(vonZeile, vonSpalte, nachZeile, nachSpalte) {
  const zeilenAbstand = Math.abs(nachZeile - vonZeile);
  const spaltenAbstand = Math.abs(nachSpalte - vonSpalte);
  if (zeilenAbstand <= 1 && spaltenAbstand <= 1) {
    return true;
  }
  return false;
}

// 5e Springer: L-Form (2 + 1 oder 1 + 2), darf über Figuren springen
function istSpringerZugErlaubt(vonZeile, vonSpalte, nachZeile, nachSpalte) {
  const zeilenAbstand = Math.abs(nachZeile - vonZeile);
  const spaltenAbstand = Math.abs(nachSpalte - vonSpalte);
  if (zeilenAbstand === 2 && spaltenAbstand === 1) {
    return true;
  }
  if (zeilenAbstand === 1 && spaltenAbstand === 2) {
    return true;
  }
  return false;
}

// 5f Bauer: vorwärts ziehen, schräg schlagen
function istBauerZugErlaubt(vonZeile, vonSpalte, nachZeile, nachSpalte) {
  const figur = brett[vonZeile][vonSpalte];
  const ziel = brett[nachZeile][nachSpalte];

  // Weiß zieht nach oben (Zeile wird kleiner), Schwarz nach unten
  let richtung = 1;
  let startZeile = 1;
  if (farbeVon(figur) === "w") {
    richtung = -1;
    startZeile = 6;
  }

  const spaltenAbstand = Math.abs(nachSpalte - vonSpalte);

  // Ein Feld geradeaus – nur wenn das Feld leer ist
  if (spaltenAbstand === 0 && nachZeile === vonZeile + richtung && ziel === null) {
    return true;
  }

  // Zwei Felder geradeaus – nur vom Start aus und wenn beide Felder leer sind
  if (spaltenAbstand === 0 && vonZeile === startZeile && nachZeile === vonZeile + 2 * richtung) {
    if (ziel === null && brett[vonZeile + richtung][vonSpalte] === null) {
      return true;
    }
  }

  // Schräg vorwärts – nur zum Schlagen
  if (spaltenAbstand === 1 && nachZeile === vonZeile + richtung && ziel !== null) {
    return true;
  }

  return false;
}


// ---------------------------------------------------------
//  Mission 6: Mögliche Züge markieren
// ---------------------------------------------------------
function zeigeMoeglicheZuege(zeile, spalte) {
  // Für jedes Feld des Bretts fragen: Darf die Figur dorthin?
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
}


// ---------------------------------------------------------
//  Mission 7: Schach erkennen
// ---------------------------------------------------------

// Sucht den König einer Farbe und gibt seine Position zurück,
// z. B. { zeile: 7, spalte: 4 }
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

// Steht der König der Farbe "w" oder "s" im Schach?
function istKoenigImSchach(farbe) {
  const koenig = findeKoenig(farbe);
  if (koenig === null) {
    return false;
  }

  // Kann irgendeine gegnerische Figur auf das Feld des Königs ziehen?
  for (let zeile = 0; zeile < 8; zeile++) {
    for (let spalte = 0; spalte < 8; spalte++) {
      const figur = brett[zeile][spalte];
      if (figur !== null && farbeVon(figur) !== farbe) {
        // Hier nehmen wir passtZurFigur und NICHT istZugErlaubt,
        // weil istZugErlaubt selbst wieder istKoenigImSchach aufruft.
        if (passtZurFigur(zeile, spalte, koenig.zeile, koenig.spalte)) {
          return true;
        }
      }
    }
  }
  return false;
}

// Probiert einen Zug nur "in Gedanken" aus:
// Zug machen → nachschauen, ob der eigene König im Schach steht → Zug zurücknehmen
function wuerdeEigenerKoenigImSchachStehen(vonZeile, vonSpalte, nachZeile, nachSpalte) {
  const figur = brett[vonZeile][vonSpalte];
  const ziel = brett[nachZeile][nachSpalte];

  // Zug ausprobieren
  brett[nachZeile][nachSpalte] = figur;
  brett[vonZeile][vonSpalte] = null;

  const imSchach = istKoenigImSchach(farbeVon(figur));

  // Zug zurücknehmen – alles wieder wie vorher
  brett[vonZeile][vonSpalte] = figur;
  brett[nachZeile][nachSpalte] = ziel;

  return imSchach;
}


// ---------------------------------------------------------
//  Bonus: Schachmatt und Patt
// ---------------------------------------------------------

// Hat die Farbe noch irgendeinen erlaubten Zug?
function hatNochEinenZug(farbe) {
  for (let vonZeile = 0; vonZeile < 8; vonZeile++) {
    for (let vonSpalte = 0; vonSpalte < 8; vonSpalte++) {
      const figur = brett[vonZeile][vonSpalte];
      if (figur !== null && farbeVon(figur) === farbe) {
        // Diese Figur gehört dem Spieler – kann sie irgendwohin ziehen?
        for (let nachZeile = 0; nachZeile < 8; nachZeile++) {
          for (let nachSpalte = 0; nachSpalte < 8; nachSpalte++) {
            if (istZugErlaubt(vonZeile, vonSpalte, nachZeile, nachSpalte)) {
              return true;
            }
          }
        }
      }
    }
  }
  return false;
}

// Wird nach jedem Zug aufgerufen
function pruefeSpielende() {
  if (hatNochEinenZug(amZug)) {
    return;   // Es geht weiter
  }

  spielVorbei = true;
  if (istKoenigImSchach(amZug)) {
    // Kein Zug mehr und im Schach = Schachmatt
    if (amZug === "w") {
      endMeldung = "Schachmatt! Schwarz gewinnt!";
    } else {
      endMeldung = "Schachmatt! Weiß gewinnt!";
    }
  } else {
    // Kein Zug mehr, aber nicht im Schach = Patt (unentschieden)
    endMeldung = "Patt! Unentschieden.";
  }
}


// ---------------------------------------------------------
//  Anzeigen in der Seitenleiste
// ---------------------------------------------------------

// Mission 3: "Am Zug: Weiß" bzw. "Am Zug: Schwarz"
function zeigeAmZug() {
  const anzeige = document.getElementById("am-zug-anzeige");
  const text = document.getElementById("am-zug");

  if (amZug === "w") {
    text.textContent = "Weiß";
    anzeige.classList.remove("schwarz-am-zug");
  } else {
    text.textContent = "Schwarz";
    anzeige.classList.add("schwarz-am-zug");
  }
}

// Mission 4: Alle geschlagenen Figuren als kleine Bilder zeigen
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

// Mission 7 + Bonus: "Schach!", "Schachmatt!" oder "Patt!" anzeigen
function zeigeMeldung() {
  const meldung = document.getElementById("meldung");
  meldung.textContent = "";

  // Steht der König des Spielers, der dran ist, im Schach?
  if (istKoenigImSchach(amZug)) {
    const koenig = findeKoenig(amZug);
    findeFeld(koenig.zeile, koenig.spalte).classList.add("im-schach");
    meldung.textContent = "Schach!";
  }

  // Ist das Spiel vorbei, gewinnt diese Meldung
  if (spielVorbei) {
    meldung.textContent = endMeldung;
  }
}


// ---------------------------------------------------------
//  Los geht's: Beim Laden der Seite einmal das Brett zeichnen
// ---------------------------------------------------------
zeichneBrett();
