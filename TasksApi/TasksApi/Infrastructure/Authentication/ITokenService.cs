using TasksApi.Models;

namespace TasksApi.Infrastructure.Authentication;

public interface ITokenService
{
    DateTime GetAccessTokenExpiration();
    DateTime GetRefreshTokenExpiration();
    string CreateAccessToken(string userId, DateTime expirationDate);
    Task<string> CreateRefreshTokenAsync(string userId, DateTime expirationDate);
    Task<RefreshTokenEntity?> GetRefreshTokenEntityAsync(string refreshToken);
    Task RevokeAllActiveRefreshTokenEntityAsync(string userId);
    Task ReplaceRefreshTokenEntityAsync(Guid id, string replacementToken);
}