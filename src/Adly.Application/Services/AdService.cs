using Adly.Application.DTOs;
using Adly.Application.Interfaces;
using Adly.Domain.Entities;
using Adly.Domain.Interfaces;
using AutoMapper;
using Microsoft.Extensions.Logging;

namespace Adly.Application.Services;

public class AdService : IAdService
{
    private readonly IAdRepository _adRepository;
    private readonly IMapper _mapper;
    private readonly ILogger<AdService> _logger;

    public AdService(IAdRepository adRepository, IMapper mapper, ILogger<AdService> logger)
    {
        _adRepository = adRepository;
        _mapper = mapper;
        _logger = logger;
    }

    public async Task<List<AdDto>> GetFilteredAsync(AdFilterDto filter)
    {
        var ads = await _adRepository.GetFilteredAsync(
            filter.CategoryId, filter.Type, filter.Search,
            filter.City, filter.MinPrice, filter.MaxPrice, filter.SubCategoryId);

        return _mapper.Map<List<AdDto>>(ads);
    }

    public async Task<AdDto?> GetByIdAsync(int id)
    {
        var ad = await _adRepository.GetByIdAsync(id);
        return _mapper.Map<AdDto?>(ad);
    }

    public async Task<List<AdDto>> GetByUserIdAsync(int userId)
    {
        var ads = await _adRepository.GetByUserIdAsync(userId);
        return _mapper.Map<List<AdDto>>(ads);
    }

    public async Task<List<AdDto>> GetSimilarAsync(int adId, int categoryId)
    {
        var ads = await _adRepository.GetSimilarAsync(adId, categoryId);
        return _mapper.Map<List<AdDto>>(ads);
    }

    public async Task<AdDto> CreateAsync(AdCreateDto dto, int userId)
    {
        var ad = _mapper.Map<Ad>(dto);
        ad.UserId = userId;

        ad = await _adRepository.CreateAsync(ad);
        _logger.LogInformation("Ad {AdId} created by user {UserId}", ad.Id, userId);

        return _mapper.Map<AdDto>(ad);
    }

    public async Task<AdDto?> UpdateAsync(int id, AdUpdateDto dto, int requestingUserId)
    {
        var ad = await _adRepository.GetByIdAsync(id);
        if (ad == null)
        {
            _logger.LogWarning("Ad {AdId} not found for update by user {UserId}", id, requestingUserId);
            return null;
        }
        if (ad.UserId != requestingUserId)
        {
            _logger.LogWarning("User {UserId} attempted to update ad {AdId} owned by {OwnerId}",
                requestingUserId, id, ad.UserId);
            return null;
        }

        _mapper.Map(dto, ad);

        ad = await _adRepository.UpdateAsync(ad);
        _logger.LogInformation("Ad {AdId} updated by user {UserId}", ad.Id, requestingUserId);

        return _mapper.Map<AdDto>(ad);
    }

    public async Task<bool> DeleteAsync(int id, int requestingUserId)
    {
        var ad = await _adRepository.GetByIdAsync(id);
        if (ad == null)
        {
            _logger.LogWarning("Ad {AdId} not found for deletion by user {UserId}", id, requestingUserId);
            return false;
        }
        if (ad.UserId != requestingUserId)
        {
            _logger.LogWarning("User {UserId} attempted to delete ad {AdId} owned by {OwnerId}",
                requestingUserId, id, ad.UserId);
            return false;
        }

        await _adRepository.DeleteAsync(ad);
        _logger.LogInformation("Ad {AdId} deleted by user {UserId}", id, requestingUserId);
        return true;
    }
}
