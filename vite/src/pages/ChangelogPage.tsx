import Card from "../elements/Card/Card.tsx";
import {Icon} from "@iconify/react";
import {useEffect, useRef, useState} from "react";
import Notification from "@/elements/Notification/Notification.tsx";
import {useLocation} from "react-router";

class Changelog {
  version: string = "";
  title?: string = undefined;
  date: string = "";
  list: string[] = [];

  constructor(props: Changelog) {
    if (!!props.version) this.version = props.version;
    if (!!props.title) this.title = props.title;
    if (!!props.date) this.date = props.date;
    if (!!props.list) this.list = props.list;
  }

}

function ChangelogPage() {

  const technologyRef = useRef<HTMLUListElement>(null);

  const toggleMarquee = () => {
    if (technologyRef.current) {
      technologyRef.current.classList.toggle("marquee-animation");
    }
  }

  const [changelogLoading, setChangelogLoading] = useState(false);
  const [changelog, setChangelog] = useState([] as Changelog[]);

  useEffect(() => {
    if (!changelogLoading) {
      setChangelogLoading(true);
      const jsonUrl = `${import.meta.env.BASE_URL}/changelog.json`;
      fetch(jsonUrl)
      .then((res) => {
        if (!res.ok) throw new Error('Netzwerkfehler beim Laden der Attack-JSON');
        return res.json();
      })
      .then((data) => {
        setChangelog(data.items.map((item: any) => new Changelog(item)));
        setChangelogLoading(false);
      })
      .catch((err) => {
        console.error('Fehler beim Laden der Attackdex-JSON:', err);
        setChangelogLoading(false);
      });
    }
  }, []);

  const { hash, pathname } = useLocation();
  useEffect(() => {
    if (!hash || changelogLoading) return;
    const id = decodeURIComponent(hash.slice(1));
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [pathname, hash, changelogLoading]);

  return (
    <>
      <h2>Changelog</h2>
      {changelogLoading && <Notification status={"info"}>Changelog wird geladen...</Notification>}
      <div className={"container-col changelog-container"}>
        <Card headline={<div className={"container-row"}>
          <h2 style={{flex: "1"}}>
            Welcome to PokeUbel!
          </h2>
          {/*<Icon icon={"?"} width="50" height="50"/>*/}
        </div>
        }>
          <div className={"container-row"}>
            <div className={"container-col"}>
              <p>There are some changes. Feel u invited to look at them!</p>
              <h3>This app is developed with these technologies:</h3>
            </div>
            <div className={"container-row"}>
              <div className={"spacer"}/>
              <div className={"container-row"}>
                <button className={"icon-button"} onClick={toggleMarquee}>
                  <Icon icon={"material-symbols:play-pause-rounded"} width="50" height="30"/>
                  Toggle Marquee
                </button>
              </div>
            </div>
          </div>

          <div className={"technology-icon-list"}>
            <ul ref={technologyRef} className={"container-row icon-list marquee-animation"}>
              <li id={"icon-list-vivaldi"}><Icon icon={"logos:vivaldi-icon"}/>Vivaldi</li>
              <li id={"icon-list-phpstorm"}><Icon icon={"logos:phpstorm"}/>phpStorm</li>
              <li id={"icon-list-typescript"}><Icon icon={"logos:typescript-icon"}/>Typescript</li>
              <li id={"icon-list-react"}><Icon icon={"logos:react"}/>React</li>
              <li id={"icon-list-vitejs"}><Icon icon={"logos:vitejs"}/>Vite</li>
              <li id={"icon-list-iconify"}><Icon icon={"line-md:iconify1"}/>Iconify</li>
              <li id={"icon-list-pokemon"}><Icon icon={"line-md:iconify1"}/>Pokemon</li>
              <li id={"icon-list-pokemon"}><Icon icon={"line-md:iconify1"}/>PokeApi</li>
              <li id={"icon-list-pokemon"}><Icon icon={"line-md:iconify1"}/>PokeWiki</li>
            </ul>
          </div>
        </Card>
        {!changelogLoading && changelog && changelog.map((changelogItem, index) => {
          return <Card key={changelogItem.date + index} headline={<h3 id={changelogItem.version}>{changelogItem.version}</h3>}>
            <div className={"container-row"} style={{position: "relative"}}>
              {!!changelogItem.title && <p>{changelogItem.title}</p>}
              {/*    <div className={"rainbow"} style={{position: "absolute"}}/>*/}
              <div className={"spacer"}/>
              <i>{changelogItem.date}</i>
            </div>
            <ul>
              {changelogItem.list.map((info, index) => <li key={index}>{info}</li>)}
            </ul>
          </Card>
        })}
      </div>
    </>
  )
}

export default ChangelogPage
