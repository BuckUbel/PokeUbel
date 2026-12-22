import {Children, PropsWithChildren, useEffect} from "react";
import ProgressRowItem from "@/elements/ProgressRow/ProgressRowItem.tsx";
import {useScrollableContainer} from "@/state/hooks/useScrollableContainer.ts";
import {Icon} from "@iconify/react";

import "./progressRow.scss";

interface ProgressRowProps extends PropsWithChildren{
  levelState: number;
}

function ProgressRow({levelState, children}: ProgressRowProps) {
  const {ref, scrollClassName} = useScrollableContainer()
  let minLevel = children?1:0;
  let maxLevel = Children.count(children);

  useEffect(() => {
    const progressRow = ref.current;
    if (!!progressRow) {
      const progressItems = progressRow.getElementsByClassName('progress-item');
      const itemIndex = levelState - (minLevel - 1) - 1;
      if (!!progressItems[itemIndex]) {
        const el = progressItems[itemIndex];
        const elRect = el.getBoundingClientRect();
        const el_1 = progressItems[0];
        const el_1Rect = el_1?.getBoundingClientRect() ?? elRect;
        const elParent = el.parentElement;
        const elParentRect = (el.parentElement as any).getBoundingClientRect();
        elParent?.scrollTo({
          behavior: 'smooth',
          left: (elParentRect.left - el_1Rect.left) - (elParentRect.left - elRect.left)
        })
      }
      if (levelState > 5) {
        progressRow.scrollTo(9999, 9999)
      }
    }
  }, [levelState, minLevel, maxLevel]);


  return (
    <div className={"progress-row-container"}>
      {levelState < (maxLevel + 2) && <div className={"progress-row " + scrollClassName} ref={ref}>
        {children}
      </div>}
      {levelState === (maxLevel + 1) && <div className={"progress-final"}>
        <div className={"rainbow"}/>
        <div className={"animated-action-icon-container"}>
          <div className={"inner-animation-container"}>
            <div className={"rocket-action-icon animated-action-icon-start"}>
              <Icon className={"headline-icon"} icon={"fluent-mdl2:rocket"}/>
              <div className={"stars-background"}/>
            </div>
          </div>
        </div>
        <div className={"rainbow"}/>

      </div>}
    </div>
  )
}

export default ProgressRow;
