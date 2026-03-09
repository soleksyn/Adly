using System.Security.Claims;
using Adly.Application.DTOs;
using Adly.Domain.Entities;
using Adly.Infrastructure.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Adly.API.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class SavedAdsController : ControllerBase
{
    private readonly AdlyDbContext _db;

    public SavedAdsController(AdlyDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<List<AdDto>>> GetSavedAds()
    {
        var userIdStr = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(userIdStr) || !int.TryParse(userIdStr, out var userId))
            return Unauthorized();

        var savedAds = await _db.SavedAds
            .Include(sa => sa.Ad)
                .ThenInclude(a => a.Category)
            .Include(sa => sa.Ad)
                .ThenInclude(a => a.User)
            .Where(sa => sa.UserId == userId)
            .OrderByDescending(sa => sa.CreatedAt)
            .Select(sa => sa.Ad)
            .ToListAsync();

        var dtos = savedAds.Select(ad => new AdDto
        {
            Id = ad.Id,
            Title = ad.Title,
            Description = ad.Description,
            Type = ad.Type,
            Price = ad.Price,
            City = ad.City,
            Status = ad.Status,
            CategoryId = ad.CategoryId,
            CategoryName = ad.Category?.Name ?? string.Empty,
            UserId = ad.UserId,
            UserName = ad.User?.Name ?? string.Empty,
            CreatedAt = ad.CreatedAt
        }).ToList();

        return Ok(dtos);
    }

    [HttpPost]
    public async Task<IActionResult> SaveAd([FromBody] SaveAdRequest request)
    {
        var userIdStr = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(userIdStr) || !int.TryParse(userIdStr, out var userId))
            return Unauthorized();

        var adExists = await _db.Ads.AnyAsync(a => a.Id == request.AdId);
        if (!adExists) return NotFound("Ad not found.");

        var alreadySaved = await _db.SavedAds.AnyAsync(sa => sa.UserId == userId && sa.AdId == request.AdId);
        if (alreadySaved) return Ok();

        var savedAd = new SavedAd
        {
            UserId = userId,
            AdId = request.AdId
        };

        _db.SavedAds.Add(savedAd);
        await _db.SaveChangesAsync();

        return Ok();
    }

    [HttpDelete("{adId:int}")]
    public async Task<IActionResult> UnsaveAd(int adId)
    {
        var userIdStr = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(userIdStr) || !int.TryParse(userIdStr, out var userId))
            return Unauthorized();

        var savedAd = await _db.SavedAds.FirstOrDefaultAsync(sa => sa.UserId == userId && sa.AdId == adId);
        if (savedAd == null) return NotFound();

        _db.SavedAds.Remove(savedAd);
        await _db.SaveChangesAsync();

        return NoContent();
    }
}

public class SaveAdRequest
{
    public int AdId { get; set; }
}
