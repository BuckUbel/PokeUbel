import './scss/app.scss'
import Navigation from "./components/Navigation/Navigation.tsx";
import {addCustomIcons} from "./helper/customIcons.ts";
import {Outlet} from "react-router";
import Footer from "./components/Footer/Footer.tsx";
import IntroModal from "@/components/application/IntroModal.tsx";
import {useAppState} from "@/state/useAppState.ts";
import {useEffect} from "react";
import Notification from "@/elements/Notification/Notification.tsx";
import {useDataLoading} from "@/state/hooks/useDataLoading.ts";
import NewVersionModal from "@/components/application/NewVersionModal.tsx";

// To clear all local storage:
// localStorage.clear();
// alert(JSON.stringify(localStorage, null, 2))

addCustomIcons()

function App() {

  const [isOledBlackDesign] = useAppState("design", "oledBlack");
  const bodyTag = document.getElementsByTagName("body");

  useEffect(() => {
    if (!!bodyTag && !!bodyTag[0]) {
      if (isOledBlackDesign) bodyTag[0].classList.add("black-mode");
      if (!isOledBlackDesign) bodyTag[0].classList.remove("black-mode");
    }
  }, [isOledBlackDesign]);

  const {pokeLoading, attackLoading} = useDataLoading();

  return (
    <>
      {pokeLoading && <Notification status={"info"}>Pokemon werden geladen...</Notification>}
      {attackLoading && <Notification status={"info"}>Attacken werden geladen...</Notification>}

      <Navigation/>
      <IntroModal/>
      <NewVersionModal/>
      <div className={"app-container"}>
        <Outlet/>
      </div>
      <Footer/>
    </>
  )
}

export default App
