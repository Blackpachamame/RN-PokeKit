import { useThemeColors } from "@/hooks/useThemedStyles";
import { Image } from "expo-image";
import { ImageOff } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { styles } from "./styles";

function UnavailableArtwork() {
  const colors = useThemeColors();
  return (
    <View style={styles.unavailable}>
      <ImageOff size={26} color={colors.text} />
      <Text style={[styles.message, { color: colors.text }]}>No image</Text>
    </View>
  );
}

export function CardArtwork({ uri, onError }: { uri?: string; onError: () => void }) {
  const progress = useSharedValue(0);
  const placeholder = useAnimatedStyle(() => ({ opacity: 1 - progress.value }));
  const illustration = useAnimatedStyle(() => ({ opacity: progress.value }));

  return (
    <View style={styles.artwork}>
      {!uri ? (
        <UnavailableArtwork />
      ) : (
        <>
          <Animated.View accessible={false} style={[ball.shell, placeholder]}>
            <View style={ball.top} />
            <View style={ball.center} />
          </Animated.View>
          <Animated.View style={[StyleSheet.absoluteFill, illustration]}>
            <Image
              accessible={false}
              source={{ uri }}
              style={styles.image}
              contentFit="contain"
              onLoad={() => {
                progress.value = withTiming(1, { duration: 220 });
              }}
              onError={onError}
            />
          </Animated.View>
        </>
      )}
    </View>
  );
}

const ball = StyleSheet.create({
  shell: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 4,
    borderColor: "#172039",
    backgroundColor: "#fff",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    transform: [{ rotate: "-18deg" }],
  },
  top: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 26,
    backgroundColor: "#F4495E",
    borderBottomColor: "#172039",
    borderBottomWidth: 4,
  },
  center: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderColor: "#172039",
    borderWidth: 4,
    backgroundColor: "#fff",
  },
});
