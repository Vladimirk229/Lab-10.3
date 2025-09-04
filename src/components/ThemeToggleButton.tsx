import { useTheme } from "../contexts/ThemeContext";

export function ThemeToggleButton() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button className="theme-toggle" onClick={toggleTheme}>
            Switch to {theme === "light" ? "Dark" : "Light"} Theme
        </button>
    );
}
