import {
  ErrorState,
  LoadingMoreFooter,
  NoResultsState,
  SearchingState,
} from "@/components/EmptyStates/EmptyStates";
import { EndOfListMessage } from "@/components/EndOfListMessage/EndOfListMessage";
import { PokedexResultCounter } from "@/components/PokedexScreen/PokedexResultCounter";
import { createStyles } from "@/components/PokedexScreen/PokedexScreen.styles";
import PokemonCard from "@/components/PokemonCard/PokemonCard";
import { ScreenHeader } from "@/components/ScreenHeader/ScreenHeader";
import SearchBar from "@/components/SearchBar/SearchBar";
import { SkeletonList } from "@/components/Skeletons/SkeletonList";
import { SkeletonTypeFilters } from "@/components/Skeletons/SkeletonTypeFilters";
import { TypeFilters } from "@/components/TypeFilters/TypeFilters";
import { usePokedexData } from "@/hooks/usePokedexData";
import { useThemeColors } from "@/hooks/useThemedStyles";
import { PokemonListItem } from "@/types/pokemon";
import { router } from "expo-router";
import { useMemo } from "react";
import { FlatList, Pressable, RefreshControl, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Separator = () => <View style={{ height: 16 }} />;

const renderItem = ({ item }: { item: PokemonListItem }) => (
  <Pressable onPress={() => router.push(`/pokemon/${item.id}`)}>
    <PokemonCard pokemon={item} />
  </Pressable>
);

export default function PokedexScreen() {
  const colors = useThemeColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const {
    dataToRender,
    totalResults,
    loading,
    loadingMore,
    refreshing,
    error,
    isInitialLoading,
    canLoadMore,
    searchQuery,
    setSearchQuery,
    filtering,
    selectedTypes,
    handleTypeToggle,
    clearTypes,
    handleLoadMore,
    onRefresh,
    retry,
  } = usePokedexData();

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <FlatList
        data={dataToRender}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        ItemSeparatorComponent={Separator}
        renderItem={renderItem}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListHeaderComponent={
          <>
            <ScreenHeader title="Pokédex" />
            <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
            {loading ? (
              <SkeletonTypeFilters />
            ) : (
              <TypeFilters selectedTypes={selectedTypes} onTypeToggle={handleTypeToggle} />
            )}
            {filtering && dataToRender.length > 0 && (
              <PokedexResultCounter
                selectedTypes={selectedTypes}
                totalResults={totalResults}
                onClearTypes={clearTypes}
              />
            )}
          </>
        }
        ListEmptyComponent={() => {
          if (loading) return <SkeletonList count={8} />;
          if (error) return <ErrorState error={error} onRetry={retry} />;
          if (isInitialLoading) return <SearchingState />;
          if (filtering) {
            return (
              <NoResultsState
                selectedTypes={selectedTypes}
                onClearTypes={clearTypes}
                onClearSearch={() => setSearchQuery("")}
              />
            );
          }
          return null;
        }}
        ListFooterComponent={() => {
          if (error && dataToRender.length > 0) return <ErrorState error={error} onRetry={retry} />;
          if (loadingMore) return <LoadingMoreFooter />;
          if (!canLoadMore && dataToRender.length > 0) return <EndOfListMessage />;
          return null;
        }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={["#6390F0"]}
            tintColor="#6390F0"
          />
        }
        removeClippedSubviews
        maxToRenderPerBatch={10}
        windowSize={10}
        keyboardShouldPersistTaps="handled"
      />
    </SafeAreaView>
  );
}
