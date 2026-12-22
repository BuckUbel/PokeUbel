import {Pokemon} from "@/data/Pokemon.ts";

export function getColorByCategory(category:  "Physisch" | "Status" | "Spezial"): string {
  switch (category) {
    case "Status":
      return "#939393";
    case "Spezial":
      return "#4bbbff";
    case "Physisch":
      return "#ff5900";
    default:
      return "black";
  }
}

export function getColorByType(type: string): string {
  switch (type) {
    case "normal":
      return "#ffffcc";
    case "water":
      return "#0000ff";
    case "fire":
      return "#ff0000";
    case "grass":
      return "#00ff00";
    case "electric":
      return "#ffff00";
    case "bug":
      return "#bdde7d";
    case "fight":
      return "#f39a5b";
    case "flying":
      return "#6acbff";
    case "ghost":
      return "#66329b";
    case "psychic":
      return "#e10795";
    case "poison":
      return "#995ec9";
    case "ground":
      return "#b96201";
    case "rock":
      return "#492a06";
    case "fighting":
      return "#ff8e04";
    case "ice":
      return "#43e9ff";
    case "dragon":
      return "#482a9d";
    case "dark":
      return "#021454";
    case "steel":
      return "#c4c4c4";
    case "fairy":
      return "#f689ff";
    default:
      return "black";
  }
}

function getShadowByType(type: string): string {
  switch (type) {
    case "normal":
      return "4px";
    case "water":
      return "6px";
    case "fire":
      return "8px";
    case "grass":
      return "6px";
    case "electric":
      return "4px";
    case "bug":
      return "6px";
    case "fight":
      return "8px";
    case "flying":
      return "2px";
    case "ghost":
      return "16px";
    case "psychic":
      return "8px";
    case "poison":
      return "10px";
    case "ground":
      return "8px";
    case "rock":
      return "10px";
    case "ice":
      return "2px";
    case "dragon":
      return "8px";
    case "dark":
      return "18px";
    case "steel":
      return "8px";
    case "fairy":
      return "0px";
    default:
      return "black";
  }
}

function getColorsByType(types: string[], currentGen?: number): [string, string] {
  if (types.length === 0) return ["normal", "normal"];
  let normalizedTypes = types;
  if (currentGen) {
    if (currentGen < 2 && normalizedTypes[1] === "steel") normalizedTypes = normalizedTypes.slice(0, 1);
    if (currentGen < 6 && normalizedTypes[1] === "fairy") normalizedTypes = normalizedTypes.slice(0, 1);
    if (currentGen < 6 && normalizedTypes[0] === "fairy" && !normalizedTypes[1]) normalizedTypes[0] = "normal";
  }
  if (normalizedTypes.length === 1) {
    const color = getColorByType(normalizedTypes[0]);
    return [color, color];
  }

  if (normalizedTypes.length === 2) {
    return [getColorByType(normalizedTypes[0]), getColorByType(normalizedTypes[1])];
  }

  return ["#ff0000", "#0000ff"];
}

export interface BubbleConfig {
  shiny?: boolean;
  newArtworks?: boolean;
  bWAnimations?: boolean;
  oldArtworks?: boolean;
  crystalAnimations?: boolean;
  allStatic?: boolean;
  currentGen?: number;
}

export const defaultBubbleConfig = {
  shiny: false,
  newArtworks: false,
  bWAnimations: true,
  oldArtworks: false,
  crystalAnimations: true,
  allStatic: false,
  currentGen: 0,
}

export function getPokeBubbleData(pokemon: Pokemon, config: Partial<BubbleConfig> = defaultBubbleConfig) {
  const {shiny, newArtworks, bWAnimations, oldArtworks, crystalAnimations, allStatic, currentGen} = config;
  let glowColor = "white";
  let bgColor1 = "white";
  let bgColor2 = "black";
  let shadowThickness = "4px";
  let imgClassName = "sprite";
  let currentSrc = pokemon?.sprite ?? "/data/sprites/0000/default-front.png";

  const [typeColor1, typeColor2] = getColorsByType(pokemon?.types ?? [], currentGen);
  bgColor1 = typeColor1;
  bgColor2 = typeColor2;
  getShadowByType(pokemon?.types[0]);

  if (!!pokemon?.sprites) {
    // dexEntry.artwork
    // detailEntry.sprites.crystal.frontAnimated
    // artwork
    // sprite animation
    if (shiny && !!pokemon.sprites.default?.shiny) currentSrc = pokemon.sprites.default.shiny;
    if (newArtworks) {
      currentSrc = pokemon.sprites.artwork.general;
      imgClassName = "artwork";
    }

    if (bWAnimations && (currentGen === undefined || currentGen < 6)) {
      if (pokemon.sprites.animated.bw) {
        imgClassName = "sprite animation"
        shadowThickness = "0px";
        currentSrc = pokemon.sprites.animated.bw;
        if (shiny && !!pokemon.sprites.animated.bwShiny) currentSrc = pokemon.sprites.animated.bwShiny;
      }
    }

    if (oldArtworks && !!pokemon.sprites.artwork.gen0) {
      currentSrc = pokemon.sprites.artwork.gen0;
      imgClassName = "artwork";
    }
    if (oldArtworks && !!pokemon.sprites.artwork.gen1) {
      currentSrc = pokemon.sprites.artwork.gen1;
      imgClassName = "artwork";
    }
    if (oldArtworks && !!pokemon.sprites.artwork.gen2) {
      currentSrc = pokemon.sprites.artwork.gen2;
      imgClassName = "artwork";
    }
    // if (oldArtworks && !!pokemon.sprites.artwork.gen4) {
    // currentSrc = pokemon.sprites.artwork.gen4;
    // imgClassName = "artwork";
    // }

    if (crystalAnimations && (currentGen === undefined || currentGen < 3)) {
      if (pokemon.sprites.animated.crystal) {
        imgClassName = "sprite animation";
        shadowThickness = "0px";
        currentSrc = pokemon.sprites.animated.crystal;
        if (shiny && !!pokemon.sprites.animated.crystalShiny) currentSrc = pokemon.sprites.animated.crystalShiny;
      }
    }

    if (allStatic) {
      currentSrc = pokemon.sprites.default.front;
      imgClassName = "sprite";
      if (shiny && !!pokemon.sprites.default?.shiny) currentSrc = pokemon.sprites.default.shiny;
    }
  }

  // if(true){
  //   imgClassName+=" notAvailable";
  // }

  return {glowColor, bgColor1, bgColor2, shadowThickness, imgClassName, artwork: currentSrc}
}
