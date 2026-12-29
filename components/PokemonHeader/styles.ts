import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
    paddingHorizontal: 16,
    paddingBottom: 10,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  shade: { position: "absolute", top: 0, right: 0, left: 0, height: "54%" },
  backgroundIcon: {
    position: "absolute",
    width: 220,
    height: 220,
    bottom: 0,
    right: 8,
    opacity: 0.14,
    transform: [{ rotate: "-18deg" }],
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    minHeight: 44,
    marginBottom: 3,
  },
  number: {
    position: "absolute",
    left: 0,
    right: 0,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 1,
    color: "#fff",
  },
  actions: { flexDirection: "row", alignItems: "center" },
  action: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  titleBlock: { minHeight: 60, justifyContent: "center", marginBottom: 8 },
  types: {
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap",
  },
  imageContainer: { marginTop: "auto", paddingTop: 8, alignItems: "center" },
  image: {
    width: 180,
    height: 180,
    alignSelf: "center",
  },
});
