namespace ControleGastos.Api.DTOs;

public class PessoaCreateDTO
{
    public required string Nome {get; set;}
    public required int Idade {get; set;}
}
public class PessoaResponseDTO
{
    public int Id {get; set;}
    public required string Nome {get; set;}
    public required int Idade {get; set;}
}