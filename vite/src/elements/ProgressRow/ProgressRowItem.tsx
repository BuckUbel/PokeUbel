import {PropsWithChildren} from "react";

interface ProgressRowProps extends PropsWithChildren{
  levelState: number;
  levelIndex: number;
  levelName?: string;
}

function ProgressRowItem({levelState, levelIndex, levelName, children}: ProgressRowProps) {
  return (
    <>
      <div
        className={"progress-item" + (levelState === levelIndex ? " active" : levelState > levelIndex ? " finished" : "")}>
        {children}
        {children === undefined && <><span className={"progress-bubble"}>Level {levelIndex}</span>{levelName}</>}
      </div>
    </>
  )
}

export default ProgressRowItem;
