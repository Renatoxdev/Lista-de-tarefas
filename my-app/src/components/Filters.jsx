import React from "react";

const Filters = React.memo(function Filters({ value = "all", onChange }) {
  
  return (
    <div className="filters" role="tablist" aria-label="Filtrar tarefas">
      <button
        className={value === "all" ? "btn active" : "btn"}
        onClick={() => onChange("all")}
      >
        Todas
      </button>
      <button
        className={value === "pending" ? "btn active" : "btn"}
        onClick={() => onChange("pending")}
      >
        Pendentes
      </button>
      <button
        className={value === "completed" ? "btn active" : "btn"}
        onClick={() => onChange("completed")}
      >
        Concluídas
      </button>
    </div>
  );
});

export default Filters;
