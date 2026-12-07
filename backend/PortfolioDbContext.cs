using Microsoft.EntityFrameworkCore;

class PortfolioDbContext : DbContext
{
    public DbSet<Project> Projects { get; set; }

    public PortfolioDbContext(DbContextOptions<PortfolioDbContext> options)
        : base(options) { }
}
