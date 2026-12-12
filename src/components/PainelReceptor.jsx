import { useEffect, useState } from "react";
import { subscribe } from "../utils/eventBus";

// Este componente também não recebe props.
// Ele se inscreve no evento e atualiza o PRÓPRIO estado quando ele chega.
function PainelReceptor() {
  const [avisos, setAvisos] = useState([]);

  useEffect(() => {
    // Ao montar: se inscreve no evento
    const cancelarInscricao = subscribe("novo-aviso", (aviso) => {
      setAvisos((avisosAnteriores) => [...avisosAnteriores, aviso]);
    });

    // Ao desmontar: cancela a inscrição (função de limpeza do useEffect)
    return cancelarInscricao;
  }, []);

  return (
    <div>
      <p>Avisos recebidos: {avisos.length}</p>

      {avisos.length === 0 ? (
        <p>Nenhum aviso ainda. Clique no botão ao lado.</p>
      ) : (
        <ul>
          {avisos.map((aviso, indice) => (
            <li key={indice}>
              {aviso.texto} ({aviso.hora})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default PainelReceptor;
