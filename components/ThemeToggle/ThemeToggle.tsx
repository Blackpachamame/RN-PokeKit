import { useTheme } from "@/context/ThemeContext";
import { useThemeColors } from "@/hooks/useThemedStyles";
import { Moon, Sun } from "lucide-react-native";
import { Pressable, StyleSheet } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";

export function ThemeToggle() {
  const { resolvedTheme, toggleTheme } = useTheme();
  const colors = useThemeColors();
  const isDark = resolvedTheme === "dark";

  const sunRotation = useSharedValue(0);

  const handlePress = () => {
    if (isDark) {
      sunRotation.value = -180;
      sunRotation.value = withSpring(0);
    }
    toggleTheme();
  };

  const sunStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${sunRotation.value}deg` }],
  }));

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={isDark ? "Switch to light theme" : "Switch to dark theme"}
      onPress={handlePress}
      style={[styles.button, { backgroundColor: colors.card, borderColor: colors.border }]}>
      {isDark ? (
        <Moon size={20} color={colors.text} fill={colors.text} />
      ) : (
        <Animated.View style={sunStyle}>
          <Sun size={20} color={colors.text} />
        </Animated.View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
});
