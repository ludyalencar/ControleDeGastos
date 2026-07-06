import { useEffect, useState } from "react";
import type { TotalGeral } from "../types";
import { obterTotais } from "../api";

function formatarMoeda(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function TotaisPage() {
  const [totais, setTotais] = useState<TotalGeral | null>(null);

  useEffect(() => {
    carregarTotais();
  }, []);

  async function carregarTotais() {
    const dados = await obterTotais();
    setTotais(dados);
  }

  if (totais === null) {
    return <p>Carregando totais...</p>;
  }

  return (
    <div>
      <h2 className="mb-3">
        <i className="bi bi-bar-chart-fill me-2"></i>
        Consulta de Totais
      </h2>

      <div className="card shadow-sm">
        <div className="card-body">
          <div className="d-flex justify-content-end mb-3">
            <button className="btn btn-outline-secondary btn-sm" onClick={carregarTotais}>
              <i className="bi bi-arrow-clockwise me-1"></i> Atualizar
            </button>
          </div>

          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr>
                <th>Pessoa</th>
                <th>Total Receitas</th>
                <th>Total Despesas</th>
                <th>Saldo</th>
              </tr>
            </thead>
            <tbody>
              {totais.pessoas.map((pessoa) => (
                <tr key={pessoa.pessoaId}>
                  <td>{pessoa.nome}</td>
                  <td className="text-success fw-semibold">
                    {formatarMoeda(pessoa.totalReceitas)}
                  </td>
                  <td className="text-danger fw-semibold">
                    {formatarMoeda(pessoa.totalDespesas)}
                  </td>
                  <td
                    className={`fw-bold ${
                      pessoa.saldo >= 0 ? "text-success" : "text-danger"
                    }`}
                  >
                    {formatarMoeda(pessoa.saldo)}
                  </td>
                </tr>
              ))}
            </tbody>

            <tfoot>
              <tr className="table-light fw-bold border-top border-2">
                <td>Total Geral</td>
                <td className="text-success">{formatarMoeda(totais.totalReceitasGeral)}</td>
                <td className="text-danger">{formatarMoeda(totais.totalDespesasGeral)}</td>
                <td className={totais.saldoGeral >= 0 ? "text-success" : "text-danger"}>
                  {formatarMoeda(totais.saldoGeral)}
                </td>
              </tr>
            </tfoot>
          </table>

          {totais.pessoas.length === 0 && (
            <p className="text-muted text-center mb-0 py-3">
              Nenhuma pessoa cadastrada ainda.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default TotaisPage;