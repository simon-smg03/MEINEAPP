import { eintragHinzufuegen, alleEintraege } from './scripts/gratitude.js';
import { zielSpeichern, zielVonHeute } from './scripts/goals.js';
import { zufallsZitat } from "./scripts/quotes.js";
import { hintergrundAnwenden } from "./scripts/backgrounds.js";

// in bildschirmZeigen():
// TODO 3: Zitat mit await holen
// TODO 4: den Text mit textContent in #zitat schreiben

const dankbarkeitFeld = document.getElementById('dankbarkeit');
const hinweisAnzeige = document.getElementById('hinweis');
const dankbarkeitSpeichernButton = document.getElementById('speichern');
const listeAnzeige = document.getElementById('liste');
const zielButton = document.getElementById('zielButton');
const zielFeld = document.getElementById('ziel');
const zielText = document.getElementById('zielText');
const dankForm = document.getElementById('dankForm');
const zielForm = document.getElementById('zielForm');

dankForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const ergebnis = await eintragHinzufuegen(dankbarkeitFeld.value);
  hinweisAnzeige.textContent = ergebnis.hinweis;
  if (ergebnis.ok) {
    dankbarkeitFeld.value = '';
    await listeZeigen();
    dankbarkeitSpeichernButton.hidden = true;
    dankbarkeitFeld.hidden = true;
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

listeZeigen();
async function zielAnzeigen() {
  const ziel = await zielVonHeute();

  if (ziel) {
    zielText.textContent = ziel.text;
    zielText.hidden = false;
    zielFeld.hidden = true;
    zielButton.hidden = true;
  } else {
    zielText.hidden = true;
    zielFeld.hidden = false;
    zielButton.hidden = false;
  }
}
zielAnzeigen();

async function bildschirmZeigen() {
  await hintergrundAnwenden();
  const zitat = await zufallsZitat();
  const zitatElement = document.getElementById('zitat');
  const zitatQuelleElement = document.getElementById('zitatQuelle');
  zitatElement.textContent = `"${zitat.text}"`;
  zitatQuelleElement.textContent = `— ${zitat.autor}`;
}
bildschirmZeigen();