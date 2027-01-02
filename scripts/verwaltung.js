import { alleEintraege, eintragBearbeiten, eintragLoeschen } from './gratitude.js';

export async function verwaltungZeigen() {
  const liste = document.getElementById('alleEintraege');
  if (!liste) return;

  const eintraege = await alleEintraege();
  liste.replaceChildren();

  for (const eintrag of eintraege) {
    const li = document.createElement('li');

    const textSpan = document.createElement('span');
    textSpan.textContent = eintrag.text;

    const datumSpan = document.createElement('small');
    const datum = new Date(eintrag.erstelltAm).toLocaleDateString('de-DE');
    datumSpan.textContent = ` (${datum}) `;

    const bearbeitenBtn = document.createElement('button');
    bearbeitenBtn.type = 'button';
    bearbeitenBtn.textContent = 'Bearbeiten';
    bearbeitenBtn.addEventListener('click', async () => {
      const neuerText = prompt('Eintrag bearbeiten:', eintrag.text);
      
      if (neuerText === null) return;

      const ergebnis = await eintragBearbeiten(eintrag.id, neuerText);
      if (!ergebnis.ok) {
        alert(ergebnis.hinweis);
        return;
      }

      await verwaltungZeigen();
    });

    const loeschenBtn = document.createElement('button');
    loeschenBtn.type = 'button';
    loeschenBtn.textContent = 'Löschen';
    loeschenBtn.addEventListener('click', async () => {
      const bestaetigt = confirm(`Möchtest du "${eintrag.text}" wirklich löschen?`);
      if (!bestaetigt) return;

      await eintragLoeschen(eintrag.id);

      await verwaltungZeigen();
    });

    li.append(textSpan, datumSpan, bearbeitenBtn, loeschenBtn);
    liste.appendChild(li);
  }
}
