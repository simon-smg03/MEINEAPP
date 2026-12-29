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
  eintraege.push(neuerEintrag);
  await speichern('eintraege', eintraege);
  return {ok: true, hinweis: "Eintrag erfolgreich hinzugefügt."};
}
export async function alleEintraege() {
  return await laden('eintraege', []);
}