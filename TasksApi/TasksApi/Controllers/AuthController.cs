using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using TasksApi.Infrastructure.Authentication;
using TasksApi.Models;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.AspNetCore.Antiforgery;

namespace TasksApi.Controllers;

[ApiController]
[Route("[controller]")]
public class AuthController(UserManager<ApplicationUser> userManager, SignInManager<ApplicationUser> signInManager, ITokenService tokenService, IAntiforgery antiforgery) : ControllerBase
{
    [HttpPost("register")]
    [EnableRateLimiting("register")]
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

        var accessToken = tokenService.CreateAccessToken(user.Id);
        var refreshToken = await tokenService.CreateRefreshTokenAsync(user.Id);

        Response.Cookies.Append("access-token", accessToken, new CookieOptions() { HttpOnly = true, SameSite = SameSiteMode.None, Secure = true });
        Response.Cookies.Append("refresh-token", refreshToken, new CookieOptions() { HttpOnly = true, SameSite = SameSiteMode.None, Secure = true });
        HttpContext.User = tokenService.ValidateAccessToken(accessToken);
        var csrfToken = antiforgery.GetAndStoreTokens(HttpContext).RequestToken!;

        return Ok(ToAuthResponse(user, csrfToken));
    }

    [HttpPost("login")]
    [EnableRateLimiting("auth")]
    public async Task<IActionResult> Login(LoginRequest request)
    {

        var user = await userManager.FindByEmailAsync(request.Email);

        if (user is null)
        {
            return Unauthorized();
        }
        var signInResult = await signInManager.CheckPasswordSignInAsync(user, request.Password, lockoutOnFailure: true);
        if (!signInResult.Succeeded)
        {
            if (signInResult.IsLockedOut)
            {
                return StatusCode(StatusCodes.Status429TooManyRequests, "Too many login attempts.");
            }
            return Unauthorized();
        }
        var accessToken = tokenService.CreateAccessToken(user.Id);
        var refreshToken = await tokenService.CreateRefreshTokenAsync(user.Id);

        Response.Cookies.Append("access-token", accessToken, new CookieOptions() { HttpOnly = true, SameSite = SameSiteMode.None, Secure = true });
        Response.Cookies.Append("refresh-token", refreshToken, new CookieOptions() { HttpOnly = true, SameSite = SameSiteMode.None, Secure = true });
        HttpContext.User = tokenService.ValidateAccessToken(accessToken);
        var csrfToken = antiforgery.GetAndStoreTokens(HttpContext).RequestToken!;

        return Ok(ToAuthResponse(user, csrfToken));
    }

    [HttpPost("refresh")]
    [EnableRateLimiting("auth")]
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
        var newRefreshToken = await tokenService.CreateRefreshTokenAsync(user.Id);

        await tokenService.ReplaceRefreshTokenEntityAsync(existingTokenEntity.Id, newRefreshToken);

        var accessToken = tokenService.CreateAccessToken(user.Id);

        Response.Cookies.Append("access-token", accessToken, new CookieOptions() { HttpOnly = true, SameSite = SameSiteMode.None, Secure = true });
        Response.Cookies.Append("refresh-token", newRefreshToken, new CookieOptions() { HttpOnly = true, SameSite = SameSiteMode.None, Secure = true });
        HttpContext.User = tokenService.ValidateAccessToken(accessToken);
        var csrfToken = antiforgery.GetAndStoreTokens(HttpContext).RequestToken!;

        return Ok(ToAuthResponse(user, csrfToken));
    }

    [HttpPost("logout")]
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
    private static AuthResponse ToAuthResponse(ApplicationUser user, string csrfToken) =>
     new()
     {
         UserResponse = new UserResponse
         {
             Email = user.Email!,
             FirstName = user.FirstName,
             LastName = user.LastName,
         },
         CsrfToken = csrfToken,
     };
}