using Microsoft.AspNetCore.Components.RenderTree;
using System.ComponentModel.DataAnnotations.Schema;

namespace LuxSonic_API.Models
{
    [Table("ugyfel")]
    public class Ugyfel
    {
        [Column("Ugyfel_id")]
        public required int Id { get; set; }
        public required string Email { get; set; }
        public required string Telefonszam { get; set; }
        public required string Vezeteknev { get; set; }
        public required string Keresztnev { get; set; }
        public required string Jelszo { get; set; }
        public bool Status { get; set; }
        public ICollection<Rendeles> Rendelesek { get; set; } = new List<Rendeles>();
    }
}
