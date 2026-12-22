import Card from "@/elements/Card/Card.tsx";
import PokeBubble from "@/components/application/PokeBubble.tsx";
import {useAppState} from "@/state/useAppState.ts";

function ErrorPage() {
  const [pokedex] = useAppState("pokedex", "pokedex");

  return (
    <>
      <h2>An unexpexted error!</h2>
      <div className={"container-col"}>
        <Card headline={<h3><i>404</i> &nbsp; This site doesn't exist!</h3>}>
          Sorry poor user!<br />
          U find a page without content :(
          <br />
          {pokedex && <PokeBubble pokeEntry={pokedex["0000"]}/>}
        </Card>
      </div>
    </>
  )
}

export default ErrorPage
