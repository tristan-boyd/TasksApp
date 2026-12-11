using System.IdentityModel.Tokens.Jwt;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using Moq;
using TasksApi.Data;
using TasksApi.Infrastructure.Authentication;
using TasksApi.Models;

namespace TasksApi.Tests.Infrastructure.Authentication;

public class TokenServiceTests : IDisposable
{
    private readonly SqliteConnection _connection;
    private readonly AppDbContext _context;

    public TokenServiceTests()
    {
        _connection = new SqliteConnection("DataSource=:memory:");
        _connection.Open();

        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseSqlite(_connection)
            .Options;

        _context = new AppDbContext(options);
        _context.Database.EnsureCreated();
    }

    public void Dispose()
    {
        _context.Dispose();
        _connection.Dispose();
        GC.SuppressFinalize(this);
    }

    private static Mock<IOptions<JwtOptions>> MockJwtOptions(int accessTokenExpiryMinutes = 5)
    {
        var mockIOptionsJwtOptions = new Mock<IOptions<JwtOptions>>();
        mockIOptionsJwtOptions.Setup(mock => mock.Value).Returns(new JwtOptions()
        {
            SigningKey = "signingKey artificial length + artificial length + artificial length + artificial length",
            Issuer = "Issuer",
            Audience = "Audience",
            AccessTokenExpiryMinutes = accessTokenExpiryMinutes
        });
        return mockIOptionsJwtOptions;
    }

    [Fact]
    public async Task CreateAccessToken_ReturnsCorrectToken()
    {
        var mockIOptionsJwtOptions = new Mock<IOptions<JwtOptions>>();
        var jwtOptions = new JwtOptions()
        {
            SigningKey = "signingKey artificial length + artificial length + artificial length + artificial length",
            Issuer = "Issuer",
            Audience = "Audience",
            AccessTokenExpiryMinutes = 5
        };
        mockIOptionsJwtOptions.Setup(mock => mock.Value).Returns(jwtOptions);
        var tokenService = new TokenService(mockIOptionsJwtOptions.Object, _context);
        var userId = Guid.NewGuid();
        var expiration = DateTime.UtcNow.AddMinutes(jwtOptions.AccessTokenExpiryMinutes);

        var token = tokenService.CreateAccessToken(userId);

        var tokenHandler = new JwtSecurityTokenHandler();
        Assert.True(tokenHandler.CanReadToken(token));
        var jwtToken = tokenHandler.ReadJwtToken(token);
        Assert.Equal(jwtToken.Issuer, jwtOptions.Issuer);
        Assert.Equal(jwtToken.Audiences.FirstOrDefault()?.ToString(), jwtOptions.Audience);
        Assert.Equal(jwtToken.Claims.FirstOrDefault()?.Value, userId.ToString());
        Assert.IsType<DateTime>(jwtToken.ValidTo);
        Assert.InRange(jwtToken.ValidTo, expiration.AddSeconds(-2), expiration.AddSeconds(2));
    }

    [Fact]
    public async Task CreateToken_malformedSigningKey_ThrowsException()
    {
        var mockIOptionsJwtOptions = new Mock<IOptions<JwtOptions>>();
        var jwtOptions = new JwtOptions()
        {
            SigningKey = "too short signing key",
            Issuer = "Issuer",
            Audience = "Audience",
            AccessTokenExpiryMinutes = 5
        };
        mockIOptionsJwtOptions.Setup(mock => mock.Value).Returns(jwtOptions);
        var tokenService = new TokenService(mockIOptionsJwtOptions.Object, _context);
        var userId = Guid.NewGuid();
        var user = new ApplicationUser()
        {
            Id = userId,
        };

        Assert.Throws<ArgumentOutOfRangeException>(() => tokenService.CreateAccessToken(Guid.NewGuid()));
    }
}