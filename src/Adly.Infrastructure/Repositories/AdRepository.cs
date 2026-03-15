using Adly.Domain.Entities;
using Adly.Domain.Enums;
using Adly.Domain.Interfaces;
using Adly.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Adly.Infrastructure.Repositories;

public class AdRepository : IAdRepository
{
    private readonly AdlyDbContext _db;

    public AdRepository(AdlyDbContext db)
    {
        _db = db;
    }

    public async Task<List<Ad>> GetFilteredAsync(int? categoryId, AdType? type, string? search, string? city, decimal? minPrice, decimal? maxPrice, int? subCategoryId)
    {
        var query = _db.Ads
            .Include(a => a.Category)
            .Include(a => a.SubCategory)
            .Include(a => a.User)
            .Where(a => a.Status == AdStatus.Active)
            .AsQueryable();

        if (categoryId.HasValue)
            query = query.Where(a => a.CategoryId == categoryId.Value);

        if (subCategoryId.HasValue)
            query = query.Where(a => a.SubCategoryId == subCategoryId.Value);

        if (type.HasValue)
            query = query.Where(a => a.Type == type.Value);

        if (!string.IsNullOrWhiteSpace(search))
            query = query.Where(a => a.Title.Contains(search) || a.Description.Contains(search));

        if (!string.IsNullOrWhiteSpace(city))
            query = query.Where(a => a.City != null && a.City.Contains(city));

        if (minPrice.HasValue)
            query = query.Where(a => a.Price >= minPrice.Value);

        if (maxPrice.HasValue)
            query = query.Where(a => a.Price <= maxPrice.Value);

        return await query.OrderByDescending(a => a.CreatedAt).ToListAsync();
    }

    public async Task<Ad?> GetByIdAsync(int id)
    {
        return await _db.Ads
            .Include(a => a.Category)
            .Include(a => a.SubCategory)
            .Include(a => a.User)
            .FirstOrDefaultAsync(a => a.Id == id);
    }

    public async Task<List<Ad>> GetByUserIdAsync(int userId)
    {
        return await _db.Ads
            .Include(a => a.Category)
            .Include(a => a.SubCategory)
            .Include(a => a.User)
            .Where(a => a.UserId == userId)
            .OrderByDescending(a => a.CreatedAt)
            .ToListAsync();
    }

    public async Task<List<Ad>> GetSimilarAsync(int adId, int categoryId, int limit = 3)
    {
        return await _db.Ads
            .Include(a => a.Category)
            .Include(a => a.SubCategory)
            .Include(a => a.User)
            .Where(a => a.CategoryId == categoryId && a.Id != adId && a.Status == AdStatus.Active)
            .OrderByDescending(a => a.CreatedAt)
            .Take(limit)
            .ToListAsync();
    }

    public async Task<Ad> CreateAsync(Ad ad)
    {
        _db.Ads.Add(ad);
        await _db.SaveChangesAsync();
        return (await GetByIdAsync(ad.Id))!;
    }

    public async Task<Ad> UpdateAsync(Ad ad)
    {
        _db.Ads.Update(ad);
        await _db.SaveChangesAsync();
        return (await GetByIdAsync(ad.Id))!;
    }

    public async Task DeleteAsync(Ad ad)
    {
        _db.Ads.Remove(ad);
        await _db.SaveChangesAsync();
    }
}
