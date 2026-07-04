using Microsoft.EntityFrameworkCore;
using ControleGastos.Api.Data;
using ControleGastos.Api.Models;
using ControleGastos.Api.DTOs;
using Microsoft.VisualBasic;

namespace ControleGastos.Api.Services;

public class PessoaService
{
    private readonly AppDBContext _context;
    public PessoaService (AppDBContext context)
    {
        _context=context;
    }

    public async Task<List<PessoaResponseDTO>> ListarTudo()
    {
        return await _context.Pessoas
            .Select (p=>new PessoaResponseDTO
            {
                Id=p.Id,
                Nome=p.Nome,
                Idade=p.Idade
            }).ToListAsync();
    }
    public async Task<PessoaResponseDTO?> BuscarID(int id)
    {
        var pessoa=await _context.Pessoas.FindAsync (id);
        if (pessoa is null) 
            return null;
        return new PessoaResponseDTO
        {
            Id=pessoa.Id,
            Nome=pessoa.Nome,
            Idade=pessoa.Idade
        };
    }
    public async Task<PessoaResponseDTO> CriarPessoa(PessoaCreateDTO dto)
    {
        var pessoa=new Pessoa
        {
            Nome=dto.Nome,
            Idade=dto.Idade
        };
        _context.Pessoas.Add(pessoa);
        await _context.SaveChangesAsync();
        return new PessoaResponseDTO
        {
            Id=pessoa.Id,
            Nome=pessoa.Nome,
            Idade=pessoa.Idade
        };
    }
    public async Task<bool> RemoverPessoa (int id)
    {
        var pessoa=await _context.Pessoas.FindAsync(id);
        if (pessoa is null) 
            return false;
        _context.Pessoas.Remove(pessoa);

        await _context.SaveChangesAsync();
        return true;
    }

}
