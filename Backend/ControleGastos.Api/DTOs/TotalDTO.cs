namespace ControleGastos.Api.DTOs;

// Resumo financeiro (receitas, despesas e saldo) de uma única pessoa.
public class TotalPessoaDTO
{
    public int PessoaId {get; set;}
    public required string Nome {get; set;}
    public int TotalReceitas {get; set;}
    public int TotalDespesas {get; set;}
    public int Saldo => TotalReceitas - TotalDespesas;
}

// Agrega o resumo de todas as pessoas + o total geral do sistema.
public class TotalGeralDTO
{
    public List<TotalPessoaDTO> Pessoas {get; set;} = new();
    public int TotalReceitasGeral {get; set;}
    public int TotalDespesasGeral {get; set;}
    public int SaldoGeral => TotalReceitasGeral - TotalDespesasGeral;
}