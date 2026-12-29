import { useRef } from "react";
import { GuessDifficultySelector } from "@/components/GuessGame/GuessDifficultySelector";
import { GuessInput } from "@/components/GuessGame/GuessInput";
import { GuessPokemonSilhouette } from "@/components/GuessGame/GuessPokemonSilhouette";
import { GuessStatsBar } from "@/components/GuessGame/GuessStatsBar";
import { ScreenHeader } from "@/components/ScreenHeader/ScreenHeader";
import { useGuessGame } from "@/hooks/useGuessGame";
import { useThemeColors } from "@/hooks/useThemedStyles";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function GuessScreen() {
  const colors = useThemeColors();
  const scroll = useRef<ScrollView>(null);

  const {
    difficulty,
    pokemon,
    gameState,
    inputValue,
    setInputValue,
    score,
    streak,
    record,
    bestStreak,
    silhouetteOpacity,
    revealScale,
    feedbackOpacity,
    shakeAnim,
    handleDifficultyChange,
    handleImageLoad,
    handleImageError,
    handleSubmit,
    handleSkip,
    handleNext,
  } = useGuessGame();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={["top", "bottom"]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView
          ref={scroll}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          onLayout={() => {
            if (gameState === "playing" && inputValue)
              scroll.current?.scrollToEnd({ animated: false });
          }}
          showsVerticalScrollIndicator={false}>
          <ScreenHeader title="Who's That Pokémon?" />
          <GuessDifficultySelector difficulty={difficulty} onSelect={handleDifficultyChange} />
          <View style={styles.stage}>
            <GuessStatsBar record={record} score={score} streak={streak} bestStreak={bestStreak} />
            <GuessPokemonSilhouette
              key={pokemon?.id}
              pokemon={pokemon}
              gameState={gameState}
              silhouetteOpacity={silhouetteOpacity}
              revealScale={revealScale}
              feedbackOpacity={feedbackOpacity}
              inputValue={inputValue}
              shakeAnim={shakeAnim}
              onLoad={handleImageLoad}
              onError={handleImageError}
              onRetry={handleNext}
            />
          </View>
          <GuessInput
            gameState={gameState}
            inputValue={inputValue}
            onChangeText={setInputValue}
            onFocus={() => scroll.current?.scrollToEnd({ animated: false })}
            onSubmit={handleSubmit}
            onSkip={handleSkip}
            onNext={handleNext}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: {
    width: "100%",
    maxWidth: 540,
    alignSelf: "center",
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  stage: { overflow: "hidden", borderRadius: 26 },
});
