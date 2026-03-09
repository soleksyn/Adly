using Adly.Domain.Enums;

namespace Adly.Application.DTOs;

public class AdUpdateDto
{
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public AdType Type { get; set; }
    public decimal? Price { get; set; }
    public string? City { get; set; }
    public int CategoryId { get; set; }
    public int? SubCategoryId { get; set; }
    public AdStatus Status { get; set; }
}
