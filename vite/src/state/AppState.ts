import {MODAL_KEYS} from "./constants.ts";
import {AnyObject} from "@/types/default.ts";
import {AttackDex, Gendex, Namedex, Pokedex} from "@/data/Pokedex.ts";
import {Pokemon} from "@/data/Pokemon.ts";

export interface AppState {
  app: {
    infoMessage: string;
    infoMessageState: 'success' | 'failure' | 'info' | '';
    openModal: undefined | MODAL_KEYS;
    openVerticalNav: boolean;
  }
  settings: {
    firstStart: Date | null;
    version: string | null;
    isFirstStart: boolean;
    isNewVersion: boolean;
    showFilteredPokemonOnTitle: boolean;
    sortRegionalsExtra: boolean;
    pokemonBuddy: string | null;
    devMode: boolean;
  }
  design:{
    reducedMotion: boolean;
    coloredPokedex: boolean;
    coloredNavigation: boolean;
    oledBlack: boolean;
  }
  pokedex: {
    openGen: AnyObject<boolean>;
    pokedex: Pokedex,
    namedex: Namedex,
    gendex: Gendex
    attackdex: AttackDex
    lastViewedPokemon: string | null;
    currentViewedPokemon: string | null;
  }
  gameHelper:{
    selectedGen: AnyObject<boolean>;
    selectedTitle: number;
    selectedFilterType: string;
    selectedFilterText: string;
    selectedTeam: AnyObject<string>;
    genSelectorCollapsed: boolean;
    pokemonSelectorCollapsed: boolean;
    pokemonTeamCollapsed: boolean;
    detailImagesCollapsed: boolean;
    detailAttackCollapsed: boolean;
    detailEvolutionCollapsed: boolean;
    detailFormCollapsed: boolean;
  }
  dev: {
    tag1: boolean;
    tag2: boolean;
    tag3: boolean;
    tag4: boolean;
    notificationReload: boolean;
    onOff1: boolean;
    onOff2: boolean;
    onOff3: boolean;
    levelState: number;
  }
}
