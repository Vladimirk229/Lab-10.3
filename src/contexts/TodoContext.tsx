import {
    createContext,
    useReducer,
    useEffect,
    useContext,
} from "react";
import type { ReactNode } from "react";

//=======================================

type Todo = {
    id: number;
    text: string;
    completed: boolean;
};

//=======================================

type TodoAction =
    | { type: "ADD"; text: string }
    | { type: "TOGGLE"; id: number }
    | { type: "DELETE"; id: number }
    | { type: "EDIT"; id: number; text: string }
    | { type: "CLEAR_COMPLETED" };

//=======================================

function todoReducer(currentState: Todo[], action: TodoAction): Todo[] {
    switch (action.type) {
        case "ADD":
            return [
                ...currentState,
                { id: Date.now(), text: action.text, completed: false },
            ];
        case "TOGGLE":
            return currentState.map(function (todo) {
                if (todo.id === action.id) {
                    return { ...todo, completed: !todo.completed };
                }
                return todo;
            });
        case "DELETE":
            return currentState.filter(function (todo) {
                return todo.id !== action.id;
            });
        case "EDIT":
            return currentState.map(function (todo) {
                if (todo.id === action.id) {
                    return { ...todo, text: action.text };
                }
                return todo;
            });
        case "CLEAR_COMPLETED":
            return currentState.filter(function (todo) {
                return !todo.completed;
            });
        default:
            return currentState;
    }
}

//=======================================

type TodoContextType = {
    todos: Todo[];
    addTodo: (text: string) => void;
    toggleTodo: (id: number) => void;
    deleteTodo: (id: number) => void;
    editTodo: (id: number, text: string) => void;
    clearCompleted: () => void;
};

//=======================================

const TodoContext = createContext<TodoContextType | null>(null);

//=======================================

export function TodoProvider(props: { children: ReactNode }) {
    const [todos, dispatch] = useReducer(
        todoReducer,
        [],
        function loadInitialTodos() {
            const saved = localStorage.getItem("todos");
            return saved ? (JSON.parse(saved) as Todo[]) : [];
        }
    );

    useEffect(function () {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);

    function addTodo(text: string): void {
        dispatch({ type: "ADD", text });
    }

    function toggleTodo(id: number): void {
        dispatch({ type: "TOGGLE", id });
    }

    function deleteTodo(id: number): void {
        dispatch({ type: "DELETE", id });
    }

    function editTodo(id: number, text: string): void {
        dispatch({ type: "EDIT", id, text });
    }

    function clearCompleted(): void {
        dispatch({ type: "CLEAR_COMPLETED" });
    }

    const contextValue: TodoContextType = {
        todos: todos,
        addTodo: addTodo,
        toggleTodo: toggleTodo,
        deleteTodo: deleteTodo,
        editTodo: editTodo,
        clearCompleted: clearCompleted,
    };

    return (
        <TodoContext.Provider value={contextValue}>
            {props.children}
        </TodoContext.Provider>
    );
}

//=======================================

export function useTodos(): TodoContextType {
    const todoContext = useContext(TodoContext);
    if (todoContext === null) {
        throw new Error("useTodos must be used within TodoProvider");
    }
    return todoContext;
}
