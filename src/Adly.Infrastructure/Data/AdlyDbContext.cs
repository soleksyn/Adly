using Adly.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace Adly.Infrastructure.Data;

public class AdlyDbContext : DbContext
{
    public AdlyDbContext(DbContextOptions<AdlyDbContext> options) : base(options) { }

    public DbSet<User> Users => Set<User>();
    public DbSet<Ad> Ads => Set<Ad>();
    public DbSet<Category> Categories => Set<Category>();
    public DbSet<SavedAd> SavedAds => Set<SavedAd>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<SavedAd>(e =>
        {
            e.HasKey(sa => new { sa.UserId, sa.AdId });
            e.HasOne(sa => sa.User).WithMany(u => u.SavedAds).HasForeignKey(sa => sa.UserId).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(sa => sa.Ad).WithMany(a => a.SavedByUsers).HasForeignKey(sa => sa.AdId).OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<User>(e =>
        {
            e.HasIndex(u => u.Email).IsUnique();
            e.Property(u => u.Name).HasMaxLength(100);
            e.Property(u => u.Email).HasMaxLength(200);
        });

        modelBuilder.Entity<Ad>(e =>
        {
            e.Property(a => a.Title).HasMaxLength(200);
            e.Property(a => a.Description).HasMaxLength(4000);
            e.HasIndex(a => a.Title);
            e.HasIndex(a => a.City);
            e.HasOne(a => a.Category).WithMany(c => c.Ads).HasForeignKey(a => a.CategoryId);
            e.HasOne(a => a.SubCategory).WithMany().HasForeignKey(a => a.SubCategoryId).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(a => a.User).WithMany(u => u.Ads).HasForeignKey(a => a.UserId);
        });

        modelBuilder.Entity<Category>(e =>
        {
            e.Property(c => c.Name).HasMaxLength(100);

            e.HasOne(c => c.Parent)
                .WithMany(c => c.SubCategories)
                .HasForeignKey(c => c.ParentId)
                .OnDelete(DeleteBehavior.Restrict);

            e.HasData(
                // Top-level categories
                new Category { Id = 1, Name = "Electronics" },
                new Category { Id = 2, Name = "Vehicles" },
                new Category { Id = 3, Name = "Real Estate" },
                new Category { Id = 4, Name = "Services" },
                new Category { Id = 5, Name = "Other" },
                // Electronics subcategories
                new Category { Id = 6, Name = "Phones", ParentId = 1 },
                new Category { Id = 7, Name = "Laptops", ParentId = 1 },
                new Category { Id = 8, Name = "TV & Audio", ParentId = 1 },
                new Category { Id = 9, Name = "Accessories", ParentId = 1 },
                // Vehicles subcategories
                new Category { Id = 10, Name = "Cars", ParentId = 2 },
                new Category { Id = 11, Name = "Motorcycles", ParentId = 2 },
                new Category { Id = 12, Name = "Parts", ParentId = 2 },
                // Real Estate subcategories
                new Category { Id = 13, Name = "Apartments", ParentId = 3 },
                new Category { Id = 14, Name = "Houses", ParentId = 3 },
                new Category { Id = 15, Name = "Commercial Property", ParentId = 3 },
                // Services subcategories
                new Category { Id = 16, Name = "Tutoring", ParentId = 4 },
                new Category { Id = 17, Name = "Repair", ParentId = 4 },
                new Category { Id = 18, Name = "Beauty", ParentId = 4 },
                new Category { Id = 19, Name = "Transport", ParentId = 4 }
            );
        });

        // Seed data for Users
        modelBuilder.Entity<User>().HasData(
            new User
            {
                Id = 1,
                Name = "John Doe",
                Email = "john@example.com",
                PasswordHash = "/5qdYojap1EnFTIjnPrOvA==:9RK2Dy6nWHJm06sviWL3FqoPvSW1ZoqH112SMPer1NY=",
                CreatedAt = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc)
            },
            new User
            {
                Id = 2,
                Name = "Jane Smith",
                Email = "jane@example.com",
                PasswordHash = "/5qdYojap1EnFTIjnPrOvA==:9RK2Dy6nWHJm06sviWL3FqoPvSW1ZoqH112SMPer1NY=",
                CreatedAt = new DateTime(2026, 1, 2, 0, 0, 0, DateTimeKind.Utc)
            }
        );

        // Seed data for Ads
        modelBuilder.Entity<Ad>().HasData(
            new Ad
            {
                Id = 1,
                Title = "iPhone 15 Pro",
                Description = "Brand new, sealed in box.",
                Type = Adly.Domain.Enums.AdType.Commercial,
                CategoryId = 1,
                UserId = 1,
                CreatedAt = new DateTime(2026, 1, 10, 0, 0, 0, DateTimeKind.Utc)
            },
            new Ad
            {
                Id = 2,
                Title = "Used Toyota Camry 2020",
                Description = "Good condition, runs perfectly.",
                Type = Adly.Domain.Enums.AdType.NonCommercial,
                CategoryId = 2,
                UserId = 2,
                CreatedAt = new DateTime(2026, 1, 15, 0, 0, 0, DateTimeKind.Utc)
            }
        );
    }
}
