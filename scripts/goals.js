import { laden, speichern } from "./storage.js";
function heute() {
  const datum = new Date();
  const jahr = datum.getFullYear();
  const monat = String(datum.getMonth() + 1).padStart(2, '0');
  const tag = String(datum.getDate()).padStart(2, '0');
  return `${jahr}-${monat}-${tag}`;
}
export async function zielSpeichern(text) {
  const bereinigterText = (text ?? "").trim();
  if (!bereinigterText) {
    return { ok: false, hinweis: "Bitte gib einen Text ein." };
  }
  const liste = await laden("ziele", []) ;
  if (liste.some((eintrag) => eintrag.datum === heute())) {
  return { ok: false, hinweis: "Für heute hast du schon ein Ziel." };
}
  liste.push({ datum: heute(), text: bereinigterText });
  await speichern("ziele", liste);
  return { ok: true, liste };
}


export async function zielVonHeute() {
  const liste = await laden("ziele", []);
  return liste.find((eintrag) => eintrag.datum === heute());
}