import { GameState } from "@/hooks/useGuessGame";
import { useThemeColors } from "@/hooks/useThemedStyles";
import { ArrowRight } from "lucide-react-native";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { styles } from "./GuessGame.styles";

interface GuessInputProps {
  gameState: GameState;
  inputValue: string;
  onChangeText: (text: string) => void;
  onFocus: () => void;
  onSubmit: () => void;
  onSkip: () => void;
  onNext: () => void;
}

export function GuessInput({
  gameState,
  inputValue,
  onChangeText,
  onFocus,
  onSubmit,
  onSkip,
  onNext,
}: GuessInputProps) {
  const colors = useThemeColors();
  const [focused, setFocused] = useState(false);
  const playing = gameState === "playing";
  const revealed = gameState === "correct" || gameState === "wrong";
  const disabled = !revealed && (!playing || !inputValue.trim());

  if (!playing && !revealed) return null;
  return (
    <View style={styles.controls}>
      {playing && (
        <TextInput
          style={[
            styles.input,
            {
              color: colors.text,
              backgroundColor: colors.inputBackground,
              borderColor: focused ? colors.primary : colors.border,
            },
          ]}
          accessibilityLabel="Pokémon name"
          value={inputValue}
          onChangeText={onChangeText}
          onFocus={() => {
            setFocused(true);
            onFocus();
          }}
          onBlur={() => setFocused(false)}
          placeholder="Type the name…"
          placeholderTextColor={colors.textSecondary}
          autoCapitalize="none"
          autoCorrect={false}
          enablesReturnKeyAutomatically
          returnKeyType="done"
          maxLength={50}
          onSubmitEditing={onSubmit}
        />
      )}
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled }}
        onPress={revealed ? onNext : onSubmit}
        disabled={disabled}
        style={({ pressed }) => [
          styles.action,
          {
            backgroundColor: disabled ? colors.backgroundTertiary : pressed ? "#4832aa" : "#6041d9",
          },
        ]}>
        <Text style={[styles.actionLabel, { color: disabled ? colors.textSecondary : "#fff" }]}>
          {revealed ? "Next Pokémon" : "Submit guess"}
        </Text>
        <ArrowRight color={disabled ? colors.textSecondary : "#fff"} size={20} />
      </Pressable>
      {playing && (
        <Pressable accessibilityRole="button" onPress={onSkip} style={styles.skip}>
          <Text style={[styles.skipLabel, { color: colors.textSecondary }]}>
            I don&apos;t know, reveal
          </Text>
        </Pressable>
      )}
    </View>
  );
}
