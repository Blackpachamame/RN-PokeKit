import { Theme } from "@/utils/themes";
import { StyleSheet } from "react-native";

export const createMoveCardStyles = (colors: Theme) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.backgroundSecondary,
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: 18,
      padding: 13,
      gap: 12,
    },
    header: { flexDirection: "row", alignItems: "center", gap: 10, flexWrap: "wrap" },
    symbol: {
      width: 40,
      height: 40,
      borderRadius: 14,
      justifyContent: "center",
      alignItems: "center",
    },
    identity: { flexGrow: 1, flexBasis: 130, gap: 2 },
    name: { fontWeight: "800", fontSize: 17, color: colors.text, textTransform: "capitalize" },
    category: {
      fontWeight: "500",
      fontSize: 13,
      color: colors.textSecondary,
      textTransform: "capitalize",
    },
    level: {
      color: colors.text,
      fontSize: 13,
      fontWeight: "700",
      backgroundColor: colors.backgroundTertiary,
      paddingHorizontal: 9,
      paddingVertical: 5,
      borderRadius: 10,
    },
    metrics: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", rowGap: 10 },
    metric: { flexGrow: 1, flexBasis: 80, alignItems: "center", gap: 1 },
    divider: { borderLeftWidth: 1, borderLeftColor: colors.border },
    label: { fontWeight: "600", fontSize: 12, color: colors.textSecondary },
    value: { fontSize: 16, fontWeight: "800", color: colors.text, fontVariant: ["tabular-nums"] },
  });
