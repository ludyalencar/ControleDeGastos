import { useState } from "react";
import PessoasPage from "./pages/PessoasPage";
import TransacoesPage from "./pages/TransacoesPage";
import TotaisPage from "./pages/TotaisPage";

type Aba = "pessoas" | "transacoes" | "totais";

function App() {
  const [abaAtiva, setAbaAtiva] = useState<Aba>("pessoas");

  return (
    <div className="container py-4" style={{ maxWidth: "960px" }}>
      <div className="d-flex align-items-center gap-2 mb-4">
        <i className="bi bi-wallet2 fs-2" style={{ color: "var(--cor-primaria)" }}></i>
        <h1 className="mb-0">Controle de Gastos Residenciais</h1>
      </div>

      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${abaAtiva === "pessoas" ? "active" : ""}`}
            onClick={() => setAbaAtiva("pessoas")}
          >
            <i className="bi bi-people-fill me-1"></i> Pessoas
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${abaAtiva === "transacoes" ? "active" : ""}`}
            onClick={() => setAbaAtiva("transacoes")}
          >
            <i className="bi bi-arrow-left-right me-1"></i> Transações
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${abaAtiva === "totais" ? "active" : ""}`}
            onClick={() => setAbaAtiva("totais")}
          >
            <i className="bi bi-bar-chart-fill me-1"></i> Totais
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