namespace ControleGastos.Api.Models;

public class Pessoa
{
    public int Id {get; set;}
    public required string Nome {get; set;}
    public required int Idade {get; set;}
    public ICollection<Transacao> Transacoes {get; set;} = new List<Transacao>();
}
