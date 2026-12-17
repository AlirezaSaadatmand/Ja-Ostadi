import { useThemeStore } from "../store/common/useThemeStore";

export default function useDarkMode() {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  return { theme, toggleTheme };
}
