import { useState } from "react";
import ExibeNome from "./ExibeNome";

function ExercicioDois() {
  const [nome, setNome] = useState("Ana");

  // Outro estado, sem relação com a prop. Mexer nele re-renderiza o pai
  // e o filho, mas NÃO deve gerar um novo log, porque 'nome' não mudou.
  const [outroContador, setOutroContador] = useState(0);

  return (
    <div>
      <ExibeNome nome={nome} />

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button onClick={() => setNome("Ana")}>Nome: Ana</button>
        <button onClick={() => setNome("Bruno")}>Nome: Bruno</button>
        <button onClick={() => setNome("Carla")}>Nome: Carla</button>
        <button onClick={() => setOutroContador(outroContador + 1)}>
          Mexer em outro estado ({outroContador})
        </button>
      </div>
    </div>
  );
}

export default ExercicioDois;
