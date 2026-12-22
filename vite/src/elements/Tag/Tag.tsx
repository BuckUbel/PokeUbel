import React, {CSSProperties, PropsWithChildren, useState} from "react";
import {SimpleSetState, Status, UseAppStateType, UseState} from "../../types/default.ts";
import {Icon} from "@iconify/react";

export interface TagProps extends PropsWithChildren {
  status?: Status
  active?: boolean;
  disabled?: boolean;
  notRemovable?: boolean;
  state?: UseState<boolean> | UseAppStateType<boolean>
  onClick?: (newValue: boolean) => void;
  category?: "primary" | "secondary" | "tertiary";
  style?: CSSProperties;
  className?: string;
}

function Tag(props: TagProps) {
  const {
    state,
    status,
    active = true,
    disabled = false,
    onClick,
    category,
    style,
    className,
    notRemovable = false
  } = props;
  const ownState = useState<boolean>(active)
  let isActive = ownState[0];
  let setIsActive: SimpleSetState<boolean> = ownState[1];
  if (state) {
    isActive = state[0];
    setIsActive = state[1];
  }

  return <div
    className={`tag ${status ?? ""}${isActive ? " active " : ""} ${disabled ? " disabled " : ""} ${notRemovable ? " not-removable " : ""} ${category ?? ""} ${className ?? ""}`}
    style={style}
    onClick={() => {
      const newValue = !isActive;
      if (!!onClick) onClick(newValue);
      if (!!setIsActive) setIsActive(newValue);
    }}>
    {props.children}
    {!notRemovable && isActive && !!setIsActive &&
      <Icon className={"icon-close"} icon={"material-symbols:close-small-rounded"} width="24" height="24"/>}
  </div>
}

export default Tag;
