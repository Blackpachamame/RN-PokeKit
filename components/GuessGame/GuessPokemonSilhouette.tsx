import { GameState } from "@/hooks/useGuessGame";
import { PokemonListItem } from "@/types/pokemon";
import { Image } from "expo-image";
import {
  ActivityIndicator,
  Animated,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { styles } from "./GuessGame.styles";
import { NightSky } from "./NightSky";

interface GuessPokemonSilhouetteProps {
  pokemon: PokemonListItem | null;
  gameState: GameState;
  silhouetteOpacity: Animated.Value;
  revealScale: Animated.Value;
  feedbackOpacity: Animated.Value;
  inputValue: string;
  shakeAnim: Animated.Value;
  onLoad: () => void;
  onError: () => void;
  onRetry: () => void;
}

export function GuessPokemonSilhouette({
  pokemon,
  gameState,
  silhouetteOpacity,
  revealScale,
  feedbackOpacity,
  inputValue,
  shakeAnim,
  onLoad,
  onError,
  onRetry,
}: GuessPokemonSilhouetteProps) {
  const { height } = useWindowDimensions();
  const revealed = gameState === "correct" || gameState === "wrong";
  const title =
    gameState === "correct" ? "Correct!" : inputValue.trim() ? "Not quite!" : "Revealed";
  const displayName = pokemon?.name.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <View style={[styles.scene, height < 620 && { aspectRatio: 1.45, minHeight: 190 }]}>
      <NightSky revealed={revealed} />
      {gameState === "error" ? (
        <View style={styles.problem}>
          <Text style={styles.problemText} accessibilityRole="alert">
            Couldn’t load this Pokémon
          </Text>
          <Pressable accessibilityRole="button" onPress={onRetry} style={styles.retry}>
            <Text style={styles.retryLabel}>Try again</Text>
          </Pressable>
        </View>
      ) : (
        <>
          {gameState === "loading" && (
            <ActivityIndicator accessibilityLabel="Loading Pokémon" color="#4832aa" size="large" />
          )}
          {pokemon && (
            <Animated.View
              accessible
              accessibilityLabel={revealed ? displayName : "Hidden Pokémon silhouette"}
              style={[styles.art, { transform: [{ scale: revealScale }] }]}>
              {revealed && (
                <Image source={pokemon.image} style={styles.sprite} contentFit="contain" />
              )}
              <Animated.View style={[StyleSheet.absoluteFill, { opacity: silhouetteOpacity }]}>
                <Image
                  source={pokemon.image}
                  contentFit="contain"
                  tintColor="#171633"
                  style={styles.sprite}
                  onLoad={onLoad}
                  onError={onError}
                />
              </Animated.View>
            </Animated.View>
          )}
          {revealed && (
            <Animated.View
              accessible
              accessibilityLiveRegion="polite"
              style={[
                styles.feedback,
                { opacity: feedbackOpacity, transform: [{ translateX: shakeAnim }] },
              ]}>
              <Text style={styles.result}>{title}</Text>
              <Text style={styles.answer} numberOfLines={2}>
                {displayName}
              </Text>
              {gameState === "wrong" && !!inputValue.trim() && (
                <Text numberOfLines={1} style={styles.guess}>
                  You guessed “{inputValue.trim()}”
                </Text>
              )}
            </Animated.View>
          )}
        </>
      )}
    </View>
  );
}
