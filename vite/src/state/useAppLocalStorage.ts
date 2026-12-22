import {useLocalStorage} from "@/state/useLocalStorage.ts";
import {useCallback, useEffect} from "react";
import {buildAppState} from "@/state/useAppState.ts";
import {AppState} from "@/state/AppState.ts";
import {AppStateSetter} from "@/state/AppContext.tsx";

let isFirstStart = false;
let isNewVersion = false;

export function useAppLocalStorage([state, setState]: [AppState, AppStateSetter]) {

  const {getData: getSettings, setData: setSettings} = useLocalStorage("PU_APPLICATION_SETTINGS");
  const {getData: getDesign, setData: setDesign} = useLocalStorage("PU_DESIGN");
  const {getData: getPokedex, setData: setPokedex} = useLocalStorage("PU_POKEDEX");
  const {getData: getGameHelper, setData: setGameHelper} = useLocalStorage("PU_GAMEHELPER");

  // Automatic LocalStorage Loading
  useEffect(() => {
    let newState = {...state};

    const loadedApplication = getSettings();
    if (!isFirstStart) isFirstStart = loadedApplication.firstStart === null;
    if (!isNewVersion) isNewVersion = __APP_VERSION__ !== loadedApplication.version;

    const loadedDesign = getDesign();
    const loadedPokedex = getPokedex();
    const loadedGameHelper = getGameHelper();


    newState = buildAppState("settings", "firstStart", newState, loadedApplication.firstStart)
    newState = buildAppState("settings", "isFirstStart", newState, isFirstStart)
    if (isFirstStart) newState = buildAppState("app", "openModal", newState, "introduction")
    newState = buildAppState("settings", "version", newState, loadedApplication.version)
    newState = buildAppState("settings", "isNewVersion", newState, isNewVersion)
    if (!isFirstStart && isNewVersion) newState = buildAppState("app", "openModal", newState, "newVersion")

    newState = buildAppState("settings", "sortRegionalsExtra", newState, loadedApplication.sortRegionalsExtra)
    newState = buildAppState("settings", "showFilteredPokemonOnTitle", newState, loadedApplication.showFilteredPokemonOnTitle)
    newState = buildAppState("settings", "pokemonBuddy", newState, loadedApplication.pokemonBuddy)
    newState = buildAppState("settings", "devMode", newState, loadedApplication.devMode)

    newState = buildAppState("design", "reducedMotion", newState, loadedDesign.reducedMotion)
    newState = buildAppState("design", "coloredPokedex", newState, loadedDesign.coloredPokedex)
    newState = buildAppState("design", "coloredNavigation", newState, loadedDesign.coloredNavigation)
    newState = buildAppState("design", "oledBlack", newState, loadedDesign.oledBlack)

    newState = buildAppState("pokedex", "lastViewedPokemon", newState, loadedPokedex.lastViewedPokemon)

    newState = buildAppState("gameHelper", "selectedGen", newState, loadedGameHelper.selectedGen)
    newState = buildAppState("gameHelper", "selectedTitle", newState, loadedGameHelper.selectedTitle)
    newState = buildAppState("gameHelper", "selectedTeam", newState, loadedGameHelper.selectedTeam)
    newState = buildAppState("gameHelper", "genSelectorCollapsed", newState, loadedGameHelper.genSelectorCollapsed)
    newState = buildAppState("gameHelper", "pokemonSelectorCollapsed", newState, loadedGameHelper.pokemonSelectorCollapsed)
    newState = buildAppState("gameHelper", "pokemonTeamCollapsed", newState, loadedGameHelper.pokemonTeamCollapsed)
    newState = buildAppState("gameHelper", "detailImagesCollapsed", newState, loadedGameHelper.detailImagesCollapsed)
    newState = buildAppState("gameHelper", "detailAttackCollapsed", newState, loadedGameHelper.detailAttackCollapsed)
    newState = buildAppState("gameHelper", "detailEvolutionCollapsed", newState, loadedGameHelper.detailEvolutionCollapsed)
    newState = buildAppState("gameHelper", "detailFormCollapsed", newState, loadedGameHelper.detailFormCollapsed)

    setState(newState)
  }, []);


  // Automatic LocalStorage Setting
  const setEffect = useCallback(
    <StateKey extends keyof AppState, Key extends keyof AppState[StateKey]>
    (nextState: AppState, stateKey: StateKey, key: Key & string) => {

      type ValueType = AppState[StateKey][Key];
      const newValue: AppState[StateKey][Key] = nextState[stateKey][key];

      if (stateKey === "settings") {
        const settings = getSettings();
        switch (key) {
          case "firstStart":
            settings["firstStart"] = nextState["settings"]["firstStart"];
            break;
          case "version":
            settings["version"] = nextState["settings"]["version"];
            break;
          case "showFilteredPokemonOnTitle":
            settings["showFilteredPokemonOnTitle"] = nextState["settings"]["showFilteredPokemonOnTitle"]
            break;
          case "sortRegionalsExtra":
            settings["sortRegionalsExtra"] = nextState["settings"]["sortRegionalsExtra"]
            break;
          case "pokemonBuddy":
            settings["pokemonBuddy"] = nextState["settings"]["pokemonBuddy"]
            break;
          case "devMode":
            settings["devMode"] = nextState["settings"]["devMode"]
            break;
        }
        setSettings(settings)
      }
      if (stateKey === "pokedex") {
        const pokedex = getPokedex();
        switch (key) {
          case "lastViewedPokemon":
            pokedex["lastViewedPokemon"] = nextState["pokedex"]["lastViewedPokemon"];
            break;
        }
        setPokedex(pokedex)
      }

      if (stateKey === "design") {
        const design = getDesign();
        switch (key) {
          case "reducedMotion":
            design["reducedMotion"] = nextState["design"]["reducedMotion"]
            break;
          case "coloredPokedex":
            design["coloredPokedex"] = nextState["design"]["coloredPokedex"]
            break;
          case "coloredNavigation":
            design["coloredNavigation"] = nextState["design"]["coloredNavigation"]
            break;
          case "oledBlack":
            design["oledBlack"] = nextState["design"]["oledBlack"]
            break;
        }
        setDesign(design)
      }
      if (stateKey === "gameHelper") {
        const gameHelper = getGameHelper();
        switch (key) {
          case "selectedGen":
            gameHelper["selectedGen"] = nextState["gameHelper"]["selectedGen"]
            break;
          case "selectedTitle":
            gameHelper["selectedTitle"] = nextState["gameHelper"]["selectedTitle"]
            break;
          case "selectedTeam":
            gameHelper["selectedTeam"] = nextState["gameHelper"]["selectedTeam"]
            break;
          case "genSelectorCollapsed":
            gameHelper["genSelectorCollapsed"] = nextState["gameHelper"]["genSelectorCollapsed"]
            break;
          case "pokemonSelectorCollapsed":
            gameHelper["pokemonSelectorCollapsed"] = nextState["gameHelper"]["pokemonSelectorCollapsed"]
            break;
          case "pokemonTeamCollapsed":
            gameHelper["pokemonTeamCollapsed"] = nextState["gameHelper"]["pokemonTeamCollapsed"]
            break;
          case "detailImagesCollapsed":
            gameHelper["detailImagesCollapsed"] = nextState["gameHelper"]["detailImagesCollapsed"]
            break;
          case "detailAttackCollapsed":
            gameHelper["detailAttackCollapsed"] = nextState["gameHelper"]["detailAttackCollapsed"]
            break;
          case "detailEvolutionCollapsed":
            gameHelper["detailEvolutionCollapsed"] = nextState["gameHelper"]["detailEvolutionCollapsed"]
            break;
          case "detailFormCollapsed":
            gameHelper["detailFormCollapsed"] = nextState["gameHelper"]["detailFormCollapsed"]
            break;
        }
        setGameHelper(gameHelper)
      }

      return {...state, ...nextState};
    }, []);

  return setEffect;
}
