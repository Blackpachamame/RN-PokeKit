import { typeContrast } from "@/utils/typeContrast";
import { useThemedStyles } from "@/hooks/useThemedStyles";
import { PokemonMove } from "@/types/pokemon";
import { pokemonTypeColors } from "@/utils/pokemonColors";
import { pokemonTypeIcons } from "@/utils/pokemonTypeIcons";
import { Text, View } from "react-native";
import { createMoveCardStyles } from "./styles";

export default function MoveCard({
  name,
  type,
  category,
  power,
  accuracy,
  pp,
  levelLearnedAt,
}: PokemonMove) {
  const styles = useThemedStyles(createMoveCardStyles);
  const color = pokemonTypeColors[type] ?? "#64748b";
  const ink = typeContrast(color);
  const Icon = pokemonTypeIcons[type];
  const title = name.replace(/-/g, " ");
  const metrics = [
    ["Power", power],
    ["Accuracy", accuracy === null ? null : accuracy + "%"],
    ["PP", pp],
  ] as const;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={[styles.symbol, { backgroundColor: color }]}>
          {Icon && <Icon width={20} height={20} color={ink} fill={ink} />}
        </View>
        <View style={styles.identity}>
          <Text style={styles.name}>{title}</Text>
          <Text style={styles.category}>
            {type} · {category}
          </Text>
        </View>
        {levelLearnedAt !== null && (
          <Text style={styles.level} accessibilityLabel={"Learned at level " + levelLearnedAt}>
            Lv. {levelLearnedAt}
          </Text>
        )}
      </View>
      <View style={styles.metrics}>
        {metrics.map(([label, value], i) => (
          <View
            key={label}
            accessible
            accessibilityLabel={label + ", " + (value ?? "not listed")}
            style={[styles.metric, i !== 0 && styles.divider]}>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.value}>{value ?? "—"}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
