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
    content: {
      flexGrow: 1,
      width: "100%",
      maxWidth: 560,
      alignSelf: "center",
    },
    footer: {
      alignItems: "center",
      paddingTop: 20,
      paddingBottom: 8,
    },
    footerText: {
      fontSize: 12,
      color: colors.textSecondary,
      fontWeight: "500",
    },
  });
