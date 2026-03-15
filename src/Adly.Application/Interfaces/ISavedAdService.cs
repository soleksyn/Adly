using Adly.Application.DTOs;

namespace Adly.Application.Interfaces;

public interface ISavedAdService
{
    Task<List<AdDto>> GetSavedAdsAsync(int userId);
    Task SaveAdAsync(int userId, int adId);
    Task UnsaveAdAsync(int userId, int adId);
}
