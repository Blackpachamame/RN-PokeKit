import MoveCard from "@/components/MoveCard/MoveCard";
import { useThemedStyles } from "@/hooks/useThemedStyles";
import { PokemonMove } from "@/types/pokemon";
import { useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import createMovesStyles from "./moves.styles";

const categories = ["all", "physical", "special", "status"] as const;
type Category = (typeof categories)[number];

export default function MovesTab({ moves, color }: { moves: PokemonMove[]; color: string }) {
  const styles = useThemedStyles(createMovesStyles);
  const available = categories.filter(
    (category) => category === "all" || moves.some((move) => move.category === category),
  );
  const [filter, setFilter] = useState<Category>("all");
  const visible = filter === "all" ? moves : moves.filter((move) => move.category === filter);

  if (!moves.length) {
    return (
      <View style={styles.emptyState}>
        <Text style={styles.heading}>No moves available</Text>
        <Text style={styles.emptyMessage}>No move data is available for this Pokémon.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={visible}
      keyExtractor={(item) => item.name}
      renderItem={({ item }) => <MoveCard {...item} />}
      contentContainerStyle={styles.list}
      ListHeaderComponent={
        <View>
          <View style={styles.header}>
            <Text accessibilityRole="header" style={styles.heading}>
              Level-up moves
            </Text>
            <Text accessibilityLiveRegion="polite" style={styles.count}>
              {visible.length} of {moves.length}
            </Text>
          </View>
          <View style={styles.options}>
            {available.map((category) => {
              const selected = filter === category;
              return (
                <Pressable
                  key={category}
                  accessibilityRole="button"
                  accessibilityLabel={category + " moves"}
                  accessibilityState={{ selected }}
                  onPress={() => setFilter(category)}
                  style={({ pressed }) => [
                    styles.option,
                    selected && styles.active,
                    pressed && { opacity: 0.72 },
                  ]}>
                  <Text style={[styles.label, selected && styles.activeLabel]}>{category}</Text>
                  {selected && <View style={[styles.marker, { backgroundColor: color }]} />}
                </Pressable>
              );
            })}
          </View>
        </View>
      }
      showsVerticalScrollIndicator={false}
    />
  );
}
