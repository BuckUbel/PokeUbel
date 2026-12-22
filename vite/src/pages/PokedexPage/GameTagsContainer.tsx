import TagsContainer from "@/elements/Tag/TagsContainer.tsx";
import Tag from "@/elements/Tag/Tag.tsx";
import {shadowUseAppState} from "@/state/useAppState.ts";
import {TITLE_HASHMAP} from "@/data/Pokedata.ts";
import React from "react";

export interface GameTagsContainerProps {
  games: string[]
  selectedTitle?: string
}

export function GameTagsContainer(props: GameTagsContainerProps) {
  return <TagsContainer style={{justifyContent: "center"}}>
    {props.games.map((gameTitle, index) => <Tag
      state={shadowUseAppState({state: props.selectedTitle === gameTitle})}
      notRemovable
      key={gameTitle + index}
      style={{
        ["--tag-color" as any]: TITLE_HASHMAP[gameTitle]?.color,
        ["--tag-font-color" as any]: "black",
      }}
    >
      {/*{gameTitle}*/}
      {TITLE_HASHMAP[gameTitle]?.abbreviation ?? gameTitle?.split(" ").map(a => a.slice(0, 2)).join("").toUpperCase() ?? gameTitle}
    </Tag>)}
  </TagsContainer>
}
