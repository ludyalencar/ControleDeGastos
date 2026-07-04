using Microsoft.EntityFrameworkCore;
using ControleGastos.Api.Data;
using ControleGastos.Api.Models;
using ControleGastos.Api.DTOs;
using ControleGastos.Api.Exceptions;
using Microsoft.VisualBasic;

namespace ControleGastos.Api.Services;

public class TransacaoService
{
    private readonly AppDBContext _context;
    public TransacaoService(AppDBContext context)
    {
        _context=context;
    }
    public async Task<List<TransacaoResponseDTO>> ListarTudo()
    {
        return await _context.Transacoes
            .Include(t => t.Pessoa)
            .Select(t => new TransacaoResponseDTO
            {
                Id = t.Id,
                Descricao = t.Descricao,
                Valor = t.Valor,
                Data = t.Data,
                Tipo = t.Tipo,
                PessoaId = t.PessoaId,
                NomePessoa = t.Pessoa!.Nome
            }).ToListAsync();
    }

    public async Task<TransacaoResponseDTO> CriarTransacao(TransacaoCreateDTO dto)
    {
        var pessoa = await _context.Pessoas.FindAsync(dto.PessoaId);
        if (pessoa is null)
            throw new PessoaNaoEncontradaException(dto.PessoaId);
            
        if (pessoa.Idade < 18 && dto.Tipo == TipoTransacao.Receita)
            throw new RegraTransacaoInvalidaException(
                "Pessoas menores de idade só podem cadastrar despesas."
                );
        
        var transacao = new Transacao
        {
            Descricao = dto.Descricao,
            Valor = dto.Valor,
            Data = dto.Data,
            Tipo = dto.Tipo,
            PessoaId = dto.PessoaId
        };
        _context.Transacoes.Add(transacao);
        await _context.SaveChangesAsync();

        return new TransacaoResponseDTO
        {
            Id = transacao.Id,
            Descricao = transacao.Descricao,
            Valor = transacao.Valor,
            Data = transacao.Data,
            Tipo = transacao.Tipo,
            PessoaId = transacao.PessoaId,
            NomePessoa = pessoa.Nome
        };
    }
    public async Task<TotalGeralDTO> ObterTotais()
    {
        var pessoas = await _context.Pessoas
            .Include(p => p.Transacoes)
            .ToListAsync();

        var resultado = new TotalGeralDTO();

        foreach (var pessoa in pessoas)
        {
            var totalReceitas = pessoa.Transacoes
                .Where(t => t.Tipo == TipoTransacao.Receita)
                .Sum(t => t.Valor);
            
            var totalDespesas = pessoa.Transacoes
                .Where(t => t.Tipo == TipoTransacao.Despesa)
                .Sum(t => t.Valor);

            resultado.Pessoas.Add(new TotalPessoaDTO
            {
                PessoaId = pessoa.Id,
                Nome = pessoa.Nome,
                TotalReceitas = totalReceitas,
                TotalDespesas = totalDespesas
            });

            resultado.TotalDespesasGeral += totalDespesas;
            resultado.TotalReceitasGeral += totalReceitas;
        }

        return resultado;
    }
}