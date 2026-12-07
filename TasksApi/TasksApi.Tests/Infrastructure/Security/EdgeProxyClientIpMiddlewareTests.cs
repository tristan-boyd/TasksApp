using System.Net;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Options;
using TasksApi.Infrastructure.Security;

namespace TasksApi.Tests.Infrastructure.Security;

public class EdgeProxyClientIpMiddlewareTests
{
    private const string Secret = "test-shared-secret";
    private static readonly IPAddress ProxyIp = IPAddress.Parse("2a06:98c0:3600::103");

    private static async Task<IPAddress?> RunAndReturnClientIpAsync(string? configuredSecret, string? sentSecret, string? clientIp)
    {
        var middleware = new EdgeProxyClientIpMiddleware(
            Options.Create(new EdgeProxyOptions { SharedSecret = configuredSecret }));
        var context = new DefaultHttpContext();
        context.Connection.RemoteIpAddress = ProxyIp;
        if (sentSecret is not null) context.Request.Headers[EdgeProxyClientIpMiddleware.SecretHeader] = sentSecret;
        if (clientIp is not null) context.Request.Headers[EdgeProxyClientIpMiddleware.ClientIpHeader] = clientIp;

        var nextCalled = false;
        await middleware.InvokeAsync(context, _ => { nextCalled = true; return Task.CompletedTask; });

        Assert.True(nextCalled);
        return context.Connection.RemoteIpAddress;
    }

    [Theory]
    [InlineData("203.0.113.7")]
    [InlineData("2001:db8::1")]
    public async Task ValidSecret_UsesClientIpHeader(string clientIp)
    {
        Assert.Equal(IPAddress.Parse(clientIp), await RunAndReturnClientIpAsync(Secret, Secret, clientIp));
    }

    [Fact]
    public async Task WrongSecret_KeepsRemoteIp()
    {
        Assert.Equal(ProxyIp, await RunAndReturnClientIpAsync(Secret, "wrong", "203.0.113.7"));
    }

    [Fact]
    public async Task MissingSecretHeader_KeepsRemoteIp()
    {
        Assert.Equal(ProxyIp, await RunAndReturnClientIpAsync(Secret, null, "203.0.113.7"));
    }

    [Theory]
    [InlineData(null)]
    [InlineData("")]
    public async Task NoSecretConfigured_KeepsRemoteIp(string? configured)
    {
        Assert.Equal(ProxyIp, await RunAndReturnClientIpAsync(configured, "", "203.0.113.7"));
    }

    [Theory]
    [InlineData(null)]
    [InlineData("")]
    [InlineData("not-an-ip")]
    public async Task InvalidClientIp_KeepsRemoteIp(string? clientIp)
    {
        Assert.Equal(ProxyIp, await RunAndReturnClientIpAsync(Secret, Secret, clientIp));
    }
}
