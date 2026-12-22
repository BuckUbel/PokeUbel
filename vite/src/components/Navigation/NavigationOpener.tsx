import PokeBubble from "@/components/application/PokeBubble.tsx";
import {useSelectedPokemon} from "@/state/hooks/useSelectedPokemon.ts";
import {Icon} from "@iconify/react";
import React from "react";
import {useAppState} from "@/state/useAppState.ts";

interface NavigationOpenerProps {
  className?: string;
  onClick?: () => void;
}

export function NavigationOpener(props: NavigationOpenerProps) {
  const [selectedPokemon, title] = useSelectedPokemon();
  const [openVerticalNav] = useAppState("app", "openVerticalNav");

  if (!title && !selectedPokemon) return <Icon id={"navigation-opener-icon"} icon={"duo-icons:menu"} style={openVerticalNav?{color:"var(--color-primary)"}:undefined}/>;

  return <div
    className={`navigation-opener container-col card-gen-poke-col ${props.className ?? ""}${!!props.onClick ? " clickable" : ""}`}
    onClick={props.onClick}>
    <PokeBubble pokeEntry={selectedPokemon} index={1} animation noTitle
                config={{currentGen: title?.generation?? selectedPokemon?.generation}}
                animationMultiplier={0.1}
                onClick={props.onClick}
    />
    {/*: <p>Not Found: {title.pokemonId}</p>}*/}
  </div>;
}
