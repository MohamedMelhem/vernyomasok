// general.js
import fs from 'fs';
import path from 'path';

// Gyakori magyar vezeték- és keresztnevek
const vezetekNevek = ["Nagy", "Kovács", "Tóth", "Szabó", "Horváth"];
const keresztNevek = ["Anna", "Béla", "Csaba", "Dóra", "Éva", "Gábor"];

// Üres tömb
const data = [];

// Véletlenszerűen generálunk 20 adatot
for (let i = 0; i < 20; i++) {
    const vezetek = vezetekNevek[Math.floor(Math.random() * vezetekNevek.length)];
    const kereszt = keresztNevek[Math.floor(Math.random() * keresztNevek.length)];
    const nev = `${vezetek} ${kereszt}`;

    const vernyomas = Math.floor(Math.random() * 80) + 90; // 90–170 közötti érték

    data.push({ nev, vernyomas });
}

// JSON szöveg
const json = JSON.stringify(data, null, 2);

// Mentsük a public mappába
const filePath = path.join(process.cwd(), 'public', 'test.json');
fs.writeFileSync(filePath, json);

console.log(`Tesztadatok generálva: ${filePath}`);
