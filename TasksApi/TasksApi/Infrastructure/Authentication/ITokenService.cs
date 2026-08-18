using TasksApi.Models;

namespace TasksApi.Infrastructure.Authentication;

public interface ITokenService
{
    DateTime GetAccessTokenExpiration();
    DateTime GetRefreshTokenExpiration();
    string CreateAccessToken(Guid userId, DateTime expirationDate);
    Task<string> CreateRefreshTokenAsync(Guid userId, DateTime expirationDate);
    Task<RefreshTokenEntity?> GetRefreshTokenEntityAsync(string refreshToken);
    Task RevokeAllActiveRefreshTokenEntityAsync(Guid userId);
    Task ReplaceRefreshTokenEntityAsync(Guid id, string replacementToken);
}