import './navigation.scss'
import NavigationList from "./NavigationList.tsx";
import {useAppState} from "@/state/useAppState.ts";
import React, {CSSProperties} from "react";
import {TitlesArray} from "@/data/Pokedata.ts";
import {getContrastColor} from "@/helper/color/getContrastColor.ts";
import {getPrimaryColor} from "@/helper/color/getPrimaryColor.ts";
import {NavigationOpener} from "@/components/Navigation/NavigationOpener.tsx";
import {useNavigate} from "react-router";
import {ROUTES} from "@/components/Router/Routes.ts";
import {Icon} from "@iconify/react";

interface NavigationProps {
}

function Navigation(props: NavigationProps) {
  const navigate = useNavigate();

  const [openVerticalNav, , setOpenVerticalNav] = useAppState("app", "openVerticalNav");
  const [openedModal] = useAppState("app", "openModal");

  const [selectedTitle] = useAppState("gameHelper", "selectedTitle");
  const title = TitlesArray[selectedTitle];

  const [coloredNavigation] = useAppState("design", "coloredNavigation");

  let navStyle: CSSProperties | undefined = undefined;
  let withSparkle = false;
  if (coloredNavigation && title?.color) {
    navStyle = {
      '--navigation-bg-color': title.color,
      '--navigation-font-color': getContrastColor(title.color),
      '--color-primary': getPrimaryColor(title.color),
    } as CSSProperties;
    withSparkle = title.special || title.remake;
  }

  return (
    <>
      <div className={"navigation-vertical-opener-bubble"} onClick={() => setOpenVerticalNav(v => !v)}>
        <NavigationOpener/>
      </div>
      <nav className={`${(openVerticalNav ? "vertical-open" : "")} ${withSparkle ? "sparkle" : ""}`}
           style={navStyle}>
        <div className={"navigation-container" + (openedModal === "introduction" ? " disabled" : "")}>
          <NavigationList/>
        </div>
        <NavigationOpener className={"poke-bubble-container-nav"} onClick={() => navigate(ROUTES.GAMEHELPER_GAMES)}/>
        <div className={"navigation-vertical-background-container" + (openVerticalNav ? " show" : "")}
             onClick={() => setOpenVerticalNav(v => !v)}/>
      </nav>
    </>
  )
}

export default Navigation
