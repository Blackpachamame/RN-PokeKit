import type { PokemonListIndex } from "@/types/pokemon";
import { useLocalSearchParams } from "expo-router";
import { useFavorites } from "@/context/FavoritesContext";
import { createStyles, useSides } from "@/components/CompareScreen/CompareScreen.styles";
import { CompareStats } from "@/components/CompareScreen/CompareStats";
import { CompareWeaknesses } from "@/components/CompareScreen/CompareWeaknesses";
import { PokemonSelector } from "@/components/CompareScreen/PokemonSelector";
import { ScreenHeader } from "@/components/ScreenHeader/ScreenHeader";
import { CompareSlot, useCompare } from "@/hooks/useCompare";
import { useThemeColors } from "@/hooks/useThemedStyles";
import { pokemonArtwork } from "@/services/pokeapi";
import { Image } from "expo-image";
import { ChevronRight } from "lucide-react-native";
import { useState } from "react";
import { ActivityIndicator, Keyboard, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const pairs = [
  [
    { id: 7, name: "Squirtle" },
    { id: 4, name: "Charmander" },
  ],
  [
    { id: 25, name: "Pikachu" },
    { id: 133, name: "Eevee" },
  ],
  [
    { id: 150, name: "Mewtwo" },
    { id: 151, name: "Mew" },
  ],
];

export default function CompareScreen() {
  const colors = useThemeColors();
  const styles = createStyles(colors);
  const sides = useSides();
  const { first } = useLocalSearchParams<{ first?: string }>();
  const id = Number(first);
  const initialId = Number.isSafeInteger(id) && id > 0 && id <= 1025 ? id : null;
  const { favorites } = useFavorites();
  const { a, b, loading, error, retry } = useCompare(initialId);
  const [active, setActive] = useState<CompareSlot>("a");
  const current = a.pokemon ?? b.pokemon;
  const partners = current && !(a.pokemon && b.pokemon)
    ? favorites.filter((item) => item.id !== current.id)
    : [];
  const side = a.pokemon ? "b" : b.pokemon ? "a" : active;
  const selected = side === "a" ? a : b;
  const choose = (id: number) => {
    Keyboard.dismiss();
    selected.select(id);
    setActive(side === "a" ? "b" : "a");
  };

  const renderCandidate = (item: PokemonListIndex) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={"Compare with " + item.name}
      key={item.id}
      onPress={() => choose(item.id)}
      style={({ pressed }) => [
        styles.match,
        pressed && { backgroundColor: colors.backgroundTertiary },
      ]}>
      <Image
        source={item.image ?? pokemonArtwork(item.id)}
        style={styles.icon}
        contentFit="contain"
      />
      <Text style={styles.meta}>#{String(item.id).padStart(4, "0")}</Text>
      <Text style={[styles.item, { flex: 1 }]}>{item.name}</Text>
      <ChevronRight size={18} color={colors.textSecondary} />
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.page} edges={["top", "bottom"]}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
        showsVerticalScrollIndicator={false}>
        <ScreenHeader title="Compare" />
        <View style={styles.matchup}>
          <PokemonSelector
            side="A"
            slot={a}
            {...sides[0]}
            active={side === "a" && !!a.query}
            focus={() => setActive("a")}
          />
          <PokemonSelector
            side="B"
            slot={b}
            {...sides[1]}
            active={side === "b" && !!b.query}
            focus={() => setActive("b")}
          />
          <View style={styles.vs} pointerEvents="none">
            <Text style={styles.vsText}>VS</Text>
          </View>
        </View>
        {a.pokemon && b.pokemon ? (
          <>
            <CompareStats pokemonA={a.pokemon} pokemonB={b.pokemon} />
            <CompareWeaknesses pokemonA={a.pokemon} pokemonB={b.pokemon} />
          </>
        ) : loading || a.loading || b.loading ? (
          <ActivityIndicator style={{ marginTop: 25 }} color={colors.textSecondary} />
        ) : error ? (
          <Pressable accessibilityRole="button" onPress={retry}>
            <Text style={styles.hint}>Search unavailable. Tap to retry.</Text>
          </Pressable>
        ) : selected.query.trim() && !selected.pokemon ? (
          <View>
            {selected.results.length === 0 && (
              <Text accessibilityLiveRegion="polite" style={styles.hint}>
                No matches. Try a name or number.
              </Text>
            )}
            {selected.results.map(renderCandidate)}
          </View>
        ) : !a.pokemon && !b.pokemon ? (
          <View>
            <Text style={styles.hint}>
              Search by name or number to compare stats and weaknesses.
            </Text>
            <Text
              accessibilityRole="header"
              style={[styles.heading, { marginTop: 6, marginBottom: 0 }]}>
              Quick matchups
            </Text>
            {pairs.map(([first, second]) => (
              <Pressable
                key={first.id}
                accessibilityRole="button"
                accessibilityLabel={first.name + " vs " + second.name}
                style={({ pressed }) => [
                  styles.match,
                  pressed && { backgroundColor: colors.backgroundTertiary },
                ]}
                onPress={() => {
                  Keyboard.dismiss();
                  a.select(first.id);
                  b.select(second.id);
                }}>
                <Image source={pokemonArtwork(first.id)} style={styles.icon} contentFit="contain" />
                <Text style={[styles.item, { flex: 1, textAlign: "right" }]}>{first.name}</Text>
                <Text style={styles.meta}>vs</Text>
                <Text style={[styles.item, { flex: 1 }]}>{second.name}</Text>
                <Image
                  source={pokemonArtwork(second.id)}
                  style={styles.icon}
                  contentFit="contain"
                />
              </Pressable>
            ))}
          </View>
        ) : (
          <View>
            <Text style={styles.hint}>Select a second Pokémon to compare.</Text>
            {partners.length > 0 && (
              <>
                <Text accessibilityRole="header" style={[styles.heading, { marginTop: 0 }]}>
                  From favorites
                </Text>
                {partners.map(renderCandidate)}
              </>
            )}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
