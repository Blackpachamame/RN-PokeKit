import {
  fetchPokemonByIdLight,
  fetchPokemonIndex,
  fetchPokemonStats,
  fetchWeaknessesForTypes,
} from "@/services/pokeapi";
import { PokemonListIndex, PokemonListItem, PokemonStat } from "@/types/pokemon";
import { useEffect, useState } from "react";

export type CompareSlot = "a" | "b";

export type ComparePokemon = PokemonListItem & {
  weaknesses: string[];
  stats: PokemonStat[];
};

function useSlot(index: PokemonListIndex[]) {
  const [query, setQuery] = useState("");
  const [pokemon, setPokemon] = useState<ComparePokemon | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const term = query.trim().toLowerCase();
  const number = /^#?\d+$/.test(term) ? Number(term.replace("#", "")) : null;
  const results: PokemonListIndex[] = [];
  if (term) {
    const exact = number === null ? null : index.find((item) => item.id === number);
    if (exact) results.push(exact);
    for (const item of index) {
      if (results.length === 6) break;
      if (
        item.id !== number &&
        (item.name.toLowerCase().includes(term) || String(item.id).includes(term))
      ) {
        results.push(item);
      }
    }
  }

  const select = async (id: number) => {
    if (loading) return;
    setLoading(true);
    setError(false);
    setQuery("");
    try {
      const [item, weaknesses, stats] = await Promise.all([
        fetchPokemonByIdLight(id),
        fetchWeaknessesForTypes(id),
        fetchPokemonStats(id),
      ]);
      if (item) setPokemon({ ...item, weaknesses, stats });
      else setError(true);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const clear = () => {
    setPokemon(null);
    setQuery("");
    setError(false);
  };

  return { query, setQuery, results, pokemon, loading, error, select, clear };
}

export function useCompare() {
  const [index, setIndex] = useState<PokemonListIndex[]>([]);
  const [loading, setLoading] = useState(true);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchPokemonIndex()
      .then((list) => {
        if (active) setIndex(list);
      })
      .catch(() => {
        if (active) setIndex([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [attempt]);

  const a = useSlot(index);
  const b = useSlot(index);
  return { a, b, loading, error: !loading && !index.length, retry: () => setAttempt((v) => v + 1) };
}
