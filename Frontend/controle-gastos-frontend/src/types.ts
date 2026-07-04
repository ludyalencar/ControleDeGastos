// Tipos que espelham os DTOs do backend (C#), usados para tipar
// as respostas da API e os dados dos formulários no front-end.

export interface Pessoa {
  id: number;
  nome: string;
  idade: number;
}

export interface PessoaCreate {
  nome: string;
  idade: number;
}

// Precisa bater com o enum TipoTransacao do backend (Receita = 0, Despesa = 1)
export type TipoTransacao = "Receita" | "Despesa";

export interface Transacao {
  id: number;
  descricao: string;
  valor: number;
  data: string; // vem como string ISO da API
  tipo: TipoTransacao;
  pessoaId: number;
  nomePessoa: string;
}

export interface TransacaoCreate {
  descricao: string;
  valor: number;
  data: string;
  tipo: TipoTransacao;
  pessoaId: number;
}

export interface TotalPessoa {
  pessoaId: number;
  nome: string;
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
}

export interface TotalGeral {
  pessoas: TotalPessoa[];
  totalReceitasGeral: number;
  totalDespesasGeral: number;
  saldoGeral: number;
}