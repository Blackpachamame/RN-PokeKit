import { typeContrast } from "@/utils/typeContrast";
import { useThemeColors } from "@/hooks/useThemedStyles";
import { pokemonTypeColors } from "@/utils/pokemonColors";
import { pokemonTypeIcons } from "@/utils/pokemonTypeIcons";
import { StyleSheet, Text, View } from "react-native";

export function TypeLabel({ type }: { type: string }) {
  const colors = useThemeColors();
  const Icon = pokemonTypeIcons[type];
  const color = pokemonTypeColors[type] ?? colors.textSecondary;
  const ink = typeContrast(color);
  return (
    <View style={[styles.label, { backgroundColor: colors.card }]}>
      <View style={[styles.icon, { backgroundColor: color }]}>
        {Icon && <Icon width={12} height={12} fill={ink} color={ink} />}
      </View>
      <Text style={[styles.name, { color: colors.text }]}>{type}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderRadius: 14,
    padding: 2,
    paddingRight: 8,
    alignSelf: "flex-start",
  },
  icon: { width: 20, height: 20, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  name: { textTransform: "capitalize", fontWeight: "600", fontSize: 12 },
});
