import { fetchPokemonIndex, fetchPokemonsByType } from "@/services/pokeapi";
import { PokemonListIndex } from "@/types/pokemon";
import { POKEMON_TYPE_IDS } from "@/utils/pokemonTypes";
import { useEffect, useRef, useState } from "react";

// Cada índice es ligero. Las fichas completas se piden solo para la página visible.
export function useTypeFilter(selectedTypes: string[]) {
  const cache = useRef(new Map<string, Promise<PokemonListIndex[]>>());
  const [loaded, setLoaded] = useState<{
    types: string[];
    index: PokemonListIndex[] | null;
  }>();
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setLoaded(undefined);

    function loadIndex(type: string) {
      const cached = cache.current.get(type);
      if (cached) return cached;

      const source =
        type === "all" ? fetchPokemonIndex() : fetchPokemonsByType(POKEMON_TYPE_IDS[type]);
      const request = source.catch((err) => {
        cache.current.delete(type);
        throw err;
      });
      cache.current.set(type, request);
      return request;
    }

    // Varios tipos significan cualquiera de ellos. Un Pokémon de dos tipos cuenta una vez.
    const sources = selectedTypes.length ? selectedTypes : ["all"];
    Promise.all(sources.map(loadIndex))
      .then((groups) => {
        if (!active) return;
        const unique = new Map<number, PokemonListIndex>();
        for (const group of groups) {
          for (const pokemon of group) unique.set(pokemon.id, pokemon);
        }
        const index = [...unique.values()].sort((a, b) => a.id - b.id);
        setLoaded({ types: selectedTypes, index });
      })
      .catch(() => {
        if (active) setLoaded({ types: selectedTypes, index: null });
      });

    return () => {
      active = false;
    };
  }, [selectedTypes, attempt]);

  const current = loaded?.types === selectedTypes ? loaded : undefined;
  return {
    index: current?.index ?? null,
    indexError: current?.index === null,
    retryIndex: () => setAttempt((prev) => prev + 1),
  };
}
