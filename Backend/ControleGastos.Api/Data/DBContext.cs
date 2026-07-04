using Microsoft.EntityFrameworkCore;
using ControleGastos.Api.Models;

namespace ControleGastos.Api.Data;

public class AppDBContext : DbContext
{
    public AppDBContext(DbContextOptions<AppDBContext> options) : base(options)
    {
        
    } 
    public DbSet<Pessoa> Pessoas {get; set;}
    public DbSet<Transacao> Transacoes {get; set;}
}