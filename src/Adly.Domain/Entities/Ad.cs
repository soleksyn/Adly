using Adly.Domain.Enums;

namespace Adly.Domain.Entities;

public class Ad
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public AdType Type { get; set; }
    public decimal? Price { get; set; }
    public string? City { get; set; }
    public AdStatus Status { get; set; } = AdStatus.Active;

    public int CategoryId { get; set; }
    public Category Category { get; set; } = null!;

    public int? SubCategoryId { get; set; }
    public Category? SubCategory { get; set; }

    public int UserId { get; set; }
    public User User { get; set; } = null!;

    public ICollection<SavedAd> SavedByUsers { get; set; } = new List<SavedAd>();

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
