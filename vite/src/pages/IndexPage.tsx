import Card from "../elements/Card/Card.tsx";
import {ROUTES} from "../components/Router/Routes.ts";
import {Icon} from "@iconify/react";
import {NavLinkItem} from "../elements/NavLinkItem.tsx";
import GenSelector from "@/components/application/GenSelector.tsx";
import TeamViewer from "@/components/application/TeamViewer.tsx";

function IndexPage() {

  return (
    <>
      <div className={"container-row"}>
        <Card headline={<div className={"container-row"}>
          <h2 style={{flex: "1"}}>
            Willkommen zu PokéUbel!
          </h2>
          <Icon icon={"healthicons:question-mark-outline"} width="50" height="50"/>
        </div>
        }>
        </Card>
      </div>
      <div className={"container-row"}>
        <Card style={{flex:"1 1 400px"}}>
          <p>Möchtest du Informationen zu deinem aktuellen Pokemon-Abenteuer?</p>
          <p>Wähle unter <b className={"highlighted"}>Game-Helper</b> dein aktuelles Spiel aus und die Webseite zeigt dir nur noch für dich aktuell
            passende Informationen an!</p>
          <p>Vielleicht willst du auch dein konkretes Team abspeichern, dann versuchen wir dir alles anzuzeigen was bald
            für dich in Frage kommt, ob neue Attacken oder sogar eine Entwicklung!</p>
          <br/>
          <p>This site is on a alpha state. Some functionality is not already available!</p>
        </Card>
        <div className={"container-col"} style={{flex:"1 1 800px"}}>
          <TeamViewer/>
          <GenSelector/>
        </div>

        <div className={"button-list main-button-list"}>
          <Card buttonCard>
            <div className={"container-col"}>
              <NavLinkItem to={ROUTES.DESIGN} className={"button colorful3"}>Konfiguriere dein Design!</NavLinkItem>
              <NavLinkItem to={ROUTES.SETTINGS} className={"button tertiary"}>Konfiguriere deine
                Einstellungen!</NavLinkItem>
            </div>
          </Card>
          <Card>
            <div className={"container-col"}>
              <h4>Witzige Stats:</h4>
              <p>Längster deutscher Name: <b>???</b></p>
              <p>Kürzester deutscher Name: <b>???</b></p>
              <p>Pokemon mit dem gleichbleibendsten Moveset: <b>???</b></p>
              <p>Pokemon mit den meisten Attacken: <b>???</b></p>
              <p>Meist genutzte Attacke: <b>???</b></p>
            </div>
          </Card>
        </div>
      </div>
    </>
  )
}

export default IndexPage
