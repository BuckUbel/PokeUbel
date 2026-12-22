// import Sprites from "./Sprites";
// import PokeApi from 'pokedex-promise-v2';
// import * as fs from 'fs/promises';

import Sprites from "./Sprites.ts";

type AnyObject<T = any> = { [key: string]: T };


const DATA_DIR = "data/";
const SPRITES_DIR = DATA_DIR + "sprites/";

const init = async () => {
  const PokeApi = (await import('pokedex-promise-v2')).default;
  const fs = (await import('fs/promises')).default;
  const path = (await import('path')).default;
  const Sprites = (await import('./Sprites.ts')).default;
  const DSprites = new Sprites({front: "", shiny: ""});

  interface Evolution {
    nationalId: string,
    name: string,
    nameDE: string,
    level: number,
    happiness: number,
    trade: boolean,
    item: string
    special: boolean,
    time: string,
  }

  interface PokemonForm {
    nationalId: string,
    name: string,
    nameDE: string,
    generation: number,
    habitat: string,
    isLegendary: boolean,
    isMythical: boolean,
    isBaby: boolean,
    types: string[],
    color: string[],
    pokedexEntries: AnyObject<string>,
    games: AnyObject<boolean>,
    sprites: AnyObject<Sprites>
    evolutions: AnyObject<Evolution>,
  }

  interface PokedexEntry {
    nationalId: string,
    nameDE: string,
    generation: number,
    sprite: string,
    artwork: string,
  }

  const pokedexData: AnyObject<PokedexEntry> = {};
  // const allPokemonFiles = (await fs.readdir(SPRITES_DIR))
  // .filter(v => v.includes(".json") && !v.includes("pokedex"))
  // .sort((a, b) => Number(a.replace(".json", "")) - Number(b.replace(".json", "")));
  // for (const pokemonFile of allPokemonFiles) {
  //   console.log(pokemonFile)
  //   const pokeData = JSON.parse(await fs.readFile(SPRITES_DIR + pokemonFile, 'utf-8'));
  //   pokedexData[pokeData.nationalId] = {
  //     nationalId: pokeData.nationalId,
  //     nameDE: pokeData.nameDE,
  //     generation: pokeData.generation,
  //     sprite: pokeData.sprites.default.front,
  //     artwork: pokeData.sprites.artwork.front,
  //   }
  // }
  // await fs.writeFile(SPRITES_DIR + "pokedex.json", JSON.stringify(pokedexData), "utf-8")

  // TODO: ↓ for adding from artwork/sprite libraries
  //
  //   const allPokemonFiles = (await fs.readdir(SPRITES_DIR)).filter(v => v.includes(".json"));
  //   const ARTWORKS_DIR = SPRITES_DIR + "images/artworks/";
  //   const allArtworks = (await fs.readdir(ARTWORKS_DIR));
  //   const ARTWORKSGEN0_DIR = SPRITES_DIR + "images/artworksGen0/";
  //   const allArtworksGen0 = (await fs.readdir(ARTWORKSGEN0_DIR));
  //   const ARTWORKSGEN1_DIR = SPRITES_DIR + "images/artworksGen1/";
  //   const allArtworksGen1 = (await fs.readdir(ARTWORKSGEN1_DIR));
  //   const ARTWORKSGEN2_DIR = SPRITES_DIR + "images/artworksGen2/";
  //   const allArtworksGen2 = (await fs.readdir(ARTWORKSGEN2_DIR));
  //   const ARTWORKSGEN4_DIR = SPRITES_DIR + "images/artworksGen4/";
  //   const allArtworksGen4 = (await fs.readdir(ARTWORKSGEN4_DIR));
  //
  //   for (const pokemonFile of allPokemonFiles) {
  //     const data = JSON.parse(await fs.readFile(SPRITES_DIR + pokemonFile, 'utf-8'));
  //
  //     const newArtworks: AnyObject<Sprites> = {};
  //
  //     async function rnFromSrc(artworks: string[], dir: string, key: string) {
  //       let foundArt = artworks.filter((artName) => artName.includes(data.nationalId))
  //       if (foundArt.length > 1) foundArt = foundArt.sort((a, b) => a.split(" ").length - b.split(" ").length);
  //       // console.log(key,"'"+data.nationalId+"'", foundArt);
  //       if (!!foundArt && !!foundArt[0]) {
  //         const src = dir + foundArt[0];
  //         const target = SPRITES_DIR + data.nationalId + "/" + key + "-front.png";
  //         await fs.rename(src, target);
  //         if (!!target) newArtworks[key] = {front: target};
  //         return;
  //       }
  //       console.error(data.nationalId, " was not found in ", key)
  //     }
  //
  //     await rnFromSrc(allArtworks, ARTWORKS_DIR, "artwork");
  //     await rnFromSrc(allArtworksGen0, ARTWORKSGEN0_DIR, "artworkGen0");
  //     await rnFromSrc(allArtworksGen1, ARTWORKSGEN1_DIR, "artworkGen1");
  //     await rnFromSrc(allArtworksGen2, ARTWORKSGEN2_DIR, "artworkGen2");
  //     await rnFromSrc(allArtworksGen4, ARTWORKSGEN4_DIR, "artworkGen4");
  //
  //     if (!!newArtworks) {
  //       const newData: PokemonForm = Object.assign({}, data, {
  //         sprites: Object.assign({}, data.sprites, newArtworks)
  //       })
  //       await fs.writeFile(SPRITES_DIR + pokemonFile, JSON.stringify(newData), "utf-8")
  //     }
  //   }


  // TODO: ↓ for getting again data from PokeAPI

  const P = new PokeApi({cacheLimit: 3600 * 1000, timeout: 5000});
  const pokemonFormResponse = await P.getPokemonFormsList()

  const pokemonFormList = pokemonFormResponse.results.sort((a, b) => {
    const c = getIdFromURL(a.url)
    const d = getIdFromURL(b.url)
    return (c ?? 0) - (d ?? 0)
  }).filter((poke) => poke.name.includes("wooper"))
  console.log(pokemonFormList.length)

  async function saveAllImages(pokemonFormData: AnyObject<PokemonForm>) {

    const allPokemonFormNumbers = Object.keys(pokemonFormData);
    const allPokemonFormData = Object.values(pokemonFormData);

    // LOAD ALL IMAGES
    for (const data of allPokemonFormData) {
      const index = allPokemonFormData.indexOf(data);

      const newData = Object.assign({}, data) as PokemonForm;

      const indexNumber = allPokemonFormNumbers[index];
      fs.mkdir(SPRITES_DIR + indexNumber, {recursive: true})

      const spriteCategories = Object.keys(data.sprites);
      const spriteUrls = Object.values(data.sprites);
      let counter = 0;
      for (const sprites of spriteUrls) {
        const index1 = spriteUrls.indexOf(sprites);
        const category = spriteCategories[index1];

        async function downloadImage(key: string & keyof typeof DSprites) {
          const fileEnding = key.includes("Animated") ? "gif" : "png"
          const newFilePath = SPRITES_DIR + `${indexNumber}/${category}-${key}.${fileEnding}`;

          let spriteFileIsDownloaded = false;
          if (!!sprites[key]) {
            const spritesString = sprites?.[key]??"";
            if (spritesString.startsWith("https://")) {
              const fileResponse = await fetch(spritesString)
              if (fileResponse.ok) {
                const arrayBuffer = await fileResponse.arrayBuffer()
                const buffer = Buffer.from(arrayBuffer);
                fs.writeFile(newFilePath, buffer);
                spriteFileIsDownloaded = true;
              } else {console.error("Fehler bei " + indexNumber + " (" + key + "): " + sprites[key])}
            } else {
              fs.copyFile(spritesString, newFilePath);
              spriteFileIsDownloaded = true;
            }
          }

          if (spriteFileIsDownloaded) {
            newData.sprites[category][key] = newFilePath;
            return true;
          }
          return false;
        }

        const frontSuccess = await downloadImage("front");
        const frontAnimatedSuccess = await downloadImage("frontAnimated");
        const shinySuccess = await downloadImage("shiny");
        const shinyAnimatedSuccess = await downloadImage("shinyAnimated");
        const backSuccess = await downloadImage("back");

        if (frontSuccess) counter = counter + 1;
        if (frontAnimatedSuccess) counter = counter + 1;
        if (shinySuccess) counter = counter + 1;
        if (shinyAnimatedSuccess) counter = counter + 1;
        if (backSuccess) counter = counter + 1;

        await fs.writeFile(SPRITES_DIR + indexNumber + '.json', JSON.stringify(newData), 'utf-8');
      }

      console.log(indexNumber + ": Added sucessfully " + counter + " images!")

    }
  }

  const START_ID = 0;
  // const RUNTIME_LENGTH = pokemonFormList.length + 1;
  const RUNTIME_LENGTH = 2;
  const BATCH_SIZES = 43;
  let currentPokemonBatch: AnyObject<PokemonForm> = {}

  for (let i = START_ID; i < START_ID + RUNTIME_LENGTH; i++) {
    try {
      console.log('#' + i)
      let id = i + "";
      let name = pokemonFormList[i].name;
      console.log("Normal name:", '"' + name + '"')

      let pokemonData;
      try {
        pokemonData = await P.getPokemonByName(name);

      } catch (e) {
        if (name.includes("-")) {
          const nameParts = name.split("-");
          name = nameParts[0];
        }
        pokemonData = await P.getPokemonByName(name);
      }

      const officialName = name.replace("-alola", "").replace("-galar", "").replace("-paldea", "").replace("-hisui", "")
      .replace("-totem", "").replace("-standard", "").replace("-zen", "")
      .replace("-combat-breed", "").replace("-blaze-breed", "").replace("-aqua-breed", "");
      let region = ""
      if (name.includes("-alola")) region = "alola";
      if (name.includes("-galar-standard")) region = "galar";
      if (name.includes("-galar-zen")) region = "galar-zen";
      if (name.includes("-galar")) region = "galar";
      if (name.includes("-paldea")) region = "paldea";
      if (name.includes("-paldea-combat")) region = "paldea";
      if (name.includes("-paldea-blaze")) region = "paldea-blaze";
      if (name.includes("-paldea-aqua")) region = "paldea-aqua";
      if (name.includes("-hisui")) region = "hisui";
      if (name.includes("-primal")) region = "primal";
      // //
      console.log("officialName:", '"' + officialName + '"')
      console.log("region:", '"' + region + '"')
      try {
        const originalPokeSpeciesData = await P.getPokemonSpeciesByName(officialName);
        console.log(originalPokeSpeciesData.varieties)
        const officialNationalId = originalPokeSpeciesData.id.toString().padStart(4, '0'); // 103
        if (region) id = officialNationalId + "-" + region
        console.log("id:", id)
        console.log("officialNationalId:", officialNationalId)
      } catch (e) {
        console.error(officialName, "not found as species name. Search further under", pokemonData.species.name)
      }
      console.log("NAME?:", pokemonData.species.name)
      const pokeSpeciesData = await P.getPokemonSpeciesByName(pokemonData.species.name);
      id = pokeSpeciesData.id.toString().padStart(4, '0');
      if(officialName.includes("-mega"))id=id+"-mega";
      console.log("ID?:", id)

      const evolutionChainId = getIdFromURL(pokeSpeciesData.evolution_chain?.url);
      const evolutionData = evolutionChainId ? await P.getEvolutionChainById(evolutionChainId) : null;

      const allGenerations = Object.keys(pokemonData.sprites.versions);
      const availableVersions: AnyObject<boolean> = {};
      const versionSprites: AnyObject<typeof DSprites> = {};

      Object.values(pokemonData.sprites.versions).forEach((version: any, index) => {
        const generation = allGenerations[index];
        // "red-blue", "yellow"
        const games = Object.keys(version);
        // {back_default:...},{...}
        const gameSpritesArray = Object.values(version) as AnyObject<string>[];
        games.forEach((game, gameIndex) => {
          const gameSprites = gameSpritesArray[gameIndex];
          if (gameSprites["front_default"]) {
            availableVersions[game] = true
            versionSprites[game] = new Sprites({
              front: gameSprites["front_transparent"] ?? gameSprites["front_default"] ?? "",
              shiny: gameSprites["front_shiny_transparent"] ?? gameSprites["front_shiny"] ?? undefined,
              frontAnimated: (gameSprites["animated"] as any as AnyObject)?.["front_default"] ?? undefined,
              shinyAnimated: (gameSprites["animated"] as any as AnyObject)?.["front_shiny"] ?? undefined,
              back: gameSprites["back_transparent"] ?? gameSprites["back_default"] ?? undefined
            })
            if (game === "crystal") {
              versionSprites[game]["frontAnimated"] = SPRITES_DIR + "/images/crystal/" + i + ".gif";
              versionSprites[game]["shinyAnimated"] = SPRITES_DIR + "/images/crystal-shiny/" + i + ".gif";
            }
          }
        })
      })
      const sprites = {
        default: new Sprites({
          front: pokemonData.sprites.front_default,
          shiny: pokemonData.sprites.front_shiny ?? undefined,
          back: pokemonData.sprites.back_default ?? undefined,
        }),
        home: new Sprites({
          front: pokemonData.sprites.other.home.front_default,
          shiny: pokemonData.sprites.other.home.front_shiny ?? undefined
        })
      };
      const nationalId = id.toString().padStart(4, '0');
      const evolutions: AnyObject<Evolution> = {};
      if (!!evolutionData) {
        for (const evolvedPok of evolutionData.chain.evolves_to) {
          const evoSpeciesData = await P.getPokemonSpeciesByName(evolvedPok.species.name);

          const evoId = String(getIdFromURL(evolvedPok.species.url))
          let level = 0;
          let happiness = 0;
          let trade = false;
          let item = "";
          let special = false;
          let time = "";

          // TODO: evolvedPok.evolves_to[0].evolves_to[0].evolves_to... add this for all pokemon to get their whole line, its currently problemativ for multistep evolutions like bulbasaur
          // TODO Adjust all alola form are gen 7, all galar 8, hisui 8 and paldea 9
          if (evolvedPok.evolution_details.length > 0) special = true;
          const evoDetail = evolvedPok.evolution_details[0]
          if (!!evoDetail) {
            time = evoDetail.time_of_day;
            item = evoDetail.held_item?.name ?? "";
            happiness = evoDetail.min_happiness ?? 0;
            if (evoDetail.trigger.name === "level-up") level = evoDetail.min_level ?? 0;
            if (evoDetail.trigger.name === "use-item" && !!evoDetail.item) item = evoDetail.item.name;
            if (evoDetail.trigger.name === "trade") trade = true;
          }

          evolutions[evoId] = {
            nationalId: evoId,
            name: evolvedPok.species.name ?? "",
            nameDE: evoSpeciesData.names.filter((obj) => obj.language.name === "de")?.[0].name ?? "",
            level,
            happiness,
            trade,
            item,
            special,
            time,
          }
        }
      }

      const pokemonForm: PokemonForm = {
        nationalId: nationalId,
        name: pokeSpeciesData.name,
        nameDE: pokeSpeciesData.names.filter((obj) => obj.language.name === "de")?.[0].name ?? "",
        generation: getGenerationNumber(pokeSpeciesData.generation.name),
        habitat: pokeSpeciesData.habitat?.name ?? "",
        isLegendary: pokeSpeciesData.is_legendary,
        isMythical: pokeSpeciesData.is_mythical,
        isBaby: pokeSpeciesData.is_baby,
        types: pokemonData.types.map((obj) => obj.type.name),
        color: [pokeSpeciesData.color.name],
        pokedexEntries: {},
        games: availableVersions,
        sprites: Object.assign(sprites, versionSprites),
        evolutions: evolutions
      };
      const outJSON3 = JSON.stringify(pokemonForm);
      await fs.writeFile(SPRITES_DIR + nationalId + '.json', outJSON3, 'utf-8');
      console.log("#" + pokemonForm.nationalId + " '" + pokemonForm.nameDE + "' added: "
        + Object.keys(pokemonForm.evolutions).length + " evolutions, " + Object.keys(pokemonForm.games).length + " games.")
      currentPokemonBatch[nationalId] = pokemonForm

      if (Object.keys(currentPokemonBatch).length === BATCH_SIZES || i >= START_ID + RUNTIME_LENGTH - 1) {
        console.log(`Save batch from `, (START_ID + i - Object.keys(currentPokemonBatch).length), `to`, (START_ID + i - 1));
        await saveAllImages(currentPokemonBatch);
        currentPokemonBatch = {};
      }

    } catch (e) {
      console.error("ERROR bei: ", i);
      console.error(e);
    }
  }


  // TODO FEATURE LATER
  // const pokemonData = await P.getPokemonColorByName("black");

  // console.log(b)
  // const outJSON = JSON.stringify(b)
  // await fs.writeFile('data/fullPokeForms.json',outJSON, 'utf-8');
  // const c = await P.getPokemonByName(b.results[1023].name)
  // const outJSON2 = JSON.stringify(c.sprites);
  // await fs.writeFile('data/1025sprites.json', outJSON2, 'utf-8');


  // const pokemonData = await P.getPokemonSpeciesByName(895);
  // await fs.writeFile('data/pokesepcies.json', JSON.stringify(pokemonData), 'utf-8');
  // console.log(pokemonData)

  // await fs.writeFile('data/game1.json', JSON.stringify(await P.), 'utf-8');
  /*
    const a = await P.getPokedexByName("kanto");
    console.log(JSON.stringify(a.pokemon_entries[26]))
    const b = await P.getPokemonFormsList()
    console.log(b.results[26])
    const c = await P.getPokemonByName(b.results[26].name)
    // console.log(c)
    // console.log(JSON.stringify(c.game_indices[8]))

    const output = JSON.stringify(c.sprites);
    console.log();

    // console.log(JSON.stringify("Sprites VERSION:",Object.values(c.sprites.versions)));
    await fs.writeFile('data/output.json', output, 'utf-8');
    console.log('Datei erfolgreich geschrieben!');
    */

  /**
   * Adjust full pokdex structure into my structure
   */
  // const newData: any = {};
  // const dataKeys = Object.keys(data)
  // const dataValues = Object.values(data)
  //
  // dataValues.forEach((pokemon: Pokemon, index) => {
  //   const dataKey = dataKeys[index];
  //   const newPokemon: Pokemon = Object.assign({}, pokemon);
  //   delete newPokemon.sprites;
  //   newPokemon.sprites = {
  //     default: {
  //       front:pokemon.sprites.default.front ?? pokemon.sprite,
  //       shiny: pokemon.sprites.default.shiny
  //     },
  //     artwork: {
  //       general: pokemon.sprites.artwork.front ?? pokemon.artwork,
  //       gen0: pokemon.sprites.artworkGen0?.front,
  //       gen1: pokemon.sprites.artworkGen1?.front,
  //       gen2: pokemon.sprites.artworkGen2?.front,
  //       gen4: pokemon.sprites.artworkGen4?.front,
  //       home: pokemon.sprites.home?.front,
  //       shiny: pokemon.sprites.home?.shiny
  //     },
  //     animated:{
  //       crystal:pokemon.sprites.crystal?.frontAnimated,
  //       crystalShiny:pokemon.sprites.crystal?.shinyAnimated,
  //       bw:pokemon.sprites["black-white"]?.frontAnimated,
  //       bwShiny:pokemon.sprites["black-white"]?.shinyAnimated,
  //     },
  //   } as any;
  //   newData[dataKey] = newPokemon;
  // })
  // console.log(newData);
}

process.on('unhandledRejection', (err) => {
  console.log(err);
  process.exit(1);
});

function getIdFromURL(url?: string) {
  const urlParts = url?.split("/") ?? "";
  if (urlParts.length >= 2 && !!urlParts[urlParts.length - 2]) {
    const evoID = Number(urlParts[urlParts.length - 2]);
    if (!isNaN(evoID) && evoID > 0) {
      return evoID;
    }
  }
  return undefined
}

function getGenerationNumber(generationString: string): number {
  switch (generationString) {
    case "generation-i":
      return 1;
    case "generation-ii":
      return 2;
    case "generation-iii":
      return 3;
    case "generation-iv":
      return 4;
    case "generation-v":
      return 5;
    case "generation-vi":
      return 6;
    case "generation-vii":
      return 7;
    case "generation-viii":
      return 8;
    case "generation-ix":
      return 9;
    case "generation-x":
      return 10;
    default:
      return 0;
  }
}

init();
