export interface Pessoa {
  id: number;
  nome: string;
  idade: number;
}

export interface PessoaCreate {
  nome: string;
  idade: number;
}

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