import {Pokemon} from "@/data/Pokemon.ts";
import {BubbleConfig} from "@/pages/PokedexPage/getPokeBubbleData.ts";
import React from "react";
import {ROUTES} from "@/components/Router/Routes.ts";
import PokeBubble from "@/components/application/PokeBubble.tsx";
import {usePokemonSelect} from "@/state/hooks/usePokemonSelect.ts";
import {useNavigate} from "react-router";

interface PokeBubbleContainerProps {
  pokeEntry: Pokemon;
  index?: number;
  currentGen?: number;
  config?: Partial<BubbleConfig>;
}

function PokeBubbleContainer(props: PokeBubbleContainerProps) {
  const navigate = useNavigate()
  const {pokeEntry, index, currentGen, config} = props;
  const {clickPokemon, selectedTeam} = usePokemonSelect()

  return <div className={"container-col pokemon-col"}>
    <PokeBubble pokeEntry={pokeEntry} index={index} animation config={Object.assign({}, {currentGen}, config)}/>
    <div className={"container-row pokemon-actions-container"}>
      <button className={"colorful3"} onClick={() => clickPokemon(pokeEntry)}>{selectedTeam[pokeEntry?.nationalId]?"-":"+"}</button>
      <button className={"tertiary"}
              onClick={() => navigate(ROUTES.POKEDEX_DETAIL.replace(":id", pokeEntry.nationalId))}>Detail
      </button>
    </div>
  </div>
}

export default PokeBubbleContainer;
