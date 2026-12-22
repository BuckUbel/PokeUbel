import {Pokemon} from "@/data/Pokemon.ts";
import {BubbleConfig, defaultBubbleConfig, getPokeBubbleData} from "@/pages/PokedexPage/getPokeBubbleData.ts";
import {CSSProperties} from "react";
import {useAppState} from "@/state/useAppState.ts";
import {getPrevScore} from "@/util/string.ts";
import {getPokeImgSrc} from "@/helper/getPokeImgSrc.ts";

interface PokeBubbleProps {
  pokeEntry: Pokemon;
  index?: number;
  config?: Partial<BubbleConfig>;
  animation?: boolean;
  animationMultiplier?: number;
  noTitle?: boolean;
  onClick?: () => void;
}

function PokeBubble(props: PokeBubbleProps) {
  const {pokeEntry, index = 0, config, animation, animationMultiplier = 0.3, noTitle = false, onClick} = props;
  const [reducedMotion] = useAppState("design", "reducedMotion");

  // if (!pokeEntry) return;

  const bubbleConfig = {...defaultBubbleConfig, ...config};

  const {
    glowColor,
    bgColor1,
    bgColor2,
    shadowThickness,
    imgClassName,
    artwork
  } = getPokeBubbleData(pokeEntry, bubbleConfig);

  let currentSrc = getPokeImgSrc(artwork);

  return <div className={"container-row poke-bubble"} style={{justifyContent: "center", alignItems: "center"}}
              onClick={onClick}>
    <div
      className={`container-col pokemon-col pokemon-col-style-${reducedMotion ? "2" : "1"}${animation ? " pokemon-enter-animation" : ""}`}
      style={{
        '--glow-color': glowColor,
        '--bg-color-1': bgColor1,
        '--bg-color-2': bgColor2,
        '--shadow-thickness': shadowThickness,
        '--animation-delay': (index * animationMultiplier) + 's'
      } as CSSProperties}>
      <img className={imgClassName} src={currentSrc} onError={(event) => {
        // event.currentTarget.onerror=null;
        // event.currentTarget.src="pokedata/sprites/0000/default-front.png";
      }}/>
    </div>
    {!noTitle && <p style={{textAlign: "center", fontWeight: "bold", width: "100%"}}>
      #{getPrevScore(pokeEntry?.nationalId ?? "") ?? "#0000"} {pokeEntry?.nameDE ?? "MissingNo."}
    </p>}
  </div>
}

export default PokeBubble;
