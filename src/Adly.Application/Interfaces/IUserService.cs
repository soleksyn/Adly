using Adly.Application.DTOs;

namespace Adly.Application.Interfaces;

public interface IUserService
{
    Task<UserProfileDto?> GetProfileAsync(int userId);
}
