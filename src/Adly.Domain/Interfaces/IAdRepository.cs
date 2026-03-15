using Adly.Domain.Entities;
using Adly.Domain.Enums;

namespace Adly.Domain.Interfaces;

public interface IAdRepository
{
    Task<List<Ad>> GetFilteredAsync(int? categoryId, AdType? type, string? search, string? city, decimal? minPrice, decimal? maxPrice, int? subCategoryId);
    Task<Ad?> GetByIdAsync(int id);
    Task<List<Ad>> GetByUserIdAsync(int userId);
    Task<List<Ad>> GetSimilarAsync(int adId, int categoryId, int limit = 3);
    Task<Ad> CreateAsync(Ad ad);
    Task<Ad> UpdateAsync(Ad ad);
    Task DeleteAsync(Ad ad);
}
