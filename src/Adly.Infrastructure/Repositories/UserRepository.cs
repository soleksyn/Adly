using Adly.Domain.Entities;
using Adly.Domain.Interfaces;
using Adly.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Adly.Infrastructure.Repositories;

public class UserRepository : IUserRepository
{
    private readonly AdlyDbContext _db;

    public UserRepository(AdlyDbContext db)
    {
        _db = db;
    }

    public async Task<User?> GetByIdAsync(int id)
    {
        return await _db.Users
            .Include(u => u.Ads)
                .ThenInclude(a => a.Category)
            .Include(u => u.Ads)
                .ThenInclude(a => a.SubCategory)
            .FirstOrDefaultAsync(u => u.Id == id);
    }

    public async Task<User?> GetByEmailAsync(string email)
    {
        return await _db.Users.FirstOrDefaultAsync(u => u.Email == email);
    }

    public async Task<User> CreateAsync(User user)
    {
        _db.Users.Add(user);
        await _db.SaveChangesAsync();
        return user;
    }
}
