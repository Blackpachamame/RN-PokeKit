import { useFavorites } from "@/context/FavoritesContext";
import { HomeMenu } from "@/components/HomeScreen/HomeCard";
import { HomeHeader } from "@/components/HomeScreen/HomeHeader";
import { createStyles } from "@/components/HomeScreen/HomeScreen.styles";
import { useThemeColors } from "@/hooks/useThemedStyles";
import { router } from "expo-router";
import { useMemo } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const colors = useThemeColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const { favorites } = useFavorites();

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <HomeHeader />

        <HomeMenu favorites={favorites} onOpen={(path) => router.push(path)} />

        <View style={styles.footer}>
          <Text style={styles.footerText}>Blackpachamame © 2026</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
