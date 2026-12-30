import { fetchPokemonByIdLight } from "@/services/pokeapi";
import { PokemonListIndex, PokemonListItem } from "@/types/pokemon";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const ITEMS_PER_BATCH = 20;

function matchesQuery(pokemon: PokemonListIndex, query: string) {
  // Admitir el número tal como se muestra en las tarjetas, además de la búsqueda parcial.
  if (/^(#\d+|0\d+)$/.test(query)) return pokemon.id === Number(query.replace("#", ""));
  return pokemon.name.toLowerCase().includes(query) || String(pokemon.id).includes(query);
}

export function usePokemonSearch(index: PokemonListIndex[] | null, query: string) {
  const [results, setResults] = useState<PokemonListItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const request = useRef<Promise<(PokemonListItem | null)[]> | null>(null);

  const matches = useMemo(
    () => (query ? index?.filter((pokemon) => matchesQuery(pokemon, query)) : index),
    [index, query],
  );

  const loadPage = useCallback(async (page: PokemonListIndex[]) => {
    if (request.current) return;
    setLoading(true);
    setError(false);

    const pending = Promise.all(page.map(({ id }) => fetchPokemonByIdLight(id)));
    request.current = pending;
    const items = await pending;
    if (request.current !== pending) return;
    request.current = null;

    // Reintentar la página completa si faltó una ficha, sin saltar ni repetir posiciones.
    const valid = items.filter((item) => item !== null);
    if (valid.length !== items.length) {
      setError(true);
    } else {
      setResults((prev) => prev.concat(valid));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    setResults([]);
    setError(false);
    setLoading(false);
    if (matches?.length) loadPage(matches.slice(0, ITEMS_PER_BATCH));

    return () => {
      request.current = null;
    };
  }, [matches, loadPage]);

  const total = matches?.length ?? 0;
  const hasMore = results.length < total;
  const loadMore = () => {
    if (!matches || loading || !hasMore) return;
    loadPage(matches.slice(results.length, results.length + ITEMS_PER_BATCH));
  };

  return { results, total, loading, error, hasMore, loadMore };
}
