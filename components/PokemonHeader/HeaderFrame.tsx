import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { ComponentProps, ReactNode } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { styles } from "./styles";

export function HeaderFrame({
  colors,
  children,
}: {
  colors: ComponentProps<typeof LinearGradient>["colors"];
  children: ReactNode;
}) {
  const { top } = useSafeAreaInsets();
  return (
    <LinearGradient
      colors={colors}
      style={[styles.container, { paddingTop: top + 6, minHeight: top + 356 }]}
      start={{ x: 0, y: 1 }}
      end={{ x: 0, y: 0 }}>
      <Image
        accessible={false}
        source={require("@/assets/images/pokeball.png")}
        style={styles.backgroundIcon}
        contentFit="contain"
      />
      <LinearGradient
        pointerEvents="none"
        colors={["rgba(13,20,41,0.54)", "rgba(13,20,41,0.38)", "rgba(13,20,41,0)"]}
        locations={[0, 0.59, 1]}
        style={styles.shade}
      />
      {children}
    </LinearGradient>
  );
}
