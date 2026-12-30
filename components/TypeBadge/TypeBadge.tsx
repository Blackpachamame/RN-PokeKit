import { useThemeColors } from "@/hooks/useThemedStyles";
import { PokemonType } from "@/types/pokemon";
import { pokemonTypeColors } from "@/utils/pokemonColors";
import { pokemonTypeIcons } from "@/utils/pokemonTypeIcons";
import { Pressable, Text, View } from "react-native";
import { styles } from "./styles";

type BaseProps = {
  type: PokemonType | string;
};

type BadgeProps = BaseProps & {
  variant: "badge";
  extend?: boolean;
};

type ChipProps = BaseProps & {
  variant: "chip";
  selected?: boolean;
  onPress?: () => void;
};

type Props = BadgeProps | ChipProps;

export function TypeBadge(props: Props) {
  if (props.variant === "chip") return <TypeChip {...props} />;

  const { type, extend = false } = props;
  const IconComponent = pokemonTypeIcons[type];
  const color = pokemonTypeColors[type] ?? "#ccc";
  return (
    <View
      accessible={!extend}
      accessibilityRole={extend ? undefined : "image"}
      accessibilityLabel={extend ? undefined : type}
      style={styles.badgeContainer}>
      <View style={[styles.badgeIconWrapper, { backgroundColor: color }]}>
        {IconComponent && <IconComponent width={14} height={14} fill="#fff" color="#fff" />}
      </View>
      {extend && <Text style={styles.badgeText}>{type}</Text>}
    </View>
  );
}

function TypeChip({ type, selected = false, onPress }: ChipProps) {
  const colors = useThemeColors();
  const IconComponent = pokemonTypeIcons[type];
  const color = pokemonTypeColors[type] ?? "#ccc";

  const Wrapper = onPress ? Pressable : View;

  return (
    <Wrapper
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={type}
      accessibilityState={{ selected }}
      style={[
        styles.chipContainer,
        {
          backgroundColor: selected ? color : colors.filterBackground,
          borderColor: color,
        },
      ]}>
      <View style={styles.chipContent}>
        {IconComponent && (
          <IconComponent
            width={16}
            height={16}
            fill={selected ? "#fff" : color}
            color={selected ? "#fff" : color}
          />
        )}
        <Text style={[styles.chipText, { color: selected ? "#fff" : colors.textSecondary }]}>
          {type}
        </Text>
      </View>
    </Wrapper>
  );
}
