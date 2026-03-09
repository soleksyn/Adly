using System.Security.Claims;
using Adly.Application.DTOs;
using Adly.Application.Interfaces;
using Adly.Domain.Enums;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Adly.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AdsController : ControllerBase
{
    private readonly IAdService _adService;

    public AdsController(IAdService adService)
    {
        _adService = adService;
    }

    [HttpGet]
    public async Task<ActionResult<List<AdDto>>> GetAll(
        [FromQuery] int? categoryId,
        [FromQuery] AdType? type,
        [FromQuery] string? search,
        [FromQuery] string? city,
        [FromQuery] decimal? minPrice,
        [FromQuery] decimal? maxPrice,
        [FromQuery] int? subCategoryId)
    {
        var ads = await _adService.GetAllAsync(categoryId, type, search, city, minPrice, maxPrice, subCategoryId);
        return Ok(ads);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<AdDto>> GetById(int id)
    {
        var ad = await _adService.GetByIdAsync(id);
        if (ad == null) return NotFound();
        return Ok(ad);
    }

    [HttpGet("{id:int}/similar")]
    public async Task<ActionResult<List<AdDto>>> GetSimilar(int id)
    {
        var ad = await _adService.GetByIdAsync(id);
        if (ad == null) return NotFound();
        var similar = await _adService.GetSimilarAsync(id, ad.CategoryId);
        return Ok(similar);
    }

    [HttpGet("user/{userId:int}")]
    public async Task<ActionResult<List<AdDto>>> GetByUser(int userId)
    {
        var ads = await _adService.GetByUserIdAsync(userId);
        return Ok(ads);
    }

    [Authorize]
    [HttpPost]
    public async Task<ActionResult<AdDto>> Create(AdCreateDto dto)
    {
        var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var ad = await _adService.CreateAsync(dto, userId);
        return CreatedAtAction(nameof(GetById), new { id = ad.Id }, ad);
    }

    [Authorize]
    [HttpPut("{id:int}")]
    public async Task<ActionResult<AdDto>> Update(int id, AdUpdateDto dto)
    {
        var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var result = await _adService.UpdateAsync(id, dto, userId);
        if (result == null) return NotFound();
        return Ok(result);
    }

    [Authorize]
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var success = await _adService.DeleteAsync(id, userId);
        if (!success) return NotFound();
        return NoContent();
    }
}
