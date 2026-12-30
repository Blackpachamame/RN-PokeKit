import { router } from "expo-router";
import { ArrowLeftRight } from "lucide-react-native";
import { Pressable, StyleSheet, Text } from "react-native";

interface CompareButtonProps {
  id: number;
  name: string;
  color: string;
  compact?: boolean;
}

export function CompareButton({ id, name, color, compact = false }: CompareButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={"Compare " + name}
      accessibilityHint="Opens Compare with this selection in the first slot"
      onPress={() => router.push({ pathname: "/compare", params: { first: String(id) } })}
      style={({ pressed }) => [
        styles.button,
        compact && styles.compact,
        pressed && { opacity: 0.65 },
      ]}>
      <ArrowLeftRight color={color} strokeWidth={2.5} size={compact ? 16 : 21} />
      {!compact && <Text style={[styles.label, { color }]}>Compare</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 5,
    paddingHorizontal: 6,
  },
  compact: { width: 44 },
  label: { fontSize: 13, fontWeight: "700" },
});
