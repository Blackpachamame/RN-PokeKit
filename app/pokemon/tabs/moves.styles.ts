import { Theme } from "@/utils/themes";
import { StyleSheet } from "react-native";

const createMovesStyles = (colors: Theme) =>
  StyleSheet.create({
    list: { paddingHorizontal: 16, paddingTop: 18, paddingBottom: 32, gap: 12 },
    header: {
      flexDirection: "row",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 6,
    },
    heading: { fontSize: 19, fontWeight: "800", letterSpacing: -0.35, color: colors.text },
    count: {
      fontSize: 14,
      color: colors.textSecondary,
      fontWeight: "600",
      fontVariant: ["tabular-nums"],
    },
    options: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 4,
      marginTop: 10,
      borderRadius: 16,
      padding: 3,
      backgroundColor: colors.inputBackground,
    },
    option: {
      flexGrow: 1,
      justifyContent: "center",
      alignItems: "center",
      minHeight: 44,
      minWidth: 44,
      paddingHorizontal: 6,
      borderRadius: 13,
    },
    label: { fontSize: 13, fontWeight: "600", textTransform: "capitalize", color: colors.text },
    active: { backgroundColor: colors.text },
    activeLabel: { color: colors.background, fontWeight: "800" },
    marker: { height: 3, width: 16, borderRadius: 2, position: "absolute", bottom: 4 },
    emptyState: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, gap: 8 },
    emptyMessage: { fontSize: 15, color: colors.textSecondary, textAlign: "center" },
  });

export default createMovesStyles;
