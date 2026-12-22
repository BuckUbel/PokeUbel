import {Outlet, useNavigate, useParams} from "react-router";
import Breadcrumbs from "@/elements/Breadcrumbs.tsx";
import {ROUTES} from "@/components/Router/Routes.ts";
import {useAppState} from "@/state/useAppState.ts";
import {useEffect} from "react";
import PokedexSpriteButtonContent from "@/pages/PokedexPage/PokedexSpriteButton.tsx";

function PokedexPage() {
  const navigate = useNavigate()
  const {id} = useParams();

  const [lastViewedPokemon, setLastViewedPokemon] = useAppState("pokedex", "lastViewedPokemon");
  const [currentViewedPokemon] = useAppState("pokedex", "currentViewedPokemon");

  useEffect(() => {
    if (currentViewedPokemon !== id) {
      setLastViewedPokemon(currentViewedPokemon);
    }
  }, [currentViewedPokemon, id]);

  const [pokedex] = useAppState("pokedex", "pokedex");
  const pokeEntry = pokedex[lastViewedPokemon ?? "0000"];
  const hasLastEntry = !!lastViewedPokemon && lastViewedPokemon !== id && pokedex[lastViewedPokemon].nameDE;

  return (
    <>
      <h2>Pokédex</h2>
      <div className={"container-col"}>
        <Breadcrumbs basePath={ROUTES.POKEDEX}
                     secondaryButtonText={hasLastEntry ?
                       <PokedexSpriteButtonContent pokemon={pokedex[lastViewedPokemon]}/> : ""}
                     secondaryButtonOnClick={hasLastEntry ? () => navigate(ROUTES.POKEDEX_DETAIL.replace(":id", pokeEntry.nationalId)) : undefined}
        />
        <Outlet/>
      </div>
    </>
  )
}

export default PokedexPage
