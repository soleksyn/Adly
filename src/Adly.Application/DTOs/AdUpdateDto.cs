using System.ComponentModel.DataAnnotations;
using Adly.Domain.Enums;

namespace Adly.Application.DTOs;

public class AdUpdateDto
{
    [Required]
    [StringLength(200)]
    public string Title { get; set; } = string.Empty;

    [Required]
    [StringLength(4000)]
    public string Description { get; set; } = string.Empty;

    [Required]
    public AdType Type { get; set; }

    [Range(0, 1000000000)]
    public decimal? Price { get; set; }

    [StringLength(100)]
    public string? City { get; set; }

    [Required]
    [Range(1, int.MaxValue)]
    public int CategoryId { get; set; }

    public int? SubCategoryId { get; set; }

    [Required]
    public AdStatus Status { get; set; }
}
