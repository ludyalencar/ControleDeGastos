import type {
  Pessoa,
  PessoaCreate,
  Transacao,
  TransacaoCreate,
  TotalGeral,
} from "./types";

// Ajuste a porta conforme a que aparece no seu `dotnet run` do backend
const BASE_URL = "http://localhost:5129/api";

// --- Pessoas ---

export async function listarPessoas(): Promise<Pessoa[]> {
  const res = await fetch(`${BASE_URL}/Pessoa`);
  return res.json();
}

export async function criarPessoa(dados: PessoaCreate): Promise<Pessoa> {
  const res = await fetch(`${BASE_URL}/Pessoa`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  });
  if (!res.ok) throw new Error("Erro ao criar pessoa");
  return res.json();
}

export async function removerPessoa(id: number): Promise<void> {
  const res = await fetch(`${BASE_URL}/Pessoa/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Erro ao remover pessoa");
}

// --- Transações ---

export async function listarTransacoes(): Promise<Transacao[]> {
  const res = await fetch(`${BASE_URL}/transacoes`);
  return res.json();
}

export async function criarTransacao(
  dados: TransacaoCreate
): Promise<Transacao> {
  const res = await fetch(`${BASE_URL}/transacoes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  });
  if (!res.ok) {
    // Repassa a mensagem de erro vinda do backend (ex: regra de menor de idade)
    const erro = await res.json();
    throw new Error(erro.mensagem ?? "Erro ao criar transação");
  }
  return res.json();
}

// --- Totais ---

export async function obterTotais(): Promise<TotalGeral> {
  const res = await fetch(`${BASE_URL}/transacoes/totais`);
  return res.json();
}