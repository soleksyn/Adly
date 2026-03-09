using Adly.Domain.Entities;

namespace Adly.Domain.Interfaces;

public interface ICategoryRepository
{
    Task<List<Category>> GetAllAsync();
}
