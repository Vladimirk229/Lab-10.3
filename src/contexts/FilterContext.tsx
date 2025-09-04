import {
    createContext,
    useState,
    useContext,
} from "react";
import type { ReactNode } from "react";

//=======================================

type Filter = "all" | "active" | "completed";

type FilterContextType = {
    filter: Filter;
    setFilter: (filter: Filter) => void;
};

//=======================================

const FilterContext = createContext<FilterContextType | null>(null);

//=======================================

export function FilterProvider(props: { children: ReactNode }) {
    const [currentFilter, setCurrentFilter] = useState<Filter>("all");

    function changeFilter(newFilter: Filter): void {
        setCurrentFilter(newFilter);
    }

    const contextValue: FilterContextType = {
        filter: currentFilter,
        setFilter: changeFilter,
    };

    return (
        <FilterContext.Provider value={contextValue}>
            {props.children}
        </FilterContext.Provider>
    );
}

//=======================================

export function useFilter(): FilterContextType {
    const filterContext = useContext(FilterContext);
    if (filterContext === null) {
        throw new Error("useFilter must be used within FilterProvider");
    }
    return filterContext;
}
