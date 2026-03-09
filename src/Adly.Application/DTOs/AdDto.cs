using Adly.Domain.Enums;

namespace Adly.Application.DTOs;

public class AdDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public AdType Type { get; set; }
    public string TypeName => Type.ToString();
    public decimal? Price { get; set; }
    public string? City { get; set; }
    public AdStatus Status { get; set; }
    
    public int CategoryId { get; set; }
    public string CategoryName { get; set; } = string.Empty;
    public int? SubCategoryId { get; set; }
    public string? SubCategoryName { get; set; }
    
    public int UserId { get; set; }
    public string UserName { get; set; } = string.Empty;

    public DateTime CreatedAt { get; set; }
}
