using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace LuxSonic_API.Models
{
    [Table("Eszkoz")]
    public class Eszkoz
    {
        [Column("Eszkoz_id")]
        public int Id { get; set; }

        [Column("Ekat_id")]
        public int EkatId { get; set; }

        public required string Nev { get; set; }

        public int Sorozatszam { get; set; }

        public required string Leiras { get; set; }

        public int Berletidij { get; set; }

        [Column("Kep_url")]
        public required string KepUrl { get; set; }

        [ForeignKey(nameof(EkatId))]
        public EszkozKategoria? Kategoria { get; set; }

        public ICollection<RendelesEszkoz> RendelesEszkozok { get; set; } = new List<RendelesEszkoz>();
    }
}