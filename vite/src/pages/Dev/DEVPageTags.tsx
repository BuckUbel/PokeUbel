import Tag from "@/elements/Tag/Tag.tsx";
import TagsContainer from "@/elements/Tag/TagsContainer.tsx";
import {useAppState} from "@/state/useAppState.ts";
import {useState} from "react";
import CollapseCard from "@/elements/Card/CollapseCard.tsx";

function DEVPageTags() {
  const collapseState1 = useState(false)
  const collapseState2 = useState(false)

  const tag1State = useAppState("dev", "tag1");
  const tag2State = useAppState("dev", "tag2");
  const tag3State = useAppState("dev", "tag3");
  const tag4State = useAppState("dev", "tag4");

  return (
    <>
      <div className={"container-col "}>
        <CollapseCard headline={<h3>Tags</h3>} small collapseState={collapseState1}>
          <TagsContainer className={"with-border"}>
            <Tag active={false}>Off State</Tag>
            <Tag state={tag1State} active={true}>On State</Tag>
            <Tag state={tag2State} status={"info"}>Info Status</Tag>
            <Tag state={tag3State} status={"failure"}>Failure Status</Tag>
            <Tag state={tag4State} status={"success"}>Success Status</Tag>
          </TagsContainer>
        </CollapseCard>
      </div>
      <div className={"container-col"}>
        <CollapseCard headline={<h3>Inline Tags</h3>} small collapseState={collapseState2}>
          <TagsContainer className={"with-border"} inline style={{maxWidth: "500px"}}>
            <Tag active={false}>Off State</Tag>
            <Tag state={tag1State} active={true}>On State</Tag>
            <Tag state={tag2State} status={"info"}>Info Status</Tag>
            <Tag state={tag3State} status={"failure"}>Failure Status</Tag>
            <Tag state={tag4State} status={"success"}>Success Status</Tag>
            <Tag status={"success"}>Success Status</Tag>
            <Tag status={"success"}>Success Status</Tag>
            <Tag status={"success"}>Success Status</Tag>
          </TagsContainer>
        </CollapseCard>
      </div>
    </>
  )
}

export default DEVPageTags
