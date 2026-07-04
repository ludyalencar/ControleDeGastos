import { useEffect, useState } from "react";
import type { TotalGeral } from "../types";
import { obterTotais } from "../api";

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
      <h2>Consulta de Totais</h2>

      <button className="btn btn-outline-secondary btn-sm mb-3" onClick={carregarTotais}>
        Atualizar
      </button>

      <table className="table table-bordered">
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
              <td className="text-success">{pessoa.totalReceitas}</td>
              <td className="text-danger">{pessoa.totalDespesas}</td>
              <td className={pessoa.saldo >= 0 ? "text-success" : "text-danger"}>
                {pessoa.saldo}
              </td>
            </tr>
          ))}
        </tbody>

        <tfoot>
          <tr className="table-secondary fw-bold">
            <td>Total Geral</td>
            <td className="text-success">{totais.totalReceitasGeral}</td>
            <td className="text-danger">{totais.totalDespesasGeral}</td>
            <td className={totais.saldoGeral >= 0 ? "text-success" : "text-danger"}>
              {totais.saldoGeral}
            </td>
          </tr>
        </tfoot>
      </table>

      {totais.pessoas.length === 0 && (
        <p className="text-muted">Nenhuma pessoa cadastrada ainda.</p>
      )}
    </div>
  );
}

export default TotaisPage;