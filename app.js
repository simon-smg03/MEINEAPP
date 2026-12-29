import { eintragHinzufuegen, alleEintraege } from './scripts/gratitude.js';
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
  listeAnzeige.textContent = '';

  for (const eintrag of eintraege) {
    const p = document.createElement('p');
    p.textContent = eintrag.text;
    listeAnzeige.append(p);
  }
}
listeZeigen();
