using System.IdentityModel.Tokens.Jwt;
using Microsoft.Extensions.Options;
using Moq;
using TasksApi.Infrastructure.Authentication;
using TasksApi.Models;

namespace TasksApi.Tests.Infrastructure.Authentication;

public class TokenServiceTests
{
    [Fact]
    public async Task CreateToken_ReturnsCorrectTokenAndExpirationTime()
    {
        var mockIOptionsJwtOptions = new Mock<IOptions<JwtOptions>>();
        var jwtOptions = new JwtOptions()
        {
            SigningKey = "signingKey artificial lenght + artificial lenght + artificial lenght + artificial lenght",
            Issuer = "Issuer",
            Audience = "Audience",
            ExpiryMinutes = 5
        };
        mockIOptionsJwtOptions.Setup(mock => mock.Value).Returns(jwtOptions);
        var tokenService = new TokenService(mockIOptionsJwtOptions.Object);
        var userId = Guid.NewGuid();
        var user = new ApplicationUser()
        {
            Id = userId,
        };

        var (Token, ExpiresAt) = tokenService.CreateToken(user);

        var expectedExpirationTime = DateTime.UtcNow.AddMinutes(jwtOptions.ExpiryMinutes);
        Assert.InRange(ExpiresAt, expectedExpirationTime.AddSeconds(-2), expectedExpirationTime.AddSeconds(2));

        var tokenHandler = new JwtSecurityTokenHandler();
        Assert.True(tokenHandler.CanReadToken(Token));
        var token = tokenHandler.ReadJwtToken(Token);
        Assert.Equal(token.Issuer, jwtOptions.Issuer);
        Assert.Equal(token.Audiences.FirstOrDefault()?.ToString(), jwtOptions.Audience);
        Assert.Equal(token.Claims.FirstOrDefault()?.Value, user.Id.ToString());
        Assert.InRange(token.ValidTo, expectedExpirationTime.AddSeconds(-2), expectedExpirationTime.AddSeconds(2));
    }

    [Fact]
    public async Task CreateToken_malformedSigningKey_ThrowsException()
    {
        var mockIOptionsJwtOptions = new Mock<IOptions<JwtOptions>>();
        var jwtOptions = new JwtOptions()
        {
            SigningKey = "short signing key",
            Issuer = "Issuer",
            Audience = "Audience",
            ExpiryMinutes = 5
        };
        mockIOptionsJwtOptions.Setup(mock => mock.Value).Returns(jwtOptions);
        var tokenService = new TokenService(mockIOptionsJwtOptions.Object);
        var userId = Guid.NewGuid();
        var user = new ApplicationUser()
        {
            Id = userId,
        };

        Assert.Throws<ArgumentOutOfRangeException>(() => tokenService.CreateToken(user));
    }
}