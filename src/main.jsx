import { createRoot } from "react-dom/client";
import App from "./App";

// Repare: aqui não usamos <StrictMode>.
// No modo de desenvolvimento, o StrictMode executa cada useEffect duas vezes
// de propósito (para ajudar a achar bugs). Isso atrapalharia a conferência
// do exercício 1, que quer provar que o efeito roda "apenas uma vez".
createRoot(document.getElementById("root")).render(<App />);
