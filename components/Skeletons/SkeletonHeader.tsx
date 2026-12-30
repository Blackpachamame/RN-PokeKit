import { HeaderFrame } from "@/components/PokemonHeader/HeaderFrame";
import { styles as header } from "@/components/PokemonHeader/styles";
import { useThemeColors } from "@/hooks/useThemedStyles";
import { memo, useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";

export const SkeletonHeader = memo(() => {
  const shimmerAnim = useRef(new Animated.Value(0)).current;
  const colors = useThemeColors();

  useEffect(() => {
    const shimmer = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerAnim, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(shimmerAnim, {
          toValue: 0,
          duration: 1200,
          useNativeDriver: true,
        }),
      ]),
    );

    shimmer.start();
    return () => shimmer.stop();
  }, [shimmerAnim]);

  const opacity = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  const placeholder = { opacity, backgroundColor: colors.skeletonHighlight };
  return (
    <HeaderFrame colors={[colors.skeleton, colors.backgroundSecondary, colors.skeleton]}>
      <View style={header.topRow}>
        <Animated.View style={[styles.circle, placeholder]} />
        <Animated.View style={[styles.number, placeholder]} />
        <View style={header.actions}>
          <Animated.View style={[styles.circle, placeholder]} />
          <Animated.View style={[styles.circle, placeholder]} />
        </View>
      </View>
      <View style={header.titleBlock}>
        <Animated.View style={[styles.name, placeholder]} />
      </View>
      <View style={header.types}>
        <Animated.View style={[styles.type, placeholder]} />
        <Animated.View style={[styles.type, placeholder]} />
      </View>
      <View style={header.imageContainer}>
        <Animated.View style={[header.image, styles.preview, placeholder]} />
      </View>
    </HeaderFrame>
  );
});

SkeletonHeader.displayName = "SkeletonHeader";

const styles = StyleSheet.create({
  circle: { width: 24, height: 24, borderRadius: 12, marginHorizontal: 10 },
  number: {
    position: "absolute",
    height: 18,
    width: 60,
    left: "50%",
    marginLeft: -30,
    borderRadius: 6,
  },
  name: { width: "65%", height: 32, borderRadius: 8 },
  type: { width: 90, height: 30, borderRadius: 15 },
  preview: { borderRadius: 90, transform: [{ scale: 0.86 }] },
});
