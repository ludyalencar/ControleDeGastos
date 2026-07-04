import { useState } from "react";
import PessoasPage from "./pages/PessoasPage";
import TransacoesPage from "./pages/TransacoesPage";
import TotaisPage from "./pages/TotaisPage";

type Aba = "pessoas" | "transacoes" | "totais";

function App() {
  const [abaAtiva, setAbaAtiva] = useState<Aba>("pessoas");

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Controle de Gastos Residenciais</h1>

      {/* Navegação simples entre as telas usando estado local (sem router) */}
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${abaAtiva === "pessoas" ? "active" : ""}`}
            onClick={() => setAbaAtiva("pessoas")}
          >
            Pessoas
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${abaAtiva === "transacoes" ? "active" : ""}`}
            onClick={() => setAbaAtiva("transacoes")}
          >
            Transações
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${abaAtiva === "totais" ? "active" : ""}`}
            onClick={() => setAbaAtiva("totais")}
          >
            Totais
          </button>
        </li>
      </ul>

      {abaAtiva === "pessoas" && <PessoasPage />}
      {abaAtiva === "transacoes" && <TransacoesPage />}
      {abaAtiva === "totais" && <TotaisPage />}
    </div>
  );
}

export default App;