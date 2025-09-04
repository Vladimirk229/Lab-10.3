import { useState } from "react";
import { useTodos } from "../contexts/TodoContext";

//=======================================

export function TodoInput() {
  const [text, setText] = useState("");
  const { addTodo } = useTodos();

  //=======================================

  function handleAdd() {
    const trimmedText = text.trim();
    if (trimmedText !== "") {
      addTodo(trimmedText);
      setText("");
    }
  }

  //=======================================

  return (
    <div className="todo-input-container">
      <input
        type="text"
        placeholder="What needs to be done?"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <button className="add-todo-btn" onClick={handleAdd}>
        Add Todo
      </button>
    </div>
  );
}
