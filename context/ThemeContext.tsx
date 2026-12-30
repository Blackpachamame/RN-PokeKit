import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { Appearance } from "react-native";

type Theme = "light" | "dark" | "auto";
type ResolvedTheme = "light" | "dark";

type ThemeContextType = {
  theme: Theme;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = "@pokekit_theme";

function subscribeToSystemTheme(onChange: () => void) {
  const subscription = Appearance.addChangeListener(onChange);
  return () => subscription.remove();
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  // El primer render web debe coincidir con el HTML de Expo.
  const systemColorScheme = useSyncExternalStore(
    subscribeToSystemTheme,
    Appearance.getColorScheme,
    () => "light",
  );
  const [theme, setThemeState] = useState<Theme>("auto");
  const userSelected = useRef(false);
  const systemTheme = systemColorScheme === "dark" ? "dark" : "light";
  const resolvedTheme: ResolvedTheme = theme === "auto" ? systemTheme : theme;

  useEffect(() => {
    async function loadTheme() {
      try {
        const saved = await AsyncStorage.getItem(THEME_STORAGE_KEY);
        // La lectura inicial puede terminar luego del primer toque.
        if (!userSelected.current && (saved === "light" || saved === "dark" || saved === "auto")) {
          setThemeState(saved);
        }
      } catch (error) {
        console.error("Error loading theme:", error);
      }
    }

    loadTheme();
  }, []);

  const setTheme = useCallback((next: Theme) => {
    userSelected.current = true;
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    userSelected.current = true;
    setThemeState((current) => {
      const active = current === "auto" ? systemTheme : current;
      return active === "light" ? "dark" : "light";
    });
  }, [systemTheme]);

  // La escritura se inicia una vez aplicado el tema.
  useEffect(() => {
    if (!userSelected.current) return;
    AsyncStorage.setItem(THEME_STORAGE_KEY, theme).catch((error) => {
      console.error("Error saving theme:", error);
    });
  }, [theme]);

  const value = useMemo(
    () => ({ theme, resolvedTheme, setTheme, toggleTheme }),
    [theme, resolvedTheme, setTheme, toggleTheme],
  );

  return <ThemeContext value={value}>{children}</ThemeContext>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
