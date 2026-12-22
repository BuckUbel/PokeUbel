import {ROUTES} from "../Router/Routes.ts";
import {NavLinkListItem} from "./NavLinkListItem.tsx";
import {useAppState} from "@/state/useAppState.ts";

function NavigationList() {
  const [devMode] = useAppState("settings", "devMode");
  return (
    <ul id={"navigation-list"}>
      <NavLinkListItem to={ROUTES.INDEX} icon={"material-symbols:family-home-rounded"}>
        PokéUbel
      </NavLinkListItem>

      <NavLinkListItem to={ROUTES.POKEDEX} icon={"ic:baseline-catching-pokemon"}>
        Pokédex
      </NavLinkListItem>
      <NavLinkListItem to={ROUTES.GAMEHELPER} icon={"streamline-freehand:video-game-nintendo"}>
        Game Helper
      </NavLinkListItem>
      <NavLinkListItem to={ROUTES.TYPES} icon={"andrsrxn:chart-heatmap"}>
        Typen
      </NavLinkListItem>
      <div className={"spacer without-border"}/>
      <div className={"spacer only-l"}/>
      {devMode && <NavLinkListItem to={ROUTES.DEV} icon={"material-symbols:deployed-code-alert"}/>}
      <NavLinkListItem
        to={ROUTES.DESIGN}
        icon={"material-symbols:styler-outline"}>
        Designs
      </NavLinkListItem>
      <NavLinkListItem to={ROUTES.SETTINGS} icon={"material-symbols:settings-outline-rounded"}>
        Settings
      </NavLinkListItem>
      <li id={"navigation-overlay-end-box"}/>
    </ul>
  )
}

export default NavigationList
