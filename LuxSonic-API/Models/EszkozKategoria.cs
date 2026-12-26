using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace LuxSonic_API.Models
{
    [Table("Eszkoz_kategoria")]
    public class EszkozKategoria
    {
        [Column("Ekat_id")]
        public int Id { get; set; }

        [Column("Kategorianev")]
        public required string Kategorianev { get; set; }

        public ICollection<Eszkoz> Eszkozok { get; set; } = new List<Eszkoz>();
    }
}