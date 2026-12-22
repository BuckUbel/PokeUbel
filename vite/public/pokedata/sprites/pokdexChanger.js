import fs from 'fs';

// Pfade anpassen, falls deine Ordnerstruktur anders ist:
const POKEDEX_PATH = 'oldPokedexComplete.json'
// const SPRITES_DIR = "../newSprites"
const OUTPUT_PATH = 'newPokedexComplete.json';

const leadSlash = (str) => (str.startsWith('/') ? str : `/${str}`);

function mergePokedex() {
  try {
    console.log('Lese Haupt-Pokedex...');
    if (!fs.existsSync(POKEDEX_PATH)) {
      console.error(`Fehler: ${POKEDEX_PATH} wurde nicht gefunden.`);
      return;
    }

    const pokedexRaw = fs.readFileSync(POKEDEX_PATH, 'utf-8');
    const pokedex = JSON.parse(pokedexRaw);

    const completePokedex = Object.assign({}, pokedex);

    const pokdexKeys = Object.keys(pokedex);
    Object.values(pokedex).forEach((pokeEntry, index) => {
      let changed = false;
      // get form
      const form = pokeEntry.nationalId.replace(/^[^-]*-/, '')
      // get originalId
      const originalId = pokeEntry.nationalId.replace(/-.*$/, '')

      if (pokeEntry.nationalId.includes("-mega")) {
        console.log(pokeEntry.nationalId, pokeEntry.nameDE)
        completePokedex[pokeEntry.nationalId].nameDE = "Mega " + pokeEntry.nameDE;

        changed = true;
      }
      if (pokeEntry.nationalId.includes("-alola")) {
        console.log(pokeEntry.nationalId, pokeEntry.nameDE)
        completePokedex[pokeEntry.nationalId].nameDE = "Alola " + pokeEntry.nameDE;
        changed = true;
      }
      if (pokeEntry.nationalId.includes("-galar")) {
        console.log(pokeEntry.nationalId, pokeEntry.nameDE)
        completePokedex[pokeEntry.nationalId].nameDE = "Galar " + pokeEntry.nameDE;
        changed = true;
      }
      if (pokeEntry.nationalId.includes("-hisui")) {
        console.log(pokeEntry.nationalId, pokeEntry.nameDE)
        completePokedex[pokeEntry.nationalId].nameDE = "Hisui " + pokeEntry.nameDE;
        changed = true;
      }
      if (pokeEntry.nationalId.includes("-paldea")) {
        console.log(pokeEntry.nationalId, pokeEntry.nameDE)
        completePokedex[pokeEntry.nationalId].nameDE = "Paldea " + pokeEntry.nameDE;
        changed = true;
      }

      if (pokeEntry.nationalId.includes("-") && !changed) {
        console.log("ATTENTION, UNKNOWN -EXTENSION");
        console.log(pokeEntry.nationalId, pokeEntry.nameDE)
        changed = true;
      }

      if (changed) {
        if (!completePokedex[originalId].forms) completePokedex[originalId].forms = {};
        completePokedex[originalId].forms = Object.assign({}, completePokedex[originalId].forms,
          {[form]: pokeEntry.nationalId})
        completePokedex[originalId].originalId = originalId;
        const keys = Object.keys(completePokedex[originalId].forms);
        // console.log(keys);
        keys.forEach((formId) => {
          if (formId === "original") return;
          const fId = originalId + "-" + formId;
          if (!completePokedex[fId].forms) completePokedex[fId].forms = {};
          const {original, [formId]: _ignore, ...restForms} = {...completePokedex[originalId].forms};
          completePokedex[fId].forms = restForms
          completePokedex[fId].forms["original"] = originalId
          completePokedex[fId].originalId = originalId;
          completePokedex[fId].sprite = leadSlash(completePokedex[fId].sprite);
          completePokedex[fId].artwork = leadSlash(completePokedex[fId].artwork);
          completePokedex[fId].sprites = {
            "default": {
              "front": leadSlash(completePokedex[fId].sprites.default.front),
              "shiny": leadSlash(completePokedex[fId].sprites.default.shiny),
            },
            "artwork": {
              "general": completePokedex[fId].sprites.artwork.general ?
                leadSlash(completePokedex[fId].sprites.artwork.general)
                : leadSlash(completePokedex[fId].artwork),
              "home": leadSlash(completePokedex[fId].sprites.artwork.home),
              "shiny": leadSlash(completePokedex[fId].sprites.artwork.shiny),
            },
            "animated": {
              "bw": leadSlash(completePokedex[fId].sprites.animated.bw),
              "bwShiny": leadSlash(completePokedex[fId].sprites.animated.bwShiny),
            }
          }
        })
        // console.log("original", completePokedex[originalId].forms)
        // console.log("alola", completePokedex[originalId + "-alola"].forms)
        // console.log("mega", completePokedex[originalId + "-mega"].forms)
      }

      // TODO: go through all evolutions and change 38 to 0038 and 38 in 0037-alola into 0038-alola

    })


    // In neue Datei schreiben
    fs.writeFileSync(OUTPUT_PATH, JSON.stringify(completePokedex, null, 2), 'utf-8');

    console.log('\n--- Fertig! ---');
    console.log(`Gespeichert unter: ${OUTPUT_PATH}`);

  } catch (error) {
    console.error('Ein Fehler ist aufgetreten:', error);
  }
}

mergePokedex();


