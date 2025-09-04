import { useState } from "react";
import type { ChangeEvent, KeyboardEvent } from "react";
import { useTodos } from "../contexts/TodoContext";

//=======================================

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

type Props = {
  todo: Todo;
};

//=======================================

export function TodoItem(props: Props) {
  const { toggleTodo, deleteTodo, editTodo } = useTodos();

  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editedText, setEditedText] = useState<string>(props.todo.text);

  //=======================================

  function handleToggle(): void {
    toggleTodo(props.todo.id);
  }

  function handleDelete(): void {
    deleteTodo(props.todo.id);
  }

  function handleDoubleClick(): void {
    setIsEditing(true);
  }

  function handleInputChange(event: ChangeEvent<HTMLInputElement>): void {
    setEditedText(event.target.value);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>): void {
    if (event.key === "Enter") {
      const trimmed = editedText.trim();

      if (trimmed.length > 0) {
        editTodo(props.todo.id, trimmed);
        setIsEditing(false);
      }
    } else if (event.key === "Escape") {
      setEditedText(props.todo.text);
      setIsEditing(false);
    }
  }

  //=======================================

  return (
    <div>
      <input
        type="checkbox"
        checked={props.todo.completed}
        onChange={handleToggle}
      />

      {isEditing ? (
        <input
          type="text"
          value={editedText}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      ) : (
        <span
          onDoubleClick={handleDoubleClick}
          style={{
            textDecoration: props.todo.completed ? "line-through" : "none",
            marginLeft: "8px",
            cursor: "pointer",
          }}
        >
          {props.todo.text}
        </span>
      )}

      <button className="delete-btn" onClick={handleDelete}>
        Delete
      </button>
    </div>
  );
}
