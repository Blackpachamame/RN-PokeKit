import { Difficulty } from "@/hooks/useGuessGame";
import { useThemeColors } from "@/hooks/useThemedStyles";
import { Pressable, Text, View } from "react-native";
import { styles } from "./GuessGame.styles";

interface GuessDifficultySelectorProps {
  difficulty: Difficulty;
  onSelect: (diff: Difficulty) => void;
}

const modes = [
  { id: "easy", title: "Easy", range: "Gen 1 · 151" },
  { id: "hard", title: "Hard", range: "All · 1,025" },
] as const;

export function GuessDifficultySelector({ difficulty, onSelect }: GuessDifficultySelectorProps) {
  const colors = useThemeColors();
  return (
    <View style={[styles.modeRow, { backgroundColor: colors.inputBackground }]}>
      {modes.map(({ id, title, range }) => {
        const selected = id === difficulty;
        const ink = selected ? colors.textInverse : colors.text;
        return (
          <Pressable
            key={id}
            accessibilityRole="button"
            accessibilityLabel={title + ", " + range}
            accessibilityState={{ selected }}
            accessibilityHint={
              selected ? undefined : "Changing difficulty resets your score and streak"
            }
            onPress={() => onSelect(id)}
            style={[styles.mode, selected && { backgroundColor: colors.text }]}>
            <Text style={[styles.modeTitle, { color: ink }]}>{title}</Text>
            <Text style={[styles.range, { color: ink }]}>{range}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
