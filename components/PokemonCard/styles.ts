import { StyleSheet } from "react-native";

const radius = 16;

export const styles = StyleSheet.create({
  // El margen del degradado deja visible el relieve izquierdo incluso sin sombra nativa.
  relief: { borderRadius: radius },
  card: {
    flexDirection: "row",
    borderRadius: radius,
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
  wrappedActions: { left: 4, top: "auto", bottom: 0 },
  wrappedCard: { paddingBottom: 50 },
  favoriteButton: { alignItems: "center", justifyContent: "center", width: 44, height: 44 },
  typesContainer: {
    flexWrap: "wrap",
    flexDirection: "row",
    gap: 6,
    marginTop: 4,
  },
  artwork: {
    width: "30%",
    maxWidth: 90,
    height: 90,
    flexShrink: 0,
    justifyContent: "center",
    alignItems: "center",
  },
  image: { width: "100%", height: "100%" },
  unavailable: { alignItems: "center", gap: 5 },
  message: { fontSize: 12, textAlign: "center", fontWeight: "600" },
});
