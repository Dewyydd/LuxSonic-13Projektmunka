
using LuxSonic_API.Models;
using Microsoft.EntityFrameworkCore;
using System.Text.Json.Serialization;

namespace LuxSonic_API
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            var connectionString = builder.Configuration.GetConnectionString("HangositasConnStr");

            // Ha nincsen kapcsolati string hibát adunk ki.
            if (connectionString == null)
            {
                throw new ApplicationException("Adatbázis nem elérhető!");
            }
            // Az AddDbContext metódus segítségével az API szolgáltatásai közé
            // felvesszük a mi Context osztályunkat.
            builder.Services.AddDbContext<HangositasContext>(
            // A metódus paramétereként megadott lambda kifejezés beállítja,
            dbBuilder =>
            {
                // hogy a kontextus MySQL adatbázist használ a connectionString
                // változóban megadott paraméterek szerint.
                dbBuilder.UseMySQL(connectionString);
            });

            // Add services to the container.

            builder.Services.AddControllers()
                            .AddJsonOptions(options =>
                            {
                                options.JsonSerializerOptions.ReferenceHandler = ReferenceHandler.IgnoreCycles;
                            });
            // Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
            builder.Services.AddOpenApi();

            var app = builder.Build();

            // Configure the HTTP request pipeline.
            if (app.Environment.IsDevelopment())
            {
                app.MapOpenApi();
            }

            app.UseHttpsRedirection();

            app.UseAuthorization();


            app.MapControllers();

            app.Run();
        }
    }
}
