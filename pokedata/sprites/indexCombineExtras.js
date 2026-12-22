import fs from 'fs';
import path from 'path';

// Pfade anpassen, falls deine Ordnerstruktur anders ist:
const POKEDEX_PATH = 'pokedexComplete.json'
const SPRITES_DIR = "../newSprites"
const OUTPUT_PATH = '../combinedDex.json';

function mergePokedex() {
  try {
    // console.log('Lese Haupt-Pokedex...');
    // if (!fs.existsSync(POKEDEX_PATH)) {
    //   console.error(`Fehler: ${POKEDEX_PATH} wurde nicht gefunden.`);
    //   return;
    // }
    //
    // const pokedexRaw = fs.readFileSync(POKEDEX_PATH, 'utf-8');
    // const pokedex = JSON.parse(pokedexRaw);

    // const completePokedex = Object.assign({}, pokedexRaw);
    const completePokedex = {};
    let successCount = 0;
    let missingCount = 0;

    let pathsToDelete = [];
    let pathsToRemain = {};
    console.log('Führe Einzeldateien zusammen...');

    const specialEntries = fs.readdirSync(SPRITES_DIR, 'utf-8');
    const specialDirs = specialEntries.filter(a => !a.includes("."))
    const specialFiles = specialEntries.filter(a => a.includes("."))

    // for (let i = 0; i < 1; i++) {
    for (let i = 0; i < specialFiles.length; i++) {
      const detailRaw = fs.readFileSync(SPRITES_DIR+"/"+specialFiles[i], 'utf-8');
      const detailedData = JSON.parse(detailRaw);

      const newDetailedData = Object.assign({}, detailedData);
      newDetailedData.sprite = detailedData.sprites?.default?.front ?? "";
      newDetailedData.artwork = detailedData.sprites?.home?.front ?? "";
      newDetailedData.sprites = {
        default: {
          front: detailedData.sprites?.default?.front ?? "",
          shiny: detailedData.sprites?.default?.shiny ?? "",
        },
        artwork: {
          home: detailedData.sprites?.home?.front ?? "",
          shiny: detailedData.sprites?.home?.shiny ?? "",
        },
        animated: {
          bw: detailedData.sprites?.["black-white"]?.frontAnimated ?? "",
          bwShiny: detailedData.sprites?.["black-white"]?.shinyAnimated ?? "",
        }
      };

      pathsToRemain[detailedData.sprites?.default?.front ?? ""] = true;
      pathsToRemain[detailedData.sprites?.default?.shiny ?? ""] = true;
      pathsToRemain[detailedData.sprites?.home?.front ?? ""] = true;
      pathsToRemain[detailedData.sprites?.home?.shiny ?? ""] = true;
      pathsToRemain[detailedData.sprites?.["black-white"]?.frontAnimated ?? ""] = true;
      pathsToRemain[detailedData.sprites?.["black-white"]?.shinyAnimated ?? ""] = true;

      Object.values(detailedData.sprites).forEach((spriteObj)=>{
        Object.values(spriteObj).forEach((spritePaths)=>{
          if(pathsToRemain[spritePaths]){
            return;
          }
          // console.log("DELETE", )
          pathsToDelete.push(SPRITES_DIR+"/"+spritePaths.slice(13));
        })
      })

      completePokedex[newDetailedData.nationalId] = newDetailedData;
    }

    // TODO: go through all evolutions and change 38 to 0038 and 38 in 0037-alola into 0038-alola

    pathsToDelete.forEach((deletePath) => {
      if (!fs.existsSync(deletePath)) {
        console.error(`Skip: ${deletePath}`);
        return;
      }
      fs.unlinkSync(deletePath);
      console.log(deletePath, "Successful deleted!")
    })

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

mergePokedex();
