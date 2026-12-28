import { SPACING } from "@/utils/constants";
import { ThemeColors } from "@/utils/themes";
import { StyleSheet } from "react-native";

export const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      paddingHorizontal: SPACING,
    },
    listContainer: {
      paddingBottom: 32,
    },
    resultCounter: {
      flexDirection: "row",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 8,
      marginBottom: 10,
    },
    resultCounterText: {
      flexShrink: 1,
      fontSize: 14,
      fontWeight: "700",
      lineHeight: 21,
      color: colors.text,
    },
    typeNames: {
      color: colors.textSecondary,
      fontWeight: "500",
    },
    clearTypes: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      minHeight: 40,
      paddingHorizontal: 10,
      backgroundColor: colors.backgroundTertiary,
      borderRadius: 12,
    },
    clearTypesText: {
      color: colors.text,
      fontSize: 13,
      fontWeight: "600",
    },
  });
