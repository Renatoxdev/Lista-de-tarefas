import React, { createContext, useContext, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { uid } from "../utils/uid";
const TodoContext = createContext(null);

export function useTodos() {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error("useTodos must be used within TodoProvider");
  return ctx;
}

export function TodoProvider({ children }) {
  const [todos, setTodos] = useLocalStorage("todos_v1", []);


  const addTodo = (title) => {
    const newTodo = {
      id: uid(),
      title: title.trim(),
      completed: false,
      createdAt: Date.now(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  const toggleTodo = (id) => {
    setTodos((prev) => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const removeTodo = (id) => {
    setTodos((prev) => prev.filter(t => t.id !== id));
  };

  const clearAll = () => setTodos([]);

  const value = useMemo(() => ({
    todos,
    addTodo,
    toggleTodo,
    removeTodo,
    clearAll,
  }), [todos]);

  return (
    <TodoContext.Provider value={value}>
      {children}
    </TodoContext.Provider>
  );
}
