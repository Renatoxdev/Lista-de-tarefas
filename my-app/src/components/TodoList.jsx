import React, { useState, useMemo } from "react";
import { useTodos } from "../contexts/TodoContext";
import TodoItem from "./TodoItem";
import Filters from "./Filters";

export default function TodoList() {
  const { todos, clearAll } = useTodos();
  const [filter, setFilter] = useState("all");

  const filtered = useMemo(() => {
    switch (filter) {
      case "pending":
        return todos.filter(t => !t.completed);
      case "completed":
        return todos.filter(t => t.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  return (
    <>
      <Filters value={filter} onChange={setFilter} />
      <div className="todos" role="list" aria-label="Lista de tarefas">
        {filtered.length === 0 ? (
          <p><small>Nenhuma tarefa encontrada.</small></p>
        ) : (
          filtered.map(todo => <TodoItem key={todo.id} todo={todo} />)
        )}
      </div>

      <div style={{ display:"flex", justifyContent:"space-between", marginTop:12 }}>
        <small>{todos.length} total</small>
        <div>
          <button className="btn" onClick={clearAll}>Limpar tudo</button>
        </div>
      </div>
    </>
  );
}
