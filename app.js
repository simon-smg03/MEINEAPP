import { eintragHinzufuegen, alleEintraege } from './scripts/gratitude.js';
import { zielSpeichern, zielVonHeute } from './scripts/goals.js';
import { zufallsZitat } from "./scripts/quotes.js";
import { hintergrundAnwenden } from "./scripts/backgrounds.js";
import { laden, speichern } from './scripts/storage.js';

const eingabeMain = document.getElementById('eingabe');
const appMain = document.getElementById('app');
const navButtons = document.querySelectorAll('#app nav button');
const seiten = document.querySelectorAll('#app .seite');
const alleEintraegeListe = document.getElementById('alleEintraege');
const pauseFeld = document.getElementById('pause');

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
const HALTEDAUER = 2500;
const weiterButton = document.getElementById('weiter');
const ZIELE = {
  instagram: { name: "Instagram", url: "instagram://" },
  whatsapp: { name: "WhatsApp", url: "whatsapp://" },
}
const schluessel = new URLSearchParams(window.location.search).get('ziel');
const zielApp = schluessel && Object.hasOwn(ZIELE, schluessel) ? ZIELE[schluessel] : null;

if (zielApp) {
  eingabeMain.hidden = false;
  weiterButton.textContent = `Weiter zu ${zielApp.name}`;
} else {
  appMain.hidden = false;
  weiterButton.hidden = true;
}

let dankGespeichert = false;
let zielGespeichert = false;
let timer;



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
  dankGespeichert = true;
});

dankbarkeitFeld.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault(); // 1. Verhindert den Zeilenumbruch in der Textarea
    dankForm.requestSubmit(); // 2. Sendet das Formular ab
  }
});

dankbarkeitFeld.addEventListener('input', () => {
  buttonZustand(false);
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
  alleEintraegeListe.replaceChildren();
  const neuesteEintraege = eintraege.slice(0, 5);

  for (const eintrag of neuesteEintraege) {
    const li = document.createElement('li');
    li.textContent = eintrag.text;
    listeAnzeige.appendChild(li);
  }

  for (const eintrag of eintraege) {
    const li = document.createElement('li');
    li.textContent = eintrag.text;
    alleEintraegeListe.appendChild(li);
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
    zielGespeichert = true;
  } else {
    zielZeile.hidden = true;
    zielFeld.hidden = false;
    zielButton.hidden = false;
    zielGespeichert = false;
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

async function einstellungenLaden() {
  pauseFeld.value = await laden('pause', 10);
}
einstellungenLaden();

pauseFeld.addEventListener('change', async () => {
  const dauer = Math.max(1, Number(pauseFeld.value) || 1);
  pauseFeld.value = dauer;
  await speichern('pause', dauer);
});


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

function allesGespeichert() { 
  return dankGespeichert && zielGespeichert;
}

async function weiter() {
  if (!zielApp) return;
  dankGespeichert = false;
  buttonZustand(false);

  const minuten = Math.max(1, Number(await laden('pause', 10)) || 10);
  const zielUrl = encodeURIComponent(zielApp.url);
  const link = `shortcuts://x-callback-url/run-shortcut?name=Pause&input=text&text=${minuten}&x-success=${zielUrl}`;
  
  location.href = link;
}

weiterButton.addEventListener('pointerdown', () => {
  if (allesGespeichert()) return;
  clearTimeout(timer);
  weiterButton.classList.add('haelt');
  timer = setTimeout(() => {
    weiterButton.classList.remove('haelt');
    weiter();
  }, HALTEDAUER);
});

function haltenAbbrechen() {
  clearTimeout(timer);
  weiterButton.classList.remove('haelt');
}

weiterButton.addEventListener('pointerup', haltenAbbrechen);
weiterButton.addEventListener('pointercancel', haltenAbbrechen);
weiterButton.addEventListener('pointerleave', haltenAbbrechen);

weiterButton.addEventListener('click', () => {
  if (allesGespeichert()) {
    weiter();
  }
});

function seiteZeigen(name) {
  for (const seite of seiten) {
    seite.hidden = seite.id !== name;
  } 
}

for (const button of navButtons) {
  button.addEventListener('click', () => {
    seiteZeigen(button.dataset.seite);
  });
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
   zielAnzeigen();
   listeZeigen();
  }
});

