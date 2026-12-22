export function getPokeImgSrc(path:string){
  return "/pokeubel/pokedata" + (path ?? "").slice(5)
}
