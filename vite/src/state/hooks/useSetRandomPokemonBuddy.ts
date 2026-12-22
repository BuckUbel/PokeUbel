import {useCallback} from "react";
import {getRandomInt} from "@/util/math.ts";
import {GENERATIONS, TITLES} from "@/data/Pokedata.ts";
import {useAppState} from "@/state/useAppState.ts";

export function useSetRandomPokemonBuddy(){
  const [titleId] = useAppState("gameHelper", "selectedTitle");
  const title = TITLES[titleId];
  const [, setPokemonBuddy] = useAppState("settings", "pokemonBuddy");

  return useCallback((count: number = 0) => {
    let timeout = 0;
    let step = Math.min(500, Math.max(50, 2000 / Math.max(1, count)));
    const shrink = step / Math.max(1, count);
    const timeouts = [] as NodeJS.Timeout[];
    for (let i = 0; i < count; i++) {
      timeouts.push(setTimeout(() => {
        setPokemonBuddy(null);
        setPokemonBuddy((getRandomInt(1, GENERATIONS[title?.generation??10].endDex) + "").padStart(4, '0'));
      }, timeout));
      timeout += step;
      step = Math.max(40, step - shrink);
    }
    return()=>{
      timeouts.forEach((timeout)=>{
        clearTimeout(timeout);
      })
    }
  }, [setPokemonBuddy, titleId]);

}
