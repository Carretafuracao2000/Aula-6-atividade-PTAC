import { useEffect, useRef, useState } from "react";

function CarregamentoUnico() {
  const [horaCarregada, setHoraCarregada] = useState(null);

  // Estado "de enfeite": serve só para forçar re-renderizações
  const [cliques, setCliques] = useState(0);

  // useRef guarda um valor que sobrevive às renderizações
  // sem causar uma nova renderização quando muda.
  const vezesQueEfeitoRodou = useRef(0);

  useEffect(() => {
    vezesQueEfeitoRodou.current += 1;
    console.log("[Exercício 1] Efeito rodou! Vez número", vezesQueEfeitoRodou.current);

    // Simula o carregamento de um dado
    setHoraCarregada(new Date().toLocaleTimeString("pt-BR"));
  }, []); // Array vazio: roda só depois da primeira renderização

  return (
    <div>
      <p>Hora carregada: {horaCarregada ?? "carregando..."}</p>
      <p>Vezes que o efeito rodou: {vezesQueEfeitoRodou.current}</p>

      <button onClick={() => setCliques(cliques + 1)}>
        Forçar re-renderização ({cliques})
      </button>
    </div>
  );
}

export default CarregamentoUnico;
