import CollapseCard from "@/elements/Card/CollapseCard.tsx";
import {shadowUseAppState, useAppState} from "@/state/useAppState.ts";
import {ROUTES} from "@/components/Router/Routes.ts";
import React, {useEffect, useState} from "react";
import {useNavigate} from "react-router";
import ProgressRow from "@/elements/ProgressRow/ProgressRow.tsx";
import ProgressRowItem from "@/elements/ProgressRow/ProgressRowItem.tsx";
import PokeBubble from "@/components/application/PokeBubble.tsx";
import {TitlesArray} from "@/data/Pokedata.ts";

export interface PokemonEvoCardProps {
  id: string;
  selectedTitleIndex: number;
}

export function PokemonEvoCard(props: PokemonEvoCardProps) {
  const navigate = useNavigate()

  const {id, selectedTitleIndex} = props;
  const selectedTitle = TitlesArray[selectedTitleIndex]?.title ?? "";
  const [pokedex] = useAppState("pokedex", "pokedex");
  const pokemon = pokedex[id];
  const detailEvolutionCollapsed = useAppState("gameHelper", "detailEvolutionCollapsed");

  const evolutions = Object.values(pokemon.evolutions);

  const [evoStage, setEvoStage] = useState(0);
  const [showOrigin, setShowOrigin] = useState(false);
  const [noEvolutions, setEvolutions] = useState(evolutions.length === 0);

  useEffect(() => {
    if (id && !!pokemon) {
      const newId = evolutions.findIndex(p => p.nationalId.padStart(4, '0') === pokemon.nationalId);
      setShowOrigin(newId === -1);
      setEvoStage(newId)
      if (evolutions.length > 0) setEvolutions(newId !== -1)
    }
  }, [id]);

  return <CollapseCard
    style={{minHeight: noEvolutions ? "60px" : "330px"}}
    className={"pokemon-evo-card no-filter"}
    collapseState={shadowUseAppState({
      state: noEvolutions || detailEvolutionCollapsed[0],
      setState: detailEvolutionCollapsed[1]
    })}
    headline={<h3 style={{color: "red", fontSize: "36px"}}>Entwicklungen - It's in development</h3>}>
    {/*headline={<h3>Entwicklungen in {selectedTitle}{noEvolutions ? " (Nicht verfübar)" : ""}</h3>}>*/}
    <>

      <ProgressRow levelState={evoStage}>
        {showOrigin && <ProgressRowItem levelState={evoStage} levelIndex={-1}>
          <p>Ebene jenes</p>
          <PokeBubble pokeEntry={pokemon}
                      onClick={() => {
                        navigate(ROUTES.POKEDEX_DETAIL.replace(":id", id))
                        setEvoStage(0);
                      }}/>
        </ProgressRowItem>}
        {!noEvolutions && evolutions.map((evoPokemon, index) => {
          const getPrevP = () => {
            // if (evoPokemon.level > 0 && evoPokemon.special) return <p>Spezial-Event nach Lvl. {evoPokemon.level} </p>
            if (evoPokemon.time && evoPokemon.happiness > 0) return <p>{evoPokemon.time === "day" ? "Tag" : "Nachts"} & {evoPokemon.happiness} Fröhlichkeit</p>
            if (evoPokemon.happiness > 0) return <p>{evoPokemon.happiness} Fröhlichkeit</p>
            if (evoPokemon.time) return <p>{evoPokemon.time === "day" ? "Tag" : "Nachts"}</p>
            if (!!evoPokemon.item && evoPokemon.trade) return <p>Tauschen mit {evoPokemon.item}</p>
            if (!!evoPokemon.item) return <p>Gib ihm {evoPokemon.item}</p>
            if (evoPokemon.trade) return <p>Tauschen </p>
            if (evoPokemon.level > 0) return <p>Lvl. {evoPokemon.level} </p>
            if (evoPokemon.special) return <p>Special-Aufgabe: {evoPokemon.special}</p>
            return <p>(unbekannt)</p>
          }
          const evoId = evoPokemon.nationalId.padStart(4, '0')

          return <ProgressRowItem key={evoPokemon.nationalId + index} levelState={evoStage} levelIndex={index}>
            {getPrevP()}
            <PokeBubble pokeEntry={pokedex[evoId]}
                        onClick={() => {
                          navigate(ROUTES.POKEDEX_DETAIL.replace(":id", evoId))
                          setEvoStage(index);
                        }}/>
          </ProgressRowItem>
        })}
      </ProgressRow>
      <div className={"container-row container-row-mini with-border button-list button-list-full-width"}>
        <button onClick={() => {
          const newEvoStage = Math.max(0, evoStage - 1)
          setEvoStage(newEvoStage)
          navigate(ROUTES.POKEDEX_DETAIL.replace(":id", evolutions[newEvoStage].nationalId.padStart(4, '0')))
        }}>←
        </button>
        <button onClick={() => {
          const newEvoStage = Math.min(evolutions.length, evoStage + 1);
          setEvoStage(newEvoStage)
          navigate(ROUTES.POKEDEX_DETAIL.replace(":id", evolutions[newEvoStage].nationalId.padStart(4, '0')))
        }}>→
        </button>
      </div>
    </>
    {/*</div>*/}
  </CollapseCard>
}
