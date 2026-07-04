import { useEffect, useState } from "react";
import type { Pessoa, Transacao, TransacaoCreate, TipoTransacao } from "../types";
import { listarPessoas } from "../api";
import { listarTransacoes, criarTransacao } from "../api";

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
      <h2>Cadastro de Transações</h2>

      <form onSubmit={handleSubmit} className="row g-2 align-items-end mb-4">
        <div className="col-auto">
          <label className="form-label">Descrição</label>
          <input
            type="text"
            className="form-control"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            required
          />
        </div>

        <div className="col-auto">
          <label className="form-label">Valor</label>
          <input
            type="number"
            className="form-control"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            required
            min={0}
          />
        </div>

        <div className="col-auto">
          <label className="form-label">Data</label>
          <input
            type="date"
            className="form-control"
            value={data}
            onChange={(e) => setData(e.target.value)}
            required
          />
        </div>

        <div className="col-auto">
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

        <div className="col-auto">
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
                {pessoa.nome} ({pessoa.idade} anos)
              </option>
            ))}
          </select>
        </div>

        <div className="col-auto">
          <button type="submit" className="btn btn-primary">
            Cadastrar
          </button>
        </div>
      </form>

      {erro && <div className="alert alert-danger">{erro}</div>}

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Id</th>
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
              <td>{transacao.id}</td>
              <td>{transacao.descricao}</td>
              <td>{transacao.valor}</td>
              <td>{new Date(transacao.data).toLocaleDateString("pt-BR")}</td>
              <td>
                <span
                  className={`badge ${
                    transacao.tipo === "Receita" ? "bg-success" : "bg-danger"
                  }`}
                >
                  {transacao.tipo}
                </span>
              </td>
              <td>{transacao.nomePessoa}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {transacoes.length === 0 && (
        <p className="text-muted">Nenhuma transação cadastrada.</p>
      )}
    </div>
  );
}

export default TransacoesPage;