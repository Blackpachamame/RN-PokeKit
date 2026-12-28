import { TypeBadge } from "@/components/TypeBadge/TypeBadge";
import { PokemonType } from "@/types/pokemon";
import { ScrollView, StyleSheet, View } from "react-native";

export const POKEMON_TYPES: readonly PokemonType[] = [
  "normal",
  "fire",
  "water",
  "electric",
  "grass",
  "ice",
  "fighting",
  "poison",
  "ground",
  "flying",
  "psychic",
  "bug",
  "rock",
  "ghost",
  "dragon",
  "dark",
  "steel",
  "fairy",
] as const;

type Props = {
  selectedTypes: string[];
  onTypeToggle: (type: string) => void;
};

export const TypeFilters = ({ selectedTypes, onTypeToggle }: Props) => {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        keyboardShouldPersistTaps="handled"
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {POKEMON_TYPES.map((type) => (
          <TypeBadge
            key={type}
            type={type}
            variant="chip"
            selected={selectedTypes.includes(type)}
            onPress={() => onTypeToggle(type)}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  scrollContent: {
    paddingRight: 16,
  },
});
