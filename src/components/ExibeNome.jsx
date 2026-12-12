import { useEffect } from "react";

function ExibeNome({ nome }) {
  useEffect(() => {
    console.log("[Exercício 2] A prop 'nome' agora é:", nome);
  }, [nome]); // Roda na primeira renderização e sempre que 'nome' mudar

  return <p>Nome recebido: {nome}</p>;
}

export default ExibeNome;
