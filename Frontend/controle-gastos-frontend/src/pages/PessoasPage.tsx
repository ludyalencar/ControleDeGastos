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
      <h2 className="mb-3">
        <i className="bi bi-people-fill me-2"></i>
        Cadastro de Pessoas
      </h2>

      {/* Formulário dentro de um card, com sombra sutil */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <form onSubmit={handleSubmit} className="row g-3 align-items-end">
            <div className="col-md-5">
              <label className="form-label">Nome</label>
              <input
                type="text"
                className="form-control"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
              />
            </div>

            <div className="col-md-3">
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

            <div className="col-md-4">
              <button type="submit" className="btn btn-primary w-100">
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

      {/* Tabela dentro de um card também, pra manter consistência visual */}
      <div className="card shadow-sm">
        <div className="card-body">
          <table className="table table-hover align-middle mb-0">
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
                  <td className="text-muted">{pessoa.id}</td>
                  <td>{pessoa.nome}</td>
                  <td>
                    {pessoa.idade}
                    {pessoa.idade < 18 && (
                      <span className="badge bg-secondary ms-2">Menor de idade</span>
                    )}
                  </td>
                  <td className="text-end">
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleRemover(pessoa.id)}
                    >
                      <i className="bi bi-trash3"></i> Remover
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {pessoas.length === 0 && (
            <p className="text-muted text-center mb-0 py-3">
              Nenhuma pessoa cadastrada.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default PessoasPage;