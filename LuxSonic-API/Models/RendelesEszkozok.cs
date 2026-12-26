using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace LuxSonic_API.Models
{
    [Table("Rendeles_Eszkoz")]
    [PrimaryKey(nameof(RendelesId), nameof(EszkozId))]
    public class RendelesEszkoz
    {
        [Column("Rendeles_id")]
        public int RendelesId { get; set; }

        [Column("Eszkoz_id")]
        public int EszkozId { get; set; }

        [ForeignKey(nameof(RendelesId))]
        public Rendeles? Rendeles { get; set; }

        [ForeignKey(nameof(EszkozId))]
        public Eszkoz? Eszkoz { get; set; }
    }
}