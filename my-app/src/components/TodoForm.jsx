import React from "react";
import useInput from "../hooks/useInput";
import { useTodos } from "../contexts/TodoContext";

export default function TodoForm() {
  const { value, onChange, reset } = useInput("");
  const { addTodo } = useTodos();

  function handleSubmit(e) {
    e.preventDefault();
    if (!value.trim()) return;
    addTodo(value);
    reset();
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Adicionar nova tarefa..."
        value={value}
        onChange={onChange}
      />
      <button type="submit">Adicionar</button>
    </form>
  );
}
