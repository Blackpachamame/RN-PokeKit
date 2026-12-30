import { Theme } from "@/utils/themes";
import { StyleSheet } from "react-native";

const createStatsStyles = (colors: Theme) =>
  StyleSheet.create({
    scrollContent: { paddingHorizontal: 16, paddingTop: 32, paddingBottom: 32 },
    summary: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 8,
      flexWrap: "wrap",
      marginBottom: 10,
    },
    title: { color: colors.textSecondary, fontSize: 14, fontWeight: "600" },
    total: { fontSize: 29, fontWeight: "800", color: colors.text, letterSpacing: -0.7 },
    switch: {
      flexDirection: "row",
      backgroundColor: colors.inputBackground,
      padding: 3,
      borderRadius: 16,
    },
    choice: { minHeight: 44, justifyContent: "center", paddingHorizontal: 13, borderRadius: 13 },
    choiceText: { color: colors.text, fontWeight: "700", fontSize: 14 },
    active: { backgroundColor: colors.text },
    activeText: { color: colors.background },
    chart: { width: "100%", maxWidth: 400, alignSelf: "center" },
    plot: { width: "56%", aspectRatio: 1, alignSelf: "center", marginVertical: 41 },
    grid: { color: colors.border },
    axis: { position: "absolute", alignItems: "center" },
    middle: { alignSelf: "center" },
    left: { left: 0, width: "24%" },
    right: { right: 0, width: "24%" },
    caption: { fontSize: 13, fontWeight: "600", color: colors.textSecondary },
    value: { fontSize: 19, fontWeight: "800", fontVariant: ["tabular-nums"], color: colors.text },
    row: { minHeight: 43, alignItems: "center", flexDirection: "row", gap: 12, paddingVertical: 6 },
    name: {
      width: "40%",
      fontSize: 14,
      fontWeight: "600",
      textTransform: "capitalize",
      color: colors.text,
    },
    scale: { textAlign: "center", color: colors.textSecondary, fontSize: 12, marginTop: 5 },
    empty: { padding: 24, textAlign: "center", color: colors.textSecondary },
  });

export default createStatsStyles;
