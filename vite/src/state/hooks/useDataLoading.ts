import {useEffect, useState} from "react";
import {AttackDex, Gendex, Namedex} from "@/data/Pokedex.ts";
import {useAppState} from "@/state/useAppState.ts";
import {GENERATION_REGIONAL_KEY, GENERATION_REGIONAL_OBJ, GENERATIONS} from "@/data/Pokedata.ts";

export function useDataLoading() {
  const [, setPokedex] = useAppState("pokedex", "pokedex");
  const [, setNamedex] = useAppState("pokedex", "namedex");
  const [, setGenDex] = useAppState("pokedex", "gendex");
  const [, setAttackdex] = useAppState("pokedex", "attackdex");
  const [sortRegionalsExtra] = useAppState("settings", "sortRegionalsExtra");

  const [pokeLoading, setPokeLoading] = useState(true);
  const [attackLoading, setAttackLoading] = useState(false);

  useEffect(() => {
    const jsonUrl = `${import.meta.env.BASE_URL}pokedata/sprites/pokedexComplete.json`;

    fetch(jsonUrl)
    .then((res) => {
      if (!res.ok) throw new Error('Netzwerkfehler beim Laden der Pokedex-JSON');
      return res.json();
    })
    .then((data) => {
      setPokedex(data);
      setNamedex(new Namedex(data))
      setGenDex(new Gendex(data, sortRegionalsExtra))
      if (sortRegionalsExtra) GENERATIONS[GENERATION_REGIONAL_KEY] = GENERATION_REGIONAL_OBJ;
      setPokeLoading(false);
    })
    .catch((err) => {
      console.error('Fehler beim Laden der Pokedex-JSON:', err);
      setPokeLoading(false);
    });
  }, [sortRegionalsExtra]);

  useEffect(() => {
    if (pokeLoading) {
      setAttackLoading(true);
      const jsonUrl = `${import.meta.env.BASE_URL}pokedata/attackdex.json`;
      fetch(jsonUrl)
      .then((res) => {
        if (!res.ok) throw new Error('Netzwerkfehler beim Laden der Attack-JSON');
        return res.json();
      })
      .then((data) => {
        setAttackdex(new AttackDex(data));
        setAttackLoading(false);
      })
      .catch((err) => {
        console.error('Fehler beim Laden der Attackdex-JSON:', err);
        setAttackLoading(false);
      });
    }

  }, [pokeLoading]);

  return {
    pokeLoading,
    attackLoading,
    isLoading: pokeLoading || attackLoading
  }
}
