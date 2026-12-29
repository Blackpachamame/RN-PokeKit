import { useFavorites } from "@/context/FavoritesContext";
import { useThemeColors } from "@/hooks/useThemedStyles";
import { PokemonListItem } from "@/types/pokemon";
import { getMultiTypeGradient } from "@/utils/color";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Heart } from "lucide-react-native";
import { router } from "expo-router";
import { PokemonName } from "@/components/PokemonHeader/PokemonName";
import { CompareButton } from "@/components/CompareScreen/CompareButton";
import { memo, useState } from "react";
import { Pressable, Text, useWindowDimensions, View } from "react-native";
import { TypeLabel } from "../TypeBadge/TypeLabel";
import { CardArtwork } from "./CardArtwork";
import { styles } from "./styles";

type Props = {
  pokemon: PokemonListItem;
};

const PokemonCard = memo(({ pokemon }: Props) => {
  const colors = useThemeColors();
  const { fontScale } = useWindowDimensions();
  const largeText = fontScale > 1.15;
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(pokemon.id);
  const formattedNumber = `#${pokemon.id.toString().padStart(4, "0")}`;
  const typeGradient = getMultiTypeGradient(pokemon.types);
  const [failedUri, setFailedUri] = useState<string>();
  const unavailable = !pokemon.image || pokemon.image === failedUri;

  return (
    <View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={
          formattedNumber +
          " " +
          pokemon.name +
          ", " +
          pokemon.types.join(", ") +
          (unavailable ? ", image unavailable" : "")
        }
        onPress={() => router.push(`/pokemon/${pokemon.id}`)}>
        <LinearGradient
          style={[
            styles.card,
            largeText && styles.wrappedCard,
            { backgroundColor: colors.backgroundSecondary },
          ]}
          colors={[typeGradient[0] + "0D", typeGradient[0] + "20", typeGradient[0] + "B0"]}
          locations={[0, 0.61, 1]}
          start={{ x: 0, y: 0.4 }}
          end={{ x: 1, y: 0.65 }}>
          <Image
            accessible={false}
            source={require("@/assets/images/pokeball.png")}
            tintColor="#fff"
            style={styles.watermark}
          />
          <View style={styles.textContainer}>
            <View style={styles.metaRow}>
              <Text style={[styles.number, { color: colors.text }]}>{formattedNumber}</Text>
            </View>
            <View style={styles.nameBlock}>
              <PokemonName name={pokemon.name} variant="card" color={colors.text} />
            </View>
            <View style={styles.typesContainer}>
              {pokemon.types.map((type) => (
                <TypeLabel key={type} type={type} />
              ))}
            </View>
          </View>
          <CardArtwork
            key={pokemon.image}
            uri={unavailable ? undefined : pokemon.image}
            onError={() => setFailedUri(pokemon.image)}
          />
        </LinearGradient>
      </Pressable>
      <View style={[styles.actions, largeText && styles.wrappedActions]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={"Favorite " + pokemon.name}
          accessibilityState={{ selected: favorite }}
          onPress={() => toggleFavorite(pokemon)}
          style={styles.favoriteButton}>
          <Heart
            size={19}
            color={favorite ? "#cf2344" : colors.text}
            fill={favorite ? "#ed385c" : "transparent"}
            strokeWidth={2.5}
          />
        </Pressable>
        <CompareButton id={pokemon.id} name={pokemon.name} color={colors.text} />
      </View>
    </View>
  );
});

PokemonCard.displayName = "PokemonCard";

export default PokemonCard;
