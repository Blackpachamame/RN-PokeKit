import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  badgeContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#26262b",
    borderRadius: 16,
    paddingHorizontal: 2,
    paddingVertical: 2,
  },
  badgeIconWrapper: {
    borderRadius: 14,
    padding: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
    textTransform: "capitalize",
    width: 70,
    textAlign: "center",
  },
  chipContainer: {
    paddingLeft: 8,
    paddingRight: 12,
    minHeight: 44,
    justifyContent: "center",
    paddingVertical: 8,
    borderRadius: 24,
    borderWidth: 1,
    marginRight: 8,
  },
  typeIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  chipContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  chipText: {
    fontSize: 14,
    fontWeight: "600",
    textTransform: "capitalize",
  },
});
