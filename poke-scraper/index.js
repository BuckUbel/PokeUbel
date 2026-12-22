import * as cheerio from 'cheerio';
import fs from 'fs/promises';
import path from 'path';
import {parseGenerationKey} from "./headlineReplacer.js";
import {getGameTitlesFromHeader} from "./helper/getGameTitlesFromHeader.js";
import {hasDefinedFirst} from "./helper/hasDefinedFirst.js";
import {quickHash} from "./helper/quickHash.js";
import { readdir, readFile, writeFile } from 'node:fs/promises';
/**
 * Hilfsfunktion: Ruft das gerenderte HTML einer PokéWiki-Seite über die API ab
 */
async function fetchWikiHtml(pageTitle) {
  const url = `https://www.pokewiki.de/api.php?action=parse&page=${encodeURIComponent(pageTitle)}&prop=text&format=json`;
  const res = await fetch(url, {
    headers: {'User-Agent': 'PokeWikiAttackScraper/1.0 (Private Project)'}
  });
  const data = await res.json();
  if (data.error) {
    throw new Error(`Wiki-Fehler für "${pageTitle}": ${data.error.info}`);
  }
  return data.parse.text['*'];
}

/**
 * Ermittelt die 4-stellige National-ID von der Hauptseite des Pokémon
 */
async function getNationalId(pokemonName) {
  const html = await fetchWikiHtml(pokemonName);
  const $ = cheerio.load(html);

  // Suche in der Infobox nach der Nummer (z. B. "#0001" oder "Nr. 001")
  const infoboxText = $('.infobox-pokemon, .c-pokemon-infobox, table.round').first().text();
  const match = infoboxText.match(/#?(\d{3,4})/);

  if (match) {
    return match[1].padStart(4, '0');
  }
  return '0000';
}

/**
 * Hauptfunktion zum Scrapen der Attacken
 */
async function scrapePokemonMoves(pokemonName, outputDir = './output') {
  console.log(`Lade Daten für ${pokemonName}...`);

  const nationalId = await getNationalId(pokemonName);
  const html = await fetchWikiHtml(`${pokemonName}/Attacken`);
  const $ = cheerio.load(html);

  // Ergebnis-Container: Key ist 'default' oder der Regions-Suffix (z. B. 'alola')
  const formsData = {
    default: {
      nationalId: nationalId,
      games: {}
    }
  };

  // Hilfsfunktion zum Initialisieren eines Spiel-Objekts
  const ensureGame = (gameName, formKey) => {
    let pokeId = nationalId;
    if (!!formKey) {
      pokeId = `${nationalId}-${formKey}`;
    }
    if (!formsData[pokeId]) {
      formsData[pokeId] = {
        nationalId: pokeId,
        games: {},
        gameHashes: {}
      };
    }
    if (!formsData[pokeId].games[gameName]) {
      formsData[pokeId].games[gameName] = {
        level: {},
        levelHash: "",
        tm: {},
        tmHash: "",
      };
    }
    return pokeId;
  };

  function nearestH2($el, $root) {
    const target = $el.get(0);
    if (!target) return null;

    // Alle Elemente in Dokumentreihenfolge durchlaufen und die letzte <h2> vor `target` merken
    const elements = $root.find('*').toArray();
    let lastH2 = null;

    for (const node of elements) {
      if (node === target) {
        break;
      }
      if (node.tagName === 'h2') {
        lastH2 = node;
      }
    }

    return lastH2 ? $(lastH2) : null;
  }


  const root = $('body');
  $('.pokemon-erlernbarkeiten-flex-container').each((_, container) => {
    const $container = $(container);
    const headline = nearestH2($container, root)?.text().trim();
    const [generationKey, specialForm] = parseGenerationKey(headline);

    const $tables = $container.find('table.pokemon-erlernbarkeiten-tabelle');
    if ($tables.length === 0) {
      console.error('Tables was not found!');
      return;
    }

    const headers = [];
    const headerObjArr = [];
    const headerObj = {};
    $tables.each((_, table) => {
      $(table).find('tr').first().find('th').each((_, th) => {
        const $th = $(th).clone();
        $th.find('style').remove();
        const headerText = $th.text().trim();
        headers.push(headerText);
        headerObjArr.push(table);
      });
    })

    // console.log(headers)
    if (headers.length === 0) return;

    headers.forEach((header, index) => {
      const gameTitles = getGameTitlesFromHeader(header, generationKey)
      const ids = gameTitles.map((gameTitle) => {
        const id = ensureGame(gameTitle, specialForm)
        return [id, gameTitle];
        // headerObj[gameTitle]= headerObjArr[index];
      });

      const $table = $(headerObjArr[index]).clone();
      $table.find('style').remove();
      const tableRows = $table.find('tr')
      const firstRowText = tableRows.eq(1).text().replaceAll("\n", "");
      const firstRowTextKey = firstRowText.slice(0, 4).toUpperCase();

      if (firstRowTextKey === "LV.A") {
        console.log(ids);
        console.log(header, specialForm, "LV")
        console.log(firstRowText)
        let attackCounter = 0;
        const separator = "<|>";
        tableRows.each((index, tr) => {
          if (index < 2) return;
          const $tr = $(tr)
          const valueArr = $tr.text().replaceAll("\n\n", separator).replaceAll("\n", "").replace(/\u00a0/g, '').split(separator);
          const gen4 = Number(generationKey)>=4;
          // console.log(valueArr);
          if (valueArr[0] && valueArr[0].toUpperCase().slice(0, 18) === "FETT HERVORGEHOBEN") return;
          if (!hasDefinedFirst(valueArr, gen4?7:6)) {
            console.error("has not expected format", valueArr);
            return;
          }

          const attackObj = {
            lv: valueArr[0],
            title: valueArr[1],
            type: valueArr[2],
            category: gen4?valueArr[3]:undefined,
            power: gen4?valueArr[4]:valueArr[3],
            accuracy: gen4?valueArr[5]:valueArr[4],
            ap: gen4?valueArr[6]:valueArr[5],
          }
          ids.forEach(([pokeId, gameTitle]) => {
            formsData[pokeId].games[gameTitle].level[attackObj.title] = attackObj;
            formsData[pokeId].games[gameTitle].levelHash = quickHash(formsData[pokeId].games[gameTitle].level);
            attackCounter += 1;
          })
        });
        // console.log(attackCounter," Attacken wurden hinzugefügt!")
        return;
      }
      if (firstRowTextKey === "TMAT" || firstRowTextKey === "TM/V" || firstRowTextKey === "TM/T") { // TM & TP
        // console.log(ids);
        // console.log(header, specialForm, "TM")
        return;
      }
      if (firstRowTextKey === "LV.L") {
        // console.log(ids);
        // console.log(header, specialForm, "LV.L")
        return;
      }// PLA
      if (firstRowTextKey === "LINK") {
        // console.log(header,"Vererbung")
        return;
      } //Vererbung
      if (firstRowTextKey === "EDIT") {
        // console.log(header,"Attackenlehrer, etc.")
        return;
      }// Attackenlehrer, etc.
      if (firstRowTextKey === "ATTA") {
        // console.log(header,"Extra, Events, etc., AUCH VERERBUNG")
        return;
      }
      if (firstRowTextKey === "ZUGR") {
        // console.log(header,"Zugrundeliegende Attacke")
        return;
      }
      // TODO: 0018 PLZA
      console.log(firstRowText)
      // console.log(header, '"' + firstRowText.slice(0, 60) + '"')
      return;
    });


  });

  // 4. JSON-Dateien speichern
  await fs.mkdir(outputDir, {recursive: true});
  // console.log(Object.values(formsData));
  for (const [formKey, formData] of Object.entries(formsData)) {
    const data = Object.assign({}, {...formData})
    // Nur speichern, wenn auch Spieldaten gefunden wurden
    if (Object.keys(data.games).length === 0) continue;

    // Remap game attack sets in hash attack sets
    const hashObj = {};
    const gameKeys = Object.keys(data.games)
    Object.values(data.games).forEach((g, index) => {
      if (!hashObj[g.levelHash]) hashObj[g.levelHash] = {games : [], level:{}}
      hashObj[g.levelHash].games.push(gameKeys[index]);
      hashObj[g.levelHash].level = g.level;
      data.games[gameKeys[index]].level = undefined;
    })
    data.gameHashes = hashObj;

    const fileName = `${data.nationalId}.json`;
    const filePath = path.join(outputDir, fileName);

    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
    console.log(`Gespeichert: ${filePath}`);
  }
}

/**
 * Fallback: Ordnet eine Generationen-Überschrift den Spielen zu,
 * falls eine Tabelle keine einzelnen Spielkürzel als Spalten hat.
 */
function getGamesFromHeading(headingText) {
  if (headingText.includes('1. Generation')) return ['Rot', 'Blau', 'Gelb'];
  if (headingText.includes('2. Generation')) return ['Gold', 'Silber', 'Kristall'];
  if (headingText.includes('3. Generation')) return ['Rubin', 'Saphir', 'Smaragd', 'Feuerrot', 'Blattgrün'];
  if (headingText.includes('4. Generation')) return ['Diamant', 'Perl', 'Platin', 'HeartGold', 'SoulSilver'];
  if (headingText.includes('5. Generation')) return ['Schwarz', 'Weiß', 'Schwarz 2', 'Weiß 2'];
  if (headingText.includes('6. Generation')) return ['X', 'Y', 'Omega Rubin', 'Alpha Saphir'];
  if (headingText.includes('7. Generation')) return ['Sonne', 'Mond', 'Ultrasonne', 'Ultramond', 'Let’s Go, Pikachu!', 'Let’s Go, Evoli!'];
  if (headingText.includes('8. Generation')) return ['Schwert', 'Schild', 'Strahlender Diamant', 'Leuchtende Perle', 'Pokémon-Legenden: Arceus'];
  if (headingText.includes('9. Generation')) return ['Karmesin', 'Purpur', 'Pokémon-Legenden: Z-A'];
  return [];
}

async function loadDex(){
  const file = await fs.readFile("./input/pokedex.json");
  const pokedex = JSON.parse(file);
  return Object.values(pokedex).map((v)=>v.nameDE)

}



async function problemKids(){
  // Website has some quirky elements on "Vererbung"
  // [...document.querySelectorAll('.pokemon-erlernbarkeiten-flex-container')].map(a=>[a,a.querySelectorAll('table.pokemon-erlernbarkeiten-tabelle')])

  // await scrapePokemonMoves('Magnetilo');
  // await scrapePokemonMoves('Voltobal');
  // await scrapePokemonMoves('Sterndu');
  // await scrapePokemonMoves('Tauros');
  // await scrapePokemonMoves('Porygon');
  // await scrapePokemonMoves('Porygon2');
  // await scrapePokemonMoves('Lunastein');
  // await scrapePokemonMoves('Sonnfel');
  // await scrapePokemonMoves('Puppance');
  // await scrapePokemonMoves('Lepumentas');
  // await scrapePokemonMoves('Tanhel');
  // await scrapePokemonMoves('Metang');
  // await scrapePokemonMoves('Metagross');
  // await scrapePokemonMoves('Moterpel');
  // await scrapePokemonMoves('Bronzel');
  // await scrapePokemonMoves('Bronzong');
  // await scrapePokemonMoves('Magenzone');
  // await scrapePokemonMoves('Porygon');-z
  // await scrapePokemonMoves('Rotom');
  // await scrapePokemonMoves('Jiutesto');
  // await scrapePokemonMoves('Karadonis');
  // await scrapePokemonMoves('Klikk');
  // await scrapePokemonMoves('Klikklak');
  // await scrapePokemonMoves('Klikdiklak');
  // await scrapePokemonMoves('Frigometri');
  // await scrapePokemonMoves('Golbit');
  // await scrapePokemonMoves('Golgantes');
  // await scrapePokemonMoves('Geronimatz');
  // await scrapePokemonMoves('Washakwil');
}





async function packJsonFiles(dir, outFile) {
  const entries = await readdir(dir, { withFileTypes: true });

  const jsonFiles = entries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.json'))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  const items = [];
  for (const file of jsonFiles) {
    const raw = await readFile(path.join(dir, file), 'utf8');
    items.push(JSON.parse(raw));
  }

  // Kein 3. Parameter -> keine Leerzeichen oder Zeilenumbrüche
  const compactJson = JSON.stringify(items);

  await writeFile(outFile, compactJson, 'utf8');
  console.log(`Fertig: ${items.length} Dateien in ${outFile} geschrieben.`);
}

// --- Beispiel-Aufrufe ---
async function run() {
  try {
    // const pokedex = await loadDex();
    // const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    //
    // async function loopAll() {
    //   for (const pokemon of pokedex) {
    //     console.log(pokemon);
    //     await scrapePokemonMoves(pokemon);
    //     await sleep(100);
    //   }
    // }
    //
    // await loopAll();

    const inputDir = './output';
    const outputFile = './output/attackdex.json';
    await packJsonFiles(inputDir, outputFile);


  } catch (err) {
    console.error('Fehler:', err.message);
  }
}

run();
