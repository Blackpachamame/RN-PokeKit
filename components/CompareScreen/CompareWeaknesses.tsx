import { ComparePokemon } from "@/hooks/useCompare";
import { useThemeColors } from "@/hooks/useThemedStyles";
import { pokemonTypeColors } from "@/utils/pokemonColors";
import { pokemonTypeIcons } from "@/utils/pokemonTypeIcons";
import { Text, View } from "react-native";
import { createStyles, useSides } from "./CompareScreen.styles";

export function TypeLabel({ name, iconOnly = false }: { name: string; iconOnly?: boolean }) {
  const colors = useThemeColors();
  const Icon = pokemonTypeIcons[name];
  const styles = createStyles(colors);
  const icon = (
    <View
      accessible={iconOnly}
      accessibilityRole={iconOnly ? "image" : undefined}
      accessibilityLabel={iconOnly ? name : undefined}
      style={[styles.typeIcon, { backgroundColor: pokemonTypeColors[name] }]}>
      {Icon && <Icon width={13} height={13} fill="#fff" color="#fff" />}
    </View>
  );
  if (iconOnly) return icon;

  return (
    <View accessible accessibilityLabel={name} style={styles.pill}>
      {icon}
      <Text style={styles.type}>{name}</Text>
    </View>
  );
}

export function CompareWeaknesses({
  pokemonA,
  pokemonB,
}: {
  pokemonA: ComparePokemon;
  pokemonB: ComparePokemon;
}) {
  const colors = useThemeColors();
  const styles = createStyles(colors);
  const sides = useSides();
  const shared = pokemonA.weaknesses.filter((type) => pokemonB.weaknesses.includes(type));
  return (
    <View style={styles.weaknessSection}>
      <Text accessibilityRole="header" style={[styles.heading, { marginTop: 0 }]}>
        Weaknesses
      </Text>
      {shared.length > 0 && (
        <View style={[styles.row, { justifyContent: "flex-start", flexWrap: "wrap" }]}>
          <Text style={styles.link}>Shared</Text>
          {shared.map((type) => (
            <TypeLabel key={type} name={type} />
          ))}
        </View>
      )}
      <View style={styles.weaknessPair}>
        {[pokemonA, pokemonB].map((member, i) => (
          <View key={i} style={styles.column}>
            <Text style={[styles.item, { color: sides[i].color }]}>{member.name}</Text>
            {member.weaknesses.map((type) => (
              <TypeLabel key={type} name={type} />
            ))}
            {!member.weaknesses.length && <Text style={styles.meta}>No data</Text>}
          </View>
        ))}
      </View>
    </View>
  );
}
