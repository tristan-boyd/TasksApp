using TasksApi.Models;

namespace TasksApi.Infrastructure.Authentication;

public interface ITokenService
{
    DateTime GetAccessTokenExpiration();
    DateTime GetRefreshTokenExpiration();
    string CreateAccessToken(string userId, DateTime expirationDate);
    Task<string> CreateRefreshToken(string userId, DateTime expirationDate);
    Task<RefreshTokenEntity?> GetRefreshTokenEntity(string refreshToken);
}