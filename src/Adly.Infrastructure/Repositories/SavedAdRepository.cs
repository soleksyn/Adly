using Adly.Domain.Entities;
using Adly.Domain.Interfaces;
using Adly.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Adly.Infrastructure.Repositories;

public class SavedAdRepository : ISavedAdRepository
{
    private readonly AdlyDbContext _db;

    public SavedAdRepository(AdlyDbContext db)
    {
        _db = db;
    }

    public async Task<List<Ad>> GetSavedAdsByUserIdAsync(int userId)
    {
        return await _db.Ads
            .Where(a => a.SavedByUsers.Any(sa => sa.UserId == userId))
            .Include(a => a.Category)
            .Include(a => a.SubCategory)
            .Include(a => a.User)
            .ToListAsync();
    }

    public async Task<bool> IsSavedAsync(int userId, int adId)
    {
        return await _db.SavedAds.AnyAsync(sa => sa.UserId == userId && sa.AdId == adId);
    }

    public async Task SaveAsync(int userId, int adId)
    {
        var savedAd = new SavedAd
        {
            UserId = userId,
            AdId = adId
        };

        _db.SavedAds.Add(savedAd);
        await _db.SaveChangesAsync();
    }

    public async Task UnsaveAsync(int userId, int adId)
    {
        var savedAd = await _db.SavedAds.FirstOrDefaultAsync(sa => sa.UserId == userId && sa.AdId == adId);
        if (savedAd != null)
        {
            _db.SavedAds.Remove(savedAd);
            await _db.SaveChangesAsync();
        }
    }

    public async Task<bool> AdExistsAsync(int adId)
    {
        return await _db.Ads.AnyAsync(a => a.Id == adId);
    }
}
