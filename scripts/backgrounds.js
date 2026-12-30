import { laden, speichern } from "./storage.js";

const verlaeufe = [
  "linear-gradient(160deg, #1e3c72, #2a5298)",
  "linear-gradient(160deg, #134e5e, #3f7d5a)",
  "linear-gradient(160deg, #42275a, #734b6d)",
];

export async function hintergrundAnwenden() {
  const index = (await laden('hintergrund')) ?? 0;
  document.body.style.backgroundImage = verlaeufe[index] || verlaeufe[0];
}

export async function naechsterHintergrund() {
  const aktuell = (await laden('hintergrund')) ?? 0;
  const naechster = (aktuell + 1) % verlaeufe.length;
  await speichern('hintergrund', naechster);
  await hintergrundAnwenden();
}


