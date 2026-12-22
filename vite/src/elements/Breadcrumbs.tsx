import {useLocation, useNavigate} from "react-router";
import Card from "@/elements/Card/Card.tsx";
import {PropsWithChildren} from "react";

interface BreadcrumbsProps extends PropsWithChildren {
  basePath: string;
  secondaryButtonOnClick?: () => void;
  secondaryButtonText?: React.ReactNode;
}

function Breadcrumbs(props: BreadcrumbsProps) {
  const location = useLocation();
  const navigate = useNavigate();
  return (
    <>
      {(location.pathname !== props.basePath || props.children || props.secondaryButtonText) && <Card
        className={"breadcrumbs"}
        buttonCard>
        {location.pathname.split("/").slice(1, -1).map((pathPart, i) => {
          return <button
            key={pathPart}
            className={"breadcrumbs-button"}
            onClick={() => navigate(location.pathname.split("/").slice(0, i + 2).join("/"))}>
            → {pathPart}
          </button>
        })}
        {props.children}
        {props.secondaryButtonText &&
          <button className={"breadcrumbs-secondary-button"} onClick={props.secondaryButtonOnClick}>
            {props.secondaryButtonText} ←
          </button>}
      </Card>}
    </>
  )
}

export default Breadcrumbs
