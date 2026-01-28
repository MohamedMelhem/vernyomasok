// general.js
import fs from 'fs';
import path from 'path';

// Gyakori magyar vezeték- és keresztnevek
const vezetekNevek = ["Nagy","Kovács","Tóth","Szabó","Horváth","Molnár","Farkas"];
const keresztNevek = ["Anna","Béla","Csaba","Dóra","Éva","Gábor","János","László"];

// Üres tömb létrehozása
const data = [];

// Például 20 teszt adat generálása
for (let i = 0; i < 20; i++) {
  const nev = `${vezetekNevek[Math.floor(Math.random()*vezetekNevek.length)]} ${keresztNevek[Math.floor(Math.random()*keresztNevek.length)]}`;
  const vernyomas = Math.floor(Math.random() * 50) + 90; // 90–140 között
  data.push({ nev, vernyomas });
}

// JSON konvertálás
const json = JSON.stringify(data, null, 2);

// Mentés a public mappába
const filePath = path.join(process.cwd(), 'public', 'test.json');
fs.writeFileSync(filePath, json);

console.log(`Teszt adatok létrehozva: ${filePath}`);
