import { useThemeColors } from "@/hooks/useThemedStyles";
import { X } from "lucide-react-native";
import { useMemo } from "react";
import { Pressable, Text, View } from "react-native";
import { createStyles } from "./PokedexScreen.styles";

interface PokedexResultCounterProps {
  selectedTypes: string[];
  totalResults: number;
  onClearTypes: () => void;
}

export function PokedexResultCounter({
  selectedTypes,
  totalResults,
  onClearTypes,
}: PokedexResultCounterProps) {
  const colors = useThemeColors();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const typeNames = selectedTypes.map((type) => type[0].toUpperCase() + type.slice(1));

  return (
    <View style={styles.resultCounter}>
      <Text accessibilityLiveRegion="polite" style={styles.resultCounterText}>
        {totalResults} {totalResults === 1 ? "result" : "results"}
        {typeNames.length > 0 && (
          <Text style={styles.typeNames}> · {typeNames.join(" or ")}</Text>
        )}
      </Text>
      {typeNames.length > 0 && (
        <Pressable
          accessibilityRole="button"
          onPress={onClearTypes}
          style={styles.clearTypes}>
          <X size={16} color={colors.text} />
          <Text style={styles.clearTypesText}>Clear types</Text>
        </Pressable>
      )}
    </View>
  );
}
