import { useThemeColors } from "@/hooks/useThemedStyles";
import { SearchX } from "lucide-react-native";
import { ThemeColors } from "@/utils/themes";
import { useMemo } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

export const LoadingState = () => {
  const colors = useThemeColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.primary} />
      <Text style={styles.text}>Loading Pokémon...</Text>
    </View>
  );
};

export const ErrorState = ({ error, onRetry }: { error: string; onRetry: () => void }) => {
  const colors = useThemeColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>😕</Text>
      <Text style={styles.title}>Oops!</Text>
      <Text style={styles.message}>{error}</Text>
      <Pressable style={styles.button} onPress={onRetry}>
        <Text style={styles.buttonText}>Try Again</Text>
      </Pressable>
    </View>
  );
};

export const SearchingState = () => {
  const colors = useThemeColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.emptyContainer}>
      <ActivityIndicator size="large" color={colors.primary} />
      <Text style={styles.text}>Searching...</Text>
    </View>
  );
};

interface NoResultsProps {
  selectedTypes: string[];
  onClearTypes: () => void;
  onClearSearch: () => void;
}

export const NoResultsState = ({ selectedTypes, onClearTypes, onClearSearch }: NoResultsProps) => {
  const colors = useThemeColors();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const filtered = selectedTypes.length > 0;
  const types = selectedTypes.map((type) => type[0].toUpperCase() + type.slice(1));

  return (
    <View style={styles.emptyContainer}>
      <View style={styles.searchIcon}>
        <SearchX size={32} color={colors.textSecondary} />
      </View>
      <Text style={styles.title} accessibilityLiveRegion="polite">No Pokémon found</Text>
      <Text style={styles.message}>
        {filtered
          ? `No matches for this search in ${types.join(" or ")}.`
          : "Try another name or Pokémon number."}
      </Text>
      <Pressable
        accessibilityRole="button"
        onPress={filtered ? onClearTypes : onClearSearch}
        style={[styles.button, { backgroundColor: colors.text }]}>
        <Text style={[styles.buttonText, { color: colors.textInverse }]}>
          {filtered ? "Search all types" : "Clear search"}
        </Text>
      </Pressable>
    </View>
  );
};

export const LoadingMoreFooter = () => {
  const colors = useThemeColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.footer}>
      <ActivityIndicator size="small" color={colors.primary} />
      <Text style={styles.footerText}>Loading more...</Text>
    </View>
  );
};

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: 32,
    },
    emptyContainer: {
      paddingVertical: 40,
      alignItems: "center",
    },
    searchIcon: {
      backgroundColor: colors.inputBackground,
      borderRadius: 32,
      padding: 16,
      marginBottom: 16,
    },
    emoji: {
      fontSize: 64,
      marginBottom: 16,
    },
    title: {
      fontSize: 20,
      fontWeight: "700",
      color: colors.text,
      marginBottom: 8,
      textAlign: "center",
    },
    message: {
      fontSize: 14,
      color: colors.textSecondary,
      textAlign: "center",
      marginBottom: 24,
    },
    text: {
      marginTop: 16,
      fontSize: 16,
      color: colors.textSecondary,
      fontWeight: "600",
    },
    button: {
      backgroundColor: colors.primary,
      paddingHorizontal: 32,
      paddingVertical: 12,
      borderRadius: 12,
    },
    buttonText: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "700",
    },
    footer: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      padding: 16,
      gap: 12,
    },
    footerText: {
      fontSize: 14,
      color: colors.textSecondary,
      fontWeight: "600",
    },
  });
