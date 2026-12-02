// =========================================================
//  Klemmbaustein-Schach  –  Stufe: PROFI
// =========================================================
//  Du kannst schon programmieren? Dann baust du hier fast
//  alles selbst. Fertig sind nur die Optik (HTML, CSS, SVGs)
//  und die Startaufstellung. Siehe MISSIONEN.md.
//
//  Spielregeln für deinen Code:
//  - Nur Vanilla JavaScript, keine Bibliotheken.
//  - Kein fetch, keine Module – index.html muss per Doppelklick laufen.
//  - Deutsche Namen ohne Umlaute (laeufer, koenig).
//  - Schreib so, dass ein Anfänger deinen Code lesen kann:
//    kleine, benannte Funktionen und gute Kommentare.
// =========================================================


// ---------------------------------------------------------
//  Das Brett (FERTIG)
// ---------------------------------------------------------
//  brett[zeile][spalte]
//  Zeile 0 = oben (Schwarz), Zeile 7 = unten (Weiß).
//  Figuren: "w-turm", "s-dame", ... oder null für ein leeres Feld.
//  Die Bilder heißen genauso: assets/figuren/w-turm.svg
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
//  Profi-Mission A: Das Brett zeichnen
// ---------------------------------------------------------
//  TODO: Baue aus dem Array "brett" das Brett im Element #brett.
//
//  Anforderungen:
//  - 64 Elemente <div class="feld"> (das CSS-Grid mit 8 Spalten ist fertig)
//  - jedes Feld bekommt data-zeile und data-spalte
//  - im Feld ein <img> mit assets/feld-hell.svg bzw. assets/feld-dunkel.svg
//    (unten links, also brett[7][0], ist dunkel)
//  - steht dort eine Figur: zusätzlich <img class="figur"> mit assets/figuren/<figur>.svg
//  - ein Klick auf ein Feld ruft feldGeklickt(zeile, spalte) auf (als Zahlen!)
//  - die Funktion muss beliebig oft aufrufbar sein (vorher alles Alte entfernen)
// ---------------------------------------------------------
function zeichneBrett() {
  // TODO Profi-Mission A
}


// ---------------------------------------------------------
//  Ab hier: Spiellogik (Missionen 1–7 und Pflicht-Bonus)
// ---------------------------------------------------------
//  Die Namen unten sind ein Vorschlag, damit deine Betreuer
//  sich schnell zurechtfinden. Weitere Funktionen und Variablen
//  legst du selbst an.
// ---------------------------------------------------------

function feldGeklickt(zeile, spalte) {
  // TODO Mission 1–4
  console.log("Geklickt: Zeile " + zeile + ", Spalte " + spalte);
}

function istZugErlaubt(vonZeile, vonSpalte, nachZeile, nachSpalte) {
  // TODO Mission 4 + 5 (später auch: eigener König darf nicht im Schach stehen bleiben)
  return true;
}

function zeigeMoeglicheZuege(zeile, spalte) {
  // TODO Mission 6
}

function istKoenigImSchach(farbe) {
  // TODO Mission 7
  return false;
}


// ---------------------------------------------------------
//  Start
// ---------------------------------------------------------
zeichneBrett();
