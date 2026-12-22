import {Pokemon} from "@/data/Pokemon.ts";

export function searchPokeString(poke:Pokemon, searchString:string){
  const normalizedName = searchString.trim().toLowerCase();
  return (poke.nameDE + poke.name + poke.nationalId).toLowerCase().includes(normalizedName);
}
