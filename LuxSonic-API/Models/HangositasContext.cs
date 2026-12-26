using Microsoft.EntityFrameworkCore;

namespace LuxSonic_API.Models
{
    public class HangositasContext : DbContext
    {
        public HangositasContext(DbContextOptions options) : base(options)
        {

        }
        public DbSet<Ugyfel> UgyfelList { get; set; }
        public DbSet<EszkozKategoria> EszkozKategoriak { get; set; }
        public DbSet<Eszkoz> Eszkozok { get; set; }
        public DbSet<Rendeles> Rendelesek { get; set; }
        public DbSet<RendelesEszkoz> RendelesEszkozok { get; set; }
        public DbSet<Szamla> Szamlak { get; set; }
    }
}
