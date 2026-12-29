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
    returnButton: {
      position: "absolute",
      zIndex: 2,
      alignSelf: "center",
      flexDirection: "row",
      gap: 7,
      borderRadius: 24,
      paddingHorizontal: 17,
      minHeight: 46,
      alignItems: "center",
      backgroundColor: colors.text,
      borderWidth: 1,
      borderColor: colors.background,
      elevation: 4,
    },
    returnText: { fontWeight: "700", color: colors.background, fontSize: 14 },
    listContainer: {
      paddingBottom: 76,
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
