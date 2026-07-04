namespace ControleGastos.Api.Models;

public enum TipoTransacao
{
    Receita, Despesa
}
public class Transacao
{
    public int Id {get; set;}
    public required string Descricao {get; set;}
    public int Valor {get; set;}
    public DateTime Data {get; set;}
    public TipoTransacao Tipo {get; set;}
    public int PessoaId {get; set;}
    public Pessoa? Pessoa {get; set;} 
}