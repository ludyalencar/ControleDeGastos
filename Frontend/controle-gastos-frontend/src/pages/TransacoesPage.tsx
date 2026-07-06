import { useEffect, useState } from "react";
import type { Pessoa, Transacao, TransacaoCreate, TipoTransacao } from "../types";
import { listarPessoas } from "../api";
import { listarTransacoes, criarTransacao } from "../api";

// Formata um número como moeda brasileira (R$ 1.234,56)
function formatarMoeda(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function TransacoesPage() {
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);

  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");
  const [data, setData] = useState("");
  const [tipo, setTipo] = useState<TipoTransacao>("Receita");
  const [pessoaId, setPessoaId] = useState("");

  const [erro, setErro] = useState("");

  useEffect(() => {
    carregarTransacoes();
    carregarPessoas();
  }, []);

  async function carregarTransacoes() {
    const dados = await listarTransacoes();
    setTransacoes(dados);
  }

  async function carregarPessoas() {
    const dados = await listarPessoas();
    setPessoas(dados);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro("");

    const dados: TransacaoCreate = {
      descricao,
      valor: Number(valor),
      data: data,
      tipo,
      pessoaId: Number(pessoaId),
    };

    try {
      await criarTransacao(dados);
      setDescricao("");
      setValor("");
      setData("");
      setTipo("Receita");
      setPessoaId("");
      await carregarTransacoes();
    } catch (err) {
      const mensagem = err instanceof Error ? err.message : "Erro ao cadastrar transação.";
      setErro(mensagem);
    }
  }

  return (
    <div>
      <h2 className="mb-3">
        <i className="bi bi-arrow-left-right me-2"></i>
        Cadastro de Transações
      </h2>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <form onSubmit={handleSubmit} className="row g-3 align-items-end">
            <div className="col-md-4">
              <label className="form-label">Descrição</label>
              <input
                type="text"
                className="form-control"
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                required
              />
            </div>

            <div className="col-md-2">
              <label className="form-label">Valor (R$)</label>
              <input
                type="number"
                className="form-control"
                value={valor}
                onChange={(e) => setValor(e.target.value)}
                required
                min={0}
              />
            </div>

            <div className="col-md-2">
              <label className="form-label">Data</label>
              <input
                type="date"
                className="form-control"
                value={data}
                onChange={(e) => setData(e.target.value)}
                required
              />
            </div>

            <div className="col-md-2">
              <label className="form-label">Tipo</label>
              <select
                className="form-select"
                value={tipo}
                onChange={(e) => setTipo(e.target.value as TipoTransacao)}
              >
                <option value="Receita">Receita</option>
                <option value="Despesa">Despesa</option>
              </select>
            </div>

            <div className="col-md-2">
              <label className="form-label">Pessoa</label>
              <select
                className="form-select"
                value={pessoaId}
                onChange={(e) => setPessoaId(e.target.value)}
                required
              >
                <option value="">Selecione...</option>
                {pessoas.map((pessoa) => (
                  <option key={pessoa.id} value={pessoa.id}>
                    {pessoa.nome}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-12">
              <button type="submit" className="btn btn-primary">
                <i className="bi bi-plus-circle me-1"></i> Cadastrar
              </button>
            </div>
          </form>
        </div>
      </div>

      {erro && (
        <div className="alert alert-danger d-flex align-items-center gap-2">
          <i className="bi bi-exclamation-triangle-fill"></i>
          {erro}
        </div>
      )}

      <div className="card shadow-sm">
        <div className="card-body">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr>
                <th>Descrição</th>
                <th>Valor</th>
                <th>Data</th>
                <th>Tipo</th>
                <th>Pessoa</th>
              </tr>
            </thead>
            <tbody>
              {transacoes.map((transacao) => (
                <tr key={transacao.id}>
                  <td>{transacao.descricao}</td>
                  <td className="fw-semibold">{formatarMoeda(transacao.valor)}</td>
                  <td>{new Date(transacao.data).toLocaleDateString("pt-BR")}</td>
                  <td>
                    <span
                      className={`badge ${
                        transacao.tipo === "Receita" ? "bg-success" : "bg-danger"
                      }`}
                    >
                      <i
                        className={`bi ${
                          transacao.tipo === "Receita"
                            ? "bi-arrow-up-circle"
                            : "bi-arrow-down-circle"
                        } me-1`}
                      ></i>
                      {transacao.tipo}
                    </span>
                  </td>
                  <td>{transacao.nomePessoa}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {transacoes.length === 0 && (
            <p className="text-muted text-center mb-0 py-3">
              Nenhuma transação cadastrada.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default TransacoesPage;