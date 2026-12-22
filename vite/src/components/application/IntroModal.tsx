import {useAppState} from "@/state/useAppState.ts";
import {useEffect, useState} from "react";
import Modal from "@/elements/Modal/Modal.tsx";
import Card from "@/elements/Card/Card.tsx";
import {Icon} from "@iconify/react";

function IntroModal() {
  const [, setOpenModal] = useAppState("app", "openModal");
  const [, setFirstStart] = useAppState("settings", "firstStart");
  const [, setVersion] = useAppState("settings", "version");

  const [animationIsStarted, setAnimationIsStarted] = useState(false);
  const [animationIsFinished, setAnimationIsFinished] = useState(false);
  const animationIsRunning = animationIsStarted && !animationIsFinished;

  useEffect(() => {
    if (animationIsStarted && !animationIsFinished) {
      setTimeout(() => {
        setAnimationIsFinished(true);
      }, 7500)
    }
  }, [animationIsStarted]);

  useEffect(() => {
    if (animationIsFinished) {
      setFirstStart(new Date());
      setVersion(__APP_VERSION__);
      setAnimationIsStarted(false);
      setAnimationIsFinished(false);
      setOpenModal(undefined)
    }
  }, [animationIsFinished])

  const startIntro = () => {
    setAnimationIsStarted(true);
  }

  return (
    <Modal variant={"introduction"} headline={"Willkommen zu PokéUbel!"} hideCloseButton content={<>
      <div className={"container-col"}>
        <div className={"container-row"}>
          <Card>
            <div className={"container-col"}>
              Diese Webseite bietet DIR die Möglichkeit dein aktuelles Pokemon Abenteuer zu bereichern!
              <br/>
              Die Idee ist es, dir nur die Informationen anzuzeigen, welche du wirklich in deinem aktuellen Abenteuer benötigst!
              <Icon width="50" height="50" icon={"mdi:arrow-right-bold"} className={"wobble-animation"}/>
            </div>
          </Card>
        </div>
        <Card
          className={"animated-action-icon-container animation-level-1"}
          headline={<h3 className={"inner-animation-container"}>
            Starte in DEIN Abenteuer!
            <div className={"rocket-action-icon" + (animationIsRunning ? " animated-action-icon-start" : "")}>
              <div className={(animationIsRunning ? " rocket-background" : "")}/>
              <Icon className={"headline-icon"} icon={"fluent-mdl2:rocket"}/>
              <div className={(animationIsRunning ? " stars-background" : "")}/>
            </div>
          </h3>}
          category={"rainbow"}
          onClick={startIntro}
        >
        </Card>
      </div>

    </>}/>
  )
}

export default IntroModal
