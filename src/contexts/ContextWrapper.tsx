import { TodoProvider } from "./TodoContext";
import { FilterProvider } from "./FilterContext";
import { ThemeProvider } from "./ThemeContext";
import type { ReactNode } from "react";

export function ContextWrapper(props: { children: ReactNode }) {
    return (
        <TodoProvider>
            <FilterProvider>
                <ThemeProvider>
                    {props.children}
                </ThemeProvider>
            </FilterProvider>
        </TodoProvider>
    );
}
