import Card from "../../elements/Card/Card.tsx";
import TagsContainer from "../../elements/Tag/TagsContainer.tsx";
import {shadowUseAppState, useAppState} from "@/state/useAppState.ts";
import {GENERATIONS, GenerationsArray, TitlesArray} from "@/data/Pokedata.ts";
import PokeBubble from "@/components/application/PokeBubble.tsx";
import Tag from "@/elements/Tag/Tag.tsx";
import CollapseCard from "@/elements/Card/CollapseCard.tsx";
import {Icon} from "@iconify/react";
import {setSmallerKeys} from "@/helper/setSmallerKeys.ts";
import {useEffect, useRef} from "react";

const titles = TitlesArray;
const generationKeys = Object.keys(GENERATIONS) as any as number[];
const generations = GenerationsArray;

function GenSelector() {
  const [pokedex] = useAppState("pokedex", "pokedex");
  const [selectedGen, setSelectedGen] = useAppState("gameHelper", "selectedGen");
  const [selectedTitle, setSelectedTitle] = useAppState("gameHelper", "selectedTitle");
  const genSelectorCollapsedState = useAppState("gameHelper", "genSelectorCollapsed");
  const [genSelectorCollapsed, setGenSelectorCollapsed] = genSelectorCollapsedState

  const selectedTitleRef = useRef(selectedTitle);
  selectedTitleRef.current = selectedTitle;
  useEffect(() => {
    if (selectedTitleRef.current>=0) {
      setGenSelectorCollapsed(true);
    }
    return () => {
      if (selectedTitleRef.current>=0) {
        setGenSelectorCollapsed(true);
      }
    };
  }, []);

  return (
    <>
      <CollapseCard className={"no-filter"} category={genSelectorCollapsed ? "primary" : undefined} headline={<>
        <h3> Spiel Auswahl </h3>
        {genSelectorCollapsed &&
          <Icon width="100" height="100" icon={"mdi:arrow-left-bold"} className={"jump-animation"}/>}
      </>} collapseState={genSelectorCollapsedState}>
        <div className={"container-col"}>
          <TagsContainer className={"with-border"}>
            {generations.map((generation, index) => {
              const generationKey = generationKeys[index];
              if (String(generationKey) === "0") return;
              const isSelected = selectedGen[generationKey];
              return <Tag category={isSelected ? "primary" : "tertiary"} notRemovable key={generationKey + index}
                          state={shadowUseAppState({
                            state: isSelected,
                            // setState: () => {
                            //   const newSelection = setSmallerKeys({}, generationKey, !isSelected)
                            //   setSelectedGen(newSelection);
                            // }
                          })}>{generation.title}</Tag>

            })}
          </TagsContainer>
          <div className={"container-row gen-row"}>
            {!genSelectorCollapsed && titles.map((title, index) => {
              const generationKey = title?.generation;
              const isSelected = selectedTitle === index;

              return <Card
                className={`no-filter card-gen ${title.special || title.remake ? "sparkle-card" : ""} ${isSelected ? "gen-selected" : ""}`}
                style={{background: title.color}}
                key={title + "-" + index}
                onClick={() => {
                  const newSelection = setSmallerKeys({}, generationKey, !isSelected)
                  setSelectedGen(newSelection);
                  setSelectedTitle(index);
                }}
                // headline={<h3><span>{title.title} - Gen {title?.generation}</span></h3>}>
                headline={<h3><span>{title.title}</span></h3>}>
                <div className={"container-col card-gen-poke-col"}>
                  {pokedex[title.pokemonId] ?
                    <PokeBubble pokeEntry={pokedex[title.pokemonId]} index={index} animation noTitle
                                config={{currentGen: generationKey}}
                                animationMultiplier={0.1}/> :
                    <PokeBubble pokeEntry={pokedex["0000"]} index={index} animation noTitle
                                config={{currentGen: generationKey}}
                                animationMultiplier={0.1}/>}
                </div>
              </Card>
            })}
          </div>
        </div>
      </CollapseCard>
    </>
  )
}

export default GenSelector;
