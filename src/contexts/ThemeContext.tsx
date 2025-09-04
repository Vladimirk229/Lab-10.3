import {
    createContext,
    useState,
    useEffect,
    useContext,
} from "react";
import type { ReactNode } from "react";

//=======================================

type Theme = "light" | "dark";

type ThemeContextType = {
    theme: Theme;
    toggleTheme: () => void;
};

//=======================================

const ThemeContext = createContext<ThemeContextType | null>(null);

//=======================================

export function ThemeProvider(props: { children: ReactNode }) {
    const [theme, setTheme] = useState<Theme>(function () {
        const savedTheme = localStorage.getItem("theme");
        return savedTheme === "dark" ? "dark" : "light";
    });

    useEffect(function () {
        localStorage.setItem("theme", theme);
        document.documentElement.setAttribute("data-theme", theme);
    }, [theme]);

    function toggleTheme(): void {
        setTheme(function (currentTheme) {
            return currentTheme === "light" ? "dark" : "light";
        });
    }

    const contextValue: ThemeContextType = {
        theme: theme,
        toggleTheme: toggleTheme,
    };

    return (
        <ThemeContext.Provider value={contextValue}>
            {props.children}
        </ThemeContext.Provider>
    );
}

//=======================================

export function useTheme(): ThemeContextType {
    const themeContext = useContext(ThemeContext);
    if (themeContext === null) {
        throw new Error("useTheme must be used within ThemeProvider");
    }
    return themeContext;
}
