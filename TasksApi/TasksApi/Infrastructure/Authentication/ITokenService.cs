using System.Security.Claims;
using TasksApi.Models;

namespace TasksApi.Infrastructure.Authentication;

public interface ITokenService
{
    string CreateAccessToken(Guid userId);
    ClaimsPrincipal ValidateAccessToken(string accessToken);
    Task<string> CreateRefreshTokenAsync(Guid userId);
    Task<RefreshTokenEntity?> GetRefreshTokenEntityAsync(string refreshToken);
    Task RevokeAllActiveRefreshTokenEntityAsync(Guid userId);
    Task ReplaceRefreshTokenEntityAsync(Guid id, string replacementToken);
}