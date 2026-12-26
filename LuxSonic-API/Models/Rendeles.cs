using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace LuxSonic_API.Models
{
    [Table("Rendeles")]
    public class Rendeles
    {
        [Column("Rendeles_id")]
        public int Id { get; set; }

        [Column("Ugyfel_id")]
        public int UgyfelId { get; set; }

        [Column("Kezd_datum")]
        public DateTime KezdDatum { get; set; }

        [Column("Zaro_datum")]
        public DateTime ZaroDatum { get; set; }

        public required string Allapot { get; set; }

        public bool Szakember { get; set; }

        public required string Helyszin { get; set; }

        public required string Megjegyzes { get; set; }

        [ForeignKey(nameof(UgyfelId))]
        public Ugyfel? Ugyfel { get; set; }
        public ICollection<RendelesEszkoz> RendelesEszkozok { get; set; } = new List<RendelesEszkoz>();
        public ICollection<Szamla> Szamlak { get; set; } = new List<Szamla>();
    }
}