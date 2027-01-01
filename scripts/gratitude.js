const SPERRZEIT = 24 * 60 * 60 * 1000; // 24 Stunden
import { laden, speichern } from './storage.js';

function istDoppelt(text, eintraege, eigeneId) {
  const jetzt = Date.now();
  const normalisierterText = normalisieren(text);

  return eintraege.some(eintrag => {
    const nichtEigenerEintrag = eintrag.id !== eigeneId;
    const innerhalbSperrzeit = (jetzt - eintrag.erstelltAm) < SPERRZEIT;
    const gleicherText = istAehnlich(normalisieren(eintrag.text), normalisierterText);

    return nichtEigenerEintrag && innerhalbSperrzeit && gleicherText;
  });
}

export async function eintragHinzufuegen(text) {
  const bereinigerText = text.trim();

  if (!bereinigerText) {
    return { ok: false, hinweis: "Bitte gib einen Text ein." };
  }

  const eintraege = await laden('eintraege', []);

  // Aufruf OHNE eigeneId
  if (istDoppelt(bereinigerText, eintraege)) {
    return { ok: false, hinweis: "Diesen Eintrag gibt es bereits." };
  }

  const neuerEintrag = {
    id: crypto.randomUUID(),
    text: bereinigerText,
    erstelltAm: Date.now()
  };

  eintraege.push(neuerEintrag);
  await speichern('eintraege', eintraege);
  return { ok: true, hinweis: "Eintrag erfolgreich hinzugefügt." };
}

export async function alleEintraege() {
  const eintraege = await laden('eintraege', []);
  return eintraege.sort((a, b) => b.erstelltAm - a.erstelltAm);
}

function normalisieren(text) {
  return text.trim().replace(/\s+/g, ' ').toLowerCase();
}

function abstand(a, b) {
  const tabelle = Array.from({ length: a.length + 1 }, () =>
    Array(b.length + 1).fill(0)
  );

  for (let i = 0; i <= a.length; i++) {
    tabelle[i][0] = i;
  }

  for (let j = 0; j <= b.length; j++) {
    tabelle[0][j] = j;
  }

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const kosten = a[i - 1] === b[j - 1] ? 0 : 1;
      tabelle[i][j] = Math.min(
        tabelle[i - 1][j] + 1,
        tabelle[i][j - 1] + 1,
        tabelle[i - 1][j - 1] + kosten
      );
    }
  }
  return tabelle[a.length][b.length];
}

function istAehnlich(a, b) {
  const normA = normalisiereText(a);
  const normB = normalisiereText(b);

  if (!normA || !normB) return false;
  if (normA === normB) return true;

  // Zahlenprüfung behalten: unterschiedliche Zahlen -> kein Duplikat
  const zahlenA = normA.match(/\d+/g) || [];
  const zahlenB = normB.match(/\d+/g) || [];
  if (zahlenA.length !== zahlenB.length) return false;
  for (let i = 0; i < zahlenA.length; i++) {
    if (zahlenA[i] !== zahlenB[i]) return false;
  }

  const woerterA = normA.split(/\s+/).filter(Boolean);
  const woerterB = normB.split(/\s+/).filter(Boolean);

  if (woerterA.length !== woerterB.length) return false;

  return woerterA.every((wortA, i) => istWortAehnlich(wortA, woerterB[i]));
}

function istWortAehnlich(a, b) {
  if (a === b) return true;

  const maxLen = Math.max(a.length, b.length);
  const maxAbweichung = maxLen <= 4 ? 0 : maxLen <= 8 ? 1 : 2;

  if (Math.abs(a.length - b.length) > maxAbweichung) return false;

  return levenshteinDistanz(a, b) <= maxAbweichung;
}


export async function eintragLoeschen(id) {
  const eintraege = await laden('eintraege', []);
  const gefiltert = eintraege.filter((e) => e.id !== id);
  await speichern('eintraege', gefiltert);
}

export async function eintragBearbeiten(id, neuerText) {
  if (neuerText === null || neuerText === undefined) {
    return { ok: false, hinweis: 'Bearbeitung abgebrochen.' };
  }

  const bereinigt = neuerText.trim();

  if (!bereinigt) {
    return { ok: false, hinweis: 'Der Text darf nicht leer sein.' };
  }

  const eintraege = await laden('eintraege', []);

  // Aufruf MIT id als eigeneId
  if (istDoppelt(bereinigt, eintraege, id)) {
    return { ok: false, hinweis: 'Dieser Eintrag existiert bereits.' };
  }

  const aktualisiert = eintraege.map((e) =>
    e.id === id ? { ...e, text: bereinigt } : e
  );

  await speichern('eintraege', aktualisiert);
  return { ok: true, hinweis: 'Eintrag erfolgreich aktualisiert.' };
}

