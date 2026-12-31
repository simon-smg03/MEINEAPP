import { laden, speichern } from "./storage.js";

const verlaeufe = [
  "url('assets/backgrounds/nacht.jpg')",
  "linear-gradient(160deg, #134e5e, #3f7d5a)",
  "linear-gradient(160deg, #42275a, #734b6d)",
];

export async function hintergrundAnwenden() {
  const index = 0;
  const element = document.getElementById('hintergrund')|| document.body;
  element.style.backgroundImage = verlaeufe[index] || verlaeufe[0];
}

export async function naechsterHintergrund() {
  const aktuell = (await laden('hintergrund')) ?? 0;
  const naechster = (aktuell + 1) % verlaeufe.length;
  await speichern('hintergrund', naechster);
  await hintergrundAnwenden();
}


