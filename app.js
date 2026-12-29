import { eintragHinzufuegen } from './scripts/gratitude.js';
const dankbarkeitFeld = document.getElementById('dankbarkeit');
const hinweisAnzeige = document.getElementById('hinweis');
const speichernKnopf = document.getElementById('speichern');
speichernKnopf.addEventListener('click', async () => {
 const ergebnis = await eintragHinzufuegen(dankbarkeitFeld.value);
hinweisAnzeige.textContent = ergebnis.hinweis;
if (ergebnis.ok) {
  dankbarkeitFeld.value = '';
}
});