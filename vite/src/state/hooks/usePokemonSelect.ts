import {useCallback, useMemo} from "react";
import {Pokemon} from "@/data/Pokemon.ts";
import {useAppState} from "@/state/useAppState.ts";
import {TitlesArray} from "@/data/Pokedata.ts";

export function usePokemonSelect() {
  const [showFilteredPokemonOnTitle] = useAppState("settings", "showFilteredPokemonOnTitle");
  const [pokedex] = useAppState("pokedex", "pokedex");
  const [selectedTeam, setSelectedTeam] = useAppState("gameHelper", "selectedTeam");
  const [selectedTitle] = useAppState("gameHelper", "selectedTitle");
  const title = TitlesArray[selectedTitle];

  const selectionKeyString = Object.keys(selectedTeam).join("");

  const clickPokemon = useCallback((pokemon: Pokemon) => {
    const isIncluded = selectedTeam[pokemon.nationalId];
    if (!isIncluded) {
      setSelectedTeam({
        ...selectedTeam,
        [pokemon.nationalId]: pokemon.nationalId
      })
    }
    if (isIncluded) {
      const newSelection = selectedTeam;
      delete newSelection[pokemon.nationalId];
      setSelectedTeam(newSelection);
    }
  }, [selectionKeyString, pokedex]);

  const [filteredTeam, total] = useMemo(() => {
    const selectedTeamValues = Object.values(selectedTeam);
    let filteredTeam = selectedTeamValues;
    if (showFilteredPokemonOnTitle) filteredTeam = selectedTeamValues.filter((pokeId) => pokedex[pokeId]?.generation <= title?.generation)
    return [filteredTeam, selectedTeamValues.length]
  }, [selectionKeyString, title?.title ?? "", pokedex]);

  return {clickPokemon, titleTeam: filteredTeam, title, total, selectedTeam};
}
