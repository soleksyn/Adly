using Adly.Application.DTOs;
using Adly.Application.Interfaces;
using Adly.Domain.Interfaces;

namespace Adly.Application.Services;

public class UserService : IUserService
{
    private readonly IUserRepository _userRepository;
    private readonly IAdService _adService;

    public UserService(IUserRepository userRepository, IAdService adService)
    {
        _userRepository = userRepository;
        _adService = adService;
    }

    public async Task<UserProfileDto?> GetProfileAsync(int userId)
    {
        var user = await _userRepository.GetByIdAsync(userId);
        if (user == null) return null;

        var ads = await _adService.GetByUserIdAsync(userId);

        return new UserProfileDto
        {
            Id = user.Id,
            Name = user.Name,
            Email = user.Email,
            CreatedAt = user.CreatedAt,
            Ads = ads
        };
    }
}
