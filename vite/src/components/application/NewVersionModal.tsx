import {useAppState} from "@/state/useAppState.ts";
import Modal from "@/elements/Modal/Modal.tsx";
import Card from "@/elements/Card/Card.tsx";
import {Icon} from "@iconify/react";
import {useNavigate} from "react-router";
import {ROUTES} from "@/components/Router/Routes.ts";

function NewVersionModal() {
  const [, setOpenModal] = useAppState("app", "openModal");
  const [, setIsNewVersion] = useAppState("settings", "isNewVersion");
  const [version, setVersion] = useAppState("settings", "version");
  const navigate = useNavigate();


  return (
    <Modal variant={"newVersion"} headline={`PokéUbel Version ${__APP_VERSION__} ist draußen!`} hideCloseButton
           content={<>
                 <Card>
                   <div className={"container-col "} >
                     <p>
                       Ich hab extra lange Nächte durchgemacht um DIR ein neues Erlebnis zu ermöglichen!
                       <br/>
                       Du warst bisher auf der Version <span className={"highlighted"}>#V{version}</span>.
                       Das Update war auf die <span className={"highlighted"}>#V{__APP_VERSION__}</span>.
                       <br/>
                       Check im Changelog ab was neu ist!
                     </p>
                     <button onClick={() => {
                       setIsNewVersion(false);
                       navigate(ROUTES.CHANGELOG + "#V" + __APP_VERSION__);
                       setVersion(__APP_VERSION__);
                       setOpenModal(undefined);
                     }}>
                       <Icon width="50" height="50" icon={"mdi:arrow-right-bold"} className={"wobble-animation"}/>
                     </button>
                   </div>
                 </Card>
           </>}/>
  )
}

export default NewVersionModal
