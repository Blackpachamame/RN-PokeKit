import { useReducedMotion } from "react-native-reanimated";
import { fetchRandomPokemon } from "@/services/pokeapi";
import { PokemonListItem } from "@/types/pokemon";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Haptics from "expo-haptics";
import { useCallback, useEffect, useRef, useState } from "react";
import { Animated, Keyboard } from "react-native";

// Tipos
export type Difficulty = "easy" | "hard";
export type GameState = "loading" | "playing" | "correct" | "wrong" | "error";

// Helpers
const STORAGE_KEYS = {
  record: "guess_record",
  bestStreak: "guess_best_streak",
};

const MAX_RETRIES = 3;

export function normalize(str: string): string {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[-\s]/g, "");
}

// Hook
export function useGuessGame() {
  const reduceMotion = useReducedMotion();
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const [pokemon, setPokemon] = useState<PokemonListItem | null>(null);
  const [gameState, setGameState] = useState<GameState>("loading");
  const [inputValue, setInputValue] = useState("");
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [record, setRecord] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);

  const silhouetteOpacity = useRef(new Animated.Value(1)).current;
  const revealScale = useRef(new Animated.Value(0.85)).current;
  const feedbackOpacity = useRef(new Animated.Value(0)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    (async () => {
      const [savedRecord, savedBestStreak] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.record),
        AsyncStorage.getItem(STORAGE_KEYS.bestStreak),
      ]);
      if (savedRecord) setRecord(Number(savedRecord));
      if (savedBestStreak) setBestStreak(Number(savedBestStreak));
    })();
  }, []);

  const saveRecord = useCallback(async (value: number) => {
    setRecord(value);
    await AsyncStorage.setItem(STORAGE_KEYS.record, String(value));
  }, []);

  const saveBestStreak = useCallback(async (value: number) => {
    setBestStreak(value);
    await AsyncStorage.setItem(STORAGE_KEYS.bestStreak, String(value));
  }, []);

  const animateReveal = useCallback(() => {
    if (reduceMotion) {
      revealScale.setValue(1);
      feedbackOpacity.setValue(1);
      silhouetteOpacity.setValue(0);
      return;
    }
    Animated.parallel([
      Animated.timing(silhouetteOpacity, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.spring(revealScale, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(feedbackOpacity, {
        toValue: 1,
        duration: 300,
        delay: 150,
        useNativeDriver: true,
      }),
    ]).start();
  }, [silhouetteOpacity, revealScale, feedbackOpacity, reduceMotion]);

  const animateShake = useCallback(() => {
    if (reduceMotion) return;
    shakeAnim.setValue(0);

    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 15, duration: 40, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -15, duration: 40, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 10, duration: 40, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 40, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 40, useNativeDriver: true }),
    ]).start(() => shakeAnim.setValue(0));
  }, [shakeAnim, reduceMotion]);

  // Cargar pokémon con límite de reintentos
  const round = useRef<symbol | null>(null);
  const loadPokemon = useCallback(async () => {
    const turn = Symbol();
    round.current = turn;
    setGameState("loading");
    setInputValue("");
    setPokemon(null);
    shakeAnim.setValue(0);
    silhouetteOpacity.setValue(1);
    revealScale.setValue(0.85);
    feedbackOpacity.setValue(0);

    for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
      try {
        const next = await fetchRandomPokemon(difficulty);
        if (turn !== round.current) return;
        setPokemon(next);
        return;
      } catch {
        if (turn !== round.current) return;
      }
    }
    setGameState("error");
  }, [difficulty, silhouetteOpacity, revealScale, feedbackOpacity, shakeAnim]);

  useEffect(() => {
    loadPokemon();
    return () => {
      round.current = null;
    };
  }, [loadPokemon]);

  const handleImageLoad = () => {
    setGameState((state) => (state === "loading" ? "playing" : state));
  };
  const handleImageError = () => {
    setGameState((state) => (state === "loading" ? "error" : state));
  };

  const handleDifficultyChange = useCallback(
    (diff: Difficulty) => {
      if (diff === difficulty) return;
      setDifficulty(diff);
      setScore(0);
      setStreak(0);
    },
    [difficulty],
  );

  const handleSubmit = useCallback(() => {
    if (!pokemon || gameState !== "playing" || !inputValue.trim()) return;
    Keyboard.dismiss();

    const isCorrect = normalize(inputValue.trim()) === normalize(pokemon.name);

    if (isCorrect) {
      const newScore = score + 1;
      const newStreak = streak + 1;
      setScore(newScore);
      setStreak(newStreak);
      setGameState("correct");
      if (newScore > record) saveRecord(newScore);
      if (newStreak > bestStreak) saveBestStreak(newStreak);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      setStreak(0);
      setGameState("wrong");
      animateShake();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }

    animateReveal();
  }, [
    pokemon,
    gameState,
    inputValue,
    score,
    streak,
    record,
    bestStreak,
    animateShake,
    animateReveal,
    saveRecord,
    saveBestStreak,
  ]);

  const handleSkip = useCallback(() => {
    if (gameState !== "playing") return;
    Keyboard.dismiss();
    setStreak(0);
    setGameState("wrong");
    setInputValue("");
    animateReveal();
  }, [animateReveal, gameState]);

  const handleNext = useCallback(() => {
    loadPokemon();
  }, [loadPokemon]);

  return {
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
  };
}
