import { useTodos } from "../contexts/TodoContext";
import { useFilter } from "../contexts/FilterContext";
import { TodoItem } from "./TodoItem";

//=======================================

export function TodoList() {
  const { todos } = useTodos();
  const { filter } = useFilter();

  //=======================================

  function isVisible(todoCompleted: boolean): boolean {
    if (filter === "all") return true;
    if (filter === "active") return !todoCompleted;
    if (filter === "completed") return todoCompleted;
    return true;
  }

  //=======================================

  const visibleTodos = todos.filter(function (todo) {
    return isVisible(todo.completed);
  });

  //=======================================

  if (visibleTodos.length === 0) {
    return <p>No todos yet! Add one above.</p>;
  }

  //=======================================

  return (
    <ul>
      {visibleTodos.map(function (todo) {
        return (
          <li key={todo.id}>
            <TodoItem todo={todo} />
          </li>
        );
      })}
    </ul>
  );
}
