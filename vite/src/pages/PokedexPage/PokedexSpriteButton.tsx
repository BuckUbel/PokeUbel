import {getPokeImgSrc} from "@/helper/getPokeImgSrc.ts";
import {Pokemon} from "@/data/Pokemon.ts";

interface PokedexSpriteButtonContentProps {
  pokemon: Pokemon;
}

function PokedexSpriteButtonContent(props: PokedexSpriteButtonContentProps) {
  const {pokemon} = props;

  return (<>
      <span>
        <img
          className={"sprite"}
          src={getPokeImgSrc(pokemon.sprite)}
        />
      </span>
      {pokemon.nameDE}
    </>
  )
}

export default PokedexSpriteButtonContent
