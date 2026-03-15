using Adly.Domain.Entities;
using Adly.Domain.Interfaces;
using Adly.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Adly.Infrastructure.Repositories;

public class CategoryRepository : ICategoryRepository
{
    private readonly AdlyDbContext _db;

    public CategoryRepository(AdlyDbContext db)
    {
        _db = db;
    }

    public async Task<List<Category>> GetAllAsync()
    {
        return await _db.Categories
            .Include(c => c.SubCategories)
            .OrderBy(c => c.Name)
            .ToListAsync();
    }
}
