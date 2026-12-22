import {AnyObject} from "@/types/default.ts";
import {defaultAppState} from "@/state/defaultAppState.ts";

export type MODAL_KEYS =
  'view-settings'
  | 'data-settings'
  | 'introduction'
  | 'newVersion'
  | 'delete-data'
  | 'development';

export class LocalStorageKeys {
  [key:string]: any;

  PU_APPLICATION_SETTINGS: {
    firstStart: Date | null;
    version: string | null;
    sortRegionalsExtra: boolean;
    showFilteredPokemonOnTitle: boolean;
    pokemonBuddy: string | null;
    devMode: boolean;
  } = {...defaultAppState.settings};
  PU_DESIGN: {
    reducedMotion: boolean;
    coloredPokedex: boolean;
    coloredNavigation: boolean;
    oledBlack: boolean;
  } = {...defaultAppState.design};
  PU_POKEDEX: {
    lastViewedPokemon: string | null;
  } = {lastViewedPokemon: null};
  PU_GAMEHELPER: {
    selectedGen: AnyObject<boolean>;
    selectedTitle: number;
    selectedFilterType: string;
    selectedTeam: AnyObject<string>;
    genSelectorCollapsed: boolean;
    pokemonSelectorCollapsed: boolean;
    pokemonTeamCollapsed: boolean;
    detailImagesCollapsed: boolean;
    detailAttackCollapsed: boolean;
    detailEvolutionCollapsed: boolean;
    detailFormCollapsed: boolean;
  } = {...defaultAppState.gameHelper};
}
