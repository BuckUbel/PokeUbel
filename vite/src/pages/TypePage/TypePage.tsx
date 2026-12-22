import {Outlet} from "react-router";
import {ROUTES} from "@/components/Router/Routes.ts";
import Breadcrumbs from "@/elements/Breadcrumbs.tsx";
import "./types.scss";

function TypePage() {
  return (
    <>
      <h2>Pokemon Typen</h2>
      <Breadcrumbs basePath={ROUTES.TYPES}/>
      <div className={"container-col"}>
        <Outlet/>
      </div>
    </>
  )
}

export default TypePage
