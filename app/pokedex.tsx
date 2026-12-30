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
import { ArrowUp } from "lucide-react-native";
import { useMemo, useRef, useState } from "react";
import { useReducedMotion } from "react-native-reanimated";
import { FlatList, Pressable, RefreshControl, Text, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

const Separator = () => <View style={{ height: 16 }} />;

const renderItem = ({ item }: { item: PokemonListItem }) => <PokemonCard pokemon={item} />;

export default function PokedexScreen() {
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();
  const reduceMotion = useReducedMotion();
  const listRef = useRef<FlatList<PokemonListItem>>(null);
  const headerHeight = useRef(0);
  const [showReturn, setShowReturn] = useState(false);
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
        ref={listRef}
        scrollEventThrottle={16}
        onScroll={({ nativeEvent }) => {
          const y = nativeEvent.contentOffset.y;
          setShowReturn(headerHeight.current > 0 && y >= headerHeight.current);
        }}
        data={dataToRender}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        ItemSeparatorComponent={Separator}
        renderItem={renderItem}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListHeaderComponent={
          <View
            onLayout={({ nativeEvent }) => {
              headerHeight.current = nativeEvent.layout.height;
            }}>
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
          </View>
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
        initialNumToRender={8}
        windowSize={8}
        updateCellsBatchingPeriod={16}
        keyboardShouldPersistTaps="handled"
      />
      {showReturn && dataToRender.length > 0 && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back to filters and navigation"
          onPress={() => listRef.current?.scrollToOffset({ offset: 0, animated: !reduceMotion })}
          style={({ pressed }) => [
            styles.returnButton,
            { bottom: insets.bottom + 14 },
            pressed && { opacity: 0.8 },
          ]}>
          <ArrowUp size={18} strokeWidth={2.6} color={colors.background} />
          <Text style={styles.returnText}>Filters</Text>
        </Pressable>
      )}
    </SafeAreaView>
  );
}
