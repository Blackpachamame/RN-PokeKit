import { CompareButton } from "@/components/CompareScreen/CompareButton";
import { HeaderFrame } from "./HeaderFrame";
import { PokemonName } from "./PokemonName";
import { useFavorites } from "@/context/FavoritesContext";
import { PokemonListItem } from "@/types/pokemon";
import { getMultiTypeGradient } from "@/utils/color";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { ChevronLeft, Heart } from "lucide-react-native";
import { Text, TouchableOpacity, View } from "react-native";
import { TypeBadge } from "../TypeBadge/TypeBadge";
import { styles } from "./styles";

type PokemonHeaderProps = {
  id: number;
  name: string;
  image: string;
  types: string[];
  pokemon?: PokemonListItem;
};

function PokemonHeader({ id, name, image, types, pokemon }: PokemonHeaderProps) {
  const formattedNumber = `#${id.toString().padStart(4, "0")}`;
  const gradientColors = getMultiTypeGradient(types);
  const router = useRouter();
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = pokemon ? isFavorite(pokemon.id) : false;

  return (
    <HeaderFrame colors={gradientColors}>
      <View style={styles.topRow}>
        <Text style={styles.number}>{formattedNumber}</Text>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Back"
          style={styles.action}
          onPress={() => router.back()}>
          <ChevronLeft size={28} color="#fff" strokeWidth={2.5} />
        </TouchableOpacity>
        <View style={styles.actions}>
          <CompareButton id={id} name={name} color="#fff" compact />
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={"Favorite " + name}
            accessibilityState={{ selected: favorite }}
            style={styles.action}
            onPress={() => pokemon && toggleFavorite(pokemon)}>
            <Heart
              size={24}
              color="#fff"
              fill={favorite ? "#fff" : "transparent"}
              strokeWidth={2.5}
            />
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.titleBlock}>
        <PokemonName name={name} variant="header" color="#fff" />
      </View>
      <View style={styles.types}>
        {types.map((type) => (
          <TypeBadge key={type} type={type} variant="badge" extend={true} />
        ))}
      </View>
      <View style={styles.imageContainer}>
        <Image source={{ uri: image }} style={styles.image} contentFit="contain" />
      </View>
    </HeaderFrame>
  );
}
export default PokemonHeader;
