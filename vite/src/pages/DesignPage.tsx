import {shadowUseAppState, useAppState} from "@/state/useAppState.ts";
import Card from "@/elements/Card/Card.tsx";
import SwitchButton from "@/elements/Button/SwitchButton.tsx";
import PokeBubble from "@/components/application/PokeBubble.tsx";
import {useSelectedPokemon} from "@/state/hooks/useSelectedPokemon.ts";
import {useState} from "react";
import {useSetRandomPokemonBuddy} from "@/state/hooks/useSetRandomPokemonBuddy.ts";

function DesignPage() {

  const reducedMotionState = useAppState("design", "reducedMotion");
  const coloredNavigationState = useAppState("design", "coloredNavigation");
  const coloredPokedexState = useAppState("design", "coloredPokedex");
  const oledBlackDesignState = useAppState("design", "oledBlack");

  const [selectedPokeEntry] = useSelectedPokemon();

// TODO in localstorage
  const newArtworksState = useState(false);
  const [newArtworks, setNewArtworksState] = newArtworksState;
  const oldArtworksState = useState(false);
  const [oldArtworks, setOldArtworksState] = oldArtworksState;
  const animationsState = useState(false);
  const [animations, setAnimationsState] = animationsState;
  const crystalAnimationsState = useState(false);
  const [crystalAnimations, setCrystalAnimationsState] = crystalAnimationsState;
  const allStaticState = useState(true);
  const [allStatic, setAllStaticState] = allStaticState;
  const randomShinyState = useState(true);
  const [randomShiny, setRandomShiny] = randomShinyState;
  const setRandomPokemonBuddy = useSetRandomPokemonBuddy();


  return (
    <>
      <h2>Design</h2>
      <div className={"container-row"}>
        <Card>
          <div className={"container-col"}>
            <div className={"container-col"}>
              <SwitchButton state={reducedMotionState} label={"Reduzierte Bewegung"}/>
              <SwitchButton state={coloredNavigationState} label={"Farbige Navigation"}/>
              <SwitchButton state={coloredPokedexState} label={"Farbiger Pokedex"}/>
              <SwitchButton state={oledBlackDesignState} label={"OLED Black Design"}/>
            </div>
          </div>
        </Card>
        <Card>

          <p style={{color: "red", fontSize: "36px"}}>It's in development!</p>
          <div className={"container-row"} style={{alignItems: "flex-start"}}>

            <div className={"container-col"}>
              <PokeBubble pokeEntry={selectedPokeEntry} config={{
                newArtworks: newArtworks,
                oldArtworks: oldArtworks,
                bWAnimations: animations,
                crystalAnimations: crystalAnimations,
                allStatic: allStatic,
                shiny: randomShiny,
              }}/>
              <button className={"primary"} onClick={() => setRandomPokemonBuddy(5)}>Random</button>
            </div>
            <div className={"container-col"}>
              <SwitchButton state={shadowUseAppState({
                state: newArtworks, setState: (newValue) => {
                  if (newValue) setCrystalAnimationsState(false);
                  if (newValue) setAllStaticState(false);
                  if (newValue) setAnimationsState(false);
                  if (newValue) setOldArtworksState(false);
                  setNewArtworksState(newValue);
                }
              })} label={"Neue Artworks"}/>
              <SwitchButton state={shadowUseAppState({
                state: oldArtworks, setState: (newValue) => {
                  if (newValue) setCrystalAnimationsState(false);
                  if (newValue) setAllStaticState(false);
                  if (newValue) setAnimationsState(false);
                  if (newValue) setNewArtworksState(false);
                  setOldArtworksState(newValue);
                }
              })} label={"Alte Artworks"}/>

            </div>
            <div className={"container-col"}>
              <SwitchButton state={shadowUseAppState({
                state: animations, setState: (newValue) => {
                  if (!newValue) setCrystalAnimationsState(false);
                  if (newValue) setAllStaticState(false);
                  if (newValue) setOldArtworksState(false);
                  if (newValue) setNewArtworksState(false);
                  setAnimationsState(newValue);
                }
              })} label={"Animationen (Gen 1 bis 5)"}/>
              {animations && <SwitchButton state={shadowUseAppState({
                state: crystalAnimations, setState: (newValue) => {
                  setCrystalAnimationsState(newValue);
                }
              })} label={"Kristall Animationen"}/>}
            </div>
            <div className={"container-col"}>
              <SwitchButton state={shadowUseAppState({
                state: allStatic, setState: (newValue) => {
                  if (newValue) setCrystalAnimationsState(false);
                  if (newValue) setOldArtworksState(false);
                  if (newValue) setNewArtworksState(false);
                  if (newValue) setAnimationsState(false);
                  setAllStaticState(newValue);
                }
              })} label={"Alle statisch (immer ab Gen 6)"}/>
              <SwitchButton state={randomShinyState} label={"Zufalls Shinies (in Animationen und Statisch)"}/>
            </div>
          </div>

          <div className={"container-col"}>

            <p>
              <br/>
              <br/>
              <br/>
              TODO: Setting for favorite Sprite/Animation/Artwork type
            </p>
          </div>
        </Card>
      </div>
    </>
  )
}

export default DesignPage
