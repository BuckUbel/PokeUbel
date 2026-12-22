export function getPokeImgSrc(path:string){
  return "/PokeUbel/pokedata" + (path ?? "").slice(5)
}
