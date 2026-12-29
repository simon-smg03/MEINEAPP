import { laden, speichern } from './storage.js';

export async function eintragHinzufuegen(text) {
  text.trim();
  // 2. Ist nichts übrig? { ok: false, hinweis: '...' } zurückgeben
  // 3. Bisherige Einträge laden (Name 'eintraege', Standard: leeres Array)
  // 4. Neues Objekt mit id, text, erstelltAm bauen
  // 5. Ins Array einfügen und das Array speichern
  // 6. { ok: true, hinweis: '...' } zurückgeben
}