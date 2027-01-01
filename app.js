import { eintragHinzufuegen, alleEintraege } from './scripts/gratitude.js';
import { zielSpeichern, zielVonHeute } from './scripts/goals.js';
import { zufallsZitat } from "./scripts/quotes.js";
import { hintergrundAnwenden } from "./scripts/backgrounds.js";

const dankbarkeitFeld = document.getElementById('dankbarkeit');
const dankHinweis = document.getElementById('dankHinweis');
const zielHinweis = document.getElementById('zielHinweis');
const dankFeld = document.querySelector('.feld');
const listeAnzeige = document.getElementById('liste');
const zielButton = document.getElementById('zielButton');
const zielFeld = document.getElementById('ziel');
const zielText = document.getElementById('zielText');
const dankForm = document.getElementById('dankForm');
const zielForm = document.getElementById('zielForm');
const zielZeile = document.getElementById('zielZeile');
const zielBearbeiten = document.getElementById('zielBearbeiten');
const speichernButton = document.getElementById('speichern');
const speichernText = document.getElementById('speichernText');


function fehlerAus(feld, hinweis) {
  feld.classList.remove('rot');
  hinweis.hidden = true;
}

function fehlerZeigen(feld, hinweis, text) {
  clearTimeout(timer.get(hinweis)); // alten Timer stoppen
  feld.classList.add('rot');
  hinweis.textContent = text;
  hinweis.hidden = false;
  timer.set(hinweis, setTimeout(() => fehlerAus(feld, hinweis), 3000));
}

dankForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const ergebnis = await eintragHinzufuegen(dankbarkeitFeld.value);
  if (!ergebnis.ok) {
    fehlerZeigen(dankFeld, dankHinweis, ergebnis.hinweis);
    return;
  }
  dankbarkeitFeld.value = '';
  await listeZeigen();
  fehlerAus(dankFeld, dankHinweis);
  buttonZustand(true);
});

dankbarkeitFeld.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault(); // 1. Verhindert den Zeilenumbruch in der Textarea
    dankForm.requestSubmit(); // 2. Sendet das Formular ab
  }
});

dankbarkeitFeld.addEventListener('input', () => {
  speichernButton.textContent = 'Speichern';
  speichernButton.disabled = false;
  speichernButton.classList.remove('gespeichert');
});



zielForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const ergebnis = await zielSpeichern(zielFeld.value);
  if (!ergebnis.ok) {
    fehlerZeigen(zielForm, zielHinweis, ergebnis.hinweis);
    return;
  }
  fehlerAus(zielForm, zielHinweis);
  await zielAnzeigen();
});

async function listeZeigen() {
  const eintraege = await alleEintraege();
  listeAnzeige.replaceChildren();

  const neuesteEintraege = eintraege.slice(0, 5);

  for (const eintrag of neuesteEintraege) {
    const li = document.createElement('li');
    li.textContent = eintrag.text;
    listeAnzeige.appendChild(li);
  }
}
listeZeigen();

async function zielAnzeigen() {
  const ziel = await zielVonHeute();

  if (ziel) {
    zielText.textContent = ziel.text;
    zielZeile.hidden = false;
    zielFeld.hidden = true;
    zielButton.hidden = true;
  } else {
    zielZeile.hidden = true;
    zielFeld.hidden = false;
    zielButton.hidden = false;
  }
}
zielBearbeiten.addEventListener('click', () => {
  zielFeld.value = zielText.textContent;
  zielZeile.hidden = true;               
  zielFeld.hidden = false;
  zielButton.hidden = false;
  zielFeld.focus();                    
});
zielAnzeigen();

async function bildschirmZeigen() {
  await hintergrundAnwenden();
  const zitat = await zufallsZitat();
  const zitatElement = document.getElementById('zitat');
  const zitatQuelleElement = document.getElementById('zitatQuelle');
  zitatElement.textContent = `„${zitat.text}“`;
  zitatQuelleElement.textContent = `— ${zitat.autor}`;
}
bildschirmZeigen();

function fehlerAus(feld, hinweis) {
  feld.classList.remove('rot');
  hinweis.classList.remove('sichtbar');
}

function fehlerZeigen(feld, hinweis, text) {
  feld.classList.add('rot');
  hinweis.textContent = text;
  hinweis.classList.add('sichtbar');
}

function buttonZustand(gespeichert) {
  speichernButton.classList.toggle('gespeichert', gespeichert);
  speichernText.textContent = gespeichert ? 'Gespeichert' : 'Speichern';
}