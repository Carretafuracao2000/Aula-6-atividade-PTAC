import { emit } from "../utils/eventBus";

// Este componente não recebe props e não conhece quem está ouvindo.
// Ele só avisa: "aconteceu um novo aviso".
function BotaoEmissor() {
  function enviarAviso() {
    emit("novo-aviso", {
      texto: "Alguém clicou no botão!",
      hora: new Date().toLocaleTimeString("pt-BR"),
    });
  }

  return <button onClick={enviarAviso}>Emitir aviso</button>;
}

export default BotaoEmissor;
