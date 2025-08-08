import { useTheme } from "@/components/theme-provider";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <button
      onClick={toggleTheme}
      className="rounded-full px-4 py-2 text-sm font-medium transition-all duration-300
        bg-blue-600 text-white hover:bg-blue-800
        dark:bg-blue-600 dark:hover:bg-blue-800"
    >
      {theme === "dark" ? "☀ Light Mode" : "🌙 Dark Mode"}
    </button>
  );
}
