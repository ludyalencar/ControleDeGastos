namespace ControleGastos.Api.Exceptions;

// Lançada quando o PessoaId informado na transação não existe no cadastro.
public class PessoaNaoEncontradaException : Exception
{
    public PessoaNaoEncontradaException(int pessoaId)
        : base($"Pessoa com Id {pessoaId} não encontrada.") { }
}

// Lançada quando uma regra de negócio da transação é violada
// (ex: menor de idade tentando cadastrar uma receita).
public class RegraTransacaoInvalidaException : Exception
{
    public RegraTransacaoInvalidaException(string mensagem) : base(mensagem) { }
}