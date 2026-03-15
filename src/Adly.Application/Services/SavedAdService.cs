using Adly.Application.DTOs;
using Adly.Application.Interfaces;
using Adly.Domain.Interfaces;
using AutoMapper;
using Microsoft.Extensions.Logging;

namespace Adly.Application.Services;

public class SavedAdService : ISavedAdService
{
    private readonly ISavedAdRepository _savedAdRepository;
    private readonly IMapper _mapper;
    private readonly ILogger<SavedAdService> _logger;

    public SavedAdService(ISavedAdRepository savedAdRepository, IMapper mapper, ILogger<SavedAdService> logger)
    {
        _savedAdRepository = savedAdRepository;
        _mapper = mapper;
        _logger = logger;
    }

    public async Task<List<AdDto>> GetSavedAdsAsync(int userId)
    {
        var ads = await _savedAdRepository.GetSavedAdsByUserIdAsync(userId);
        return _mapper.Map<List<AdDto>>(ads);
    }

    public async Task SaveAdAsync(int userId, int adId)
    {
        var adExists = await _savedAdRepository.AdExistsAsync(adId);
        if (!adExists)
        {
            _logger.LogWarning("User {UserId} attempted to save non-existent ad {AdId}", userId, adId);
            throw new Exception("Ad not found.");
        }

        var alreadySaved = await _savedAdRepository.IsSavedAsync(userId, adId);
        if (alreadySaved)
        {
            return;
        }

        await _savedAdRepository.SaveAsync(userId, adId);
        _logger.LogInformation("User {UserId} saved ad {AdId}", userId, adId);
    }

    public async Task UnsaveAdAsync(int userId, int adId)
    {
        await _savedAdRepository.UnsaveAsync(userId, adId);
        _logger.LogInformation("User {UserId} unsaved ad {AdId}", userId, adId);
    }
}
