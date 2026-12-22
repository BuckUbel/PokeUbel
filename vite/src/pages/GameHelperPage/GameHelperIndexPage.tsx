import {Outlet} from "react-router";
import PokemonSelector from "@/components/application/PokemonSelector.tsx";
import {ROUTES} from "@/components/Router/Routes.ts";
import Breadcrumbs from "@/elements/Breadcrumbs.tsx";
import GenSelector from "@/components/application/GenSelector.tsx";
import TeamViewer from "@/components/application/TeamViewer.tsx";

function GameHelperIndexPage() {
  return (
    <>
      <TeamViewer/>
      <GenSelector/>
      <PokemonSelector/>
    </>
  )
}

export default GameHelperIndexPage
