using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ControleGastos.Api.DTOs;
using ControleGastos.Api.Exceptions;
using ControleGastos.Api.Services;


namespace ControleGastos.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TransacoesController : ControllerBase
{
    private readonly TransacaoService _service;

    public TransacoesController (TransacaoService service)
    {
        _service = service;
    }
    [HttpGet]
    public async Task<ActionResult<List<TransacaoResponseDTO>>> ListarTudo()
    {
        var transacoes = await _service.ListarTudo();
        return Ok(transacoes);
    }
    [HttpGet("totais")]
    public async Task<ActionResult<TotalGeralDTO>> ObterTotais()
    {
        var totais = await _service.ObterTotais();
        return Ok(totais);
    }
    [HttpPost]
    public async Task<ActionResult<TransacaoResponseDTO>> CriarTransacao(
        [FromBody] TransacaoCreateDTO dto)
    {
        try
        {
            var transacao = await _service.CriarTransacao(dto);
            return CreatedAtAction(
                nameof(ListarTudo),
                new { id = transacao.Id },
                transacao);
        }
        catch (PessoaNaoEncontradaException ex)
        {
            return NotFound(new { mensagem = ex.Message });
        }
        catch (RegraTransacaoInvalidaException ex)
        {
            return BadRequest(new { mensagem = ex.Message});
        }
    }
}