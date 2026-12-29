export async function speichern(name, wert) {
  const text = JSON.stringify(wert);
  localStorage.setItem(name, text);
}

export async function laden(name, standard) {
  const text = localStorage.getItem(name);
  if (text === null) {
    return standard;
  }
  return JSON.parse(text);
}
