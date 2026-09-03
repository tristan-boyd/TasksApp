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

    public string CreateAccessToken(Guid userId)
    {
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_options.SigningKey));
        var credentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var token = new JwtSecurityToken(
            issuer: _options.Issuer,
            audience: _options.Audience,
            claims: [new Claim(ClaimTypes.NameIdentifier, userId.ToString())],
            expires: DateTime.UtcNow.AddMinutes(_options.AccessTokenExpiryMinutes),
            signingCredentials: credentials);

        return new JwtSecurityTokenHandler().WriteToken(token); ;
    }

    // Produces the exact same ClaimsPrincipal shape (claim types, Issuer, etc.) that the
    // JwtBearer handler will produce when this same token is later presented via cookie,
    // by running it through equivalent validation. Used to make HttpContext.User reflect
    // the about-to-be-authenticated user when issuing antiforgery tokens: antiforgery ties
    // its token to the current claims-based user, so hand-building an approximate
    // ClaimsPrincipal (e.g. a bare NameIdentifier claim) mints a token with a different
    // ClaimUid than what real subsequent requests will carry, and validation rejects it.
    public ClaimsPrincipal ValidateAccessToken(string accessToken)
    {
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_options.SigningKey));
        var validationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = _options.Issuer,
            ValidAudience = _options.Audience,
            IssuerSigningKey = key,
        };
        return new JwtSecurityTokenHandler().ValidateToken(accessToken, validationParameters, out _);
    }

    public async Task<string> CreateRefreshTokenAsync(Guid userId)
    {
        var refreshToken = Convert.ToBase64String(RandomNumberGenerator.GetBytes(64));
        var refreshTokenEntity = new RefreshTokenEntity()
        {
            Id = Guid.NewGuid(),
            TokenHash = HashToken(refreshToken),
            UserId = userId,
            Created = DateTime.UtcNow,
            Expires = DateTime.UtcNow.AddDays(_options.RefreshTokenExpiryDays)
        };

        _context.RefreshTokens.Add(refreshTokenEntity);
        await _context.SaveChangesAsync();

        return refreshToken;
    }

    public async Task<RefreshTokenEntity?> GetRefreshTokenEntityAsync(string refreshToken)
    {
        var tokenHash = HashToken(refreshToken);
        return await _context.RefreshTokens.FirstOrDefaultAsync(t => t.TokenHash == tokenHash);
    }

    private static string HashToken(string token)
    {
        var hashBytes = SHA256.HashData(Encoding.UTF8.GetBytes(token));
        return Convert.ToHexString(hashBytes);
    }

    public async Task RevokeAllActiveRefreshTokenEntityAsync(Guid userId)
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
        refreshTokenEntity.ReplacedByTokenHash = HashToken(replacementToken);
        await _context.SaveChangesAsync();
    }
}