import * as React from "react";
import {PropsWithChildren} from "react";
import "./card.scss";
import Card, {CardProps} from "@/elements/Card/Card.tsx";
import {UseAppStateType, UseState} from "@/types/default.ts";

interface CollapseCard extends CardProps {
  collapseState: UseAppStateType<boolean> | UseState<boolean>
}

function CollapseCard(props: PropsWithChildren<CollapseCard>) {
  const {collapseState, className, ...otherProps} = props;
  const [isCollapsed, setIsCollapsed] = collapseState;

  return (
    <Card
      className={`${className ?? ""} card-collapsable ${isCollapsed ? "collapsed" : ""}`}
      onClick={(e) => {
        if(props.onClick) props.onClick(e);
        if ((e.target as any).closest('.card-body')) {
          return;
        }
        setIsCollapsed(!isCollapsed)
      }}
      {...otherProps}
    >
      {props.children}
    </Card>
  )
}

export default CollapseCard
