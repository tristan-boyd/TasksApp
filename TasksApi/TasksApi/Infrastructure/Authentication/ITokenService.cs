using TasksApi.Models;

namespace TasksApi.Infrastructure.Authentication;

public interface ITokenService
{
    (string Token, DateTime ExpiresAt) CreateToken(ApplicationUser user);

    Task<(string refreshToken, DateTime expirationDate)> CreateRefreshToken(string userId);
}