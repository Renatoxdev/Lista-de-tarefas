import React from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import Filters from "./components/Filters";

export default function App() {
  return (
    <div className="app">
      <header>
        <h1>Lista de Tarefas diárias</h1>
      </header>

      <main>
        <TodoForm />
        <TodoList />
      </main>

    </div>
  );
}
