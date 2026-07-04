using Microsoft.AspNetCore.Mvc;
using ControleGastos.Api.DTOs;
using ControleGastos.Api.Services;
using ControleGastos.Api.Models;

namespace ControleGastos.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PessoaController : ControllerBase
{
    private readonly PessoaService _service;
    public PessoaController(PessoaService service)
    {
        _service = service;
    }
    
    [HttpGet]
    public async Task<ActionResult<List<PessoaResponseDTO>>> ListarTudo()
    {
        var pessoas = await _service.ListarTudo();
        return Ok(pessoas);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<PessoaResponseDTO>> BuscarID(int id)
    {
        var pessoa = await _service.BuscarID(id);
        if (pessoa is null)
            return NotFound(new { mensagem = $"Pessoa com ID {id} não encontrada."});
        return Ok(pessoa);
    }

    [HttpPost]
    public async Task<ActionResult<PessoaResponseDTO>> CriarPessoa(
        [FromBody] PessoaCreateDTO dto)
    {
        var pessoa = await _service.CriarPessoa(dto);
        return CreatedAtAction(
            nameof(BuscarID),
            new { id = pessoa.Id },
            pessoa);
    }

    [HttpDelete ("{id}")]
    public async Task<IActionResult> RemoverPessoa(int id)
    {
        var removido = await _service.RemoverPessoa(id);
        if (!removido)
            return NotFound(new { mensagem = $"Pessoa com ID {id} não encontrada."});
        return NoContent();

    }
}