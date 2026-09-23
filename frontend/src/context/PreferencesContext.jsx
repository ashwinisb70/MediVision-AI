import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

/** Device-level display preferences (frontend only — no backend needed). */
const THEME_KEY = "medivision_theme";
const NOTIFY_KEY = "medivision_notifications";

const PreferencesContext = createContext(null);

export function PreferencesProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || "light");
  const [notifications, setNotifications] = useState(
    () => localStorage.getItem(NOTIFY_KEY) !== "off"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(NOTIFY_KEY, notifications ? "on" : "off");
  }, [notifications]);

  const toggleTheme = useCallback(
    () => setTheme((t) => (t === "dark" ? "light" : "dark")), []
  );

  const value = useMemo(() => ({
    theme,
    isDark: theme === "dark",
    toggleTheme,
    notifications,
    setNotifications,
  }), [theme, toggleTheme, notifications]);

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePreferences() {
  return useContext(PreferencesContext);
}
