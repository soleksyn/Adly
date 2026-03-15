using Adly.Application.DTOs;
using Adly.Application.Interfaces;
using Adly.Domain.Interfaces;
using AutoMapper;

namespace Adly.Application.Services;

public class CategoryService : ICategoryService
{
    private readonly ICategoryRepository _categoryRepository;
    private readonly IMapper _mapper;

    public CategoryService(ICategoryRepository categoryRepository, IMapper mapper)
    {
        _categoryRepository = categoryRepository;
        _mapper = mapper;
    }

    public async Task<List<CategoryDto>> GetAllAsync()
    {
        var categories = await _categoryRepository.GetAllAsync();

        var roots = categories.Where(c => c.ParentId == null).ToList();
        return _mapper.Map<List<CategoryDto>>(roots);
    }
}
