using Adly.Domain.Enums;

namespace Adly.Application.DTOs;

public class AdFilterDto
{
    public int? CategoryId { get; set; }
    public AdType? Type { get; set; }
    public string? Search { get; set; }
    public string? City { get; set; }
    public decimal? MinPrice { get; set; }
    public decimal? MaxPrice { get; set; }
    public int? SubCategoryId { get; set; }
}
