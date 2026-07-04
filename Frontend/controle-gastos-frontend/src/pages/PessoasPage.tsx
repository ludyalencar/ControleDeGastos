import { useEffect, useState } from "react";
import type { Pessoa, PessoaCreate } from "../types";
import { listarPessoas, criarPessoa, removerPessoa } from "../api";

function PessoasPage() {
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [erro, setErro] = useState("");

  useEffect(() => {
    carregarPessoas();
  }, []);

  async function carregarPessoas() {
    const dados = await listarPessoas();
    setPessoas(dados);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro("");

    const dados: PessoaCreate = {
      nome: nome,
      idade: Number(idade),
    };

    try {
      await criarPessoa(dados);
      setNome("");
      setIdade("");
      await carregarPessoas();
    } catch {
      setErro("Não foi possível cadastrar a pessoa. Verifique os dados.");
    }
  }

  async function handleRemover(id: number) {
    const confirmar = window.confirm(
      "Remover esta pessoa também removerá todas as suas transações. Confirmar?"
    );
    if (!confirmar) return;

    await removerPessoa(id);
    await carregarPessoas();
  }

  return (
    <div>
      <h2>Cadastro de Pessoas</h2>

      <form onSubmit={handleSubmit} className="row g-2 align-items-end mb-4">
        <div className="col-auto">
          <label className="form-label">Nome</label>
          <input
            type="text"
            className="form-control"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
        </div>

        <div className="col-auto">
          <label className="form-label">Idade</label>
          <input
            type="number"
            className="form-control"
            value={idade}
            onChange={(e) => setIdade(e.target.value)}
            required
            min={0}
          />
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
            <th>Nome</th>
            <th>Idade</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {pessoas.map((pessoa) => (
            <tr key={pessoa.id}>
              <td>{pessoa.id}</td>
              <td>{pessoa.nome}</td>
              <td>{pessoa.idade}</td>
              <td>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleRemover(pessoa.id)}
                >
                  Remover
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {pessoas.length === 0 && <p className="text-muted">Nenhuma pessoa cadastrada.</p>}
    </div>
  );
}

export default PessoasPage;