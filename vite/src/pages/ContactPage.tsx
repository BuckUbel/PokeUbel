import Card from "../elements/Card/Card.tsx";
import { Icon } from "@iconify/react";
import { NavLinkItem } from "../elements/NavLinkItem.tsx";

function GamePage() {

  return (
    <>
      <h2>PokeUbel</h2>
      <div className={"container-col changelog-container"}>
        <Card headline={<div className={"container-row"}>
          <h2 style={{ flex: "1" }}>
            Kontakt
          </h2>
        </div>
        }>
          <p>Ich danke dir, dass du meine Seite besucht hast! Ich hoffe dein Besuch war angenehm c:</p>
          <p> Schau auch mal im pokewiki vorbei
            <br />
            <a href="https://www.pokewiki.de/" target="_blank">PokeWiki</a></p>
          <p> Du kannst mich über folgende E-Mail Adresse erreichen:
            <br />
            <a href="mailto:buckubel@gmail.com" target="_blank">buckubel@gmail.com</a></p>
          <p> Oder auf twitter:
            <br />
            <a href="https://twitter.com/buckubel" target="_blank">@buckubel</a></p>
          <p> Oder auf bluesky
            <br />
            <a href="https://bsky.app/profile/buckubel.bsky.social" target="_blank">
              <Icon icon="meteor-icons:bluesky" /> buckubel.bsky.social</a></p>
          <p> This projekt auf github!
            <br />
            <a href="https://github.com/buckubel/pokeubel" target="_blank">
              <Icon icon="meteor-icons:github" /> https://github.com/buckubel/pokeubel</a></p>
        </Card>
        <Card headline={<h3> Weitere Seiten von mir </h3>}>
          <ul>
            <li><a href="https://buckubel.github.io/" target="_blank">BuckUbel Home Page</a></li>
            <li><a href="https://buckubel.github.io/kanaquiz" target="_blank">Kana Quiz 2</a></li>
          </ul>
        </Card>
      </div>
    </>
  )
}

export default GamePage
