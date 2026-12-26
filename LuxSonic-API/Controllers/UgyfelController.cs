using LuxSonic_API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace LuxSonic_API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UgyfelController : ControllerBase
    {
        private HangositasContext _context;
        public UgyfelController(HangositasContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> Get()
        {
            var ugyfelek = await _context.UgyfelList
                .Include(u => u.Rendelesek)
                    .ThenInclude(r => r.RendelesEszkozok)
                .Include(u => u.Rendelesek)
                    .ThenInclude(r => r.Szamlak)
                .ToListAsync();

            return Ok(ugyfelek);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var ugyfel = await _context.UgyfelList
                .Include(u => u.Rendelesek)
                    .ThenInclude(r => r.RendelesEszkozok)
                .Include(u => u.Rendelesek)
                    .ThenInclude(r => r.Szamlak)
                .FirstOrDefaultAsync(x => x.Id == id);

            if (ugyfel is null)
            {
                return NotFound();
            }

            return Ok(ugyfel);
        }
    }
}
