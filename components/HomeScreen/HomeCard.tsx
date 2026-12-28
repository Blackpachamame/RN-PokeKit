import { useThemeColors } from "@/hooks/useThemedStyles";
import { ThemeColors } from "@/utils/themes";
import { LucideIcon } from "lucide-react-native";
import { useMemo } from "react";
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from "react-native";

interface HomeCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  iconColor: string;
  iconBackground: string;
  onPress: () => void;
  badge?: string;
}

export function HomeCard({
  title,
  description,
  icon: Icon,
  iconColor,
  iconBackground,
  onPress,
  badge,
}: HomeCardProps) {
  const colors = useThemeColors();
  const { width, height } = useWindowDimensions();
  const compact = width < 360 || height < 600;
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <Pressable
      accessibilityRole="button"
      style={({ pressed }) => [styles.card, compact && styles.compactCard, pressed && styles.pressed]}
      onPress={onPress}>
      <View style={[styles.iconBox, { backgroundColor: iconBackground }]}>
        <Icon size={26} color={iconColor} strokeWidth={2.5} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardDescription}>{description}</Text>
        {badge && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
        )}
      </View>
    </Pressable>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.card,
      borderRadius: 20,
      padding: 20,
      flexDirection: "row",
      alignItems: "center",
      gap: 16,
      borderWidth: 1,
      borderColor: colors.cardBorder,
    },
    compactCard: {
      padding: 12,
      gap: 12,
    },
    pressed: {
      backgroundColor: colors.backgroundSecondary,
    },
    iconBox: {
      width: 52,
      height: 52,
      borderRadius: 14,
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    },
    cardTitle: {
      fontSize: 17,
      fontWeight: "700",
      color: colors.text,
      marginBottom: 3,
    },
    cardDescription: {
      fontSize: 13,
      color: colors.textSecondary,
    },
    badge: {
      marginTop: 6,
      alignSelf: "flex-start",
      backgroundColor: colors.backgroundTertiary,
      borderRadius: 6,
      paddingHorizontal: 8,
      paddingVertical: 2,
    },
    badgeText: {
      fontSize: 10,
      fontWeight: "700",
      color: colors.textTertiary,
      textTransform: "uppercase",
      letterSpacing: 0.5,
    },
  });
