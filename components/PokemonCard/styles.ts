import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    borderRadius: 16,
    paddingTop: 12,
    paddingBottom: 14,
    paddingHorizontal: 16,
    alignItems: "center",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 1,
    marginLeft: 1,
  },
  textContainer: {
    minWidth: 0,
    flex: 1,
    gap: 4,
  },
  metaRow: {
    minHeight: 24,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  number: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  actions: { position: "absolute", flexDirection: "row", top: 2, left: 71 },
  favoriteButton: { alignItems: "center", justifyContent: "center", width: 44, height: 44 },
  typesContainer: {
    flexWrap: "wrap",
    flexDirection: "row",
    gap: 6,
    marginTop: 4,
  },
  image: {
    width: "30%",
    maxWidth: 90,
    height: 90,
    flexShrink: 0,
  },
});
