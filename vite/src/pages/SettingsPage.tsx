import {shadowUseAppState, useAppState} from "@/state/useAppState.ts";
import NumberField from "@/elements/Input/NumberField.tsx";
import Card from "@/elements/Card/Card.tsx";
import Modal from "@/elements/Modal/Modal.tsx";
import SwitchButton from "@/elements/Button/SwitchButton.tsx";
import PokeBubble from "@/components/application/PokeBubble.tsx";
import {useSetRandomPokemonBuddy} from "@/state/hooks/useSetRandomPokemonBuddy.ts";
import {capitalize} from "@/util/string.ts";
import {LocalStorageKeys} from "@/state/constants.ts";
import {useLocalStorage} from "@/state/useLocalStorage.ts";
import {useEffect, useState} from "react";
import Notification from "@/elements/Notification/Notification.tsx";

function SettingsPage() {

  const devModeState = useAppState("settings", "devMode");
  const [devMode] = devModeState;
  const sortRegionalsExtraState = useAppState("settings", "sortRegionalsExtra");
  const showFilteredPokemonOnTitleState = useAppState("settings", "showFilteredPokemonOnTitle");
  const [pokemonBuddy, setPokemonBuddy] = useAppState("settings", "pokemonBuddy");
  const [pokedex] = useAppState("pokedex", "pokedex");
  const [, setOpenModal] = useAppState("app", "openModal");
  const setRandomPokemonBuddy = useSetRandomPokemonBuddy();


  const [LS, setLS] = useState("")
  const [LSError, setLSError] = useState("")
  const [LSSuccess, setLSSuccess] = useState("")
  useEffect(() => {
    const completeLS = new LocalStorageKeys()
    const allLocalStorageKeys = Object.keys(completeLS) as Array<keyof LocalStorageKeys & string>;
    allLocalStorageKeys.forEach((key) => {
      const {getData} = useLocalStorage(key);
      completeLS[key] = getData();
    })
    setLS(JSON.stringify(completeLS, null, 4));
    if(devMode) setPokemonBuddy("0000")
  }, [devMode]);


  return (
    <>
      <h2>App Settings</h2>
      <p style={{color: "red", fontSize: "36px"}}>It's in development!</p>
      <div className={"container-row"}>
        <Card>
          {devMode && <img src={"pokedata/sprites/0000/default-front.png"}/>}
          <div className={"container-col"}>
            <SwitchButton state={sortRegionalsExtraState}
                          label={"Regionals, Megas, etc. extra sortieren (bitte neuladen!)"}/>
            <SwitchButton state={showFilteredPokemonOnTitleState} label={"Pokemon filtern bei Edition Auswahl"}/>
            <div className={"container-row"} style={{flexWrap: "nowrap"}}>
              <div className={"container-col"}>
                <NumberField
                  state={shadowUseAppState({
                    state: Number(pokemonBuddy?.slice(0, 4) ?? 0),
                    setState: (v) => setPokemonBuddy((v + "").padStart(4, '0'))
                  })}
                  displayChanger={(value) => value.padStart(4, '0')}
                  label={"Kumpel Pokemon"} min={0} max={1025} info={"Enter"}/>
                <div className={"container-row"}>
                  <button className={"warning"} onClick={() => setPokemonBuddy(null)}>Löschen</button>
                  <button className={"primary"} onClick={() => setRandomPokemonBuddy(10)}>Random</button>
                  {!!pokedex[pokemonBuddy ?? ""]?.forms && Object.keys(pokedex[pokemonBuddy ?? ""].forms).map((region) => {
                    return <button key={region} className={"tertiary"} onClick={() =>
                      setPokemonBuddy((pokedex[pokemonBuddy ?? ""]?.originalId ?? "") + `${region !== "original" ? '-' + region : ''}`)}>
                      {capitalize(region)}
                    </button>
                  })}
                </div>
              </div>
              <PokeBubble pokeEntry={pokedex[pokemonBuddy ?? ""]} animation/>
            </div>
          </div>
        </Card>
      </div>
      <div className={"container-col"}></div>
      <div className={"container-row"}>
        <div className={"container-col"}>

          <Card buttonCard className={"delete-data-card"}>
            <div className={"container-col"}>
              <SwitchButton state={devModeState} label={"Entwickler-Modus"}/>
              {devMode && <>
                <p>If something going wrong or u want delete ur data u can do it here:</p>
                <button className={"warning"} onClick={() => setOpenModal("delete-data")}>
                  Delete ALL DATA
                </button>
                <p>You edit your LocalStorage direct here, or you can send me this content and i send u a fixed version
                  of it!</p>
                <textarea value={LS} rows={50} onChange={(event) => setLS(event.target.value)}/>
                {LSError &&
                  <Notification status={"failure"} notificationTime={0}>JSON has an issue: {LSError}</Notification>}
                {LSSuccess &&
                  <Notification status={"success"}>{LSSuccess}</Notification>}
                <button className={"primary"} onClick={() => {
                  try {
                    setLSError("")
                    const newLS = JSON.parse(LS);
                    const defaultLS = new LocalStorageKeys();
                    console.log(defaultLS)
                    Object.keys(newLS).forEach((key) => {
                      if (!defaultLS[key]) throw new DOMException(key + " not exist!")
                      Object.keys(newLS[key]).forEach((subKey) => {
                        if (defaultLS[key][subKey] === undefined) throw new DOMException(key + "." + subKey + " not exist!");
                      })
                    })
                    Object.keys(defaultLS).forEach((key) => {
                      if (!newLS[key]) throw new DOMException(key + " is missing!")
                      Object.keys(defaultLS[key]).forEach((subKey) => {
                        if (newLS[key][subKey] === undefined) throw new DOMException(key + "." + subKey + " is missing!");
                      })
                    })
                    Object.keys(newLS).forEach((key) => {
                      localStorage.setItem(key, JSON.stringify(newLS[key]));
                    })
                    setLSSuccess("JSON wurde erfolgreich gespeichert! Bitte einmal neuladen!")
                  } catch (e: any) {
                    setLSError(e.toString())
                  }
                }}>SAVE
                </button>
              </>}
            </div>
          </Card>
        </div>
      </div>
      <Modal variant={"delete-data"} headline={"DELETE ALL DATA"}
             content={<>
               <p>Are u sure u want delete all your data?</p>
               <div className={"container-col button-col"}>
                 <button className={"warning"} onClick={() => {
                   localStorage.clear();
                   location.href = import.meta.env.BASE_URL
                 }}>YES
                 </button>
                 <button className={"warning"} onClick={() => {setOpenModal(undefined)}}>NO</button>
               </div>
             </>}/>
    </>
  )
}

export default SettingsPage
