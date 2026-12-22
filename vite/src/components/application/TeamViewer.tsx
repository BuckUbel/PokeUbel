import {Icon} from "@iconify/react";
import {useAppState} from "@/state/useAppState.ts";
import CollapseCard from "@/elements/Card/CollapseCard.tsx";
import {usePokemonSelect} from "@/state/hooks/usePokemonSelect.ts";
import PokeBubbleContainer from "@/components/application/PokeBubbleContainer.tsx";

function TeamViewer() {
  const pokemonTeamCollapsedState = useAppState("gameHelper", "pokemonTeamCollapsed");
  const [pokemonTeamCollapsed] = pokemonTeamCollapsedState

  const [pokedex,] = useAppState("pokedex", "pokedex");
  const {titleTeam, title, total} = usePokemonSelect()

  return (
    <>
      <CollapseCard className={"no-filter sparkle-card animation-level-1"}
                    category={pokemonTeamCollapsed ? "rainbow" : undefined}
                    headline={<>
                      <h3>Dein Pokémon Team {titleTeam.length < total ? `(${titleTeam.length}/${total})` : ""}</h3>
                      {pokemonTeamCollapsed &&
                        <Icon width="100" height="100" icon={"mdi:arrow-left-bold"} className={"jump-animation"}/>}
                    </>} collapseState={pokemonTeamCollapsedState}>
        <div className={"container-row"}>
          {!pokemonTeamCollapsed && Object.values(titleTeam).map((pokemonId, index) => {
            return <div className={"container-col pokemon-col"} key={pokemonId + index}>
              <PokeBubbleContainer index={index} pokeEntry={pokedex[pokemonId]} currentGen={title?.generation}/>
            </div>
          })}
        </div>
      </CollapseCard>
    </>
  )
}

export default TeamViewer
