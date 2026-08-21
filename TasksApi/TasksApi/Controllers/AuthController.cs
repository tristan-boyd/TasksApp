using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using TasksApi.Infrastructure.Authentication;
using TasksApi.Models;

namespace TasksApi.Controllers;

[ApiController]
[Route("[controller]")]
public class AuthController(UserManager<ApplicationUser> userManager, ITokenService tokenService) : ControllerBase
{
    [HttpPost("register")]
    public async Task<IActionResult> Register(UserRegistrationRequest request)
    {
        if (await userManager.FindByEmailAsync(request.Email) is not null)
        {
            return BadRequest($"Email '{request.Email}' is already registered.");
        }

        var user = new ApplicationUser
        {
            UserName = request.Email,
            Email = request.Email,
            FirstName = request.FirstName,
            LastName = request.LastName,
        };

        IdentityResult result = await userManager.CreateAsync(user, request.Password);

        if (!result.Succeeded)
        {
            return BadRequest(result.Errors.Select(e => e.Description));
        }

        var accessTokenExpiration = tokenService.GetAccessTokenExpiration();
        var accessToken = tokenService.CreateAccessToken(user.Id, accessTokenExpiration);
        var refreshTokenExpiration = tokenService.GetRefreshTokenExpiration();
        var refreshToken = await tokenService.CreateRefreshTokenAsync(user.Id, refreshTokenExpiration);

        Response.Cookies.Append("access-token", accessToken, new CookieOptions() { HttpOnly = true, SameSite = SameSiteMode.Strict });
        Response.Cookies.Append("refresh-token", refreshToken, new CookieOptions() { HttpOnly = true, SameSite = SameSiteMode.Strict });

        return Ok();
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginRequest request)
    {

        var user = await userManager.FindByEmailAsync(request.Email);

        if (user is null || !await userManager.CheckPasswordAsync(user, request.Password))
        {
            return Unauthorized();
        }

        var accessTokenExpiration = tokenService.GetAccessTokenExpiration();
        var accessToken = tokenService.CreateAccessToken(user.Id, accessTokenExpiration);
        var refreshTokenExpiration = tokenService.GetRefreshTokenExpiration();
        var refreshToken = await tokenService.CreateRefreshTokenAsync(user.Id, refreshTokenExpiration);

        Response.Cookies.Append("access-token", accessToken, new CookieOptions() { HttpOnly = true, SameSite = SameSiteMode.Strict });
        Response.Cookies.Append("refresh-token", refreshToken, new CookieOptions() { HttpOnly = true, SameSite = SameSiteMode.Strict });

        return Ok();
    }

    [HttpGet("refresh")]
    public async Task<IActionResult> Refresh()
    {
        if (!Request.Cookies.TryGetValue("refresh-token", out var refreshToken))
            return Unauthorized();
        var existingTokenEntity = await tokenService.GetRefreshTokenEntityAsync(refreshToken);
        if (existingTokenEntity is null)
        {
            return Unauthorized();
        }

        if (!existingTokenEntity.IsActive)
        {
            if (existingTokenEntity.Revoked is not null)
            {
                await tokenService.RevokeAllActiveRefreshTokenEntityAsync(existingTokenEntity.UserId);
            }
            return Unauthorized();
        }
        var user = await userManager.FindByIdAsync(existingTokenEntity.UserId.ToString());
        if (user is null)
        {
            return Unauthorized();
        }
        var refreshTokenExpiration = tokenService.GetRefreshTokenExpiration();
        var newRefreshToken = await tokenService.CreateRefreshTokenAsync(user.Id, refreshTokenExpiration);

        await tokenService.ReplaceRefreshTokenEntityAsync(existingTokenEntity.Id, newRefreshToken);

        var accessTokenExpiration = tokenService.GetAccessTokenExpiration();
        var accessToken = tokenService.CreateAccessToken(user.Id, accessTokenExpiration);

        Response.Cookies.Append("access-token", accessToken, new CookieOptions() { HttpOnly = true, SameSite = SameSiteMode.Strict });
        Response.Cookies.Append("refresh-token", refreshToken, new CookieOptions() { HttpOnly = true, SameSite = SameSiteMode.Strict });

        return Ok();
    }

    [HttpGet("logout")]
    public async Task<IActionResult> Logout()
    {
        if (!Request.Cookies.TryGetValue("refresh-token", out var refreshToken))
            return Unauthorized();
        var existingTokenEntity = await tokenService.GetRefreshTokenEntityAsync(refreshToken);

        if (existingTokenEntity?.IsActive != true)
        {
            return NotFound("Token not found or already inactive.");
        }
        await tokenService.RevokeAllActiveRefreshTokenEntityAsync(existingTokenEntity.UserId);

        Response.Cookies.Delete("access-token");
        Response.Cookies.Delete("refresh-token");

        return Ok();
    }
}