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
import { memo } from "react";
import { Pressable, Text, View } from "react-native";
import { TypeBadge } from "../TypeBadge/TypeBadge";
import { styles } from "./styles";

type Props = {
  pokemon: PokemonListItem;
};

const PokemonCard = memo(({ pokemon }: Props) => {
  const colors = useThemeColors();
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(pokemon.id);
  const formattedNumber = `#${pokemon.id.toString().padStart(4, "0")}`;
  const typeGradient = getMultiTypeGradient(pokemon.types);

  return (
    <View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={formattedNumber + " " + pokemon.name + ", " + pokemon.types.join(", ")}
        onPress={() => router.push(`/pokemon/${pokemon.id}`)}>
        <LinearGradient
          style={[styles.card, { shadowColor: colors.text }]}
          colors={[colors.cardBorder, colors.card, typeGradient[0]]}
          start={{ x: 0, y: 1 }}
          end={{ x: 1, y: 0 }}>
          <View style={styles.textContainer}>
            <View style={styles.metaRow}>
              <Text style={[styles.number, { color: colors.textSecondary }]}>
                {formattedNumber}
              </Text>
            </View>
            <PokemonName name={pokemon.name} variant="card" color={colors.text} />
            <View style={styles.typesContainer}>
              {pokemon.types.map((type) => (
                <TypeBadge key={type} type={type} variant="badge" />
              ))}
            </View>
          </View>
          <Image source={{ uri: pokemon.image }} style={styles.image} contentFit="contain" />
        </LinearGradient>
      </Pressable>
      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={"Favorite " + pokemon.name}
          accessibilityState={{ selected: favorite }}
          onPress={() => toggleFavorite(pokemon)}
          style={styles.favoriteButton}>
          <Heart
            size={17}
            color={favorite ? "#EF4444" : colors.textSecondary}
            fill={favorite ? "#EF4444" : "transparent"}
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
