import { AnyObject } from "../types/default.ts"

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

export class Pokemon {
  nationalId: string = ""
  originalId: string = ""
  name: string = ""
  nameDE: string = ""
  generation: number = 0
  habitat: string = ""
  isLegendary: boolean = false
  isMythical: boolean = false
  isBaby: boolean = false
  types: string[] = []
  color: string[] = []
  pokedexEntries: AnyObject<string> = {}
  forms: AnyObject<string> = {} // TODO, Add pokdex and sprite data + merge pokedex + add the regionals
  games: AnyObject<boolean> = {}
  artwork: string = ""
  sprite: string = ""
  sprites: Sprites = new Sprites();
  evolutions: AnyObject<Evolution> = {}

  constructor(props: any) {
    if (props.nationalId !== undefined) this.nationalId = props.nationalId;
    if (props.originalId !== undefined) this.originalId = props.originalId;
    if (props.name !== undefined) this.name = props.name;
    if (props.nameDE !== undefined) this.nameDE = props.nameDE;
    if (props.generation !== undefined) this.generation = props.generation;
    if (props.habitat !== undefined) this.habitat = props.habitat;
    if (props.isLegendary !== undefined) this.isLegendary = props.isLegendary;
    if (props.isMythical !== undefined) this.isMythical = props.isMythical;
    if (props.isBaby !== undefined) this.isBaby = props.isBaby;
    if (props.types !== undefined) this.types = props.types;
    if (props.color !== undefined) this.color = props.color;
    if (props.pokedexEntries !== undefined) this.pokedexEntries = props.pokedexEntries;
    if (props.regionals !== undefined) this.forms = props.forms;
    if (props.games !== undefined) this.games = props.games;
    if (props.artwork !== undefined) this.artwork = props.artwork;
    if (props.sprite !== undefined) this.sprite = props.sprite;
    if (props.sprites !== undefined) this.sprites = props.sprites;
    if (props.evolutions !== undefined) this.evolutions = props.evolutions;
  }
}

export class Sprites {
  default: { front: string, shiny: string } = { front: "", shiny: "" };
  artwork: {
    general: string,
    gen0: string,
    gen1: string,
    gen2: string,
    gen4: string,
    home: string,
    homeShiny: string,
  } = {
      general: "",
      gen0: "",
      gen1: "",
      gen2: "",
      gen4: "",
      home: "",
      homeShiny: "",
    };
  animated: {
    crystal: string,
    crystalShiny: string,
    bw: string,
    bwShiny: string,
  } = {
      crystal: "",
      crystalShiny: "",
      bw: "",
      bwShiny: "",
    };

}
