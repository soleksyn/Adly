using System.Security.Claims;
using Adly.Application.DTOs;
using Adly.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Adly.API.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class SavedAdsController : ControllerBase
{
    private readonly ISavedAdService _savedAdService;

    public SavedAdsController(ISavedAdService savedAdService)
    {
        _savedAdService = savedAdService;
    }

    [HttpGet]
    public async Task<ActionResult<List<AdDto>>> GetSavedAds()
    {
        var userIdStr = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(userIdStr) || !int.TryParse(userIdStr, out var userId))
            return Unauthorized();

        var ads = await _savedAdService.GetSavedAdsAsync(userId);
        return Ok(ads);
    }

    [HttpPost]
    public async Task<IActionResult> SaveAd([FromBody] int adId)
    {
        var userIdStr = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(userIdStr) || !int.TryParse(userIdStr, out var userId))
            return Unauthorized();

        await _savedAdService.SaveAdAsync(userId, adId);
        return Ok();
    }

    [HttpDelete("{adId:int}")]
    public async Task<IActionResult> UnsaveAd(int adId)
    {
        var userIdStr = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(userIdStr) || !int.TryParse(userIdStr, out var userId))
            return Unauthorized();

        await _savedAdService.UnsaveAdAsync(userId, adId);
        return NoContent();
    }
}
