using Adly.Application.DTOs;
using Adly.Application.Interfaces;
using Adly.Domain.Interfaces;

namespace Adly.Application.Services;

public class CategoryService : ICategoryService
{
    private readonly ICategoryRepository _categoryRepository;

    public CategoryService(ICategoryRepository categoryRepository)
    {
        _categoryRepository = categoryRepository;
    }

    public async Task<List<CategoryDto>> GetAllAsync()
    {
        var categories = await _categoryRepository.GetAllAsync();

        // Build tree: return only top-level categories with nested SubCategories
        return categories
            .Where(c => c.ParentId == null)
            .Select(c => new CategoryDto
            {
                Id = c.Id,
                Name = c.Name,
                ParentId = null,
                SubCategories = categories
                    .Where(sc => sc.ParentId == c.Id)
                    .Select(sc => new CategoryDto
                    {
                        Id = sc.Id,
                        Name = sc.Name,
                        ParentId = sc.ParentId
                    }).ToList()
            }).ToList();
    }
}
