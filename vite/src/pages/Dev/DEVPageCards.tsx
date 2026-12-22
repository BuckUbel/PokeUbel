import {useState} from "react";
import CollapseCard from "@/elements/Card/CollapseCard.tsx";
import Card from "@/elements/Card/Card.tsx";

function DEVPageCards() {
  const collapseState1 = useState(true)
  return (
    <>
      <div className={"container-col "}>
        <CollapseCard headline={<h3>Cards</h3>} collapseState={collapseState1}>
          <div className={"container-col"}>
            <div className={"container-row"}>
              <Card headline={<h3>Click</h3>} onClick={() => console.log("click")}></Card>
              <Card headline={<h3>Small</h3>} small></Card>
              <Card headline={<h3>Icon</h3>} headlineIcon={"healthicons:question-mark-outline"}></Card>
            </div>
            <div className={"container-row"}>
              <Card headline={<h3>Primary</h3>} category={"primary"} onClick={() => console.log("click")}></Card>
              <Card headline={<h3>Secondary</h3>} category={"secondary"} onClick={() => console.log("click")}></Card>
              <Card headline={<h3>Tertiary</h3>} category={"tertiary"} onClick={() => console.log("click")}></Card>
              <Card headline={<h3>Disabled</h3>} category={"disabled"} onClick={() => console.log("click")}></Card>
            </div>
            <div className={"container-row"}>
              <Card className={"animated-action-icon-container animation-level-1"} headline={<h3>Rainbow 1</h3>}
                    category={"rainbow"}></Card>
              <Card className={"animated-action-icon-container animation-level-2"} headline={<h3>Rainbow 2</h3>}
                    category={"rainbow"}></Card>
              <Card className={"animated-action-icon-container animation-level-3"} headline={<h3>Rainbow 3</h3>}
                    category={"rainbow"}></Card>
            </div>
          </div>
        </CollapseCard>
      </div>
    </>
  )
}

export default DEVPageCards
