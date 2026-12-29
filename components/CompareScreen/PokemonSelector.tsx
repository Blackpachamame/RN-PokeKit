import { PokemonName } from "@/components/PokemonHeader/PokemonName";
import type { useCompare } from "@/hooks/useCompare";
import { useThemeColors } from "@/hooks/useThemedStyles";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Search, X } from "lucide-react-native";
import { useRef } from "react";
import { ActivityIndicator, Pressable, Text, TextInput, View } from "react-native";
import { createStyles } from "./CompareScreen.styles";
import { TypeLabel } from "./CompareWeaknesses";

type Slot = ReturnType<typeof useCompare>["a"];

export function PokemonSelector({
  side,
  slot,
  color,
  tint,
  active,
  focus,
}: {
  side: string;
  slot: Slot;
  color: string;
  tint: string;
  active: boolean;
  focus: () => void;
}) {
  const colors = useThemeColors();
  const styles = createStyles(colors);
  const input = useRef<TextInput>(null);
  const { pokemon, loading, query, clear, setQuery, error } = slot;
  const title = "Search Pokémon " + side;
  return (
    <View style={[styles.slot, { backgroundColor: tint }]}>
      <View style={[styles.marker, { backgroundColor: color }]} />
      <LinearGradient
        colors={[tint, colors.background + "66"]}
        style={[styles.portrait, pokemon && { justifyContent: "flex-start" }]}>
        <View pointerEvents="none" style={[styles.ring, { borderColor: color }]} />
        {pokemon ? (
          <>
            <Text style={[styles.number, { color }]}>#{String(pokemon.id).padStart(4, "0")}</Text>
            <Image source={pokemon.image} contentFit="contain" style={styles.avatar} />
            <PokemonName name={pokemon.name} color={colors.text} variant="compare" />
            <View style={styles.types}>
              {pokemon.types.map((type) => (
                <TypeLabel key={type} name={type} iconOnly />
              ))}
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={"Remove " + pokemon.name + " from " + side}
              style={styles.clear}
              onPress={() => {
                clear();
                focus();
              }}>
              <X color={colors.text} size={18} />
            </Pressable>
          </>
        ) : loading ? (
          <View style={styles.emptySlot}>
            <ActivityIndicator
              style={styles.ringContent}
              color={color}
              size="large"
              accessibilityLabel="Loading Pokémon"
            />
          </View>
        ) : (
          <Pressable
            onPress={() => input.current?.focus()}
            accessibilityRole="button"
            accessibilityLabel={"Choose Pokémon " + side}
            style={styles.emptySlot}>
            <View style={styles.ringContent}>
              <Search size={32} color={color} strokeWidth={2.5} />
            </View>
            <Text style={[styles.placeholderName, { color: colors.text }]}>
              {error ? "Try again" : "Pokémon " + side}
            </Text>
          </Pressable>
        )}
      </LinearGradient>
      {!pokemon && !loading && (
        <View
          style={[styles.search, { borderColor: active ? color : "transparent", borderWidth: 2 }]}>
          <TextInput
            selectTextOnFocus
            ref={input}
            style={styles.input}
            accessibilityLabel={title}
            placeholder="Search"
            placeholderTextColor={colors.textSecondary}
            value={query}
            onChangeText={(text) => {
              focus();
              setQuery(text);
            }}
            onFocus={focus}
            autoCorrect={false}
            autoCapitalize="none"
            returnKeyType="search"
            onSubmitEditing={() => {
              if (slot.results.length === 1) slot.select(slot.results[0].id);
            }}
            maxLength={50}
          />
        </View>
      )}
    </View>
  );
}
