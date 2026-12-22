import React from "react";
import {shadowUseAppState} from "@/state/useAppState.ts";
import Tag, {TagProps} from "@/elements/Tag/Tag.tsx";

interface ColorTagProps extends TagProps {
  color: string
  filled?: boolean;
}

function ColorTag(props: ColorTagProps) {
  const {color, filled, state, className, ...otherProps} = props;
  return <Tag
    state={state ? state: shadowUseAppState({state: !!filled})}
    className={`no-filter ${className}`}
    notRemovable
    style={{
      ["--tag-color" as any]: color,
      ["--tag-font-color" as any]: "black",
    }}
    {...otherProps}
  >
    {props.children}
  </Tag>;
}

export default ColorTag;
