import { NightSky } from "@/components/GuessGame/NightSky";
import { useTheme } from "@/context/ThemeContext";
import { useThemeColors } from "@/hooks/useThemedStyles";
import { pokemonArtwork } from "@/services/pokeapi";
import { PokemonListItem } from "@/types/pokemon";
import { compareSides } from "@/utils/themes";
import { Image } from "expo-image";
import { ArrowLeftRight, ArrowUpRight, ChevronRight, Heart } from "lucide-react-native";
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { Landscape } from "./Landscape";

type Destination = "/pokedex" | "/favorites" | "/compare" | "/guess";

const tileArrow = { size: 20, strokeWidth: 2.5, style: { flexShrink: 0 } };

export function HomeMenu({
  favorites,
  onOpen,
}: {
  favorites: PokemonListItem[];
  onOpen: (path: Destination) => void;
}) {
  const colors = useThemeColors();
  const { width, height, fontScale } = useWindowDimensions();
  const compact = height < 690 || width < 350;
  const tall = height >= 780 && width < 480;
  const tileArt = [s.art, tall && { aspectRatio: 1.1 }, compact && { aspectRatio: 1.4 }];
  const tileTitle = [s.name, compact && { fontSize: 16 }];
  const { resolvedTheme } = useTheme();
  const sides = compareSides[resolvedTheme];
  const dark = resolvedTheme === "dark";
  const red = dark ? "#ffa1ad" : "#d02c54";
  const ink = dark ? "#c7e0ff" : "#23479f";

  return (
    <View style={[s.menu, tall && { gap: 18, paddingTop: 12 }, compact && { gap: 10 }]}>
      <Pressable
        accessibilityRole="button"
        onPress={() => onOpen("/pokedex")}
        style={({ pressed }) => [s.panel, s.cover, pressed && s.pressed]}>
        <Landscape dark={dark} />
        <View
          style={[s.trio, tall && { aspectRatio: 1.67 }, compact && { aspectRatio: 2.26 }]}
          pointerEvents="none">
          <Image source={pokemonArtwork(7)} contentFit="contain" style={s.left} />
          <Image source={pokemonArtwork(4)} contentFit="contain" style={s.right} />
          <Image source={pokemonArtwork(1)} contentFit="contain" style={s.front} />
        </View>
        <View style={[s.caption, compact && { paddingBottom: 12, paddingHorizontal: 14 }]}>
          <View style={s.copy}>
            <Text style={s.title}>Pokédex</Text>
            <Text style={s.sub}>Explore all 1,025 Pokémon</Text>
          </View>
          <View style={s.go}>
            <ChevronRight size={25} color="#14382f" strokeWidth={3} />
          </View>
        </View>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        onPress={() => onOpen("/favorites")}
        style={({ pressed }) => [
          s.saved,
          compact && { minHeight: 68, padding: 12, gap: 8 },
          { backgroundColor: dark ? "#402034" : "#fff0f2" },
          pressed && s.pressed,
        ]}>
        <Heart size={26} color={red} fill={red} />
        <View style={s.copy}>
          <Text style={[s.name, { color: colors.text }]}>Favorites</Text>
          <Text style={[s.detail, { color: dark ? "#ffd5df" : "#874256" }]}>
            {favorites.length ? favorites.length + " saved" : "Your saved Pokémon"}
          </Text>
        </View>
        <View style={s.portraits}>
          {favorites.slice(0, compact ? 2 : 3).map((item) => (
            <Image
              key={item.id}
              source={item.image}
              contentFit="contain"
              style={[s.avatar, { backgroundColor: colors.card }]}
            />
          ))}
        </View>
        <ChevronRight size={21} color={red} />
      </Pressable>

      <View style={[s.pair, fontScale > 1.25 && { flexDirection: "column" }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={"Who's That Pokémon?"}
          onPress={() => onOpen("/guess")}
          style={({ pressed }) => [
            s.panel,
            s.tile,
            fontScale > 1.25 && { flexBasis: "auto", flexGrow: 0 },
            { backgroundColor: "#1c194e" },
            pressed && s.pressed,
          ]}>
          <View style={tileArt}>
            <View style={s.sky}>
              <NightSky />
            </View>
            <Image
              source={pokemonArtwork(94)}
              style={s.mystery}
              tintColor="#151534"
              contentFit="contain"
            />
            <Text accessible={false} style={s.question}>
              ?
            </Text>
          </View>
          <View style={[s.label, compact && { padding: 9, minHeight: 64 }]}>
            <Text style={[tileTitle, s.white]}>Who&apos;s That Pokémon?</Text>
            <ArrowUpRight color="#ffdf86" {...tileArrow} />
          </View>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => onOpen("/compare")}
          style={({ pressed }) => [
            s.panel,
            s.tile,
            fontScale > 1.25 && { flexBasis: "auto", flexGrow: 0 },
            { backgroundColor: dark ? "#1e3458" : "#e6efff" },
            pressed && s.pressed,
          ]}>
          <View style={[tileArt, { backgroundColor: sides[0].tint }]}>
            <Svg
              style={StyleSheet.absoluteFill}
              width="100%"
              height="100%"
              viewBox="0 0 100 100"
              preserveAspectRatio="none">
              <Path d="M60 0 H100 V100 H40Z" fill={sides[1].tint} />
            </Svg>
            <Image source={pokemonArtwork(25)} style={s.first} contentFit="contain" />
            <Image source={pokemonArtwork(133)} style={s.second} contentFit="contain" />
            <View pointerEvents="none" accessible={false} style={s.compareIcon}>
              <ArrowLeftRight color="#fff" size={19} strokeWidth={2.5} />
            </View>
          </View>
          <View style={[s.label, compact && { padding: 9, minHeight: 64 }]}>
            <View style={s.copy}>
              <Text style={[tileTitle, { color: colors.text }]}>Compare</Text>
              <Text style={[s.detail, { color: ink, fontSize: 12 }]}>Stats &amp; weaknesses</Text>
            </View>
            <ArrowUpRight color={ink} {...tileArrow} />
          </View>
        </Pressable>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  menu: { gap: 14, paddingTop: 6, flexGrow: 1, justifyContent: "center" },
  panel: { borderRadius: 24, overflow: "hidden" },
  pressed: { opacity: 0.82, transform: [{ scale: 0.985 }] },
  cover: { justifyContent: "flex-end" },
  trio: { width: "100%", aspectRatio: 1.86, position: "relative", marginBottom: -4 },
  left: { position: "absolute", width: "35%", height: "75%", left: "2%", bottom: "2%" },
  right: { position: "absolute", width: "39%", height: "83%", right: "1%", bottom: "2%" },
  front: { position: "absolute", width: "41%", height: "82%", left: "29%", bottom: "-4%" },
  caption: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 6,
  },
  title: { fontSize: 32, fontWeight: "900", color: "white", letterSpacing: -1 },
  sub: { fontSize: 14, fontWeight: "500", color: "#e1ffdf", marginTop: 2 },
  go: {
    width: 44,
    height: 44,
    backgroundColor: "#d7fd83",
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  saved: {
    borderRadius: 21,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 18,
    minHeight: 84,
  },
  portraits: { flexDirection: "row" },
  avatar: { width: 36, height: 36, borderRadius: 18, marginLeft: -10 },
  copy: { flex: 1 },
  pair: { flexDirection: "row", gap: 12, flexWrap: "wrap" },
  tile: { flexGrow: 1, flexBasis: "45%" },
  art: {
    aspectRatio: 1.22,
    width: "100%",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  // El recorte de la tarjeta oculta el borde suavizado del SVG en anchos fraccionarios.
  sky: { ...StyleSheet.absoluteFillObject, left: -1, right: -1, bottom: -1 },
  compareIcon: {
    position: "absolute",
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#142340",
    alignItems: "center",
    justifyContent: "center",
  },
  first: { position: "absolute", width: "53%", height: "88%", left: "-1%", top: "6%" },
  second: { position: "absolute", width: "54%", height: "88%", right: "-4%", bottom: "8%" },
  mystery: { width: "72%", height: "82%" },
  question: { position: "absolute", fontWeight: "900", fontSize: 40, color: "#ffe897" },
  label: {
    flexDirection: "row",
    gap: 3,
    flexGrow: 1,
    alignItems: "center",
    padding: 14,
    minHeight: 82,
  },
  name: { fontWeight: "800", fontSize: 18, letterSpacing: -0.4, flexShrink: 1 },
  white: { color: "white" },
  detail: { fontSize: 13, fontWeight: "500", marginTop: 3 },
});
