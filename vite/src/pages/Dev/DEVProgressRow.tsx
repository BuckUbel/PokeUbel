import {useAppState} from "@/state/useAppState.ts";
import CollapseCard from "@/elements/Card/CollapseCard.tsx";
import ProgressRow from "@/elements/ProgressRow/ProgressRow.tsx";
import ProgressRowItem from "@/elements/ProgressRow/ProgressRowItem.tsx";
import PokeBubble from "@/components/application/PokeBubble.tsx";
import {useState} from "react";

function DEVProgressRow() {

  const [pokedex] = useAppState("pokedex", "pokedex");
  const collapseState1 = useState(true)
  const [levelState, setLevelState] = useAppState("dev", "levelState");

  return (
    <>
      <div className={"container-col"}>
        <CollapseCard className={"no-filter"} headline={<h3>ProgressRow</h3>} collapseState={collapseState1}>
          <div className={"container-col with-border"}>
            <ProgressRow levelState={levelState}>
              <ProgressRowItem levelState={levelState} levelIndex={1} levelName={"A"}/>
              <ProgressRowItem levelState={levelState} levelIndex={2} levelName={"B"}/>
              <ProgressRowItem levelState={levelState} levelIndex={3} levelName={"C"}/>
            </ProgressRow>
          </div>
          <br/>
          <div className={"container-col with-border"}>
            <ProgressRow levelState={levelState}>
              {[pokedex["0123"], pokedex["0234"], pokedex["0345"]].map((pokeEntry, index) => {
                if (!pokeEntry) return null;
                return <ProgressRowItem key={pokeEntry.nationalId + index} levelState={levelState} levelIndex={index}>
                  <PokeBubble pokeEntry={pokeEntry}/>
                </ProgressRowItem>
              })}
            </ProgressRow>
          </div>
          <br/>
          <div className={"container-row with-border button-list button-list-full-width"}>
            <button onClick={()=>setLevelState(Math.max(0,levelState-1))}>←</button>
            <button onClick={()=>setLevelState(Math.min(3,levelState+1))}>→</button>
          </div>
        </CollapseCard>
      </div>
    </>
  )
}

export default DEVProgressRow
