using Adly.Application.DTOs;

namespace Adly.Application.Interfaces;

public interface ICategoryService
{
    Task<List<CategoryDto>> GetAllAsync();
}
