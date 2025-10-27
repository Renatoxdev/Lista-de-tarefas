import React, { memo } from "react";
import { useTodos } from "../contexts/TodoContext";

function TodoItemComponent({ todo }) {
  const { toggleTodo, removeTodo } = useTodos();

  return (
    <div className="todo-item" role="listitem">
      <div className="todo-left">
        <input
          id={`chk-${todo.id}`}
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
        />
        <label htmlFor={`chk-${todo.id}`} className={`todo-title ${todo.completed ? "completed" : ""}`}>
          {todo.title}
        </label>
      </div>

      <div>
        <button
            className="btn btn-remove"
            onClick={() => removeTodo(todo.id)}
            aria-label={`Remover ${todo.title}`}
        >
        Remover
        </button>
      </div>
    </div>
  );
}

const TodoItem = memo(TodoItemComponent);
export default TodoItem;
