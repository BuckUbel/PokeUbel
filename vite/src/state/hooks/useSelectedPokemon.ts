import {useAppState} from "@/state/useAppState.ts";
import {Title, TitlesArray} from "@/data/Pokedata.ts";
import {Pokemon} from "@/data/Pokemon.ts";

export function useSelectedPokemon(): [Pokemon, Title]{
  const [selectedTitle] = useAppState("gameHelper", "selectedTitle");
  const title = TitlesArray[selectedTitle]

  const [pokedex] = useAppState("pokedex", "pokedex");

  let selectedPokemon = pokedex[title?.pokemonId];
  const [pokemonBuddy] = useAppState("settings", "pokemonBuddy");

  if (pokemonBuddy && !!pokedex[pokemonBuddy]) selectedPokemon = pokedex[pokemonBuddy];

  return [selectedPokemon,title];
}
