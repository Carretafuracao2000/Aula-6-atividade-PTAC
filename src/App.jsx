import CarregamentoUnico from "./components/CarregamentoUnico";
import ExercicioDois from "./components/ExercicioDois";
import BotaoEmissor from "./components/BotaoEmissor";
import PainelReceptor from "./components/PainelReceptor";

function App() {
  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 640, margin: "0 auto", padding: 16 }}>
      <h1>Aula 06: useEffect e Padrão Observer</h1>
      <p>Abra o console do navegador (F12) para ver os logs.</p>

      <section>
        <h2>Exercício 1: efeito que roda uma vez</h2>
        <CarregamentoUnico />
      </section>

      <section>
        <h2>Exercício 2: efeito com prop nas dependências</h2>
        <ExercicioDois />
      </section>

      <section>
        <h2>Exercício 3: eventBus (Observer)</h2>
        {/* Os dois componentes são irmãos e não trocam nenhuma prop */}
        <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
          <BotaoEmissor />
          <PainelReceptor />
        </div>
      </section>
    </div>
  );
}

export default App;
