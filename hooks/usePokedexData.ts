import { useEffect, useState } from "react";
import { usePokemonList } from "./usePokemonList";
import { usePokemonSearch } from "./usePokemonSearch";
import { useTypeFilter } from "./useTypeFilter";

export function usePokedexData() {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const query = searchQuery.trim().toLowerCase();

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(timer);
  }, [query]);

  const list = usePokemonList();
  const { index, indexError, retryIndex } = useTypeFilter(selectedTypes);
  const filtering = selectedTypes.length > 0 || query.length > 0;
  const waiting = query !== debouncedQuery && query.length > 0;
  const search = usePokemonSearch(filtering && !waiting ? index : null, query);

  const handleTypeToggle = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type],
    );
  };

  const clearTypes = () => setSelectedTypes((prev) => (prev.length ? [] : prev));
  const onRefresh = () => {
    setSearchQuery("");
    clearTypes();
    list.refresh();
  };

  const dataToRender = filtering ? search.results : list.pokemons;
  const filterError = indexError || search.error;
  const busy = waiting || !index || search.loading || search.hasMore;

  return {
    dataToRender,
    totalResults: search.total,
    loading: list.loading && !filtering,
    loadingMore: filtering ? search.loading && search.results.length > 0 : list.loadingMore,
    refreshing: list.refreshing,
    error: filtering ? (filterError ? "Couldn’t load these results." : null) : list.error,
    isInitialLoading: filtering && busy && !filterError,
    canLoadMore: filtering ? search.hasMore : list.hasMore,
    searchQuery,
    setSearchQuery,
    selectedTypes,
    handleTypeToggle,
    clearTypes,
    filtering,
    handleLoadMore: filtering ? (filterError ? undefined : search.loadMore) : list.loadMore,
    onRefresh,
    retry: filtering ? (indexError ? retryIndex : search.loadMore) : list.refresh,
  };
}
