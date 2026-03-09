using Adly.Application.DTOs;
using Adly.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace Adly.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProfileController : ControllerBase
{
    private readonly IUserService _userService;

    public ProfileController(IUserService userService)
    {
        _userService = userService;
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<UserProfileDto>> GetProfile(int id)
    {
        var profile = await _userService.GetProfileAsync(id);
        if (profile == null) return NotFound();
        return Ok(profile);
    }
}
