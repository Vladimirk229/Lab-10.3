import { ContextWrapper } from "./contexts/ContextWrapper";
import { TodoInput } from "./components/TodoInput";
import { TodoList } from "./components/TodoList";
import { FilterButtons } from "./components/FilterButtons";
import { ThemeToggleButton } from "./components/ThemeToggleButton";
import "./App.css";

export default function App() {
  return (
    <ContextWrapper>
      <div className="app">
        <div className="header">
          <h1>Todo App (Context API)</h1>
          <ThemeToggleButton />
        </div>
        <TodoInput />
        <FilterButtons />
        <TodoList />
      </div>
    </ContextWrapper>
  );
}
