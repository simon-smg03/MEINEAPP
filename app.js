import { eintragHinzufuegen, alleEintraege, eintragLoeschen, eintragBearbeiten } from './scripts/gratitude.js';

const dankbarkeitFeld = document.getElementById('dankbarkeit');
const hinweisAnzeige = document.getElementById('hinweis');
const speichernKnopf = document.getElementById('speichern');
const listeAnzeige = document.getElementById('liste');

speichernKnopf.addEventListener('click', async () => {
  const ergebnis = await eintragHinzufuegen(dankbarkeitFeld.value);
  hinweisAnzeige.textContent = ergebnis.hinweis;
  if (ergebnis.ok) {
    dankbarkeitFeld.value = '';
    await listeZeigen();
  }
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