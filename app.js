import { eintragHinzufuegen, alleEintraege, eintragLoeschen, eintragBearbeiten } from './scripts/gratitude.js';
import { zielSpeichern, zielVonHeute } from './scripts/goals.js';
import { zufallsZitat } from "./scripts/quotes.js";
import { hintergrundAnwenden, naechsterHintergrund } from "./scripts/backgrounds.js";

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
const hintergrundWechselnButton = document.getElementById('hintergrundWechseln');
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

  for (const eintrag of eintraege) {
    const div = document.createElement('div');

    const datum = document.createElement('p');
    datum.textContent = new Date(eintrag.erstelltAm).toLocaleString('de-DE');

    const text = document.createElement('p');
    text.textContent = eintrag.text;

    const bearbeiten = document.createElement('button');
    bearbeiten.textContent = 'Bearbeiten';
    bearbeiten.addEventListener('click', async () => {
      const neuerText = prompt('Neuen Text eingeben:', eintrag.text);
      if (neuerText !== null) {
        const ergebnis = await eintragBearbeiten(eintrag.id, neuerText);
        hinweisAnzeige.textContent = ergebnis.hinweis;
        await listeZeigen();
      }
    });

    const loeschen = document.createElement('button');
    loeschen.textContent = 'Löschen';
    loeschen.addEventListener('click', async () => {
      if (!confirm('Eintrag wirklich löschen?')) {
        return;
      }
      await eintragLoeschen(eintrag.id);
      await listeZeigen();
    });

    div.append(datum, text, bearbeiten, loeschen);
    listeAnzeige.append(div);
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
  zitatElement.textContent = `${zitat.text} - ${zitat.autor}`;

  hintergrundWechselnButton.addEventListener('click', async () => {
      const hintergrund = await naechsterHintergrund();
  });
}
bildschirmZeigen();