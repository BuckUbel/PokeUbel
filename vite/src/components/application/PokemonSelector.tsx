import {Icon} from "@iconify/react";
import {shadowUseAppState, useAppState} from "@/state/useAppState.ts";
import {useEffect, useState} from "react";
import CollapseCard from "@/elements/Card/CollapseCard.tsx";
import TextField from "@/elements/Input/TextField.tsx";
import Card from "@/elements/Card/Card.tsx";
import {Pokemon} from "@/data/Pokemon.ts";
import TagsContainer from "@/elements/Tag/TagsContainer.tsx";
import Tag from "@/elements/Tag/Tag.tsx";
import {getColorByType} from "@/pages/PokedexPage/getPokeBubbleData.ts";
import {TITLES, TypesEN} from "@/data/Pokedata.ts";
import {usePokemonSelect} from "@/state/hooks/usePokemonSelect.ts";
import {searchPokeString} from "@/helper/searchPokeString.ts";
import {useSearchParams} from "react-router";
import PokeBubbleContainer from "@/components/application/PokeBubbleContainer.tsx";
import {sortPokedex} from "@/data/Pokedex.ts";

const types = Object.keys(TypesEN);
const defaultLimit = 40;

function PokemonSelector() {
  const [selectedTitleId] = useAppState("gameHelper", "selectedTitle");
  const selectedTitle = TITLES[selectedTitleId];
  const [showFilteredPokemonOnTitle] = useAppState("settings", "showFilteredPokemonOnTitle");
  const pokemonSelectorCollapsedState = useAppState("gameHelper", "pokemonSelectorCollapsed");
  const [pokemonSelectorCollapsed] = pokemonSelectorCollapsedState

  const [namedex] = useAppState("pokedex", "namedex");

  const [searchPokemon, setSearchPokemon] = useState<Pokemon[]>([]);
  const limitState = useState(defaultLimit);
  const [limit, setLimit] = limitState;

  const typeState = useState(false);
  const selectedTypeState = useAppState("gameHelper", "selectedFilterType");
  const [selectedType, setSelectedTypeState] = selectedTypeState;
  const searchState = useAppState("gameHelper", "selectedFilterText");
  const [searchString, setSearchString] = searchState;

  const [searchParams] = useSearchParams()
  const queriedSearchText = searchParams.get("pokemon")

  useEffect(() => {
    return () => {
      setSelectedTypeState("");
      setSearchString("");
    }
  }, []);

  useEffect(() => {
    if (queriedSearchText) {
      setSearchString(queriedSearchText);
    }
  }, [queriedSearchText]);

  let combinedSearchString = searchString;
  if (!combinedSearchString && !!queriedSearchText) combinedSearchString = queriedSearchText;

  const resultCondition = (!!combinedSearchString && combinedSearchString.trim().length > 1 || (!!selectedType));

  useEffect(() => {
    if (resultCondition) {
      const names = Object.keys(namedex);

      let resultNames = names;
      if (combinedSearchString.trim()) resultNames = names.filter((key) => searchPokeString(namedex[key], combinedSearchString));

      let resultPokemon = resultNames.map((key) => namedex[key])
      if (selectedType) {
        resultPokemon = resultPokemon.filter((poke) => poke.types.includes(selectedType));
      }
      if (showFilteredPokemonOnTitle) resultPokemon = resultPokemon.filter((poke) => (poke?.generation ?? 0) <= (selectedTitle?.generation ?? 99))

      setSearchPokemon(sortPokedex(resultPokemon));
      setLimit(defaultLimit);
    }
  }, [combinedSearchString, selectedType, namedex])

  // TODO: ?
  const {clickPokemon} = usePokemonSelect()

  return (
    <>
      <CollapseCard className={"no-filter"} category={pokemonSelectorCollapsed ? "tertiary" : undefined} headline={<>
        <h3> Pokemon Auswahl </h3>
        {pokemonSelectorCollapsed &&
          <Icon width="100" height="100" icon={"mdi:arrow-left-bold"} className={"jump-animation"}/>}
      </>} collapseState={pokemonSelectorCollapsedState}>
        <CollapseCard headline={<h3>Typen</h3>} className={"no-filter"} collapseState={typeState}>

          <TagsContainer className={"with-border"}>
            <> {types.map((type, index) => {
              const selected = selectedType === type;
              return <Tag
                key={type + index}
                state={shadowUseAppState({
                  state: selected,
                  setState: () => setSelectedTypeState(!selected ? type : "")
                })}
                style={{
                  ["--tag-color" as any]: getColorByType(type),
                  ["--tag-font-color" as any]: "black",
                }}>
                {TypesEN[type as string]}
              </Tag>
            })}
            </>
          </TagsContainer>
        </CollapseCard>

        <TextField state={searchState} label={"Name"}/>

        {resultCondition && <>
          <Card headline={<h3>Suchergebnisse ({searchPokemon.length}):</h3>}>
            <div className={"container-col"}>
              <div className={"container-row"}>
                {searchPokemon.slice(0, limit).map((pokemon, index) => {
                  return <PokeBubbleContainer key={pokemon.nationalId + index} index={index} pokeEntry={pokemon}
                                              currentGen={selectedTitle?.generation ?? 99}/>
                })}

              </div>
              {searchPokemon.length > limit &&
                <div className={"container-col"}>
                  <p><b>...es existieren noch viel mehr Pokemon (insgesamt {searchPokemon.length})</b></p>
                  <button onClick={() => setLimit(1000)}>Alle anzeigen</button>
                </div>}
            </div>
          </Card>
        </>}

      </CollapseCard>
    </>
  )
}

export default PokemonSelector
