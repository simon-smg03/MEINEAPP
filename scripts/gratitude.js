const  SPERRZEIT = 60 * 1000; // 60 Sekunden
import { laden, speichern } from './storage.js';
export async function eintragHinzufuegen(text) {
  const bereinigerText = text.trim();
  if (!bereinigerText) {
    return {ok: false, hinweis: "Bitte gib einen Text ein."};
  }
  const eintraege = await laden('eintraege', []);
  const neuerEintrag = {
    id:crypto.randomUUID(),
    text: bereinigerText,
    erstelltAm:Date.now()
  };
  const istDoppelt = eintraege.some(eintrag => {
    const zeitDiff = Date.now() - eintrag.erstelltAm;
    const gleicherText = normalisieren(eintrag.text) === normalisieren(neuerEintrag.text);
    return zeitDiff < SPERRZEIT && gleicherText;
  });
  if (istDoppelt) {
    return {ok: false, hinweis: "Dieser Eintrag existiert bereits."};
  }
  eintraege.push(neuerEintrag);
  await speichern('eintraege', eintraege);
  return {ok: true, hinweis: "Eintrag erfolgreich hinzugefügt."};
}
export async function alleEintraege() {
  return await laden('eintraege', []);
}
function normalisieren(text) {
  return text
    .trim().replace(/\s+/g, ' ').toLowerCase();
}
