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

        var (token, expiresAt) = tokenService.CreateToken(user);

        var (refreshToken, refreshTokenExpirationDate) = await tokenService.CreateRefreshToken(user.Id.ToString());

        return Ok(new AuthResponse() { UserId = user.Id, Email = user.Email!, AccessToken = token, AccessTokenExpiration = expiresAt, RefreshToken = refreshToken, RefreshTokenExpiration = refreshTokenExpirationDate });
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginRequest request)
    {

        var user = await userManager.FindByEmailAsync(request.Email);

        if (user is null || !await userManager.CheckPasswordAsync(user, request.Password))
        {
            return Unauthorized();
        }

        var (token, expiresAt) = tokenService.CreateToken(user);

        var (refreshToken, refreshTokenExpirationDate) = await tokenService.CreateRefreshToken(user.Id.ToString());

        return Ok(new AuthResponse() { UserId = user.Id, Email = user.Email!, AccessToken = token, AccessTokenExpiration = expiresAt, RefreshToken = refreshToken, RefreshTokenExpiration = refreshTokenExpirationDate });

    }

    [HttpPost("refresh")]
    public IActionResult Refresh()
    {
        return Ok();
    }
}