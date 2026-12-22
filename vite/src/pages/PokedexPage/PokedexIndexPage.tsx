import {useNavigate} from "react-router";
import {shadowUseAppState, useAppState} from "@/state/useAppState.ts";
import CollapseCard from "@/elements/Card/CollapseCard.tsx";
import "@/pages/PokedexPage/pokemon.scss"
import {useEffect, useMemo} from "react";
import {GENERATIONS} from "@/data/Pokedata.ts";
import PokeBubble from "@/components/application/PokeBubble.tsx";
import {ROUTES} from "@/components/Router/Routes.ts";
import PokemonSelector from "@/components/application/PokemonSelector.tsx";
import {Gendex} from "@/data/Pokedex.ts";
import {searchPokeString} from "@/helper/searchPokeString.ts";
import {Pokemon} from "@/data/Pokemon.ts";


function PokedexIndexPage() {
  const navigate = useNavigate()

  const [reducedMotion] = useAppState("design", "reducedMotion");
  const [coloredPokedex] = useAppState("design", "coloredPokedex");

  const [openGen, setOpenGen] = useAppState("pokedex", "openGen");
  const generationKeys = Object.keys(GENERATIONS).map(k => Number(k))
  const generationData = Object.values(GENERATIONS)
  const [pokedex] = useAppState("pokedex", "pokedex");
  const [genDex] = useAppState("pokedex", "gendex");
  const [lastViewedPokemon] = useAppState("pokedex", "lastViewedPokemon");

  const lastPokeEntry = pokedex[lastViewedPokemon ?? "0000"];
  useEffect(() => {
    if (!!lastPokeEntry?.generation) {
      setOpenGen(Object.assign({}, {[lastPokeEntry.generation]: true}))
    }
  }, [lastPokeEntry?.generation]);


  const [selectedFilterType] = useAppState("gameHelper", "selectedFilterType");
  const [selectedFilterText] = useAppState("gameHelper", "selectedFilterText");
  const filteredGenDex = useMemo(() => {
    if (selectedFilterType === "" && selectedFilterText === "") return genDex;
    const newGenDex: Gendex = {};
    const genKeys = Object.keys(genDex);
    const genPokemon = Object.values(genDex);
    genPokemon.forEach((pokes: Pokemon[], index) => {
      const genKey = Number(genKeys[index]);
      newGenDex[genKey]= pokes.filter((poke) => searchPokeString(poke, selectedFilterText) && (!selectedFilterType || poke.types.includes(selectedFilterType)));
    })
    return newGenDex;
  }, [genDex, selectedFilterType, selectedFilterText]);

  return (
    <>
      <div className={"container-row"} style={{alignItems: "flex-start"}}>
        <div className={"container-col"}>
          <PokemonSelector/>
        </div>
        <div className={"container-col"}>
          {generationData.map((gen, index) => {
            const generationKey = generationKeys[index];
            if (generationKey === 0) return;
            return <CollapseCard
              key={gen.title + generationKey + index}
              headline={<div className={"container-row"}>
                <h3 style={{flex: "1"}}>
                  <span className={"main-headline"}>{gen.title} - {gen.area}</span>
                  <span className={"annex"}>({(filteredGenDex[generationKey] ?? []).length})</span>
                </h3>
              </div>}
              className={`no-filter card-pokemon ${!openGen[generationKey] || coloredPokedex ? `card-gen${generationKey}` : ""}`}
              // className={`no-filter card-pokemon card-gen${generationKey} `}
              collapseState={shadowUseAppState({
                state: !openGen[generationKey], setState: () => {
                  // only open one card if there is reduced motion
                  if (reducedMotion) setOpenGen(Object.assign({}, openGen, {[generationKey]: !openGen[generationKey]}))
                  if (!reducedMotion) {
                    setOpenGen(Object.assign({}, {[generationKey]: !openGen[generationKey]}))
                    window.scrollTo(0, 0);
                  }
                }
              })}
            >
              <div className={`container-row pokemon-group-row ${coloredPokedex ? "with-background" : ""}`}>
                {openGen[generationKey] && <>
                  {(filteredGenDex[generationKey] ?? []).map((pokeEntry, index) => {
                    if (pokeEntry.nationalId === "0000") return null;
                    return <PokeBubble pokeEntry={pokeEntry}
                                       key={pokeEntry.nationalId + index}
                                       index={index}
                                       config={{
                                         bWAnimations: true,
                                         crystalAnimations: false,
                                         allStatic: false,
                                         oldArtworks: true
                                       }}
                                       onClick={() => navigate(ROUTES.POKEDEX_DETAIL.replace(":id", pokeEntry.nationalId))}
                    />
                  })
                  }
                </>}
              </div>

            </CollapseCard>;
          })}

        </div>
      </div>
    </>
  )
}

export default PokedexIndexPage;
