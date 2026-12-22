import CollapseCard from "@/elements/Card/CollapseCard.tsx";
import {shadowUseAppState, useAppState} from "@/state/useAppState.ts";
import {ROUTES} from "@/components/Router/Routes.ts";
import React, {PropsWithChildren, useEffect, useState} from "react";
import {getPrevScore} from "@/util/string.ts";
import {useNavigate} from "react-router";
import {GENERATIONS, TITLE_HASHMAP, TitlesArray, Types} from "@/data/Pokedata.ts";
import {conversionNumberSort} from "@/util/sort.ts";
import {GameTagsContainer} from "@/pages/PokedexPage/GameTagsContainer.tsx";
import {UseState} from "@/types/default.ts";
import TagsContainer from "@/elements/Tag/TagsContainer.tsx";
import ColorTag from "@/elements/Tag/ColorTag.tsx";
import {getColorByCategory, getColorByType} from "@/pages/PokedexPage/getPokeBubbleData.ts";

export interface PokemonAttackCardProps {
  id: string;
  selectedTitleIndex: number;
}

// TODO: Ninjask Attacksets
// TODO: PLA Attacksets (Chelterrar)

export function PokemonAttackCard(props: PokemonAttackCardProps) {
  const navigate = useNavigate()

  const {id, selectedTitleIndex} = props;
  const selectedTitleObj = TitlesArray[selectedTitleIndex ?? TitlesArray.length - 3];
  const selectedTitle = selectedTitleObj?.title ?? "";

  const [pokedex] = useAppState("pokedex", "pokedex");
  const [attackdex] = useAppState("pokedex", "attackdex");
  const attacks = attackdex[id] ?? attackdex[getPrevScore(id)] ?? {gameHashes: {}};

  const attackSetHash = attacks?.games?.[selectedTitle]?.levelHash ?? "";
  // console.log(JSON.stringify(Object.values(attackdex)))
  const attackDexKeys = Object.keys(attacks.gameHashes)
  const attackDexValues = Object.values(attacks.gameHashes)

  const currentKeyState = useState("");
  const [currentAttackKey, setCurrentAttackKey] = currentKeyState;
  const [prevAttackKey, setPrevattackkey] = useState("");
  const [nextAttackKey, setNextAttackKey] = useState("");

  const prevAttackGames = attacks.gameHashes[prevAttackKey];
  const currentAttackGames = attacks.gameHashes[currentAttackKey];
  const nextAttackGames = attacks.gameHashes[nextAttackKey];

  const prevGames = prevAttackGames?.games ?? [];
  const currentGames = currentAttackGames?.games ?? [];
  const nextGames = nextAttackGames?.games ?? [];

  const attackValues = Object.values(attacks.gameHashes[currentAttackKey]?.level ?? {});
  const sortedAttacks = conversionNumberSort(attackValues, "lv");
  const noAttacksAvailable = currentAttackKey === "";
  const detailAttackCollapsed = useAppState("gameHelper", "detailAttackCollapsed");
  const pokemon = pokedex[id];

  const lastCurrentGameTitle = currentGames[currentGames.length - 1];
  const lastCurrentGame = TITLE_HASHMAP[lastCurrentGameTitle];
  const titleGenNumber = lastCurrentGame?.generation ?? 0
  const titleGenObj = GENERATIONS[titleGenNumber];
  const pokeIdNumber = Number(getPrevScore(id));

  let headline = "Attacken";
  if (noAttacksAvailable) headline = "Nicht verfügbar";
  if (titleGenObj?.endDex < pokeIdNumber) headline = `Pokedex von ${selectedTitle} geht nur bis ${titleGenObj?.endDex}`
  if (titleGenNumber < pokemon?.generation) {
    headline = `Kommt nicht in ${selectedTitle} vor`
    if (!selectedTitle) headline = `Wähle ein Spiel aus um Attacken hier zu sehen!`
  }

  useEffect(() => {
    // onChange outer Values like data loaded dex entry or the selected game
    let selectedAttackDexIndex = -1;
    attackDexValues.forEach((hashObj, index) => {
      if (hashObj.games.includes(selectedTitle)) selectedAttackDexIndex = index;
      return hashObj.games;
    })
    setCurrentAttackKey(attackDexKeys[selectedAttackDexIndex]);
  }, [attacks, selectedTitle, id]);

  useEffect(() => {
    // onChange inner values like the showing attack set
    let selectedAttackDexIndex = -1;
    let searchTitle = selectedTitle;
    const notSelectedTitleAnymore = currentAttackKey !== attackSetHash
    if (notSelectedTitleAnymore) {
      searchTitle = lastCurrentGameTitle
    }

    attackDexValues.forEach((hashObj, index) => {
      if (hashObj.games.includes(searchTitle)) selectedAttackDexIndex = index;
      return hashObj.games;
    })

    const prevAttackIndex = Math.max(0, selectedAttackDexIndex - 1);
    setPrevattackkey(prevAttackIndex >= 0 ? attackDexKeys[prevAttackIndex] : "");
    const nextAttackIndex = Math.min(attackDexKeys.length - 1, selectedAttackDexIndex + 1);
    setNextAttackKey(nextAttackIndex <= attackDexKeys.length - 1 ? attackDexKeys[nextAttackIndex] : "");
  }, [currentAttackKey, id]);


  return <CollapseCard
    className={"pokemon-attack-card"}
    style={{minHeight: noAttacksAvailable ? "90px" : "initial"}}
    collapseState={shadowUseAppState({
      state: noAttacksAvailable || detailAttackCollapsed[0],
      setState: detailAttackCollapsed[1]
    })}
    onClick={noAttacksAvailable ? () => navigate(ROUTES.GAMEHELPER_GAMES) : undefined}
    headline={<div className={"container-row container-row-mini headline-navigator"} style={{flexWrap: "nowrap"}}>
      <HeadlineButton currentKeyState={currentKeyState} newKey={prevAttackKey}>
        ← <GameTagsContainer games={prevGames} selectedTitle={selectedTitle}/>
      </HeadlineButton>
      <h3>{headline}</h3>
      <HeadlineButton currentKeyState={currentKeyState} newKey={nextAttackKey}>
        <GameTagsContainer games={nextGames} selectedTitle={selectedTitle}/> →
      </HeadlineButton>
    </div>
    }>

    <div className={"container-col"}>
      <GameTagsContainer games={currentGames} selectedTitle={selectedTitle}/>
      <ul>
        {sortedAttacks.map((attack, index) => {
          return <li key={attack.title + attack.lv + index}>

            <span className={"attack-type"}>
              <TagsContainer>
                <ColorTag color={getColorByType(Types[attack.type])}>{attack.type}</ColorTag>
              </TagsContainer>
            </span>
            <span className={"attack-level"}>{attack.lv}</span>
            <span className={"attack-name"}>{attack.title}</span>
            <span className="attack-accuracy">{attack.accuracy.slice(0, 4)}</span>
            <span className="attack-power">{attack.power.slice(0, 4)}</span>
            <span className={"attack-ap"}>{attack.ap} AP</span>
            {!!attack.category && <span className={"attack-category"}>
               <TagsContainer>
                <ColorTag className={"attack-category-tag-short"} filled
                          color={getColorByCategory(attack.category)}>{attack.category.slice(0, 1)}</ColorTag>
                <ColorTag className={"attack-category-tag-long"} filled
                          color={getColorByCategory(attack.category)}>{attack.category}</ColorTag>
              </TagsContainer>
          </span>}
          </li>
        })}
      </ul>
    </div>
  </CollapseCard>;
}


interface HeadlineButtonProps extends PropsWithChildren {
  newKey: string;
  currentKeyState: UseState<string>;
}

function HeadlineButton(props: HeadlineButtonProps) {
  const [currentKey, setCurrentKey] = props.currentKeyState;
  const isVisible = currentKey !== props.newKey;
  return <button
    className={"headline-button"}
    style={{visibility: isVisible ? "visible" : "hidden"}}
    onClick={() => props.newKey !== "" ? setCurrentKey(props.newKey) : undefined}>
    {currentKey !== props.newKey && <div className={"container-row container-row-mini"}>
      {props.children}
    </div>}
  </button>
}
