import { eintragHinzufuegen, alleEintraege } from './scripts/gratitude.js';
import { zielSpeichern, zielVonHeute } from './scripts/goals.js';
import { zufallsZitat } from "./scripts/quotes.js";
import { hintergrundAnwenden } from "./scripts/backgrounds.js";

const dankbarkeitFeld = document.getElementById('dankbarkeit');
const hinweisAnzeige = document.getElementById('hinweis');
const dankbarkeitSpeichernButton = document.getElementById('speichern');
const listeAnzeige = document.getElementById('liste');
const zielButton = document.getElementById('zielButton');
const zielFeld = document.getElementById('ziel');
const zielText = document.getElementById('zielText');
const dankForm = document.getElementById('dankForm');
const zielForm = document.getElementById('zielForm');
const zielZeile = document.getElementById('zielZeile');
const zielBearbeiten = document.getElementById('zielBearbeiten');

dankForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const ergebnis = await eintragHinzufuegen(dankbarkeitFeld.value);
  hinweisAnzeige.textContent = ergebnis.hinweis;
  if (ergebnis.ok) {
    dankbarkeitFeld.value = '';
    await listeZeigen();
    dankbarkeitSpeichernButton.hidden = true;
    dankbarkeitFeld.hidden = true;
    dankForm.hidden = true;
  }
});
dankbarkeitFeld.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault(); // 1. Verhindert den Zeilenumbruch in der Textarea
    dankForm.requestSubmit(); // 2. Sendet das Formular ab
  }
});

zielForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const ergebnis = await zielSpeichern(zielFeld.value);
  if (!ergebnis.ok) {
    hinweisAnzeige.textContent = ergebnis.hinweis;
    return;
  }
  hinweisAnzeige.textContent = "";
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
  zielFeld.value = zielText.textContent; // altes Ziel ins Feld
  zielZeile.hidden = true;               // Text und Stift weg
  zielFeld.hidden = false;
  zielButton.hidden = false;
  zielFeld.focus();                      // Tastatur öffnen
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