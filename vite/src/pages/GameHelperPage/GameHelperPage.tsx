import {Outlet} from "react-router";

function GameHelperPage() {
  return (
    <>
      <h2>GameHelper</h2>
      <div className={"container-col"}>
        <Outlet/>
      </div>
    </>
  )
}

export default GameHelperPage
