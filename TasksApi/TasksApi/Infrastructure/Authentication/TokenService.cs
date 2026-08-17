using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
using TasksApi.Data;
using TasksApi.Models;

namespace TasksApi.Infrastructure.Authentication;

public class TokenService(IOptions<JwtOptions> jwtOptions, AppDbContext context) : ITokenService
{
    private readonly JwtOptions _options = jwtOptions.Value;
    private readonly AppDbContext _context = context;

    public DateTime GetAccessTokenExpiration()
    {
        return DateTime.UtcNow.AddMinutes(_options.ExpiryMinutes);
    }

    public DateTime GetRefreshTokenExpiration()
    {
        return DateTime.UtcNow.AddDays(_options.RefreshTokenDays);
    }

    public string CreateAccessToken(string userId, DateTime expirationDate)
    {
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_options.SigningKey));
        var credentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var token = new JwtSecurityToken(
            issuer: _options.Issuer,
            audience: _options.Audience,
            claims: [new Claim(ClaimTypes.NameIdentifier, userId)],
            expires: expirationDate,
            signingCredentials: credentials);

        return new JwtSecurityTokenHandler().WriteToken(token); ;
    }

    public async Task<string> CreateRefreshTokenAsync(string userId, DateTime expirationDate)
    {
        var refreshToken = Convert.ToBase64String(RandomNumberGenerator.GetBytes(64));
        var refreshTokenEntity = new RefreshTokenEntity()
        {
            Id = Guid.NewGuid(),
            Token = Convert.ToBase64String(RandomNumberGenerator.GetBytes(64)),
            UserId = userId,
            Created = DateTime.UtcNow,
            Expires = expirationDate
        };

        _context.RefreshTokens.Add(refreshTokenEntity);
        await _context.SaveChangesAsync();

        return refreshToken;
    }

    public async Task<RefreshTokenEntity?> GetRefreshTokenEntityAsync(string refreshToken)
    {
        return await _context.RefreshTokens.FirstOrDefaultAsync(t => t.Token == refreshToken);
    }

    public async Task RevokeAllActiveRefreshTokenEntityAsync(string userId)
    {
        var activeRefreshTokenEntitites = await _context.RefreshTokens
        .Where(t => t.UserId == userId && t.Revoked == null)
        .ToListAsync();

        foreach (var entity in activeRefreshTokenEntitites)
        {
            entity.Revoked = DateTime.UtcNow;
        }
        await _context.SaveChangesAsync();
    }
    public async Task ReplaceRefreshTokenEntityAsync(Guid id, string replacementToken)
    {
        var refreshTokenEntity = await _context.RefreshTokens.FindAsync(id);
        if (refreshTokenEntity is null)
            return;
        refreshTokenEntity.Revoked = DateTime.UtcNow;
        refreshTokenEntity.ReplacedByToken = replacementToken;
        await _context.SaveChangesAsync();
    }
}