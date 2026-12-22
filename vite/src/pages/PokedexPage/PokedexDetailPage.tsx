import "@/pages/PokedexPage/pokemon.scss"
import {useNavigate, useParams} from "react-router";
import {shadowUseAppState, useAppState} from "@/state/useAppState.ts";
import {GENERATIONS, Terrains, TitlesArray, TypesEN} from "@/data/Pokedata.ts";
import {capitalize, getPostScore, getPrevScore} from "@/util/string.ts";
import React, {useEffect, useState} from "react";
import Card from "@/elements/Card/Card.tsx";
import CollapseCard from "@/elements/Card/CollapseCard.tsx";
import PokeBubble from "@/components/application/PokeBubble.tsx";
import {ROUTES} from "@/components/Router/Routes.ts";
import {getPokeImgSrc} from "@/helper/getPokeImgSrc.ts";
import {PokemonAttackCard} from "@/pages/PokedexPage/PokemonAttackCard.tsx";
import {PokemonEvoCard} from "@/pages/PokedexPage/PokemonEvoCard.tsx";
import PokedexSpriteButtonContent from "@/pages/PokedexPage/PokedexSpriteButton.tsx";
import {searchPokeString} from "@/helper/searchPokeString.ts";
import TextField from "@/elements/Input/TextField.tsx";
import {Icon} from "@iconify/react";
import {Pokemon} from "@/data/Pokemon.ts";
import TagsContainer from "@/elements/Tag/TagsContainer.tsx";
import ColorTag from "@/elements/Tag/ColorTag.tsx";
import {getColorByType} from "@/pages/PokedexPage/getPokeBubbleData.ts";
import {getRandomInt} from "@/util/math.ts";

function getRegionName(nationalId: string) {
  let region = getPostScore(nationalId);

  if (region === "mega") return "aber die Mega-Form"

  if (region.includes("alola")) region = "alola";
  if (region.includes("galar")) region = "galar";
  if (region.includes("hisui")) region = "hisui";
  if (region.includes("paldea")) region = "paldea";
  if (region.includes("dawn")) region = "Ultra-Dimension";
  if (region.includes("dusk")) region = "Ultra-Dimension";
  if (region.includes("ultra")) region = "Ultra-Dimension";

  return `aus der ${capitalize(region)}-Region!`;
}

function PokedexDetailPage() {
  const navigate = useNavigate()
  const {id} = useParams();
  const [, setCurrentViewedPokemon] = useAppState("pokedex", "currentViewedPokemon");
  const [showFilteredPokemonOnTitle] = useAppState("settings", "showFilteredPokemonOnTitle");

  const [pokedex] = useAppState("pokedex", "pokedex");
  const [namedex] = useAppState("pokedex", "namedex");

  const [selectedTitleIndex] = useAppState("gameHelper", "selectedTitle");
  const detailImagesCollapsed = useAppState("gameHelper", "detailImagesCollapsed");
  const detailFormCollapsed = useAppState("gameHelper", "detailFormCollapsed");
  const selectedTitle = TitlesArray[selectedTitleIndex]?.title ?? "";

  useEffect(() => {
    if (id !== undefined && !!pokedex[id]) setCurrentViewedPokemon(id);
  }, [id]);

  const searchState = useState("");
  const [searchString] = searchState;

  useEffect(() => {
    const trimmedSearch = searchString.trim();
    if (!!trimmedSearch && trimmedSearch.length > 1) {

      const names = Object.keys(namedex);

      let resultNames = names.filter((key) => searchPokeString(namedex[key], trimmedSearch));

      let nextRoute = "";
      if (resultNames.length === 1) nextRoute = ROUTES.POKEDEX_DETAIL.replace(":id", namedex[resultNames[0]]?.nationalId);
      if (resultNames.length > 1) nextRoute = ROUTES.GAMEHELPER_SEARCH + "?pokemon=" + trimmedSearch;
      if (nextRoute) navigate(nextRoute);
    }
  }, [searchString]);

  if (id === undefined || !pokedex[id]) return null;
  const idNumber = Number(getPrevScore(id));
  const pokemon = pokedex[id];
  const sprites: string[] = [];
  const spriteKeys: string[] = [];
  const spriteCategories = Object.keys(pokedex[id].sprites);
  Object.values(pokedex[id].sprites).map((a, catIndex) => {
    return {k: Object.keys(a), v: Object.values(a), catIndex}
  }).forEach(arr => {
    const {k, v, catIndex} = arr
    v.forEach((sprite, i) => {
      if (sprite) {
        sprites.push(sprite as string);
        spriteKeys.push(spriteCategories[catIndex] + ": " + k[i]);
      }
    })
  })

  const formArray = Object.values(pokemon?.forms ?? {})
  const noForms = formArray.length === 0;
  const extraRegional = pokemon.nationalId.includes("-");
  const region = extraRegional ? getRegionName(pokemon.nationalId) : GENERATIONS[pokemon.generation].area;

  const prevPokemon: Pokemon | undefined = pokedex[(idNumber - 1).toString().padStart(4, '0')];
  let nextPokemon: Pokemon | undefined = pokedex[(idNumber + 1).toString().padStart(4, '0')];
  if (idNumber + 1 > GENERATIONS[pokemon.generation].endDex) nextPokemon = pokedex["0001"];

  return (
    <>
      <Card className={"breadcrumbs poke-detail-search"}>
        <div className={"container-row container-row-mini"}>
          {prevPokemon && <button
            className={"breadcrumbs-button"}
            onClick={() => navigate(ROUTES.POKEDEX_DETAIL.replace(":id", prevPokemon.nationalId))}>
            <PokedexSpriteButtonContent pokemon={prevPokemon}/> ←
          </button>}

          <TextField state={searchState}
                     label={"Schnellsuche..."}
                     labelAsPlaceholder
                     info={searchString ?
                       <Icon icon={"ant-design:close-outlined"} width="30" height="30" color={"red"}/> : undefined}/>

          {nextPokemon && <button
            className={"breadcrumbs-secondary-button"}
            onClick={() => navigate(ROUTES.POKEDEX_DETAIL.replace(":id", nextPokemon.nationalId))}>
            <PokedexSpriteButtonContent pokemon={nextPokemon}/> ←
          </button>}
        </div>
      </Card>
      <Card
        className={"pokemon-info-card"}
        style={{flex: "0 0 auto", minWidth: "300px", background: pokemon.color[0]}}
        headline={<h3>
          #{pokemon.originalId ?? pokemon.nationalId} - {pokemon.nameDE}
        </h3>}
      >
        <TagsContainer>
          {pokemon.types.map((type, index) =>
            <ColorTag key={type + index} filled color={getColorByType(type)}>{TypesEN[type]}</ColorTag>
          )}
        </TagsContainer>
        <div className={"container-col card-content"}>
          <p>Stammend aus der {pokemon.generation}. Generation, {region}</p>
          <p>Lebt {Terrains[pokemon.habitat]}!</p>
          <p><i>EN</i> {capitalize(pokemon.name)}</p>
          {/*// TODO fill whole card with the colors of types*/}
        </div>
        <img className={"pokemon-background"} src={getPokeImgSrc(sprites[getRandomInt(0, sprites.length - 1)] ?? "")}/>
      </Card>
      <div className={"container-col"}>
        <div className={"container-row container-row-maxi"} style={{flexWrap: "nowrap"}}>
          <PokemonAttackCard id={id} selectedTitleIndex={selectedTitleIndex}/>
          <div className={"container-col pokemon-evo-col"}>
            <PokemonEvoCard id={id} selectedTitleIndex={selectedTitleIndex}/>
            <CollapseCard
              style={{minHeight: noForms ? "60px" : "initial"}}
              className={"no-filter"}
              collapseState={shadowUseAppState({
                state: noForms || detailFormCollapsed[0],
                setState: detailFormCollapsed[1]
              })}
              headline={<h3>Formen in {selectedTitle}{noForms ? " (Nicht verfübar)" : ""}</h3>}>
              <div className={"container-row"}>
                {!noForms && Object.values(pokemon?.forms).map((form) => {

                  return <div className={"container-row"} key={form}>
                    <PokeBubble pokeEntry={pokedex[form]}
                                onClick={() => navigate(ROUTES.POKEDEX_DETAIL.replace(":id", form))}/>
                  </div>
                })}
              </div>
            </CollapseCard>
          </div>
        </div>
        <div className={"container-row container-row-maxi"} style={{flexWrap: "nowrap"}}>


          <CollapseCard
            style={{flex: "1 1 auto", minWidth: "0"}}
            className={"no-filter"}
            headline={<h3>Sprite & Artworks ({sprites.length})</h3>}
            collapseState={detailImagesCollapsed}>
            <div className={"container-row container-row-mini"}>
              {/* TODO Lightbox Galerie*/}
              {!detailImagesCollapsed[0] && sprites.map((sprite, index) => {
                return <div key={sprite + index} className={"container-col"}>
                  <img src={getPokeImgSrc(sprite ?? "")} width={"150px"}/>
                  <label>{spriteKeys[index]}</label>
                </div>
              })}
            </div>
          </CollapseCard>
        </div>

        {/*{keys.map((key) => {*/}
        {/*  if (key === "nationalId") return null;*/}
        {/*  if (key === "name") return null;*/}
        {/*  if (key === "nameDE") return null;*/}
        {/*  if (key === "generation") return null;*/}
        {/*  if (key === "habitat") return null;*/}
        {/*  if (key === "pokedexEntries") return null;*/}
        {/*  if (key === "games") return null;*/}
        {/*  if (key === "sprite") return null;*/}
        {/*  if (key === "artwork") return null;*/}
        {/*  if (key === "evolutions") return null;*/}
        {/*  if (key === "sprites") return null;*/}
        {/*  return <div className={"container-row"} key={key}>*/}
        {/*    <div className={"container-col"}>{key}</div>*/}
        {/*    <div className={"container-col"}>{pokemon[key] ? JSON.stringify(pokemon[key]) : null}</div>*/}
        {/*  </div>*/}
        {/*})}*/}
      </div>
    </>
  )
}

export default PokedexDetailPage;
