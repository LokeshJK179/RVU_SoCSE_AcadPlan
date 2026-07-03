/* eslint-disable react-refresh/only-export-components -- hooks exported alongside provider */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { darkTheme, lightTheme } from "../styles/theme";
import { loadFromStorage, saveToStorage, STORAGE_KEYS } from "../utils/storage";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [mode, setModeState] = useState(() =>
    loadFromStorage(STORAGE_KEYS.THEME_MODE, "dark") === "light" ? "light" : "dark"
  );

  const setMode = useCallback((next) => {
    const m = next === "light" ? "light" : "dark";
    setModeState(m);
    saveToStorage(STORAGE_KEYS.THEME_MODE, m);
  }, []);

  const toggleMode = useCallback(() => {
    setModeState((prev) => {
      const m = prev === "dark" ? "light" : "dark";
      saveToStorage(STORAGE_KEYS.THEME_MODE, m);
      return m;
    });
  }, []);

  const C = useMemo(() => (mode === "light" ? lightTheme : darkTheme), [mode]);

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    document.body.style.backgroundColor = C.bg;
    document.body.style.color = C.text.primary;
    document.body.style.transition = "background-color 0.28s ease, color 0.2s ease";
  }, [mode, C]);

  const value = useMemo(
    () => ({ mode, C, setMode, toggleMode }),
    [mode, C, setMode, toggleMode]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return ctx;
}

/** Safe for components that may render outside ThemeProvider (falls back to dark). */
export function useC() {
  const ctx = useContext(ThemeContext);
  return ctx?.C ?? darkTheme;
}
