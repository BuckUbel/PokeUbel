import {Pokemon} from "@/data/Pokemon.ts";
import {AnyObject} from "@/types/default.ts";
import {GENERATION_REGIONAL_KEY} from "@/data/Pokedata.ts";

export class PokedexEntry {
  nationalId: string = "";
  nameDE: string = "";
  generation: number = 0;
  sprite: string = "";
  artwork: string = "";

  constructor(props: any) {
    if (!!props.nationalId) this.nationalId = props.nationalId;
    if (!!props.nameDE) this.nameDE = props.nameDE;
    if (!!props.generation) this.generation = props.generation;
    if (!!props.sprite) this.sprite = props.sprite;
    if (!!props.artwork) this.artwork = props.artwork;
  }
}

export class Pokedex {
  [key: string]: Pokemon

  constructor(props: { [key: string]: Pokemon }) {
    for (const pokedexEntry of Object.values(props)) {
      this[pokedexEntry.nationalId] = pokedexEntry;
    }
  }
}

export class Namedex {
  [key: string]: Pokemon

  constructor(props: Pokedex) {
    for (const pokedexEntry of Object.values(props)) {
      this[pokedexEntry.nameDE.toLowerCase()] = pokedexEntry;
    }
  }
}

const getSortId = (item: { nationalId?: string; originalId?: string }) => {
  const national = Number(item.nationalId);
  if (!Number.isNaN(national)) {
    return national;
  }

  const original = Number(item.originalId);
  return Number.isNaN(original) ? Number.POSITIVE_INFINITY : original;
};

export function sortPokedex(pokemon:Pokemon[]){
  return pokemon.sort(
    (a, b) => getSortId(a) - getSortId(b)
  );
}

export class Gendex {
  [key: number]: Pokemon[]

  constructor(props: Pokedex, extraSorting: boolean = true) {
    const sortedEntries = sortPokedex(Object.values(props))

    for (const pokedexEntry of sortedEntries) {
      let gen = pokedexEntry.generation;
      if (extraSorting && !!pokedexEntry.originalId && pokedexEntry.originalId !== pokedexEntry.nationalId) gen = GENERATION_REGIONAL_KEY

      if (!this[gen]) {
        this[gen] = []; // Als Array initialisieren
      }

      this[gen].push(pokedexEntry); // Reihenfolge bleibt im Array garantiert erhalten!
    }
  }
}

interface Attack {
  lv: string,
  title: string,
  type: string,
  category: "Physisch" | "Status" | "Spezial",
  power: string,
  accuracy: string,
  ap: string
}

interface AttackGame {
  levelHash: string;
  tmHash: string;
}

interface AttackObject {
  games: string[];
  level: AnyObject<Attack>;
  tm: AnyObject<Attack>;
}

interface AttackDexEntry {
  nationalId: string;
  games: AnyObject<AttackGame>;
  gameHashes: AnyObject<AttackObject>;
}

export class AttackDex {
  [key: string]: AttackDexEntry

  constructor(entries: AttackDexEntry[]) {
    for (const pokeEntry of entries) {
      const gameKeys = Object.keys(pokeEntry.games)
      const gameHashKeys = Object.keys(pokeEntry.gameHashes)
      const gameValues = Object.values(pokeEntry.games)
      const gameHashValues = Object.values(pokeEntry.gameHashes)
      const newPokeEntry = {
        nationalId: pokeEntry.nationalId,
        games: {} as AnyObject<AttackGame>,
        // games:pokeEntry.games,
        gameHashes: {} as AnyObject<AttackObject>
        // gameHashes: pokeEntry.gameHashes
      }
      gameValues.forEach((value, index) => {
        const key = gameKeys[index];
        if (value.levelHash !== "") {
          newPokeEntry.games[key] = pokeEntry.games[key];
        }

      })
      gameHashValues.forEach((value, index) => {
        const key = gameHashKeys[index];
        if (key !== "") {
          newPokeEntry.gameHashes[key] = {
            games: pokeEntry.gameHashes[key].games,
            level: pokeEntry.gameHashes[key].level,
            tm: pokeEntry.gameHashes[key].tm,
          }
        }
      })
      this[pokeEntry.nationalId] = newPokeEntry;
      // this[pokeEntry.nationalId] = pokeEntry;
    }
  }
}
