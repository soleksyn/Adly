using Adly.Application.DTOs;
using Adly.Domain.Enums;

namespace Adly.Application.Interfaces;

public interface IAdService
{
    Task<List<AdDto>> GetFilteredAsync(AdFilterDto filter);
    Task<AdDto?> GetByIdAsync(int id);
    Task<List<AdDto>> GetByUserIdAsync(int userId);
    Task<List<AdDto>> GetSimilarAsync(int adId, int categoryId);
    Task<AdDto> CreateAsync(AdCreateDto dto, int userId);
    Task<AdDto?> UpdateAsync(int id, AdUpdateDto dto, int requestingUserId);
    Task<bool> DeleteAsync(int id, int requestingUserId);
}
