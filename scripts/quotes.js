const zitate = [
  { text: "Wer von euch ohne Sünde ist, werfe den ersten Stein.", autor: "Johannes 8,7" },
  { text: "Ist Gott für uns, wer kann wider uns sein?", autor: "Römer 8,31" },
  { text: "Der Herr ist mein Hirte, mir wird nichts mangeln.", autor: "Psalm 23,1" },
  { text: "Ändere deine Gedanken und du änderst deine Welt.", autor: "Norman Vincent Peale" },
  { text: "Verlass dich auf den Herrn von ganzem Herzen und verlass dich nicht auf deinen Verstand.", autor: "Sprüche 3,5" },
  { text: "Was bei den Menschen unmöglich ist, das ist bei Gott möglich.", autor: "Lukas 18,27" },
  { text: "Wenn du es in deinem Geist siehst, wirst du es in deinen Händen halten.", autor: "Bob Proctor" },
  { text: "Alles, was wir sind, ist das Ergebnis dessen, was wir gedacht haben.", autor: "Buddha" },
  { text: "Die beste Zeit, einen Baum zu pflanzen, war vor zwanzig Jahren. Die zweitbeste Zeit ist jetzt.", autor: "Chinesisches Sprichwort" },
  { text: "Glaub, du kannst und du bist auf halbem Weg.", autor: "Theodore Roosevelt" },
  { text: "Ein Mann fragte: Warum verlassen mich alle Menschen? Da sprach Gott: Manche Menschen sollten dich nur bis zu einem bestimmten Zeitpunkt in deinem Leben begleiten, nicht den ganzen Weg.", autor: "Unbekannt" },
];

export async function zufallsZitat() {
  const zufallsIndex = Math.floor(Math.random() * zitate.length);
  return zitate[zufallsIndex];
}