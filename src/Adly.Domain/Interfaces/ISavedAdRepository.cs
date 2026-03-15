using Adly.Domain.Entities;

namespace Adly.Domain.Interfaces;

public interface ISavedAdRepository
{
    Task<List<Ad>> GetSavedAdsByUserIdAsync(int userId);
    Task<bool> IsSavedAsync(int userId, int adId);
    Task SaveAsync(int userId, int adId);
    Task UnsaveAsync(int userId, int adId);
    Task<bool> AdExistsAsync(int adId);
}
