import { Route, Routes } from "react-router";
import App from "../../App.tsx";
import ErrorPage from "../../pages/ErrorPage.tsx";
import IndexPage from "../../pages/IndexPage.tsx";
import PokedexPage from "../../pages/PokedexPage/PokedexPage.tsx";
import DEVPage from "@/pages/Dev/DEVPage.tsx";
import { ROUTES } from "./Routes.ts";
import ChangelogPage from "../../pages/ChangelogPage.tsx";
import ContactPage from "../../pages/ContactPage.tsx";
import ImpressumPage from "../../pages/ImpressumPage.tsx";
import DataSecurityPage from "../../pages/DateSecurityPage.tsx";
import GameHelperPage from "@/pages/GameHelperPage/GameHelperPage.tsx";
import PokedexIndexPage from "@/pages/PokedexPage/PokedexIndexPage.tsx";
import SettingsPage from "@/pages/SettingsPage.tsx";
import ProfilePage from "@/pages/ProfilePage.tsx";
import DesignPage from "@/pages/DesignPage.tsx";
import PokedexDetailPage from "@/pages/PokedexPage/PokedexDetailPage.tsx";
import GameHelperTeamPage from "@/pages/GameHelperPage/GameHelperTeamPage.tsx";
import GameHelperGamesPage from "@/pages/GameHelperPage/GameHelperGamesPage.tsx";
import GameHelperSearchPage from "@/pages/GameHelperPage/GameHelperSearchPage.tsx";
import React from "react";
import GameHelperIndexPage from "@/pages/GameHelperPage/GameHelperIndexPage.tsx";
import TypePage from "@/pages/TypePage/TypePage.tsx";
import TypeIndexPage from "@/pages/TypePage/TypeIndexPage.tsx";

export function AppRoutes() {
  return (
    <>
      <Routes>
        <Route path={ROUTES.INDEX} element={<App />} errorElement={<ErrorPage />}>
          <Route index path={ROUTES.INDEX} element={<IndexPage />} />
          <Route path={ROUTES.POKEDEX} element={<PokedexPage />}>
            <Route index element={<PokedexIndexPage />} />
            <Route path={ROUTES.POKEDEX_DETAIL} element={<PokedexDetailPage />} />
          </Route>
          <Route path={ROUTES.GAMEHELPER} element={<GameHelperPage />}>
            <Route index element={<GameHelperIndexPage />}/>
            <Route path={ROUTES.GAMEHELPER_TEAM} element={<GameHelperTeamPage />}/>
            <Route path={ROUTES.GAMEHELPER_GAMES} element={<GameHelperGamesPage />}/>
            <Route path={ROUTES.GAMEHELPER_SEARCH} element={<GameHelperSearchPage />}/>
          </Route>
          <Route path={ROUTES.TYPES} element={<TypePage />}>
            <Route index element={<TypeIndexPage />} />
          </Route>
          <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
          <Route path={ROUTES.CONTACT} element={<ContactPage />} />
          <Route path={ROUTES.CHANGELOG} element={<ChangelogPage />} />
          <Route path={ROUTES.IMPRESSUM} element={<ImpressumPage />} />
          <Route path={ROUTES.DATASECURITY} element={<DataSecurityPage />} />
          <Route path={ROUTES.DESIGN} element={<DesignPage />} />
          <Route path={ROUTES.SETTINGS} element={<SettingsPage />} />
          <Route path={ROUTES.DEV} element={<DEVPage />} />
          <Route path={"*"} element={<ErrorPage />} />
        </Route>
      </Routes>
    </>
  )
}
