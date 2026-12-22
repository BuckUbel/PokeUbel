import fs from 'fs';
import path from 'path';

// Pfade anpassen, falls deine Ordnerstruktur anders ist:
const POKEDEX_PATH = 'pokedex.json'
const SPRITES_DIR = ""
const OUTPUT_PATH = 'pokedexComplete.json';

function mergePokedex() {
  try {
    console.log('Lese Haupt-Pokedex...');
    if (!fs.existsSync(POKEDEX_PATH)) {
      console.error(`Fehler: ${POKEDEX_PATH} wurde nicht gefunden.`);
      return;
    }

    const pokedexRaw = fs.readFileSync(POKEDEX_PATH, 'utf-8');
    const pokedex = JSON.parse(pokedexRaw);

    const completePokedex = {};
    let successCount = 0;
    let missingCount = 0;

    console.log('Führe Einzeldateien zusammen...');

    for (const id in pokedex) {
      const baseData = pokedex[id];

      // Formatiert die ID auf 4 Stellen mit führenden Nullen (z.B. "1" -> "0001", "1000" -> "1000")
      const paddedId = String(id).padStart(4, '0');

      // Pfad zur Einzel-JSON (z.B. public/pokedata/sprites/0001/0001.json oder direkt im Ordner)
      // Passe den Dateipfad hier an, je nachdem wo genau die Einzel-JSONs liegen:
      const individualFilePath = path.join(SPRITES_DIR, `${paddedId}.json`);
      // Alternative, falls sie alle direkt in sprites/ liegen:
      // const individualFilePath = path.join(SPRITES_DIR, `${paddedId}.json`);

      let detailedData = {};
      if (fs.existsSync(individualFilePath)) {
        const detailRaw = fs.readFileSync(individualFilePath, 'utf-8');
        detailedData = JSON.parse(detailRaw);
        successCount++;
      } else {
        console.warn(`Warnung: Einzeldatei für ID ${id} nicht gefunden unter: ${individualFilePath}`);
        missingCount++;
      }

      // Zusammenführen: Basis-Daten und Detail-Daten kombinieren
      // (Hier überschreiben/ergänzen sich die Objekte, Details zuerst, Basis-Daten als Override falls gewünscht)
      completePokedex[id] = {
        ...detailedData,
        ...baseData
      };
    }

    // In neue Datei schreiben
    fs.writeFileSync(OUTPUT_PATH, JSON.stringify(completePokedex, null, 2), 'utf-8');

    console.log('\n--- Fertig! ---');
    console.log(`Erfolgreich zusammengeführt: ${successCount} Pokémon`);
    if (missingCount > 0) console.log(`Fehlende Dateien: ${missingCount}`);
    console.log(`Gespeichert unter: ${OUTPUT_PATH}`);

  } catch (error) {
    console.error('Ein Fehler ist aufgetreten:', error);
  }
}

// mergePokedex();

const COMPLETE_PATH = 'pokedexComplete.json';
const FULL_PATH = 'pokedexFull.json';

function deleteOldSprites() {
  const completeDexRaw = fs.readFileSync(COMPLETE_PATH, 'utf-8');
  const completeDex = JSON.parse(completeDexRaw);
  const fullDexRaw = fs.readFileSync(FULL_PATH, 'utf-8');
  const fullDex = JSON.parse(fullDexRaw);

  const allSprites = {};

  let counterToRemain = 0;
  let counterToTotal = 0;

  Object.values(fullDex).forEach((poke) => {
    const a = Object.values(poke.sprites);
    const b = Object.values(a)
    Object.values(b).forEach((pathObj) => {
      Object.values(pathObj).forEach((path) => {
        allSprites[path.replace("/data/sprites/", "")] = true;
        counterToTotal = counterToTotal + 1;
      })
    })
  })

  Object.values(completeDex).forEach((poke) => {
    const a = Object.values(poke.sprites);
    const b = Object.values(a)
    Object.values(b).forEach((pathObj) => {
      Object.values(pathObj).forEach((path) => {
        allSprites[path.replace("/data/sprites/", "")] = undefined;
        counterToRemain = counterToRemain + 1;
      })
    })
  })

  let counterToDelete = counterToTotal - counterToRemain;

  const allPaths = Object.keys(allSprites);
  const pathDeleteArray = Object.values(allSprites);
  const spritesToDelete = allPaths.filter((path, index) => pathDeleteArray[index])
  console.log("TO DELETE:", spritesToDelete.slice(0, 10), "...")
  console.log("Paths found:", counterToTotal)
  console.log("Paths remaining:", counterToRemain)
  console.log("Path deleting:", counterToDelete)

  spritesToDelete.forEach((deletePath) => {
    if (!fs.existsSync(deletePath)) {
      console.error(`Skip: ${deletePath}`);
      return;
    }
    fs.unlinkSync(deletePath);
    console.log(deletePath, "Successful deleted!")
  })
}

// deleteOldSprites()
