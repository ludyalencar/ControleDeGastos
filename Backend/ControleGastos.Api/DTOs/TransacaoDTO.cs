using ControleGastos.Api.Data;
using ControleGastos.Api.Models;
namespace ControleGastos.Api.DTOs;

public class TransacaoCreateDTO
{
    public required string Descricao {get; set;}
    public int Valor {get; set;}
    public DateTime Data {get; set;}
    public TipoTransacao Tipo {get; set;}
    public int PessoaId {get; set;}

}
public class TransacaoResponseDTO
{
    public int Id {get; set;}
    public required string Descricao {get; set;}
    public int Valor {get; set;}
    public DateTime Data {get; set;}
    public TipoTransacao Tipo {get; set;}
    public int PessoaId {get; set;}
    public required string NomePessoa {get; set;}
}