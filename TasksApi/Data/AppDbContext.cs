using Microsoft.EntityFrameworkCore;

namespace TasksApi.Data
{
    public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
    {
        public DbSet<Models.Task> Tasks => Set<Models.Task>();

    }
}