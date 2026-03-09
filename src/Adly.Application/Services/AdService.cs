using Adly.Application.DTOs;
using Adly.Application.Interfaces;
using Adly.Domain.Entities;
using Adly.Domain.Enums;
using Adly.Domain.Interfaces;
using Microsoft.AspNetCore.Http;

namespace Adly.Application.Services;

public class AdService : IAdService
{
    private readonly IAdRepository _adRepository;

    public AdService(IAdRepository adRepository)
    {
        _adRepository = adRepository;
    }

    public async Task<List<AdDto>> GetAllAsync(int? categoryId, AdType? type, string? search, string? city, decimal? minPrice, decimal? maxPrice, int? subCategoryId)
    {
        var ads = await _adRepository.GetAllAsync(categoryId, type, search, city, minPrice, maxPrice, subCategoryId);
        return ads.Select(MapToDto).ToList();
    }

    public async Task<AdDto?> GetByIdAsync(int id)
    {
        var ad = await _adRepository.GetByIdAsync(id);
        return ad == null ? null : MapToDto(ad);
    }

    public async Task<List<AdDto>> GetByUserIdAsync(int userId)
    {
        var ads = await _adRepository.GetByUserIdAsync(userId);
        return ads.Select(MapToDto).ToList();
    }

    public async Task<List<AdDto>> GetSimilarAsync(int adId, int categoryId)
    {
        var ads = await _adRepository.GetSimilarAsync(adId, categoryId);
        return ads.Select(MapToDto).ToList();
    }

    public async Task<AdDto> CreateAsync(AdCreateDto dto, int userId)
     {
        var ad = new Ad
        {
            Title = dto.Title,
            Description = dto.Description,
            Type = dto.Type,
            Price = dto.Type == AdType.Commercial ? dto.Price : null,
            City = dto.City,
            CategoryId = dto.CategoryId,
            SubCategoryId = dto.SubCategoryId,
            UserId = userId
        };

        ad = await _adRepository.CreateAsync(ad);
        return MapToDto(ad);
    }

    public async Task<AdDto?> UpdateAsync(int id, AdUpdateDto dto, int requestingUserId)
    {
        var ad = await _adRepository.GetByIdAsync(id);
        if (ad == null) return null;
        if (ad.UserId != requestingUserId) return null;

        ad.Title = dto.Title;
        ad.Description = dto.Description;
        ad.Type = dto.Type;
        ad.Price = dto.Type == AdType.Commercial ? dto.Price : null;
        ad.City = dto.City;
        ad.CategoryId = dto.CategoryId;
        ad.SubCategoryId = dto.SubCategoryId;
        ad.Status = dto.Status;

        ad = await _adRepository.UpdateAsync(ad);
        return MapToDto(ad);
    }

    public async Task<bool> DeleteAsync(int id, int requestingUserId)
    {
        var ad = await _adRepository.GetByIdAsync(id);
        if (ad == null) return false;
        if (ad.UserId != requestingUserId) return false;

        await _adRepository.DeleteAsync(ad);
        return true;
    }

    private static AdDto MapToDto(Ad ad) => new()
    {
        Id = ad.Id,
        Title = ad.Title,
        Description = ad.Description,
        Type = ad.Type,
        Price = ad.Price,
        City = ad.City,
        Status = ad.Status,
        CategoryId = ad.CategoryId,
        CategoryName = ad.Category?.Name ?? string.Empty,
        SubCategoryId = ad.SubCategoryId,
        SubCategoryName = ad.SubCategory?.Name,
        UserId = ad.UserId,
        UserName = ad.User?.Name ?? string.Empty,
        CreatedAt = ad.CreatedAt
    };
}
