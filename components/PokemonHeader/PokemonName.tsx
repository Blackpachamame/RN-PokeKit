import { StyleSheet, Text, View } from "react-native";

interface NameProps {
  name: string;
  color: string;
  variant: "card" | "header" | "compare";
}

export function PokemonName({ name, color, variant }: NameProps) {
  // La API entrega la especie seguida de la descripción de la forma.
  const words = name.trim().split(/\s+/);
  const separate = words.length > 2;
  const centered = variant === "compare";
  return (
    <View
      accessible
      accessibilityRole={variant === "header" ? "header" : undefined}
      accessibilityLabel={name}
      style={[styles.block, centered && styles.compareBlock]}>
      <Text style={[styles.text, styles[variant], { color }, centered && styles.center]}>
        {separate ? words[0] : name}
      </Text>
      {separate && (
        <Text
          style={[
            styles.text,
            variant === "header" ? styles.subtitle : styles.caption,
            { color },
            centered && styles.center,
          ]}>
          {words.slice(1).join(" ")}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  block: { maxWidth: "100%", minWidth: 0 },
  text: { fontWeight: "800", textTransform: "capitalize", flexShrink: 1 },
  compareBlock: { minHeight: 40, alignItems: "center", justifyContent: "center", flexGrow: 1 },
  center: { textAlign: "center" },
  card: { fontSize: 20, lineHeight: 22, letterSpacing: -0.4 },
  header: { fontSize: 32, lineHeight: 38, letterSpacing: -0.6 },
  compare: { fontSize: 17, letterSpacing: -0.4 },
  subtitle: { fontSize: 17, lineHeight: 21, fontWeight: "600" },
  caption: { fontSize: 14, fontWeight: "500", lineHeight: 18 },
});
