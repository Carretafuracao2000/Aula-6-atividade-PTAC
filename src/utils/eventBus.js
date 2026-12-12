// Padrão Observer: quem quer ouvir um evento se inscreve (subscribe),
// e quem quer avisar dispara o evento (emit).
// Assim, os componentes conversam sem precisar de props entre eles.

// Guarda a lista de funções que estão ouvindo cada evento.
// Exemplo: { "novo-aviso": [funcaoA, funcaoB] }
const ouvintes = {};

export function subscribe(evento, callback) {
  if (!ouvintes[evento]) {
    ouvintes[evento] = [];
  }

  ouvintes[evento].push(callback);

  // Devolve uma função para cancelar a inscrição.
  // Será usada na limpeza do useEffect, evitando ouvintes "fantasmas".
  return function cancelarInscricao() {
    ouvintes[evento] = ouvintes[evento].filter((funcao) => funcao !== callback);
  };
}

export function emit(evento, dados) {
  const lista = ouvintes[evento] ?? [];

  lista.forEach((callback) => callback(dados));
}
