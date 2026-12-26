using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace LuxSonic_API.Models
{
    [Table("Szamla")]
    public class Szamla
    {
        [Key]
        [Column("Szamla_id")]
        public int SzamlaId { get; set; }

        [Column("Rendeles_id")]
        public int RendelesId { get; set; }

        public int Szamlaszam { get; set; }

        [Column("Kiallitas_datum")]
        public DateTime KiallitasDatum { get; set; }

        [Column("Fizetesi_hatarido")]
        public DateTime FizetesiHatarido { get; set; }

        [Column("Fizetesi_mod")]
        public required string FizetesiMod { get; set; }

        public int Afakulcs { get; set; }

        [Column("Kibocsato_neve")]
        public required string KibocsatoNeve { get; set; }

        [Column("Kibocsato_szekhelye")]
        public required string KibocsatoSzekhelye { get; set; }

        [Column("Kibocsato_adoszam")]
        public required string KibocsatoAdoszam { get; set; }

        [Column("Vevo_neve")]
        public required string VevoNeve { get; set; }

        [Column("Vevo_cime")]
        public required string VevoCime { get; set; }

        [Column("Vevo_adoszam")]
        public required string VevoAdoszam { get; set; }
        public int Osszeg { get; set; }

        [ForeignKey(nameof(RendelesId))]
        public Rendeles? Rendeles { get; set; }
    }
}